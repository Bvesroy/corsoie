import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Code2,
  ArrowRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { Course, LearningPath } from '../types/index.ts';
import {
  ROBOTICS_FOUNDATIONS_HIERARCHY,
  ROBOTICS_FOUNDATIONS_EXISTING_SUBJECT_MAP,
  ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS,
} from '../data/roboticsFoundationsData.ts';
import { ROBOTICS_FOUNDATIONS_PROJECTS } from '../data/roboticsFoundationsProjects.ts';
import { LEARNING_PATHS_DATA } from '../data/learningPathsData.ts';

interface RoboticsFoundationsBannerProps {
  allCourses: Course[];
  selectedSubject: string | null;
  onSelectSubject: (subject: string | null) => void;
  completedCourseIds: string[];
  onSelectLearningPath: (path: LearningPath) => void;
  onSelectCourse: (course: Course) => void;
}

const FOUNDATION_PATH_IDS = [
  'robotics-foundations-math-first',
  'robotics-foundations-programming-first',
  'robotics-foundations-integrated',
];

export const courseMatchesFoundationSubject = (
  course: Course,
  subjectFilter: string
): boolean => {
  const existingMeta = ROBOTICS_FOUNDATIONS_EXISTING_SUBJECT_MAP[course.id];
  const subcategory = course.subcategory || existingMeta?.subcategory;
  const primarySubject = course.subject || existingMeta?.subject;
  const secondarySubjects = [
    ...(course.secondarySubjects || []),
    ...(existingMeta?.secondarySubjects || []),
  ];

  return (
    subcategory === subjectFilter ||
    primarySubject === subjectFilter ||
    secondarySubjects.includes(subjectFilter)
  );
};

