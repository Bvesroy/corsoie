import React, { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Search,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Download,
  AlertTriangle,
  BookOpen,
  RotateCcw,
  CheckSquare,
  Wrench,
  ShieldAlert,
} from 'lucide-react';
import { getRoadmapStats } from '../data/roadmapsRegistry.ts';
import {
  RoadmapDefinition,
  RoadmapId,
  RoadmapDifficulty,
  RoadmapAccessStatus,
  RoadmapResourceKind,
  RoadmapSubtopic,
  RoadmapResource,
} from '../types/roadmap.ts';
import { Course, Difficulty } from '../types/index.ts';

interface RoboticsRoadmapViewProps {
  roadmap: RoadmapDefinition;
  allRoadmaps: RoadmapDefinition[];
  onSelectRoadmap: (id: RoadmapId) => void;
  progressByRoadmap: Record<RoadmapId, string[]>;
  completedSubtopicIds: string[];
  onToggleSubtopicComplete: (subtopicId: string) => void;
  onSetMultipleSubtopicsComplete: (subtopicIds: string[], completed: boolean) => void;
  onResetRoadmapProgress: () => void;
  allCourses: Course[];
  onOpenCorsoeCourse: (course: Course) => void;
}

type WorkspaceTab = 'explorer' | 'progressive' | 'checklist' | 'directory' | 'projects';

const DIFFICULTIES: Array<'All' | RoadmapDifficulty> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

const PROJECT_DIFFICULTIES: Array<'All' | Difficulty> = [
  'All',
  'Introductory',
  'Intermediate',
  'Advanced',
];

const ACCESS_FILTERS: Array<'All' | RoadmapAccessStatus> = [
  'All',
  'Completely Free',
  'Open-Source Code',
  'Free to Audit',
  'Free Educational Tier',
  'Restricted Standard (Free Summaries)',
];

const KIND_FILTERS: Array<'All' | RoadmapResourceKind> = [
  'All',
  'University Course',
  'Open Textbook / PDF',
  'GitHub Repository',
  'Official Documentation',
  'Video Playlist',
  'Interactive Lab / Tutorial',
  'Research Paper + Code',
];

