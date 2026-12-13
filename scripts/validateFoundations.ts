import { COURSES_DATA } from '../src/data/coursesData.ts';
import {
  ROBOTICS_FOUNDATIONS_COURSES,
  ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS,
  ROBOTICS_FOUNDATIONS_EXISTING_COURSE_IDS,
  ROBOTICS_FOUNDATIONS_HIERARCHY,
} from '../src/data/roboticsFoundationsData.ts';
import { ROBOTICS_FOUNDATIONS_PROJECTS } from '../src/data/roboticsFoundationsProjects.ts';
import {
  ROBOTICS_CURRICULUM_COURSES,
  ROBOTICS_CURRICULUM_EXISTING_IDS,
  ROBOTICS_CURRICULUM_ALL_IDS,
  ROBOTICS_PROJECTS_COURSES,
  FOUNDATION_MODELS_ROBOTICS_COURSES,
  ROBOTICS_LEARNING_PATHS,
} from '../src/data/robotics/index.ts';
import { LEARNING_PATHS_DATA } from '../src/data/learningPathsData.ts';

interface TestResult {
  name: string;
  passed: boolean;
  details: string;
}

const results: TestResult[] = [];

const normalizeUrl = (url: string): string =>
  url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');

const runTest = (name: string, fn: () => string) => {
  try {
    const details = fn();
    results.push({ name, passed: true, details });
  } catch (err) {
    results.push({
      name,
      passed: false,
      details: err instanceof Error ? err.message : String(err),
    });
  }
};

// 1. Existing catalog preserved (622 prior + 73 Robotics Foundations + 105 Complete Robotics Curriculum = 800)
runTest('Catalog integrity & preservation of all 695 prior courses + 105 robotics curriculum entries', () => {
  const expectedFoundations = 73;
  const expectedCurriculumNew = 105;
  const expectedTotal = 622 + expectedFoundations + expectedCurriculumNew;
  if (ROBOTICS_FOUNDATIONS_COURSES.length !== expectedFoundations) {
    throw new Error(
      `Expected ${expectedFoundations} Robotics Foundations entries, found ${ROBOTICS_FOUNDATIONS_COURSES.length}`
    );
  }
  if (ROBOTICS_CURRICULUM_COURSES.length !== expectedCurriculumNew) {
    throw new Error(
      `Expected ${expectedCurriculumNew} new Complete Robotics Curriculum entries, found ${ROBOTICS_CURRICULUM_COURSES.length}`
    );
  }
  if (COURSES_DATA.length !== expectedTotal) {
    throw new Error(
      `Expected total COURSES_DATA length ${expectedTotal} (695 prior + 105 new), found ${COURSES_DATA.length}`
    );
  }
  return `COURSES_DATA has ${COURSES_DATA.length} courses (695 prior preserved + 105 new Robotics Engineering Curriculum entries).`;
});

// 2. Zero duplicate IDs across entire catalog
runTest('Zero duplicate course IDs across entire catalog', () => {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const c of COURSES_DATA) {
    if (seen.has(c.id)) duplicates.push(c.id);
    seen.add(c.id);
  }
  if (duplicates.length > 0) {
    throw new Error(`Duplicate course IDs found: ${duplicates.join(', ')}`);
  }
  return `All ${COURSES_DATA.length} course IDs are unique.`;
});