export const RoboticsFoundationsBanner: React.FC<RoboticsFoundationsBannerProps> = ({
  allCourses,
  selectedSubject,
  onSelectSubject,
  completedCourseIds,
  onSelectLearningPath,
  onSelectCourse,
}) => {
  const [showProjects, setShowProjects] = useState(false);
  const [projectTrackFilter, setProjectTrackFilter] = useState<
    'all' | 'Mathematics Projects' | 'Programming Projects'
  >('all');
  const [expandedProjectIds, setExpandedProjectIds] = useState<string[]>([]);

  const collectionCourses = useMemo(() => {
    const idSet = new Set(ROBOTICS_FOUNDATIONS_COLLECTION_COURSE_IDS);
    return allCourses.filter((c) => idSet.has(c.id));
  }, [allCourses]);

  const completedCount = useMemo(() => {
    const doneSet = new Set(completedCourseIds);
    return collectionCourses.filter((c) => doneSet.has(c.id)).length;
  }, [collectionCourses, completedCourseIds]);

  const progressPct =
    collectionCourses.length > 0
      ? Math.round((completedCount / collectionCourses.length) * 100)
      : 0;

  const foundationPaths = useMemo(
    () =>
      FOUNDATION_PATH_IDS.map((id) =>
        LEARNING_PATHS_DATA.find((p) => p.id === id)
      ).filter(Boolean) as LearningPath[],
    []
  );

  const visibleProjects = useMemo(() => {
    if (projectTrackFilter === 'all') return ROBOTICS_FOUNDATIONS_PROJECTS;
    return ROBOTICS_FOUNDATIONS_PROJECTS.filter(
      (p) => p.track === projectTrackFilter
    );
  }, [projectTrackFilter]);

  const countForFilter = (label: string) =>
    collectionCourses.filter((c) => courseMatchesFoundationSubject(c, label)).length;

  const toggleProject = (id: string) => {
    setExpandedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      aria-label="Robotics Mathematics and Programming Foundations Navigator"
      className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/85 rounded-2xl p-5 sm:p-6 space-y-6"
    >
      {/* Top Row: Collection Progress & Overview Metrics */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-zinc-200/75 dark:border-zinc-800/80">
        <div className="space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-indigo-600 dark:text-indigo-400 font-semibold">
            Robotics Engineering · Mathematics & Programming Foundations
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
            Browse all {collectionCourses.length} deduplicated canonical resources by subject hierarchy, launch one of three structured learning paths, or work through 23 hands-on mathematics and programming projects.
          </p>
        </div>

        <div className="w-full lg:w-64 shrink-0 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Collection Progress</span>
            </span>
            <span className="font-mono text-zinc-950 dark:text-white font-semibold tabular-nums">
              {completedCount}/{collectionCourses.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Hierarchy Navigator */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
            Curriculum Hierarchy
          </span>
          {selectedSubject && (
            <button
              type="button"
              onClick={() => onSelectSubject(null)}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
            >
              Show all {collectionCourses.length} resources
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {/* Top-level Category Row */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectSubject(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedSubject === null
                  ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950'
                  : 'bg-zinc-100/80 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
              }`}
            >
              All Foundations{' '}
              <span className="font-mono opacity-75 ml-1 tabular-nums">
                {collectionCourses.length}
              </span>
            </button>

            {ROBOTICS_FOUNDATIONS_HIERARCHY.map((node) => {
              const isSelected = selectedSubject === node.subcategory;
              const cnt = countForFilter(node.subcategory);
              return (
                <button
                  key={node.subcategory}
                  type="button"
                  onClick={() =>
                    onSelectSubject(isSelected ? null : node.subcategory)
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-100/80 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800'
                  }`}
                >
                  {node.subcategory}{' '}
                  <span className="font-mono opacity-75 ml-1 tabular-nums">
                    {cnt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 11 Subject Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {ROBOTICS_FOUNDATIONS_HIERARCHY.slice(0, 2).flatMap((node) =>
              node.subjects.map((subject) => {
                const isSelected = selectedSubject === subject;
                const cnt = countForFilter(subject);
                return (
                  <button
                    key={subject}
                    type="button"
                    onClick={() =>
                      onSelectSubject(isSelected ? null : subject)
                    }
                    className={`px-2.5 py-1 rounded-md border text-xs transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 dark:border-indigo-500/50 text-indigo-800 dark:text-indigo-200 font-semibold'
                        : 'bg-white dark:bg-zinc-950/60 border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    <span>{subject}</span>
                    <span className="font-mono text-[10.5px] opacity-70 ml-1.5 tabular-nums">
                      {cnt}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Three Structured Learning Paths */}
      <div className="space-y-2.5 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
          <Layers className="w-3.5 h-3.5" />
          <span>Structured Learning Paths (3)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {foundationPaths.map((path, idx) => {
            const doneInPath = path.courseIds.filter((id) =>
              completedCourseIds.includes(id)
            ).length;
            const totalInPath = path.courseIds.length;
            const pct =
              totalInPath > 0 ? Math.round((doneInPath / totalInPath) * 100) : 0;

            return (
              <button
                key={path.id}
                type="button"
                onClick={() => onSelectLearningPath(path)}
                className="group text-left p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:bg-white dark:hover:bg-zinc-900/80 transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-indigo-600 dark:text-indigo-400">
                    <span>
                      PATH 0{idx + 1} · {path.stages?.length || 0} STAGES
                    </span>
                    <span className="tabular-nums text-zinc-500 dark:text-zinc-400">
                      {doneInPath}/{totalInPath}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {path.title.replace('Robotics Foundations — ', '')}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="h-1 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 dark:bg-indigo-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums">
                      {totalInPath} resources
                    </span>
                    <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                      <span>Open Path</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable 23 Practical Projects Section */}
      <div className="pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80 space-y-3">
        <button
          type="button"
          onClick={() => setShowProjects((v) => !v)}
          className="w-full flex items-center justify-between gap-3 text-left group"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div className="min-w-0">
              <span className="text-xs font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                Practical Mathematics & Programming Projects ({ROBOTICS_FOUNDATIONS_PROJECTS.length})
              </span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">
                13 Mathematics implementation projects + 10 Robotics software & tooling projects with acceptance criteria
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 shrink-0 whitespace-nowrap">
            <span>{showProjects ? 'Hide Projects' : 'Browse Projects'}</span>
            {showProjects ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        {showProjects && (
          <div className="space-y-3 pt-1 animate-slide-down">
            {/* Project Track Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `All Projects (${ROBOTICS_FOUNDATIONS_PROJECTS.length})` },
                  {
                    id: 'Mathematics Projects',
                    label: `Mathematics (${
                      ROBOTICS_FOUNDATIONS_PROJECTS.filter((p) => p.track === 'Mathematics Projects').length
                    })`,
                  },
                  {
                    id: 'Programming Projects',
                    label: `Programming (${
                      ROBOTICS_FOUNDATIONS_PROJECTS.filter((p) => p.track === 'Programming Projects').length
                    })`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setProjectTrackFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    projectTrackFilter === tab.id
                      ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Projects List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {visibleProjects.map((proj) => {
                const isExpanded = expandedProjectIds.includes(proj.id);
                const linkedCourses = proj.relatedCourseIds
                  .map((id) => allCourses.find((c) => c.id === id))
                  .filter(Boolean) as Course[];

                return (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-900/35 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleProject(proj.id)}
                      className="w-full p-3.5 text-left flex items-start justify-between gap-2.5 hover:bg-zinc-100/60 dark:hover:bg-zinc-900/70 transition-colors"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-1.5 text-[10.5px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            Project #{proj.number}
                          </span>
                          <span>·</span>
                          <span>{proj.track}</span>
                          <span>·</span>
                          <span>{proj.difficulty}</span>
                        </div>
                        <h4 className="text-xs font-semibold text-zinc-950 dark:text-white leading-snug">
                          {proj.title}
                        </h4>
                        <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                          {proj.description}
                        </p>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-3.5 pb-3.5 pt-2.5 border-t border-zinc-200/70 dark:border-zinc-800/80 space-y-2.5 text-xs bg-white dark:bg-[#111114]">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                          <span>Language: {proj.implementationLanguage}</span>
                          <span>·</span>
                          <span>Libraries: {proj.suggestedLibraries.join(', ')}</span>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-0.5">
                            Required Skills & Prerequisites
                          </span>
                          <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            {proj.requiredSkills.join(' · ')}
                            {proj.prerequisiteCourses.length > 0 &&
                              ` — Prereqs: ${proj.prerequisiteCourses.join(', ')}`}
                          </p>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-0.5">
                            Completion Criteria
                          </span>
                          <ul className="space-y-0.5 text-[11.5px] text-emerald-800 dark:text-emerald-300 leading-snug">
                            {proj.completionCriteria.map((criterion, idx) => (
                              <li key={idx}>· {criterion}</li>
                            ))}
                          </ul>
                        </div>

                        {linkedCourses.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                              Related Courses in Catalog
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {linkedCourses.map((c) => (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => onSelectCourse(c)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                                >
                                  <BookOpen className="w-3 h-3 shrink-0" />
                                  <span className="truncate max-w-44">{c.title}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {proj.relatedResources.length > 0 && (
                          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5">
                            {proj.relatedResources.map((link, idx) => (
                              <a
                                key={idx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                              >
                                <span>{link.title}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
