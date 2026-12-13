# Deployment — GitHub → Cloudflare Pages

Every validated commit pushed to `main` in this repository automatically
becomes the live website. No manual Wrangler run or upload is needed.

- Production site: https://athenaeum.is-cool.dev
- Pages hostname: https://athenaeum-6iw.pages.dev
- Cloudflare Pages project: `athenaeum` (existing project — reuse it, never recreate it)
- Cloudflare account ID: `5071af6d7116ca9827d23062766343ed`

## How automatic deployment works

Workflow: `.github/workflows/deploy-cloudflare-pages.yml`

```text
push to main ─▶ verify job ─▶ deploy job ─▶ smoke test ─▶ live site
PR to main   ─▶ verify job only (never deploys)
Manual run   ─▶ verify job, then deploy job (only from main)
```

1. **verify** (all events, no Cloudflare secrets present):
   - `actions/checkout`, Node.js 22 (`actions/setup-node`), Bun 1.4.4 (`oven-sh/setup-bun`)
   - `bun install --frozen-lockfile` — this repo's lockfile is `bun.lock`
     (there is intentionally no `package-lock.json`; Bun is the package manager)
   - `bun run lint` — TypeScript check (`tsc --noEmit`)
   - `bun run test:validate` — application data validation (`scripts/validateFoundations.ts`)
   - `bun run build` — Vite production build → `dist/`
   - Uploads the built `dist/` as a short-lived workflow artifact
2. **deploy** (only `push` to `main` and manual runs from `main`; never pull requests):
   - Downloads the exact `dist/` produced by the verify job in the same run
   - Deploys with `cloudflare/wrangler-action` (pinned), running:
     `pages deploy dist --project-name athenaeum --branch main`
     `--branch main` is hardcoded on purpose: under `actions/checkout`'s
     detached HEAD, Wrangler's branch auto-detection would otherwise
     silently produce a *preview* deployment instead of production.
   - Asserts via the Cloudflare API that the newest production deployment's
     `commit_hash` equals the workflow's commit (`github.sha`)
   - Smoke-tests both hosts: HTTP 200, page contains
     `Athenaeum Course Library`, and every `/assets/*` file referenced by
     the served HTML loads with the correct content type. Retries for up
     to 150 s per host because Pages propagation/cert issuance can lag.

Production runs are serialized by concurrency groups (never cancelled, in
order) so an older commit can never overwrite a newer one. Pull-request
runs are grouped per PR and cancel superseded commits. A failed lint,
validation, build, deploy, commit assertion, or smoke test fails the run
and does not publish a broken build.

This workflow is the **only** deploy path. The Pages project is a
Direct Upload project; do not also enable Cloudflare's own Git integration
builds for it (that would double-deploy).

## Required GitHub Actions secrets

Repository → Settings → Secrets and variables → Actions:

| Secret | Value |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Narrowly scoped token (below) |
| `CLOUDFLARE_ACCOUNT_ID` | `5071af6d7116ca9827d23062766343ed` |

Create the token in Cloudflare (dash.cloudflare.com → My Profile →
API Tokens → Create Token → Custom token):

- Permissions: **Account → Cloudflare Pages → Edit** (only this)
- Account Resources: include only the account above
- Name: e.g. `corsoie-github-actions-pages`

GitHub secrets are referenced only by the deploy job's Wrangler step.
They are never present in the verify job, never passed to the frontend
build (the app needs no build-time secrets — there are no `VITE_*` env
vars in `src/`), and must never be committed, printed, or put in docs.

If the secret is missing, the verify job still passes but the deploy job
fails at authentication and production is unchanged. Rotate the token by
creating a new one, updating the GitHub secret, and revoking the old one.

## Run validation locally

Requires Node ≥ 22.12 and Bun (pinned in CI as Bun 1.4.4):

```sh
bun install --frozen-lockfile
bun run lint          # tsc --noEmit
bun run test:validate # data validation (800-course catalog checks)
bun run build         # vite build -> dist/
```

## Trigger a manual deployment

GitHub → Actions → *Deploy to Cloudflare Pages* → **Run workflow** →
choose branch `main` → Run. Manual runs from any other branch run the
verify job but are blocked from deploying by the workflow guard.

## Diagnose a failed workflow

```sh
gh run list --limit 10
gh run watch <run-id>            # follow a run
gh run view <run-id> --log-failed # logs of failed steps only
```

Common failures:

- **verify job red** — lint/validation/build error. Fix the commit; nothing was deployed.
- **deploy job authentication error** — secret missing/rotated/wrong scope.
  The token needs Cloudflare Pages **Edit** on this account.
- **commit assertion failed** — the deployment that went live is not this
  commit (e.g. preview deployment). Check the deploy command still says
  `--branch main` and the Pages project's production branch is `main`.
- **smoke test failed** — site checks per host/asset are logged with the
  HTTP status and last response. 000 = DNS/connect/cert pending,
  403 = custom domain still activating, title mismatch = stale/other
  deployment. Re-run the workflow before assuming a code problem.

## Inspect previous deployments

- Dashboard: Workers & Pages → `athenaeum` → Deployments
- CLI: `wrangler pages deployment list --project-name athenaeum`
- Confirm a deployment id in the workflow's deploy-step output
  (`pages-deployment-id`) and the `production` GitHub Environment URL.

## Roll back to a previous working deployment

Fastest (no DNS change, custom domain follows automatically):

1. Dashboard: Workers & Pages → `athenaeum` → Deployments → the last
   known-good production deployment → **Rollback**, or
   `POST /accounts/{account_id}/pages/projects/athenaeum/deployments/{deployment_id}/rollback`
   with a Pages Edit token.
2. Immediately fix forward in git (`git revert` the bad commit on `main`
   and push) so source and production do not stay divergent — otherwise
   the next pipeline run redeploys the bad version.

Known-good deployments:

| Deployment ID | Created | Notes |
|---|---|---|
| `2351145e-df23-485d-9656-a081e34afc2e` | 2026-12-13 | Last pre-CI manual Wrangler deploy; first workflow deployment supersedes it |

## Known limitations

- This pipeline publishes the static Vite build only. `server.ts`
  (Express dev/API server, e.g. `/api/drive-stream/*`) is **not** part of
  the Pages deployment and will not run in production from this pipeline.
- The phone-hosted app and its separate Cloudflare Tunnel are unrelated
  to this pipeline and are not used by the production site.
- The custom domain `athenaeum.is-cool.dev` is a project-level alias of
  the production deployment. Do not delete/recreate the Pages project,
  the custom domain, or its DNS CNAME (`athenaeum.is-cool.dev →
  athenaeum-6iw.pages.dev`, TTL 300) as part of deployment work.