export const RoboticsRoadmapView: React.FC<RoboticsRoadmapViewProps> = ({
  roadmap,
  allRoadmaps,
  onSelectRoadmap,
  progressByRoadmap,
  completedSubtopicIds,
  onToggleSubtopicComplete,
  onSetMultipleSubtopicsComplete,
  onResetRoadmapProgress,
  allCourses,
  onOpenCorsoeCourse,
}) => {
  const stats = useMemo(() => getRoadmapStats(roadmap), [roadmap]);
  const hasProjectsOrTools = stats.totalProjects > 0 || stats.totalTools > 0;

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('explorer');
  const [activeModuleId, setActiveModuleId] = useState<string>(
    roadmap.modules[0]?.id || ''
  );
  const [expandedSubtopicIds, setExpandedSubtopicIds] = useState<string[]>(
    roadmap.modules[0]?.subtopics[0] ? [roadmap.modules[0].subtopics[0].id] : []
  );
  const [checklistFilter, setChecklistFilter] = useState<
    'all' | 'remaining' | 'completed'
  >('all');
  const [checklistSearch, setChecklistSearch] = useState('');
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [directoryDifficulty, setDirectoryDifficulty] = useState<
    'All' | RoadmapDifficulty
  >('All');
  const [directoryAccess, setDirectoryAccess] = useState<
    'All' | RoadmapAccessStatus
  >('All');
  const [directoryKind, setDirectoryKind] = useState<
    'All' | RoadmapResourceKind
  >('All');
  const [projectDifficulty, setProjectDifficulty] = useState<'All' | Difficulty>('All');
  const [projectQuery, setProjectQuery] = useState('');
  const [expandedProjectIds, setExpandedProjectIds] = useState<string[]>(
    roadmap.practicalProjects?.[0] ? [roadmap.practicalProjects[0].id] : []
  );
  const [confirmReset, setConfirmReset] = useState(false);

  // Reset local workspace selection cleanly when switching between roadmaps
  useEffect(() => {
    const firstMod = roadmap.modules[0];
    setActiveModuleId(firstMod?.id || '');
    setExpandedSubtopicIds(firstMod?.subtopics[0] ? [firstMod.subtopics[0].id] : []);
    setConfirmReset(false);
    setChecklistSearch('');
    setDirectoryQuery('');
    setProjectQuery('');
    setProjectDifficulty('All');
    setExpandedProjectIds(
      roadmap.practicalProjects?.[0] ? [roadmap.practicalProjects[0].id] : []
    );
    if (
      activeTab === 'projects' &&
      !(roadmap.practicalProjects?.length || roadmap.toolchain?.length)
    ) {
      setActiveTab('explorer');
    }
  }, [roadmap.id]);

  const completedSet = useMemo(
    () => new Set(completedSubtopicIds),
    [completedSubtopicIds]
  );

  const coursesById = useMemo(() => {
    const map = new Map<string, Course>();
    for (const c of allCourses) {
      map.set(c.id, c);
    }
    return map;
  }, [allCourses]);

  const activeModuleIndex = useMemo(() => {
    const idx = roadmap.modules.findIndex((m) => m.id === activeModuleId);
    return idx >= 0 ? idx : 0;
  }, [roadmap.modules, activeModuleId]);

  const activeModule = roadmap.modules[activeModuleIndex] || roadmap.modules[0];

  const completionPct =
    stats.totalSubtopics > 0
      ? Math.round((completedSubtopicIds.length / stats.totalSubtopics) * 100)
      : 0;

  const handleSelectModule = (moduleId: string, focusSubtopicId?: string) => {
    const target = roadmap.modules.find((m) => m.id === moduleId);
    if (!target) return;
    setActiveModuleId(moduleId);
    setActiveTab('explorer');
    const firstId = focusSubtopicId || target.subtopics[0]?.id;
    if (firstId) {
      setExpandedSubtopicIds((prev) =>
        prev.includes(firstId) ? prev : [...prev, firstId]
      );
    }
  };

  const toggleSubtopicExpand = (subId: string) => {
    setExpandedSubtopicIds((prev) =>
      prev.includes(subId) ? prev.filter((id) => id !== subId) : [...prev, subId]
    );
  };

  const toggleProjectExpand = (projId: string) => {
    setExpandedProjectIds((prev) =>
      prev.includes(projId) ? prev.filter((id) => id !== projId) : [...prev, projId]
    );
  };

  const expandAllInActiveModule = () => {
    if (!activeModule) return;
    const ids = activeModule.subtopics.map((s) => s.id);
    const allExpanded = ids.every((id) => expandedSubtopicIds.includes(id));
    if (allExpanded) {
      setExpandedSubtopicIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setExpandedSubtopicIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  };

  // Flattened resource index for the global Resource Directory tab
  const allFlattenedResources = useMemo(() => {
    const list: Array<{
      moduleId: string;
      moduleNumber: string;
      moduleTitle: string;
      subtopicId: string;
      subtopicTitle: string;
      resource: RoadmapResource;
    }> = [];
    for (const mod of roadmap.modules) {
      for (const sub of mod.subtopics) {
        for (const res of sub.resources) {
          list.push({
            moduleId: mod.id,
            moduleNumber: mod.number,
            moduleTitle: mod.title,
            subtopicId: sub.id,
            subtopicTitle: sub.title,
            resource: res,
          });
        }
      }
    }
    return list;
  }, [roadmap.modules]);

  const filteredDirectoryResources = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    return allFlattenedResources.filter((item) => {
      if (
        directoryDifficulty !== 'All' &&
        item.resource.difficulty !== directoryDifficulty
      ) {
        return false;
      }
      if (directoryAccess !== 'All' && item.resource.access !== directoryAccess) {
        return false;
      }
      if (directoryKind !== 'All' && item.resource.kind !== directoryKind) {
        return false;
      }
      if (q) {
        const hay = [
          item.moduleTitle,
          item.subtopicTitle,
          item.resource.title,
          item.resource.provider,
          item.resource.coverage,
          item.resource.requirements,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    allFlattenedResources,
    directoryQuery,
    directoryDifficulty,
    directoryAccess,
    directoryKind,
  ]);

  const filteredProjects = useMemo(() => {
    const projects = roadmap.practicalProjects || [];
    const q = projectQuery.trim().toLowerCase();
    return projects.filter((proj) => {
      if (projectDifficulty !== 'All' && proj.difficulty !== projectDifficulty) {
        return false;
      }
      if (q) {
        const hay = [
          `#${proj.number}`,
          proj.title,
          proj.section,
          proj.difficulty,
          proj.levelRationale,
          ...proj.learningObjectives,
          ...proj.bom,
          ...proj.toolsAndSoftware,
          ...proj.deliverables,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [roadmap.practicalProjects, projectDifficulty, projectQuery]);

  const handleExportMarkdown = () => {
    const lines: string[] = [
      `# ${roadmap.title}`,
      '',
      `Progress: ${completedSubtopicIds.length} / ${stats.totalSubtopics} subtopics completed (${completionPct}%)`,
      `Coverage: ${stats.totalModules} Modules · ${stats.totalSubtopics} Subtopics · ${stats.totalResources} Curated Free Resources · ${stats.linkedCorsoeCount} Cross-Linked Library Courses`,
      '',
    ];

    for (const mod of roadmap.modules) {
      const doneInMod = mod.subtopics.filter((s) => completedSet.has(s.id)).length;
      lines.push(
        `## ${mod.number}. ${mod.title} (${doneInMod}/${mod.subtopics.length}) — ${mod.estimatedDuration}`
      );
      lines.push(mod.overview);
      lines.push(`- Milestone Project: ${mod.milestoneProject}`);
      lines.push('');
      for (const sub of mod.subtopics) {
        const mark = completedSet.has(sub.id) ? 'x' : ' ';
        lines.push(`### [${mark}] ${sub.title} (${sub.estimatedDuration})`);
        lines.push(`- Recommended Sequence: ${sub.recommendedSequence}`);
        lines.push(`- Practical Exercise: ${sub.practicalExercise}`);
        if (sub.missingResourceWarning) {
          lines.push(`- Note: ${sub.missingResourceWarning}`);
        }
        for (const r of sub.resources) {
          lines.push(
            `  ${r.rank}. [${r.title}](${r.url}) — ${r.provider} · ${r.kind} · ${r.difficulty} · ${r.access}`
          );
        }
        lines.push('');
      }
    }

    if (roadmap.practicalProjects?.length) {
      lines.push(`## Progressive Bench Projects (${roadmap.practicalProjects.length})`);
      lines.push('');
      for (const proj of roadmap.practicalProjects) {
        lines.push(`### #${proj.number}. ${proj.title} (${proj.difficulty} · ${proj.section})`);
        lines.push(`- Level Rationale: ${proj.levelRationale}`);
        lines.push(`- BOM: ${proj.bom.join('; ')}`);
        lines.push(`- Tools: ${proj.toolsAndSoftware.join(', ')}`);
        lines.push(`- Acceptance Criteria: ${proj.acceptanceCriteria.join(' | ')}`);
        lines.push('');
      }
    }

    if (roadmap.toolchain?.length) {
      lines.push(`## Recommended Free Software & Toolchain (${roadmap.toolchain.length})`);
      lines.push('');
      for (const tool of roadmap.toolchain) {
        lines.push(
          `- [${tool.name}](${tool.url}) — ${tool.category} · ${tool.accessStatus}${tool.license ? ` (${tool.license})` : ''}: ${tool.description}`
        );
      }
      lines.push('');
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = roadmap.exportFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderResourceRow = (
    res: RoadmapResource,
    subtopic?: RoadmapSubtopic,
    moduleContext?: { id: string; number: string; title: string }
  ) => {
    const linkedCourse = res.corsoeCourseId
      ? coursesById.get(res.corsoeCourseId)
      : undefined;

    return (
      <div
        key={`${moduleContext?.id || ''}-${subtopic?.id || ''}-${res.rank}-${res.url}`}
        className="py-4 first:pt-2 last:pb-1 flex flex-col gap-2"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
          <div className="min-w-0 space-y-1">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums shrink-0">
                #{res.rank}
              </span>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-zinc-950 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-1.5 break-words"
              >
                <span>{res.title}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
              </a>
            </div>

            {/* Clean unboxed typographic metadata (zero-pill discipline) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 dark:text-zinc-400 pl-6">
              {moduleContext && (
                <>
                  <button
                    onClick={() =>
                      handleSelectModule(moduleContext.id, subtopic?.id)
                    }
                    className="font-mono text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
                  >
                    {moduleContext.number}. {moduleContext.title}
                  </button>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                {res.provider}
              </span>
              <span aria-hidden="true">·</span>
              <span>{res.kind}</span>
              <span aria-hidden="true">·</span>
              <span>{res.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  res.access === 'Restricted Standard (Free Summaries)'
                    ? 'text-amber-700 dark:text-amber-400 font-medium'
                    : 'text-emerald-700 dark:text-emerald-400 font-medium'
                }
              >
                {res.access}
              </span>
              {res.status !== 'Active' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      res.status === 'Legacy / Superseded Note'
                        ? 'text-amber-700 dark:text-amber-400 font-medium'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }
                  >
                    {res.status}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 pl-6 sm:pl-0">
            {linkedCourse && (
              <button
                onClick={() => onOpenCorsoeCourse(linkedCourse)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 border border-indigo-200/70 dark:border-indigo-500/30 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Open in Library</span>
              </button>
            )}
            <a
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Source</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <p className="text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed pl-6">
          {res.coverage}
        </p>

        <div className="text-xs text-zinc-500 dark:text-zinc-400 pl-6">
          <span className="font-medium text-zinc-600 dark:text-zinc-300">
            Requirements:
          </span>{' '}
          {res.requirements}
        </div>

        {res.warningNote && (
          <div className="ml-6 mt-1 px-3 py-2 rounded-lg bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <span>{res.warningNote}</span>
          </div>
        )}
      </div>
    );
  };

  const activeModuleDoneCount = activeModule
    ? activeModule.subtopics.filter((s) => completedSet.has(s.id)).length
    : 0;
  const activeModuleAllExpanded = activeModule
    ? activeModule.subtopics.every((s) => expandedSubtopicIds.includes(s.id))
    : false;

  const workspaceTabs: Array<{ id: WorkspaceTab; label: string }> = [
    { id: 'explorer', label: `${stats.totalModules}-Module Explorer` },
    { id: 'progressive', label: 'Progressive Roadmap' },
    { id: 'checklist', label: 'Master Coverage Checklist' },
    { id: 'directory', label: 'Search All Resources' },
    ...(hasProjectsOrTools
      ? [
          {
            id: 'projects' as const,
            label: `${stats.totalProjects} Projects & Toolchain`,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      {/* Multi-Roadmap Selector Bar */}
      {allRoadmaps.length > 1 && (
        <section
          aria-label="Available engineering roadmaps"
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {allRoadmaps.map((rm) => {
            const rmStats = getRoadmapStats(rm);
            const rmDone = (progressByRoadmap[rm.id] || []).length;
            const rmPct =
              rmStats.totalSubtopics > 0
                ? Math.round((rmDone / rmStats.totalSubtopics) * 100)
                : 0;
            const isSelected = rm.id === roadmap.id;

            return (
              <button
                key={rm.id}
                onClick={() => onSelectRoadmap(rm.id)}
                className={`text-left p-4 rounded-2xl border transition-all duration-150 space-y-2.5 ${
                  isSelected
                    ? 'bg-white dark:bg-[#111114] border-indigo-500/70 dark:border-indigo-400/70 ring-1 ring-indigo-500/20'
                    : 'bg-white/70 dark:bg-[#111114]/70 border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-white dark:hover:bg-[#111114]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <div
                      className={`text-[11px] font-mono font-medium ${
                        isSelected
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      {rm.badgeLabel}
                    </div>
                    <div className="font-display text-[15px] font-semibold text-zinc-950 dark:text-white truncate">
                      {rm.title}
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0 pt-0.5">
                    {rmDone}/{rmStats.totalSubtopics}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'bg-indigo-600 dark:bg-indigo-500'
                        : 'bg-zinc-400 dark:bg-zinc-600'
                    }`}
                    style={{ width: `${rmPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* Top Progress & Workspace Controls Bar */}
      <section className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
              <span>{stats.totalModules} Modules</span>
              <span aria-hidden="true">·</span>
              <span>{stats.totalSubtopics} Subtopics</span>
              <span aria-hidden="true">·</span>
              <span>{stats.totalResources} Verified Free Resources</span>
              <span aria-hidden="true">·</span>
              <span>
                {stats.linkedCorsoeCount} Cross-Linked Library Courses
              </span>
              {stats.totalProjects > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{stats.totalProjects} Bench Projects</span>
                </>
              )}
              {stats.totalTools > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{stats.totalTools} Free Tools</span>
                </>
              )}
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-xl font-semibold text-zinc-950 dark:text-white tabular-nums">
                {completedSubtopicIds.length} / {stats.totalSubtopics} subtopics
                completed
              </span>
              <span className="text-sm font-mono font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                {completionPct}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Export Curriculum (.md)</span>
            </button>
            {completedSubtopicIds.length > 0 && !confirmReset && (
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progress</span>
              </button>
            )}
            {confirmReset && (
              <div className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs">
                <span className="text-rose-800 dark:text-rose-200 font-medium">
                  Clear checklist?
                </span>
                <button
                  onClick={() => {
                    onResetRoadmapProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors whitespace-nowrap"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Overall Progress Track */}
        <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <div
            className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>

        {/* Segmented Workspace Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-zinc-100/90 dark:bg-zinc-900 rounded-xl w-fit max-w-full overflow-x-auto">
          {workspaceTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: MODULE EXPLORER */}
      {activeTab === 'explorer' && activeModule && (
        <div className="grid grid-cols-1 lg:grid-cols-[296px_minmax(0,1fr)] gap-6 items-start">
          {/* Left Module Spine */}
          <nav
            aria-label={`${roadmap.title} modules`}
            className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-4 lg:sticky lg:top-20 max-h-[calc(100vh-7rem)] overflow-y-auto space-y-5"
          >
            {roadmap.phases.map((phase) => {
              const phaseModules = roadmap.modules.filter((m) => m.phase === phase);
              if (phaseModules.length === 0) return null;
              return (
                <div key={phase} className="space-y-1.5">
                  <div className="px-2 text-[11px] font-semibold text-zinc-400 dark:text-zinc-500">
                    {phase}
                  </div>
                  <div className="space-y-0.5">
                    {phaseModules.map((mod) => {
                      const isSelected = mod.id === activeModule.id;
                      const doneCount = mod.subtopics.filter((s) =>
                        completedSet.has(s.id)
                      ).length;
                      const isComplete =
                        doneCount === mod.subtopics.length &&
                        mod.subtopics.length > 0;

                      return (
                        <button
                          key={mod.id}
                          onClick={() => handleSelectModule(mod.id)}
                          className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-indigo-50/90 dark:bg-indigo-500/15 text-indigo-950 dark:text-white font-semibold'
                              : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 font-medium'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`text-[11px] font-mono tabular-nums shrink-0 ${
                                isSelected
                                  ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                                  : 'text-zinc-400 dark:text-zinc-500'
                              }`}
                            >
                              {mod.number}
                            </span>
                            <span className="text-[13px] truncate">
                              {mod.title}
                            </span>
                          </div>
                          <span
                            className={`text-[11px] font-mono tabular-nums shrink-0 ${
                              isComplete
                                ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                : 'text-zinc-400 dark:text-zinc-500'
                            }`}
                          >
                            {doneCount}/{mod.subtopics.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Right Active Module Workspace */}
          <div className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-7 space-y-6 min-w-0">
            {/* Module Editorial Header */}
            <div className="space-y-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {activeModule.phase} · Estimated {activeModule.estimatedDuration}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={expandAllInActiveModule}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 transition-colors whitespace-nowrap"
                  >
                    {activeModuleAllExpanded
                      ? 'Collapse All Subtopics'
                      : 'Expand All Subtopics'}
                  </button>
                  <button
                    onClick={() =>
                      onSetMultipleSubtopicsComplete(
                        activeModule.subtopics.map((s) => s.id),
                        activeModuleDoneCount !== activeModule.subtopics.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 transition-colors whitespace-nowrap"
                  >
                    <CheckSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>
                      {activeModuleDoneCount === activeModule.subtopics.length
                        ? 'Unmark Module'
                        : 'Mark Module Done'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-zinc-950 dark:text-white text-balance">
                  {activeModule.number}. {activeModule.title}
                </h2>
                <p className="text-[14.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
                  {activeModule.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/70 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1">
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    Prerequisites
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {activeModule.prerequisites.join(' · ')}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/70 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1">
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    Module Milestone Build
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {activeModule.milestoneProject}
                  </p>
                </div>
              </div>
            </div>

            {/* Subtopics Accordion List */}
            <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
              {activeModule.subtopics.map((sub, subIndex) => {
                const isDone = completedSet.has(sub.id);
                const isExpanded = expandedSubtopicIds.includes(sub.id);

                return (
                  <article key={sub.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <button
                          onClick={() => onToggleSubtopicComplete(sub.id)}
                          className="mt-0.5 text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors shrink-0"
                          aria-label={
                            isDone
                              ? `Mark ${sub.title} incomplete`
                              : `Mark ${sub.title} complete`
                          }
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>

                        <button
                          onClick={() => toggleSubtopicExpand(sub.id)}
                          className="text-left min-w-0 flex-1 group"
                        >
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 tabular-nums">
                              {activeModule.number}.{subIndex + 1}
                            </span>
                            <h3
                              className={`font-display text-[17px] font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors ${
                                isDone
                                  ? 'text-zinc-500 dark:text-zinc-400 line-through decoration-zinc-400/70'
                                  : 'text-zinc-950 dark:text-white'
                              }`}
                            >
                              {sub.title}
                            </h3>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            <span>{sub.estimatedDuration}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {sub.resources.length} ranked free resources
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              Prereq: {sub.prerequisites.join(', ')}
                            </span>
                          </div>
                        </button>
                      </div>

                      <button
                        onClick={() => toggleSubtopicExpand(sub.id)}
                        className="p-2 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
                        aria-label={isExpanded ? 'Collapse subtopic' : 'Expand subtopic'}
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pl-8 space-y-5">
                        <p className="text-[13.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {sub.summary}
                        </p>

                        {/* Study Sequence & Practical Exercise */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1.5">
                            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                              Recommended Learning Sequence
                            </div>
                            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              {sub.recommendedSequence}
                            </p>
                          </div>
                          <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1.5">
                            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                              Hands-On Practice Deliverable
                            </div>
                            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              {sub.practicalExercise}
                            </p>
                          </div>
                        </div>

                        {sub.missingResourceWarning && (
                          <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5 leading-relaxed">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                            <span>{sub.missingResourceWarning}</span>
                          </div>
                        )}

                        {/* Ranked Resources */}
                        <div className="pt-1">
                          <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 pb-2 border-b border-zinc-200/70 dark:border-zinc-800/70">
                            Ranked Free Resources
                          </div>
                          <div className="divide-y divide-zinc-200/60 dark:divide-zinc-800/60">
                            {sub.resources.map((res) =>
                              renderResourceRow(res, sub)
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Previous / Next Module Footer */}
            <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4">
              {activeModuleIndex > 0 ? (
                <button
                  onClick={() =>
                    handleSelectModule(roadmap.modules[activeModuleIndex - 1].id)
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>
                    {roadmap.modules[activeModuleIndex - 1].number}.{' '}
                    {roadmap.modules[activeModuleIndex - 1].title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {activeModuleIndex < roadmap.modules.length - 1 ? (
                <button
                  onClick={() =>
                    handleSelectModule(roadmap.modules[activeModuleIndex + 1].id)
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                >
                  <span>
                    {roadmap.modules[activeModuleIndex + 1].number}.{' '}
                    {roadmap.modules[activeModuleIndex + 1].title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() =>
                    setActiveTab(hasProjectsOrTools ? 'projects' : 'progressive')
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                >
                  <span>
                    {hasProjectsOrTools
                      ? `Explore ${stats.totalProjects} Bench Projects & Toolchain`
                      : 'Review Full Progressive Roadmap'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROGRESSIVE ROADMAP */}
      {activeTab === 'progressive' && (
        <div className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <h2 className="font-display text-2xl font-semibold text-zinc-950 dark:text-white text-balance">
              {roadmap.progressiveTitle}
            </h2>
            <p className="text-[14px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {roadmap.progressiveSubtitle}
            </p>
          </div>

          <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
            {roadmap.progressiveStages.map((stage) => {
              const stageModules = roadmap.modules.filter((m) =>
                stage.moduleNumbers.includes(m.number)
              );
              const stageSubtopics = stageModules.flatMap((m) => m.subtopics);
              const stageDone = stageSubtopics.filter((s) =>
                completedSet.has(s.id)
              ).length;
              const stagePct =
                stageSubtopics.length > 0
                  ? Math.round((stageDone / stageSubtopics.length) * 100)
                  : 0;

              return (
                <section key={stage.id} className="py-7 first:pt-2 last:pb-1 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                        {stage.stageNumber} · {stage.timeframe} · {stage.level}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                        {stage.title}
                      </h3>
                    </div>
                    <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                      {stageDone} / {stageSubtopics.length} subtopics ({stagePct}%)
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
                      style={{ width: `${stagePct}%` }}
                    />
                  </div>

                  <p className="text-[14px] text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
                    {stage.goal}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1">
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        Stage Capstone Outcome
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {stage.capstoneOutcome}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1">
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        Core Toolchain & Frameworks
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {stage.keyTools.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Module Jump Buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {stageModules.map((mod) => {
                      const modDone = mod.subtopics.filter((s) =>
                        completedSet.has(s.id)
                      ).length;
                      return (
                        <button
                          key={mod.id}
                          onClick={() => handleSelectModule(mod.id)}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-800 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:text-indigo-700 dark:hover:text-indigo-300 border border-zinc-200/90 dark:border-zinc-800 transition-colors whitespace-nowrap"
                        >
                          <span className="font-mono text-indigo-600 dark:text-indigo-400">
                            {mod.number}
                          </span>
                          <span>{mod.title}</span>
                          <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums">
                            {modDone}/{mod.subtopics.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MASTER COVERAGE CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                Master Coverage Checklist ({stats.totalSubtopics} Subtopics)
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {roadmap.checklistSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={checklistSearch}
                  onChange={(e) => setChecklistSearch(e.target.value)}
                  placeholder="Filter subtopics..."
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 w-48"
                />
              </div>

              <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
                {(['all', 'remaining', 'completed'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setChecklistFilter(status)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap ${
                      checklistFilter === status
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7">
            {roadmap.modules.map((mod) => {
              const q = checklistSearch.trim().toLowerCase();
              const visibleSubtopics = mod.subtopics.filter((sub) => {
                const isDone = completedSet.has(sub.id);
                if (checklistFilter === 'completed' && !isDone) return false;
                if (checklistFilter === 'remaining' && isDone) return false;
                if (
                  q &&
                  !sub.title.toLowerCase().includes(q) &&
                  !mod.title.toLowerCase().includes(q)
                ) {
                  return false;
                }
                return true;
              });

              if (visibleSubtopics.length === 0) return null;

              const doneCount = mod.subtopics.filter((s) =>
                completedSet.has(s.id)
              ).length;

              return (
                <div key={mod.id} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-zinc-200/80 dark:border-zinc-800/80">
                    <button
                      onClick={() => handleSelectModule(mod.id)}
                      className="text-sm font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left"
                    >
                      <span className="font-mono text-indigo-600 dark:text-indigo-400 mr-2">
                        {mod.number}.
                      </span>
                      {mod.title}
                    </button>
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 tabular-nums shrink-0">
                      {doneCount}/{mod.subtopics.length}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {visibleSubtopics.map((sub) => {
                      const isDone = completedSet.has(sub.id);
                      return (
                        <div
                          key={sub.id}
                          className="flex items-center justify-between gap-2 py-1.5 group"
                        >
                          <button
                            onClick={() => onToggleSubtopicComplete(sub.id)}
                            className="flex items-center gap-2.5 text-left min-w-0 flex-1"
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-zinc-300 dark:text-zinc-600 group-hover:text-indigo-500 shrink-0 transition-colors" />
                            )}
                            <span
                              className={`text-[13px] truncate ${
                                isDone
                                  ? 'text-zinc-400 dark:text-zinc-500 line-through'
                                  : 'text-zinc-800 dark:text-zinc-200'
                              }`}
                            >
                              {sub.title}
                            </span>
                          </button>

                          <button
                            onClick={() => handleSelectModule(mod.id, sub.id)}
                            className="text-[11px] font-medium text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 whitespace-nowrap shrink-0"
                          >
                            {sub.resources.length} resources
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: GLOBAL RESOURCE SEARCH & DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="space-y-4 pb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                  Search All Free Resources — {roadmap.shortTitle}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 tabular-nums">
                  Showing {filteredDirectoryResources.length} of{' '}
                  {allFlattenedResources.length} curated free courses, textbooks,
                  docs, playlists, and open-source repositories.
                </p>
              </div>
              {(directoryQuery ||
                directoryDifficulty !== 'All' ||
                directoryAccess !== 'All' ||
                directoryKind !== 'All') && (
                <button
                  onClick={() => {
                    setDirectoryQuery('');
                    setDirectoryDifficulty('All');
                    setDirectoryAccess('All');
                    setDirectoryKind('All');
                  }}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline self-start sm:self-auto"
                >
                  Clear Filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={directoryQuery}
                  onChange={(e) => setDirectoryQuery(e.target.value)}
                  placeholder="Search KiCad, Zephyr, ROS 2, FOC..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <select
                aria-label="Filter by difficulty"
                value={directoryDifficulty}
                onChange={(e) =>
                  setDirectoryDifficulty(
                    e.target.value as 'All' | RoadmapDifficulty
                  )
                }
                className="px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    Difficulty: {d}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by access status"
                value={directoryAccess}
                onChange={(e) =>
                  setDirectoryAccess(
                    e.target.value as 'All' | RoadmapAccessStatus
                  )
                }
                className="px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              >
                {ACCESS_FILTERS.map((a) => (
                  <option key={a} value={a}>
                    Access: {a}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by resource kind"
                value={directoryKind}
                onChange={(e) =>
                  setDirectoryKind(
                    e.target.value as 'All' | RoadmapResourceKind
                  )
                }
                className="px-3 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              >
                {KIND_FILTERS.map((k) => (
                  <option key={k} value={k}>
                    Format: {k}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredDirectoryResources.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No resources matched your filters. Try broadening your search query.
            </div>
          ) : (
            <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
              {filteredDirectoryResources.slice(0, 120).map((item) =>
                renderResourceRow(
                  item.resource,
                  {
                    id: item.subtopicId,
                    title: item.subtopicTitle,
                  } as RoadmapSubtopic,
                  {
                    id: item.moduleId,
                    number: item.moduleNumber,
                    title: item.moduleTitle,
                  }
                )
              )}
              {filteredDirectoryResources.length > 120 && (
                <div className="pt-4 text-xs text-zinc-500 dark:text-zinc-400 text-center">
                  Showing first 120 matching resources. Refine your search or
                  filter above to narrow results.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: PROGRESSIVE BENCH PROJECTS & RECOMMENDED FREE TOOLCHAIN */}
      {activeTab === 'projects' && hasProjectsOrTools && (
        <div className="space-y-6">
          {/* 25 Hands-On Projects */}
          {roadmap.practicalProjects && roadmap.practicalProjects.length > 0 && (
            <section className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-7 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-zinc-200/80 dark:border-zinc-800/80">
                <div className="space-y-1 max-w-2xl">
                  <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                    Progressive Lab Builds · #1 to #{roadmap.practicalProjects.length}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-white">
                    Hands-On Bench & Integration Projects
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Every project specifies its difficulty rationale, bill of materials, free software toolchain, concrete engineering deliverables, measurable acceptance criteria, and lab safety precautions.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={projectQuery}
                      onChange={(e) => setProjectQuery(e.target.value)}
                      placeholder="Filter projects, BOM, tools..."
                      className="pl-8 pr-3 py-1.5 text-xs rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 w-52"
                    />
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg">
                    {PROJECT_DIFFICULTIES.map((diff) => (
                      <button
                        key={diff}
                        onClick={() => setProjectDifficulty(diff)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          projectDifficulty === diff
                            ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  No projects matched your filter. Try clearing the search box or choosing All difficulty levels.
                </div>
              ) : (
                <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                  {filteredProjects.map((proj) => {
                    const isExpanded = expandedProjectIds.includes(proj.id);
                    return (
                      <article key={proj.id} className="py-5 first:pt-0 last:pb-0">
                        <button
                          onClick={() => toggleProjectExpand(proj.id)}
                          className="w-full text-left flex items-start justify-between gap-4 group"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                              <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                                #{String(proj.number).padStart(2, '0')}
                              </span>
                              <h3 className="font-display text-[16.5px] font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {proj.title}
                              </h3>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                                {proj.difficulty}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{proj.section}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {proj.bom.length} BOM items · {proj.acceptanceCriteria.length} acceptance tests
                              </span>
                            </div>
                          </div>
                          <span className="p-1.5 rounded-lg text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white shrink-0">
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="mt-4 pl-7 space-y-4">
                            <p className="text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                                Difficulty rationale:
                              </span>{' '}
                              {proj.levelRationale}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-2">
                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                  Learning Objectives & Build Outline
                                </div>
                                <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                  {proj.learningObjectives.map((obj, idx) => (
                                    <li key={idx}>{obj}</li>
                                  ))}
                                </ul>
                                <div className="pt-2 border-t border-zinc-200/70 dark:border-zinc-800/70">
                                  <div className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 mb-1">
                                    Build Sequence
                                  </div>
                                  <ol className="list-decimal pl-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                    {proj.buildOutline.map((step, idx) => (
                                      <li key={idx}>{step}</li>
                                    ))}
                                  </ol>
                                </div>
                              </div>

                              <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-2.5">
                                <div>
                                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                                    Bill of Materials (BOM)
                                  </div>
                                  <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                    {proj.bom.map((item, idx) => (
                                      <li key={idx}>{item}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="pt-2 border-t border-zinc-200/70 dark:border-zinc-800/70">
                                  <div className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 mb-1">
                                    Tools & Software · Prerequisites
                                  </div>
                                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                    {proj.toolsAndSoftware.join(' · ')}
                                  </p>
                                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                                    Prereq: {proj.prerequisites.join(' · ')}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1.5">
                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                  Deliverables
                                </div>
                                <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                  {proj.deliverables.map((del, idx) => (
                                    <li key={idx}>{del}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="p-4 rounded-xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800/70 space-y-1.5">
                                <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                  Acceptance Criteria
                                </div>
                                <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                  {proj.acceptanceCriteria.map((crit, idx) => (
                                    <li key={idx}>{crit}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {proj.safetyNotes.length > 0 && (
                              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                                <div className="space-y-1">
                                  <div className="font-semibold">Lab Safety Notes</div>
                                  <ul className="list-disc pl-4 space-y-0.5 leading-relaxed">
                                    {proj.safetyNotes.map((note, idx) => (
                                      <li key={idx}>{note}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}

                            {proj.referenceLinks.length > 0 && (
                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                {proj.referenceLinks.map((ref, idx) => (
                                  <a
                                    key={idx}
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-800 transition-colors"
                                  >
                                    <span>
                                      {ref.title} ({ref.provider})
                                    </span>
                                    <ExternalLink className="w-3 h-3 opacity-60" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* 17 Recommended Free Software & Toolchain */}
          {roadmap.toolchain && roadmap.toolchain.length > 0 && (
            <section className="bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="space-y-1 pb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Free-First Engineering Stack · {roadmap.toolchain.length} Tools</span>
                </div>
                <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                  Recommended Free Software & Toolchain
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Every tool discloses its exact open-source license, free-tier limitations, and any companion hardware cost notes.
                </p>
              </div>

              <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                {roadmap.toolchain.map((tool) => (
                  <div
                    key={tool.id}
                    className="py-4 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>{tool.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                        </a>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          {tool.category}
                        </span>
                        <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                          ·
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            tool.accessStatus === 'Free with limitations'
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {tool.accessStatus}
                        </span>
                        {tool.license && (
                          <>
                            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                              ·
                            </span>
                            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                              {tool.license}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-[13px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {tool.description}
                      </p>
                      {tool.limitations && (
                        <p className="text-xs text-amber-800 dark:text-amber-300">
                          Limitation: {tool.limitations}
                        </p>
                      )}
                      {tool.hardwareCostNote && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Hardware note: {tool.hardwareCostNote}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {tool.repoUrl && (
                        <a
                          href={tool.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 transition-colors whitespace-nowrap"
                        >
                          <span>Source Repo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 border border-indigo-200/70 dark:border-indigo-500/30 transition-colors whitespace-nowrap"
                      >
                        <span>Official Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