// 3. Zero duplicate canonical URLs for Robotics Foundations & Complete Robotics Curriculum
runTest('Zero duplicate canonical URLs for Robotics Foundations & Complete Robotics Curriculum', () => {
  const preFoundationsCourses = COURSES_DATA.filter(
    (c) =>
      c.repoSource !== 'robotics-math-programming' &&
      c.repoSource !== 'robotics-curriculum'
  );
  const priorUrlMap = new Map<string, string>();
  for (const c of preFoundationsCourses) {
    const norm = normalizeUrl(c.sourceUrl);
    if (norm) priorUrlMap.set(norm, c.id);
  }

  const seenFoundationsUrls = new Map<string, string>();
  const collisions: string[] = [];

  for (const c of ROBOTICS_FOUNDATIONS_COURSES) {
    const norm = normalizeUrl(c.sourceUrl);
    if (priorUrlMap.has(norm)) {
      collisions.push(`${c.id} collides with existing ${priorUrlMap.get(norm)} (${c.sourceUrl})`);
    }
    if (seenFoundationsUrls.has(norm)) {
      collisions.push(`${c.id} duplicates new ${seenFoundationsUrls.get(norm)} (${c.sourceUrl})`);
    }
    seenFoundationsUrls.set(norm, c.id);
    priorUrlMap.set(norm, c.id);
  }

  const seenCurriculumUrls = new Map<string, string>();
  for (const c of ROBOTICS_CURRICULUM_COURSES) {
    const norm = normalizeUrl(c.sourceUrl);
    if (priorUrlMap.has(norm)) {
      collisions.push(`${c.id} collides with existing ${priorUrlMap.get(norm)} (${c.sourceUrl})`);
    }
    if (seenCurriculumUrls.has(norm)) {
      collisions.push(`${c.id} duplicates robotics curriculum ${seenCurriculumUrls.get(norm)} (${c.sourceUrl})`);
    }
    seenCurriculumUrls.set(norm, c.id);
  }

  if (collisions.length > 0) {
    throw new Error(`Canonical URL duplicates detected:\n${collisions.join('\n')}`);
  }
  return `All ${ROBOTICS_FOUNDATIONS_COURSES.length} Robotics Foundations URLs and all ${ROBOTICS_CURRICULUM_COURSES.length} Complete Robotics Curriculum URLs are unique with zero collisions.`;
});

// 4. All 77 Robotics Foundations + 151 Complete Robotics Curriculum collection IDs resolve
runTest('Complete collection ID coverage (77 Foundations + 151 Complete Robotics Curriculum)', () => {
  if (ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS.length !== 77) {
    throw new Error(
      `Expected 77 canonical IDs in ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS, got ${ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS.length}`
    );
  }
  const byId = new Map(COURSES_DATA.map((c) => [c.id, c]));
  const missingFoundations = ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS.filter((id) => !byId.has(id));
  if (missingFoundations.length > 0) {
    throw new Error(`Missing Foundations collection IDs: ${missingFoundations.join(', ')}`);
  }
  const existingFoundationsMissing = ROBOTICS_FOUNDATIONS_EXISTING_COURSE_IDS.filter((id) => !byId.has(id));
  if (existingFoundationsMissing.length > 0) {
    throw new Error(`Pre-existing Foundations linked IDs missing: ${existingFoundationsMissing.join(', ')}`);
  }
  const missingCurriculum = ROBOTICS_CURRICULUM_ALL_IDS.filter((id) => !byId.has(id));
  if (missingCurriculum.length > 0) {
    throw new Error(`Missing Complete Robotics Curriculum IDs: ${missingCurriculum.join(', ')}`);
  }
  const missingCrossLinked = ROBOTICS_CURRICULUM_EXISTING_IDS.filter((id) => !byId.has(id));
  if (missingCrossLinked.length > 0) {
    throw new Error(`Missing cross-linked Robotics Curriculum IDs: ${missingCrossLinked.join(', ')}`);
  }
  return `All 77 Foundations IDs and all ${ROBOTICS_CURRICULUM_ALL_IDS.length} Complete Robotics Curriculum IDs (${ROBOTICS_CURRICULUM_COURSES.length} new + ${ROBOTICS_CURRICULUM_EXISTING_IDS.length} cross-linked) resolve in COURSES_DATA.`;
});

