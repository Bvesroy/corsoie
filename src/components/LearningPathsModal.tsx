import React, { useEffect, useState } from 'react';
import { X, Layers, Clock, ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { LearningPath, Course } from '../types/index.ts';
import { LEARNING_PATHS_DATA } from '../data/learningPathsData.ts';
import { COURSES_DATA } from '../data/coursesData.ts';

interface LearningPathsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPath: (path: LearningPath) => void;
  completedCourseIds?: string[];
}

export const LearningPathsModal: React.FC<LearningPathsModalProps> = ({
  isOpen,
  onClose,
  onSelectPath,
  completedCourseIds = [],
}) => {
  const [expandedStagesPathId, setExpandedStagesPathId] = useState<string | null>(null);
  const [pathFilter, setPathFilter] = useState<'all' | 'robotics'>('all');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const roboticsPaths = LEARNING_PATHS_DATA.filter(
    (p) =>
      p.domainGroup === 'Robotics Engineering' ||
      p.id.startsWith('robotics-')
  );
  const visiblePaths = pathFilter === 'robotics' ? roboticsPaths : LEARNING_PATHS_DATA;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-zinc-950/55 backdrop-blur-xs animate-fade-in"
        aria-hidden="true"
      />

      <div className="min-h-full flex items-center justify-center p-4">
        <div className="relative w-full max-w-3xl bg-white dark:bg-[#111114] rounded-2xl shadow-2xl border border-zinc-200/90 dark:border-zinc-800 overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-200/75 dark:border-zinc-800/80 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white leading-tight">
                    Curated Academic Learning Paths
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Sequential university lecture, hardware, simulation, and robotics AI tracks
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filter Toggle */}
            <div className="inline-flex items-center bg-zinc-100/80 dark:bg-zinc-900 p-0.5 rounded-lg border border-zinc-200/70 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setPathFilter('all')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all whitespace-nowrap tabular-nums ${
                  pathFilter === 'all'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-2xs'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                All Paths ({LEARNING_PATHS_DATA.length})
              </button>
              <button
                type="button"
                onClick={() => setPathFilter('robotics')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all whitespace-nowrap tabular-nums ${
                  pathFilter === 'robotics'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-2xs'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                Robotics Engineering ({roboticsPaths.length})
              </button>
            </div>
          </div>

          {/* Tracks List */}
          <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {visiblePaths.map((path) => {
              const matchedCourses = path.courseIds
                .map((id) => COURSES_DATA.find((c) => c.id === id))
                .filter(Boolean) as Course[];
              const completedInPath = matchedCourses.filter((c) =>
                completedCourseIds.includes(c.id)
              ).length;
              const progressPct =
                matchedCourses.length > 0
                  ? Math.round((completedInPath / matchedCourses.length) * 100)
                  : 0;
              const hasStages = Boolean(path.stages && path.stages.length > 0);
              const isStagesExpanded = expandedStagesPathId === path.id;

              return (
                <div
                  key={path.id}
                  className="p-5 border border-zinc-200/85 dark:border-zinc-800 rounded-2xl hover:border-zinc-300 dark:hover:border-zinc-700 transition-all bg-zinc-50/40 dark:bg-zinc-900/40 group space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                        <span className="uppercase tracking-wider font-semibold text-indigo-600 dark:text-indigo-400">
                          {path.level}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {typeof path.totalHours === 'number' ? `${path.totalHours} Hours` : 'Self-paced'}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span>{matchedCourses.length} Resources</span>
                        {hasStages && (
                          <>
                            <span className="text-zinc-300 dark:text-zinc-700">·</span>
                            <span>{path.stages!.length} Stages</span>
                          </>
                        )}
                        {path.practicalProjectIds && path.practicalProjectIds.length > 0 && (
                          <>
                            <span className="text-zinc-300 dark:text-zinc-700">·</span>
                            <span>
                              {path.practicalProjectIds.length}{' '}
                              {path.practicalProjectIds.length === 1 ? 'Project' : 'Projects'}
                            </span>
                          </>
                        )}
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                          {completedInPath}/{matchedCourses.length} Done ({progressPct}%)
                        </span>
                      </div>
                      <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {path.title}
                      </h4>
                    </div>

                    <button
                      onClick={() => {
                        onSelectPath(path);
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-zinc-950 dark:bg-white hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-950 dark:hover:text-white text-xs font-semibold rounded-xl transition-colors shrink-0 whitespace-nowrap"
                    >
                      <span>Explore Track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Live Path Progress Bar */}
                  <div className="h-1 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <p className="text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {path.description}
                  </p>

                  {path.prerequisites && path.prerequisites.length > 0 && (
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mr-1.5">
                        Prerequisites:
                      </span>
                      <span className="text-zinc-700 dark:text-zinc-300">
                        {path.prerequisites.join(' · ')}
                      </span>
                    </div>
                  )}

                  {/* Sequence Strip */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500 block">
                      Sequence
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {matchedCourses.map((c, idx) => {
                        const isDone = completedCourseIds.includes(c.id);
                        return (
                          <div
                            key={c.id}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs ${
                              isDone
                                ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30'
                                : 'bg-white dark:bg-[#111114] border-zinc-200/80 dark:border-zinc-800'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold tabular-nums">
                                {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                              </span>
                            )}
                            <span className="font-mono text-[11px] text-zinc-950 dark:text-zinc-100 font-semibold">
                              {c.code}
                            </span>
                            <span className="text-zinc-500 dark:text-zinc-400 hidden md:inline truncate max-w-40">
                              {c.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Expandable Stages Breakdown */}
                  {hasStages && (
                    <div className="border-t border-zinc-200/70 dark:border-zinc-800/80 pt-3 space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedStagesPathId(isStagesExpanded ? null : path.id)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
                      >
                        {isStagesExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isStagesExpanded
                            ? `Hide ${path.stages!.length}-stage milestones & outcomes`
                            : `View ${path.stages!.length}-stage progression, milestones & outcomes`}
                        </span>
                      </button>

                      {isStagesExpanded && (
                        <div className="space-y-3">
                          <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800 rounded-xl bg-white dark:bg-[#111114] overflow-hidden">
                            {path.stages!.map((stage) => (
                              <div key={stage.stageNumber} className="p-3.5 space-y-1.5 text-xs">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                                    Stage {stage.stageNumber < 10 ? `0${stage.stageNumber}` : stage.stageNumber}. {stage.title}
                                  </span>
                                  <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 shrink-0 tabular-nums">
                                    {stage.courseIds.length} {stage.courseIds.length === 1 ? 'resource' : 'resources'}
                                  </span>
                                </div>
                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                  {stage.focus}
                                </p>
                                <p className="text-zinc-700 dark:text-zinc-300">
                                  <span className="font-semibold">Milestone:</span> {stage.milestone}
                                </p>
                                <p className="text-zinc-500 dark:text-zinc-400">
                                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">Outcome:</span> {stage.outcome}
                                </p>
                              </div>
                            ))}
                          </div>

                          {path.expectedOutcomes && path.expectedOutcomes.length > 0 && (
                            <div className="p-3.5 rounded-xl bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800 space-y-1.5 text-xs">
                              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                                Expected Engineering Outcomes
                              </span>
                              <ul className="space-y-1 text-zinc-600 dark:text-zinc-300">
                                {path.expectedOutcomes.map((out, i) => (
                                  <li key={i}>· {out}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {path.capstone && (
                            <div className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/25 space-y-1 text-xs">
                              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                                Path Capstone Deliverable
                              </span>
                              <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
                                {path.capstone}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Highlights */}
                  <div className="border-t border-zinc-200/70 dark:border-zinc-800/80 pt-3">
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {path.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
