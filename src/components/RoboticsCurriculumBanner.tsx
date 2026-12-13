import React, { useMemo, useState } from 'react';
import {
  Cpu,
  Layers,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  CheckCircle2,
  Wrench,
  BookOpen,
} from 'lucide-react';
import { Course, LearningPath, RoboticsCurriculumDomain } from '../types/index.ts';
import {
  ROBOTICS_CURRICULUM_DOMAINS,
  ROBOTICS_LEARNING_PATHS,
} from '../data/robotics/index.ts';

interface RoboticsCurriculumBannerProps {
  scopedCourses: Course[];
  selectedDomain: RoboticsCurriculumDomain | null;
  onSelectDomain: (domain: RoboticsCurriculumDomain | null) => void;
  completedCourseIds: string[];
  onSelectLearningPath: (path: LearningPath) => void;
}

const EXISTING_DOMAIN_MAP: Record<string, RoboticsCurriculumDomain> = {
  'ossu-cs-55-modern-robotics':
    'Domain 03 — Kinematics, Dynamics, Control & Estimation',
  'stanford-cs223a-robotics':
    'Domain 03 — Kinematics, Dynamics, Control & Estimation',
  'stanford-cs229-ml':
    'Domain 05 — Robotics AI, RL, Imitation & Foundation Models',
  'stanford-cs231n-vision':
    'Domain 05 — Robotics AI, RL, Imitation & Foundation Models',
};

export function resolveCourseRoboticsDomain(
  course: Course
): RoboticsCurriculumDomain | null {
  if (course.roboticsDomain) return course.roboticsDomain;
  if (EXISTING_DOMAIN_MAP[course.id]) return EXISTING_DOMAIN_MAP[course.id];
  if (course.id.startsWith('rh-') || course.repoSource === 'robotics-hardware') {
    return 'Domain 02 — Hardware, Electronics & Embedded Systems';
  }
  if (
    course.id.startsWith('rf-') ||
    course.repoSource === 'robotics-math-programming' ||
    course.id === 'mit-18-06-linear-algebra' ||
    course.id === 'mit-18-01-calculus' ||
    course.id === 'mit-18-02-multivariable' ||
    course.id === 'mit-6-006-algorithms' ||
    course.id === 'harvard-cs50-intro' ||
    course.id === 'berkeley-cs61a-sicp'
  ) {
    return 'Domain 01 — Mathematics & Programming Foundations';
  }
  return null;
}

export function courseMatchesRoboticsDomain(
  course: Course,
  domain: RoboticsCurriculumDomain
): boolean {
  return resolveCourseRoboticsDomain(course) === domain;
}

export const RoboticsCurriculumBanner: React.FC<RoboticsCurriculumBannerProps> = ({
  scopedCourses,
  selectedDomain,
  onSelectDomain,
  completedCourseIds,
  onSelectLearningPath,
}) => {
  const [showPaths, setShowPaths] = useState(false);

  const completedSet = useMemo(() => new Set(completedCourseIds), [completedCourseIds]);

  const domainStats = useMemo(() => {
    return ROBOTICS_CURRICULUM_DOMAINS.map((meta) => {
      const matched = scopedCourses.filter((c) => courseMatchesRoboticsDomain(c, meta.id));
      const completed = matched.filter((c) => completedSet.has(c.id)).length;
      return {
        ...meta,
        total: matched.length,
        completed,
      };
    });
  }, [scopedCourses, completedSet]);

  const overallTotal = scopedCourses.length;
  const overallDone = scopedCourses.filter((c) => completedSet.has(c.id)).length;
  const overallPct = overallTotal > 0 ? Math.round((overallDone / overallTotal) * 100) : 0;

  return (
    <section
      aria-label="Complete Robotics Engineering Curriculum Navigator"
      className="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200/85 dark:border-zinc-800/90 overflow-hidden"
    >
      {/* Top Bar */}
      <div className="px-5 sm:px-6 py-4 border-b border-zinc-200/70 dark:border-zinc-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
            <Cpu className="w-4 h-4" />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h2 className="font-display text-base sm:text-lg font-semibold tracking-tight text-zinc-950 dark:text-white leading-tight">
                Complete Robotics Engineering Curriculum
              </h2>
              <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 tabular-nums">
                · {overallTotal} resources · 5 domains · 23 projects · {ROBOTICS_LEARNING_PATHS.length} paths
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Filter by research domain or practical project builds, or launch one of the {ROBOTICS_LEARNING_PATHS.length} sequential specialization tracks.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-xs font-mono tabular-nums">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-zinc-900 dark:text-zinc-100 font-semibold">
              {overallDone}/{overallTotal}
            </span>
            <span className="text-zinc-400 dark:text-zinc-500">({overallPct}%)</span>
          </div>

          <button
            type="button"
            onClick={() => setShowPaths((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 border border-indigo-200/70 dark:border-indigo-500/30 transition-colors whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{ROBOTICS_LEARNING_PATHS.length} Robotics Paths</span>
            {showPaths ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Domain Filter Matrix */}
      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
            Browse by Robotics Domain
          </span>
          {selectedDomain && (
            <button
              type="button"
              onClick={() => onSelectDomain(null)}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Show All Domains ({overallTotal})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {domainStats.map((dom) => {
            const isSelected = selectedDomain === dom.id;
            const isProjects = dom.code === 'PRJ';
            return (
              <button
                key={dom.id}
                type="button"
                onClick={() => onSelectDomain(isSelected ? null : dom.id)}
                className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-indigo-50/75 dark:bg-indigo-500/15 border-indigo-400 dark:border-indigo-500/50'
                    : 'bg-zinc-50/50 dark:bg-zinc-900/40 border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-zinc-900/80'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        isSelected
                          ? 'text-indigo-700 dark:text-indigo-300'
                          : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {isProjects ? (
                        <Wrench className="w-3 h-3" />
                      ) : (
                        <BookOpen className="w-3 h-3" />
                      )}
                      <span>{dom.code}</span>
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {dom.completed > 0 ? `${dom.completed}/` : ''}
                      {dom.total} items
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-zinc-950 dark:text-white leading-snug">
                    {dom.shortLabel}
                  </div>
                  <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-snug">
                    {dom.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expandable 11 Sequential Robotics Learning Paths */}
        {showPaths && (
          <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                11 Sequential Robotics Engineering Learning Paths
              </span>
              <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                Click any track to open sequenced resources
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {ROBOTICS_LEARNING_PATHS.map((path, idx) => {
                const done = path.courseIds.filter((id) => completedSet.has(id)).length;
                const total = path.courseIds.length;
                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => onSelectLearningPath(path)}
                    className="group p-3 rounded-xl bg-white dark:bg-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 text-left flex items-center justify-between gap-3 transition-all"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[10.5px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                          Path {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                        <span>·</span>
                        <span>{path.level}</span>
                        <span>·</span>
                        <span>{total} resources</span>
                        {path.practicalProjectIds && path.practicalProjectIds.length > 0 && (
                          <>
                            <span>·</span>
                            <span>{path.practicalProjectIds.length} builds</span>
                          </>
                        )}
                        {done > 0 && (
                          <>
                            <span>·</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                              {done}/{total} done
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                        {path.title}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