// 5. Required fields, unique module IDs, and valid HTTP(S) URLs on all 800 courses
runTest('All 800 courses pass required fields, module ID uniqueness, and URL validation', () => {
  const issues: string[] = [];
  for (const c of COURSES_DATA) {
    if (!c.id || !c.id.trim()) issues.push(`Missing id on ${c.title}`);
    if (!c.title || !c.title.trim()) issues.push(`Missing title on ${c.id}`);
    if (!c.description || !c.description.trim()) issues.push(`Missing description on ${c.id}`);
    if (!c.category) issues.push(`Missing category on ${c.id}`);
    if (!c.difficulty) issues.push(`Missing difficulty on ${c.id}`);
    try {
      const parsed = new URL(c.sourceUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        issues.push(`Invalid URL protocol on ${c.id}: ${c.sourceUrl}`);
      }
    } catch {
      issues.push(`Malformed URL on ${c.id}: ${c.sourceUrl}`);
    }
    const modIds = new Set<number>();
    for (const m of c.modules) {
      if (modIds.has(m.id)) {
        issues.push(`Duplicate module id ${m.id} inside ${c.id}`);
      }
      modIds.add(m.id);
    }
  }
  if (issues.length > 0) {
    throw new Error(`Course validation errors:\n${issues.slice(0, 15).join('\n')}`);
  }
  return `All ${COURSES_DATA.length} courses pass title, description, category, difficulty, unique module ID, and URL format checks.`;
});

// 6. Complete structured metadata on all 73 Robotics Foundations entries
runTest('Complete structured metadata on all 73 Robotics Foundations entries', () => {
  const issues: string[] = [];
  for (const c of ROBOTICS_FOUNDATIONS_COURSES) {
    if (!c.subcategory) issues.push(`${c.id}: missing subcategory`);
    if (!c.subject) issues.push(`${c.id}: missing subject`);
    if (!c.resourceType) issues.push(`${c.id}: missing resourceType`);
    if (!c.provider) issues.push(`${c.id}: missing provider`);
    if (!c.freeStatus) issues.push(`${c.id}: missing freeStatus`);
    if (!c.verificationStatus) issues.push(`${c.id}: missing verificationStatus`);
    if (!c.lastVerified) issues.push(`${c.id}: missing lastVerified`);
    if (!c.roboticsRelevance) issues.push(`${c.id}: missing roboticsRelevance`);
    if (typeof c.learningOrder !== 'number') issues.push(`${c.id}: missing learningOrder`);
    if (!c.topicsCovered || c.topicsCovered.length === 0) issues.push(`${c.id}: missing topicsCovered`);
    if (!c.tags || c.tags.length === 0) issues.push(`${c.id}: missing tags`);
    if (!c.estimatedDuration) issues.push(`${c.id}: missing estimatedDuration`);
    if (typeof c.exercisesAvailable !== 'boolean') issues.push(`${c.id}: missing exercisesAvailable`);
    if (typeof c.projectsAvailable !== 'boolean') issues.push(`${c.id}: missing projectsAvailable`);
  }
  if (issues.length > 0) {
    throw new Error(`Metadata issues:\n${issues.slice(0, 15).join('\n')}`);
  }
  return `All 73 Robotics Foundations entries include complete §6 metadata.`;
});

// 7. Complete structured metadata on all 105 Complete Robotics Engineering Curriculum entries
runTest('Complete structured metadata on all 105 Complete Robotics Curriculum entries', () => {
  const issues: string[] = [];
  for (const c of ROBOTICS_CURRICULUM_COURSES) {
    if (c.repoSource !== 'robotics-curriculum') issues.push(`${c.id}: repoSource must be robotics-curriculum`);
    if (!c.roboticsDomain) issues.push(`${c.id}: missing roboticsDomain`);
    if (!c.hardwareRequirementLevel) issues.push(`${c.id}: missing hardwareRequirementLevel`);
    if (!c.resourceType) issues.push(`${c.id}: missing resourceType`);
    if (!c.freeStatus) issues.push(`${c.id}: missing freeStatus`);
    if (!c.verificationStatus) issues.push(`${c.id}: missing verificationStatus`);
    if (!c.lastVerified) issues.push(`${c.id}: missing lastVerified`);
    if (!c.roboticsRelevance) issues.push(`${c.id}: missing roboticsRelevance`);
    if (!c.topicsCovered || c.topicsCovered.length === 0) issues.push(`${c.id}: missing topicsCovered`);
    if (!c.tags || c.tags.length === 0) issues.push(`${c.id}: missing tags`);
    if (!c.modules || c.modules.length === 0) issues.push(`${c.id}: missing syllabus modules`);
    if (!c.learningOutcomes || c.learningOutcomes.length === 0) issues.push(`${c.id}: missing learningOutcomes`);
  }
  if (issues.length > 0) {
    throw new Error(`Robotics Curriculum metadata issues:\n${issues.slice(0, 15).join('\n')}`);
  }
  return `All ${ROBOTICS_CURRICULUM_COURSES.length} Complete Robotics Curriculum entries include domain, hardware level, access classification, verification, relevance, modules, and outcomes.`;
});

// 8. Honest Free-Access & Verification guardrails
runTest('Free-access & verification guardrails (MATLAB, WAF-blocked URLs & Foundation Models)', () => {
  const matlab = ROBOTICS_FOUNDATIONS_COURSES.find((c) => c.id === 'rf-math-13-matlab-ode-docs');
  if (!matlab) throw new Error('MATLAB ODE docs entry not found');
  if (matlab.freeStatus === 'Completely free') {
    throw new Error('MATLAB ODE docs must not be labeled Completely free');
  }
  if (matlab.verificationStatus !== 'Unverified') {
    throw new Error('MATLAB ODE docs (HTTP 403) must have verificationStatus === Unverified');
  }

  const expectedUnverifiedIds = [
    'rf-math-13-matlab-ode-docs',
    'rf-prog-10-opencv',
    'rf-prog-13-cppreference',
    'rf-prog-14-isocpp-get-started',
    'rf-prog-28-linux-journey',
  ];
  const actualUnverified = ROBOTICS_FOUNDATIONS_COURSES.filter(
    (c) => c.verificationStatus === 'Unverified'
  ).map((c) => c.id);

  for (const id of expectedUnverifiedIds) {
    if (!actualUnverified.includes(id)) {
      throw new Error(`Expected ${id} to be marked Unverified`);
    }
  }
  if (actualUnverified.length !== expectedUnverifiedIds.length) {
    throw new Error(
      `Expected ${expectedUnverifiedIds.length} Unverified entries, found ${actualUnverified.length}: ${actualUnverified.join(', ')}`
    );
  }

  const mitYt = ROBOTICS_FOUNDATIONS_COURSES.find((c) => c.id === 'rf-yt-02-mit-ocw');
  if (!mitYt || mitYt.sourceUrl !== 'https://www.youtube.com/@mitocw') {
    throw new Error('MIT OCW YouTube handle must be resolved to working https://www.youtube.com/@mitocw');
  }

  // Verify all 10 Foundation / World Models have explicit access/weights/license matrices
  if (FOUNDATION_MODELS_ROBOTICS_COURSES.length !== 10) {
    throw new Error(`Expected 10 foundation/world models, found ${FOUNDATION_MODELS_ROBOTICS_COURSES.length}`);
  }
  for (const fm of FOUNDATION_MODELS_ROBOTICS_COURSES) {
    if (!fm.foundationModelProfile) {
      throw new Error(`${fm.id}: missing foundationModelProfile`);
    }
    const p = fm.foundationModelProfile;
    if (
      !p.paperAvailability ||
      !p.sourceCodeAvailability ||
      !p.weightAvailability ||
      !p.datasetAvailability ||
      !p.gpuRequirements ||
      !p.commercialUsePermissions
    ) {
      throw new Error(`${fm.id}: incomplete foundationModelProfile fields`);
    }
  }

  return `Guardrails verified: MATLAB, 5 HTTP-403 sites, MIT OCW YouTube handle, and all 10 Foundation/World Model access/license matrices.`;
});

// 9. All 23 Robotics Foundations Practical Projects validated
runTest('All 23 Foundations Practical Projects (13 Math + 10 Programming) have valid schema & course links', () => {
  if (ROBOTICS_FOUNDATIONS_PROJECTS.length !== 23) {
    throw new Error(`Expected 23 foundations projects, found ${ROBOTICS_FOUNDATIONS_PROJECTS.length}`);
  }
  const mathCount = ROBOTICS_FOUNDATIONS_PROJECTS.filter((p) => p.track === 'Mathematics Projects').length;
  const progCount = ROBOTICS_FOUNDATIONS_PROJECTS.filter((p) => p.track === 'Programming Projects').length;
  if (mathCount !== 13 || progCount !== 10) {
    throw new Error(`Expected 13 Math + 10 Programming projects, found ${mathCount} Math + ${progCount} Programming`);
  }

  const courseIds = new Set(COURSES_DATA.map((c) => c.id));
  const issues: string[] = [];
  for (const p of ROBOTICS_FOUNDATIONS_PROJECTS) {
    if (!p.title || !p.description || !p.implementationLanguage) {
      issues.push(`${p.id}: missing core text field`);
    }
    if (!p.requiredSkills.length || !p.completionCriteria.length || !p.suggestedLibraries.length) {
      issues.push(`${p.id}: missing skills/libraries/criteria`);
    }
    if (!p.relatedCourseIds.length) {
      issues.push(`${p.id}: no relatedCourseIds`);
    }
    for (const cid of p.relatedCourseIds) {
      if (!courseIds.has(cid)) {
        issues.push(`${p.id}: broken relatedCourseId '${cid}'`);
      }
    }
  }
  if (issues.length > 0) {
    throw new Error(`Project validation errors:\n${issues.join('\n')}`);
  }
  return `All 23 Foundations practical projects pass schema and course-reference checks.`;
});

// 10. All 23 Complete Robotics Practical Projects (6 Flagship + 17 Additional) validated
runTest('All 23 Practical Robotics Projects (6 Flagship + 17 Specialist) pass full blueprint checks', () => {
  if (ROBOTICS_PROJECTS_COURSES.length !== 23) {
    throw new Error(`Expected 23 Practical Robotics Projects, found ${ROBOTICS_PROJECTS_COURSES.length}`);
  }
  const flagshipCount = ROBOTICS_PROJECTS_COURSES.filter(
    (p) => p.roboticsProjectProfile?.isFlagship
  ).length;
  if (flagshipCount !== 6) {
    throw new Error(`Expected 6 Flagship Projects, found ${flagshipCount}`);
  }

  const issues: string[] = [];
  const seenNumbers = new Set<number>();
  for (const proj of ROBOTICS_PROJECTS_COURSES) {
    const prof = proj.roboticsProjectProfile;
    if (!prof) {
      issues.push(`${proj.id}: missing roboticsProjectProfile`);
      continue;
    }
    if (seenNumbers.has(prof.projectNumber)) {
      issues.push(`${proj.id}: duplicate projectNumber ${prof.projectNumber}`);
    }
    seenNumbers.add(prof.projectNumber);
    if (!prof.estimatedCostNote) issues.push(`${proj.id}: missing estimatedCostNote`);
    if (!prof.bom.length) issues.push(`${proj.id}: empty BOM`);
    if (!prof.buildSteps.length) issues.push(`${proj.id}: empty buildSteps`);
    if (!prof.safetyValidation.length) issues.push(`${proj.id}: empty safetyValidation`);
    if (!prof.troubleshootingTips.length) issues.push(`${proj.id}: empty troubleshootingTips`);
    if (!prof.skills.length) issues.push(`${proj.id}: empty skills`);
  }

  if (issues.length > 0) {
    throw new Error(`Practical Robotics Project errors:\n${issues.join('\n')}`);
  }
  return `All 23 Practical Robotics Projects (6 Flagship including SO-101 + 17 Specialist) pass BOM, safety, troubleshooting, cost-note, and numbering checks.`;
});

// 11. All 34 Learning Paths (including 11 new Complete Robotics Curriculum paths) resolve valid course IDs
runTest('All 34 Learning Paths, stages, and practicalProjectIds resolve valid course references', () => {
  const courseIds = new Set(COURSES_DATA.map((c) => c.id));
  const issues: string[] = [];

  if (ROBOTICS_LEARNING_PATHS.length !== 11) {
    issues.push(`Expected 11 new Robotics Learning Paths, found ${ROBOTICS_LEARNING_PATHS.length}`);
  }

  const requiredFoundationsPaths = [
    { id: 'robotics-foundations-math-first', stages: 7 },
    { id: 'robotics-foundations-programming-first', stages: 6 },
    { id: 'robotics-foundations-integrated', stages: 13 },
  ];

  for (const req of requiredFoundationsPaths) {
    const found = LEARNING_PATHS_DATA.find((p) => p.id === req.id);
    if (!found) {
      issues.push(`Missing required learning path: ${req.id}`);
    } else if (!found.stages || found.stages.length !== req.stages) {
      issues.push(
        `Learning path ${req.id} expected ${req.stages} stages, got ${found.stages?.length ?? 0}`
      );
    }
  }

  const seenPathIds = new Set<string>();
  for (const path of LEARNING_PATHS_DATA) {
    if (seenPathIds.has(path.id)) {
      issues.push(`Duplicate learning path ID: ${path.id}`);
    }
    seenPathIds.add(path.id);

    for (const cid of path.courseIds) {
      if (!courseIds.has(cid)) {
        issues.push(`Path ${path.id}: broken courseId '${cid}'`);
      }
    }
    if (path.stages) {
      for (const st of path.stages) {
        for (const cid of st.courseIds) {
          if (!courseIds.has(cid)) {
            issues.push(`Path ${path.id} stage ${st.stageNumber}: broken courseId '${cid}'`);
          }
        }
      }
    }
    if (path.practicalProjectIds) {
      for (const pid of path.practicalProjectIds) {
        if (!courseIds.has(pid)) {
          issues.push(`Path ${path.id}: broken practicalProjectId '${pid}'`);
        }
      }
    }
  }

  if (issues.length > 0) {
    throw new Error(`Learning path errors:\n${issues.join('\n')}`);
  }
  return `All ${LEARNING_PATHS_DATA.length} learning paths (including 11 sequential Complete Robotics Engineering paths + 3 Foundations paths) resolve cleanly.`;
});

// 12. Hierarchy coverage check (every subject in ROBOTICS_FOUNDATIONS_HIERARCHY has >= 1 course)
runTest('All Robotics Foundations hierarchy sections & subjects are populated', () => {
  const byId = new Map(COURSES_DATA.map((c) => [c.id, c]));
  const collectionCourses = ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS.map((id) => byId.get(id)!);
  const emptySubjects: string[] = [];

  for (const node of ROBOTICS_FOUNDATIONS_HIERARCHY) {
    for (const subject of node.subjects) {
      const count = collectionCourses.filter(
        (c) =>
          c.subject === subject ||
          c.subcategory === subject ||
          c.secondarySubjects?.includes(subject) ||
          c.subtopic === subject
      ).length;
      if (count === 0) {
        emptySubjects.push(subject);
      }
    }
  }
  if (emptySubjects.length > 0) {
    throw new Error(`Empty hierarchy subjects: ${emptySubjects.join(', ')}`);
  }
  return `All 4 hierarchy sections and 11 core subjects have populated resources.`;
});

const passed = results.filter((r) => r.passed).length;
const failed = results.filter((r) => !r.passed).length;

console.log('\n=== Corsoe Robotics Engineering Curriculum QA Validation Suite ===');
for (const r of results) {
  console.log(`${r.passed ? '[PASS]' : '[FAIL]'} ${r.name}`);
  console.log(`       ${r.details}`);
}
console.log(`\nSummary: ${passed} passed, ${failed} failed out of ${results.length} tests.\n`);

if (failed > 0) {
  process.exit(1);
}

