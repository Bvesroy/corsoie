import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  Bookmark,
  BookOpen,
  Star,
  CheckCircle2,
  FolderPlus,
  StickyNote,
  ArrowRight,
  GitBranch,
  Play,
  Maximize2,
  Circle,
  Check,
  AlertTriangle,
  Wrench,
  Cpu,
  ChevronDown,
  ChevronUp,
  FileText
} from 'lucide-react';
import { Course, UserCollection } from '../types/index.ts';
import { ArtworkThumbnail } from './ArtworkThumbnail.tsx';
import { COURSES_DATA } from '../data/coursesData.ts';
import { ROBOTICS_HARDWARE_TOOLCHAIN } from '../data/roboticsHardwareData.ts';
import { ROBOTICS_FOUNDATIONS_PROJECTS } from '../data/roboticsFoundationsProjects.ts';
import { calculateEstimatedReadingTime, getCourseFullDepthReadingStats } from '../utils/readingTime.ts';

interface CourseDrawerProps {
  course: Course | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (courseId: string) => void;
  isCourseCompleted?: boolean;
  onToggleCourseComplete?: (courseId: string) => void;
  collections: UserCollection[];
  onToggleCourseInCollection: (collectionId: string, courseId: string) => void;
  userNotes: Record<string, string>;
  onSaveNote: (courseId: string, note: string) => void;
  onSelectCourse: (course: Course) => void;
  onSearchPrerequisite: (prereq: string) => void;
  onPlayCourse?: (course: Course, initialLessonId?: number) => void;
  onRecordPlayback?: (courseId: string, lessonId: number) => void;
  completedLessons?: number[];
  onToggleLessonComplete?: (courseId: string, lessonId: number) => void;
}

export const CourseDrawer: React.FC<CourseDrawerProps> = ({
  course,
  onClose,
  isBookmarked,
  onToggleBookmark,
  isCourseCompleted = false,
  onToggleCourseComplete,
  collections,
  onToggleCourseInCollection,
  userNotes,
  onSaveNote,
  onSelectCourse,
  onSearchPrerequisite,
  onPlayCourse,
  onRecordPlayback,
  completedLessons = [],
  onToggleLessonComplete,
}) => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'resources' | 'outcomes' | 'notes'>('syllabus');
  const [currentNote, setCurrentNote] = useState('');
  const [isSavedToastVisible, setIsSavedToastVisible] = useState(false);
  const [showInlinePreview, setShowInlinePreview] = useState(false);
  const [useHtml5Inline, setUseHtml5Inline] = useState(false);
  const [expandedProjectIds, setExpandedProjectIds] = useState<string[]>([]);
  const [showToolchainReference, setShowToolchainReference] = useState(false);

  useEffect(() => {
    if (course) {
      setCurrentNote(userNotes[course.id] || '');
      setShowInlinePreview(false);
      setUseHtml5Inline(false);
      setExpandedProjectIds([]);
      setShowToolchainReference(false);
      const hasExtras = Boolean(
        course.supplementaryResources?.length ||
          course.practicalProjects?.length ||
          course.researchPapers?.length ||
          course.datasets?.length ||
          course.pretrainedWeights?.length ||
          course.assignments?.length ||
          course.repoSource === 'robotics-hardware'
      );
      if (course.modules.length === 0 && hasExtras) {
        setActiveTab('resources');
      } else {
        setActiveTab('syllabus');
      }
    }
  }, [course, userNotes]);

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const descReadingStats = calculateEstimatedReadingTime(course.description, 200);
  const fullStats = getCourseFullDepthReadingStats(course);
  const firstDriveFileId = course.modules.find((m) => Boolean(m.driveFileId))?.driveFileId;
  const isDriveCourse = course.platform === 'Google Drive' || Boolean(firstDriveFileId);
  const isPlayable = Boolean(
    course.playlistId ||
      course.platform === 'YouTube' ||
      isDriveCourse ||
      course.modules.some((m) => Boolean(m.youtubeId))
  );

  const handleSaveNote = () => {
    onSaveNote(course.id, currentNote);
    setIsSavedToastVisible(true);
    setTimeout(() => setIsSavedToastVisible(false), 2000);
  };

  const relatedCourses = COURSES_DATA.filter(
    (c) => c.category === course.category && c.id !== course.id
  ).slice(0, 3);

  const completedCount = course.modules.filter((m) => completedLessons.includes(m.id)).length;
  const supplementaryResources = course.supplementaryResources || [];
  const practicalProjects = course.practicalProjects || [];
  const researchPapers = course.researchPapers || [];
  const datasets = course.datasets || [];
  const pretrainedWeights = course.pretrainedWeights || [];
  const assignments = course.assignments || [];
  const foundationProjects =
    course.foundationProjects && course.foundationProjects.length > 0
      ? course.foundationProjects
      : ROBOTICS_FOUNDATIONS_PROJECTS.filter((p) => p.relatedCourseIds.includes(course.id));
  const totalResourcesTabCount =
    supplementaryResources.length +
    practicalProjects.length +
    foundationProjects.length +
    researchPapers.length +
    datasets.length +
    pretrainedWeights.length +
    assignments.length;
  const hasResourcesOrProjects =
    totalResourcesTabCount > 0 || course.repoSource === 'robotics-hardware';

  const toggleProjectExpanded = (projectId: string) => {
    setExpandedProjectIds((prev) =>
      prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId]
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-zinc-950/50 backdrop-blur-xs animate-fade-in"
        aria-hidden="true"
      />

      {/* Slide-over Editorial Panel */}
      <aside aria-label="Course details" className="absolute inset-y-0 right-0 max-w-full flex sm:pl-10">
        <div className="w-screen max-w-xl bg-white dark:bg-[#111114] shadow-2xl flex flex-col h-full border-l border-zinc-200/80 dark:border-zinc-800/80 animate-slide-in-right">
          {/* Sticky Top Action Bar */}
          <div className="h-14 px-5 sm:px-6 border-b border-zinc-200/75 dark:border-zinc-800/80 flex items-center justify-between bg-white/95 dark:bg-[#111114]/95 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-2 text-xs min-w-0">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                #{course.repoOrder} {course.code}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
              <span className="font-medium text-zinc-600 dark:text-zinc-400 truncate">
                {course.institution}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {onToggleCourseComplete && (
                <button
                  onClick={() => onToggleCourseComplete(course.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    isCourseCompleted
                      ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                  title={isCourseCompleted ? 'Mark resource incomplete' : 'Mark resource completed'}
                >
                  {isCourseCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Circle className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {isCourseCompleted ? 'Completed' : 'Mark Done'}
                  </span>
                </button>
              )}

              <button
                onClick={() => onToggleBookmark(course.id)}
                className={`p-2 rounded-lg transition-colors ${
                  isBookmarked
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10'
                    : 'text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
                title={isBookmarked ? 'Remove bookmark' : 'Bookmark course'}
                aria-label="Bookmark course"
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                title="Close drawer (Esc)"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Architectural Visual Header */}
            <ArtworkThumbnail course={course} className="h-48 w-full" />

            <div className="p-6 space-y-6">
              {/* Repo Origin + Display Title + Faculty */}
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                  <GitBranch className="w-3 h-3 shrink-0" />
                  <span>
                    {course.repoSource === 'zero-to-ai'
                      ? `PavanMudigonda / zero-to-ai · Phase ${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'coding-interview-university'
                      ? `John Washam / coding-interview-university · Topic #${course.repoOrder}`
                      : course.repoSource === 'ai-engineering-from-scratch'
                      ? `Rohit G / ai-engineering-from-scratch · Phase ${course.repoOrder}`
                      : course.repoSource === 'ethical-hacking-drive'
                      ? `Google Drive Masterclass · Module ${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'ethical-hacking-scratch'
                      ? `Google Drive · Learn Ethical Hacking From Scratch · Part ${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'open-culture-engineering'
                      ? `Open Culture · Engineering Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'open-culture-physics'
                      ? `Open Culture · Physics Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'open-culture-math'
                      ? `Open Culture · Mathematics Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'open-culture-astronomy'
                      ? `Open Culture · Astronomy Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'open-culture-cs'
                      ? `Open Culture · Computer Science Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'open-culture-biology'
                      ? `Open Culture · Biology Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'ossu-cs'
                      ? `OSSU / computer-science · Course #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'ds-ml-github'
                      ? `GitHub / Data Science & ML · Track #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'robotics-hardware'
                      ? `Robotics Hardware & Embedded · Track #${course.repoOrder < 10 ? '0' + course.repoOrder : course.repoOrder}`
                      : course.repoSource === 'robotics-math-programming'
                      ? `Robotics Math & Programming · ${course.subcategory || 'Foundations'} · #${course.learningOrder ?? course.repoOrder}`
                      : course.repoSource === 'robotics-curriculum'
                      ? `${course.roboticsDomain || 'Robotics Engineering Curriculum'} · #${course.learningOrder ?? course.repoOrder}`
                      : course.repoSource === 'custom'
                      ? 'Custom Catalog Index'
                      : `Developer-Y / ${course.repoSource} · Entry #${course.repoOrder}`}
                  </span>
                </div>

                {course.curriculumSection && (
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    Section {course.curriculumSection}
                  </p>
                )}
                {course.subject && (
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    {course.subject}
                    {course.secondarySubjects && course.secondarySubjects.length > 0
                      ? ` · Also in: ${course.secondarySubjects.join(', ')}`
                      : ''}
                  </p>
                )}

                <h2 className="font-display text-2xl font-semibold text-zinc-950 dark:text-white tracking-tight leading-snug">
                  {course.title}
                </h2>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {course.instructor && (
                    <>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200">{course.instructor}</span>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                    </>
                  )}
                  <span className={!course.instructor ? 'font-semibold text-zinc-800 dark:text-zinc-200' : ''}>
                    {course.institution}
                  </span>
                  {typeof course.rating === 'number' && (
                    <>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                      <span className="inline-flex items-center gap-1 font-mono text-zinc-800 dark:text-zinc-200 font-semibold tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {course.rating}
                      </span>
                    </>
                  )}
                  {course.viewsEstimate && (
                    <>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                      <span className="font-mono text-zinc-400 dark:text-zinc-500">{course.viewsEstimate}</span>
                    </>
                  )}
                  {(course.freeStatus || course.accessStatus) && (
                    <>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                      <span
                        className={`font-mono ${
                          course.verificationStatus === 'Unverified'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {course.freeStatus || course.accessStatus}
                      </span>
                    </>
                  )}
                  {course.resourceType && (
                    <>
                      <span className="text-zinc-300 dark:text-zinc-700">·</span>
                      <span className="font-mono text-zinc-500 dark:text-zinc-400">
                        {course.resourceType}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Primary Playback / External Source Action Panel */}
              {isPlayable ? (
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-zinc-950 dark:text-white flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 fill-current" />
                        <span>Web Video Courseware</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                        Playable directly in Athenaeum ·{' '}
                        {typeof course.lectureCount === 'number'
                          ? `${course.lectureCount} lectures`
                          : `${course.modules.length} modules`}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
                      In-App Ready
                    </span>
                  </div>

                  {showInlinePreview && (
                    <div className="space-y-2 animate-fade-in">
                      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-zinc-800 shadow-lg">
                        {firstDriveFileId && useHtml5Inline ? (
                          <video
                            key={`drawer-stream-${firstDriveFileId}`}
                            src={`/api/drive-stream/${encodeURIComponent(firstDriveFileId)}`}
                            controls
                            autoPlay
                            playsInline
                            preload="auto"
                            onError={() => setUseHtml5Inline(false)}
                            className="w-full h-full object-contain bg-black"
                          />
                        ) : (
                          <iframe
                            src={
                              firstDriveFileId
                                ? `https://drive.google.com/file/d/${firstDriveFileId}/preview`
                                : course.playlistId
                                ? `https://www.youtube-nocookie.com/embed/videoseries?list=${course.playlistId}&autoplay=1&enablejsapi=1&rel=0`
                                : course.sourceUrl.replace('watch?v=', 'embed/')
                            }
                            title={course.title}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
                            allowFullScreen
                          />
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                        <span>
                          {isDriveCourse
                            ? useHtml5Inline
                              ? 'Streaming Lecture 1 via HTML5 stream'
                              : 'Streaming Lecture 1 via adaptive Drive CDN'
                            : 'Streaming official YouTube playlist'}
                        </span>
                        <div className="flex items-center gap-3">
                          {isDriveCourse && (
                            <button
                              onClick={() => setUseHtml5Inline((v) => !v)}
                              className="text-indigo-600 dark:text-indigo-400 hover:underline"
                            >
                              {useHtml5Inline ? 'Use Fast CDN' : 'HTML5 Stream'}
                            </button>
                          )}
                          <button
                            onClick={() => setShowInlinePreview(false)}
                            className="hover:text-zinc-900 dark:hover:text-zinc-200 underline"
                          >
                            Hide preview
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    {onPlayCourse && (
                      <button
                        onClick={() => onPlayCourse(course)}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch in Web Player</span>
                        <Maximize2 className="w-3 h-3 opacity-80" />
                      </button>
                    )}

                    <button
                      onClick={() => {
                        const next = !showInlinePreview;
                        setShowInlinePreview(next);
                        if (next) {
                          onRecordPlayback?.(course.id, course.modules?.[0]?.id ?? 1);
                        }
                      }}
                      className="px-3.5 py-2.5 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 font-medium text-xs rounded-xl transition-colors whitespace-nowrap"
                    >
                      {showInlinePreview ? 'Hide Inline' : 'Preview Here'}
                    </button>

                    <a
                      href={course.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 text-zinc-500 hover:text-zinc-950 dark:hover:text-white bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-700 rounded-xl transition-colors inline-flex items-center justify-center"
                      title={isDriveCourse ? 'Open course folder on Google Drive' : 'Open on YouTube external platform'}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-zinc-950 dark:text-white block">
                        {course.repoSource === 'ds-ml-github' ||
                        course.repoSource === 'robotics-hardware' ||
                        course.repoSource === 'robotics-math-programming' ||
                        course.repoSource === 'robotics-curriculum'
                          ? course.resourceType || course.format
                          : course.repoSource === 'ossu-cs'
                          ? 'OSSU Computer Science Course'
                          : 'External Academic Source'}
                      </span>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {course.repoSource === 'ds-ml-github'
                          ? 'Open-source GitHub repository · Modules derived from repo content'
                          : course.repoSource === 'robotics-hardware'
                          ? `${course.accessStatus || 'Free online documentation & courseware'} · Direct external study track`
                          : course.repoSource === 'robotics-math-programming'
                          ? `${course.accessType || course.freeStatus || 'External robotics foundation resource'} · ${course.provider || course.institution}`
                          : course.repoSource === 'robotics-curriculum'
                          ? `${course.freeStatus || 'Free robotics curriculum resource'} · ${course.provider || course.institution}`
                          : 'Free, publicly accessible courseware & curriculum materials'}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-medium">
                      {course.platform}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-2">
                    <a
                      href={course.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-semibold text-xs rounded-xl transition-colors"
                    >
                      <span>
                        {course.repoSource === 'ds-ml-github'
                          ? 'Open Repository on GitHub'
                          : course.repoSource === 'robotics-hardware' ||
                            course.repoSource === 'robotics-math-programming' ||
                            course.repoSource === 'robotics-curriculum'
                          ? `Open Resource (${course.platform})`
                          : `Open Course on ${course.platform}`}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {course.githubRepository &&
                      course.githubRepository !== course.sourceUrl && (
                        <a
                          href={course.githubRepository}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 font-medium text-xs rounded-xl transition-colors whitespace-nowrap"
                        >
                          <GitBranch className="w-3.5 h-3.5" />
                          <span>Source Repo</span>
                        </a>
                      )}

                    {course.documentationUrl &&
                      course.documentationUrl !== course.sourceUrl &&
                      course.documentationUrl !== course.githubRepository && (
                        <a
                          href={course.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/90 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 font-medium text-xs rounded-xl transition-colors whitespace-nowrap"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Docs</span>
                        </a>
                      )}
                  </div>
                </div>
              )}

              {/* Clean 4-Column Hairline Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-zinc-200/80 dark:bg-zinc-800/80 rounded-xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80">
                <div className="bg-white dark:bg-[#111114] p-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                    Difficulty
                  </span>
                  <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 block">
                    {course.difficulty}
                  </span>
                </div>
                <div className="bg-white dark:bg-[#111114] p-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                    Duration
                  </span>
                  <span className="text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 block tabular-nums truncate">
                    {typeof course.durationHours === 'number'
                      ? `${course.durationHours} Hours`
                      : course.estimatedDuration || 'Self-paced'}
                  </span>
                </div>
                <div className="bg-white dark:bg-[#111114] p-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                    {typeof course.lectureCount === 'number'
                      ? 'Lectures'
                      : course.modules.length > 0
                      ? 'Modules'
                      : supplementaryResources.length > 0
                      ? 'Resources'
                      : 'Format'}
                  </span>
                  <span className="text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-100 mt-0.5 block tabular-nums truncate">
                    {typeof course.lectureCount === 'number'
                      ? course.lectureCount
                      : course.modules.length > 0
                      ? course.modules.length
                      : supplementaryResources.length > 0
                      ? supplementaryResources.length
                      : course.platform}
                  </span>
                </div>
                <div
                  className="bg-white dark:bg-[#111114] p-3"
                  title={`Overview: ${descReadingStats.wordCount} words (~${descReadingStats.seconds}s) · Full syllabus: ${fullStats.wordCount} words`}
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                    Est. Read
                  </span>
                  <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5 block tabular-nums">
                    {descReadingStats.formattedDuration}
                  </span>
                </div>
              </div>

              {/* Overview & Description (Clean, Single Consolidated Reading Footnote) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                    Overview
                  </h4>
                  <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 inline-flex items-center gap-1 tabular-nums">
                    <BookOpen className="w-3 h-3" />
                    {descReadingStats.wordCount} words · {descReadingStats.formattedDuration}
                  </span>
                </div>
                <p className="text-[13.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Prerequisites */}
              {course.prerequisites.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                    Recommended Prerequisites
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {course.prerequisites.map((prereq, idx) => (
                      <button
                        key={idx}
                        onClick={() => onSearchPrerequisite(prereq)}
                        className="px-2.5 py-1 text-xs text-zinc-700 dark:text-zinc-300 bg-zinc-100/80 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:text-indigo-700 dark:hover:text-indigo-300 border border-zinc-200/70 dark:border-zinc-800 rounded-lg transition-colors text-left"
                        title="Click to search catalog for foundation courses"
                      >
                        {prereq}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Robotics Engineering Relevance */}
              {course.roboticsRelevance && (
                <div className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/25 space-y-1 text-xs">
                  <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-indigo-700 dark:text-indigo-300 block">
                    Robotics Engineering Relevance
                  </span>
                  <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
                    {course.roboticsRelevance}
                  </p>
                </div>
              )}

              {/* Access, Licence & Verification Details */}
              {(course.freeStatus ||
                course.accessStatus ||
                course.license ||
                course.verifiedAt ||
                course.lastVerified ||
                course.accessLimitations ||
                course.verificationNote ||
                course.evidenceNote) && (
                <div className="p-3.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
                    {(course.freeStatus || course.accessStatus) && (
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {course.freeStatus || course.accessStatus}
                      </span>
                    )}
                    {course.verificationStatus && (
                      <>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span
                          className={
                            course.verificationStatus === 'Unverified'
                              ? 'text-amber-700 dark:text-amber-400 font-semibold'
                              : 'text-emerald-700 dark:text-emerald-400 font-semibold'
                          }
                        >
                          Link {course.verificationStatus}
                        </span>
                      </>
                    )}
                    {course.license && (
                      <>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span>Licence: {course.license}</span>
                      </>
                    )}
                    {(course.lastVerified || course.verifiedAt) && (
                      <>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span className="text-zinc-400 dark:text-zinc-500">
                          Checked {course.lastVerified || course.verifiedAt}
                        </span>
                      </>
                    )}
                  </div>
                  {course.hardwareRequirementLevel && (
                    <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      <span className="font-semibold">Hardware requirement:</span>{' '}
                      {course.hardwareRequirementLevel}
                    </p>
                  )}
                  {course.commercialUseRestrictions && (
                    <p className="text-[11.5px] text-zinc-700 dark:text-zinc-200 leading-relaxed">
                      <span className="font-semibold">Commercial-use terms:</span>{' '}
                      {course.commercialUseRestrictions}
                    </p>
                  )}
                  {course.accessLimitations && (
                    <p className="text-[11.5px] text-amber-800 dark:text-amber-300 leading-relaxed">
                      <span className="font-semibold">Access note:</span> {course.accessLimitations}
                    </p>
                  )}
                  {(course.verificationNote || course.evidenceNote) && (
                    <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {course.verificationNote || course.evidenceNote}
                    </p>
                  )}
                </div>
              )}

              {/* Foundation Model / VLA / World Model Access & Licensing Matrix */}
              {course.foundationModelProfile && (
                <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 overflow-hidden bg-white dark:bg-[#111114]">
                  <div className="px-4 py-2.5 bg-zinc-50/90 dark:bg-zinc-900/70 border-b border-zinc-200/75 dark:border-zinc-800 flex items-center justify-between gap-2">
                    <h4 className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-700 dark:text-zinc-200">
                      Model Access, Weights & Compute Matrix
                    </h4>
                    <span className="text-[10.5px] font-mono text-indigo-600 dark:text-indigo-400">
                      {course.resourceType || course.format}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-zinc-200/70 dark:bg-zinc-800/80 text-xs">
                    {[
                      { label: 'Research Paper', value: course.foundationModelProfile.paperAvailability },
                      { label: 'Source Code', value: course.foundationModelProfile.sourceCodeAvailability },
                      { label: 'Pretrained Weights', value: course.foundationModelProfile.weightAvailability },
                      { label: 'Dataset Availability', value: course.foundationModelProfile.datasetAvailability },
                      { label: 'Inference Instructions', value: course.foundationModelProfile.inferenceInstructions },
                      { label: 'Training / Fine-Tuning', value: course.foundationModelProfile.trainingInstructions },
                      { label: 'GPU / Compute Requirements', value: course.foundationModelProfile.gpuRequirements },
                      { label: 'Commercial-Use Permissions', value: course.foundationModelProfile.commercialUsePermissions },
                    ].map((row) => (
                      <div key={row.label} className="p-3 bg-white dark:bg-[#111114] space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                          {row.label}
                        </span>
                        <p className="text-[11.5px] text-zinc-700 dark:text-zinc-200 leading-snug">
                          {row.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Practical Robotics Project Blueprint */}
              {course.roboticsProjectProfile && (
                <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 overflow-hidden bg-white dark:bg-[#111114] space-y-0">
                  <div className="px-4 py-3 bg-zinc-50/90 dark:bg-zinc-900/70 border-b border-zinc-200/75 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                        Project #{course.roboticsProjectProfile.projectNumber < 10 ? `0${course.roboticsProjectProfile.projectNumber}` : course.roboticsProjectProfile.projectNumber}
                      </span>
                      {course.roboticsProjectProfile.isFlagship && (
                        <>
                          <span className="text-zinc-300 dark:text-zinc-700">·</span>
                          <span className="text-zinc-900 dark:text-zinc-100 font-semibold">
                            Flagship Build
                          </span>
                        </>
                      )}
                      {course.estimatedDuration && (
                        <>
                          <span className="text-zinc-300 dark:text-zinc-700">·</span>
                          <span className="text-zinc-500 dark:text-zinc-400">
                            {course.estimatedDuration}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-4 space-y-4 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                        Estimated Hardware Cost Note
                      </span>
                      <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
                        {course.roboticsProjectProfile.estimatedCostNote}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                        Required Skills
                      </span>
                      <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {course.roboticsProjectProfile.skills.join(' · ')}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                        Bill of Materials (BOM)
                      </span>
                      <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-snug">
                        {course.roboticsProjectProfile.bom.map((item, idx) => (
                          <li key={idx}>· {item}</li>
                        ))}
                      </ul>
                    </div>

                    {course.roboticsProjectProfile.circuitDiagramNotes && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                          Electrical & Wiring Notes
                        </span>
                        <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {course.roboticsProjectProfile.circuitDiagramNotes}
                        </p>
                      </div>
                    )}

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                        Build & Validation Steps
                      </span>
                      <ol className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-relaxed list-decimal list-inside">
                        {course.roboticsProjectProfile.buildSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {course.roboticsProjectProfile.troubleshootingTips.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                          Common Failure Modes & Troubleshooting
                        </span>
                        <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-snug">
                          {course.roboticsProjectProfile.troubleshootingTips.map((tip, idx) => (
                            <li key={idx}>· {tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {course.roboticsProjectProfile.safetyValidation.length > 0 && (
                      <div className="p-3 rounded-lg bg-amber-50/70 dark:bg-amber-950/25 border border-amber-300/70 dark:border-amber-500/30 space-y-1">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
                          Safety & Bring-Up Checklist
                        </span>
                        <ul className="space-y-0.5 text-[11.5px] text-amber-950/90 dark:text-amber-200/90 leading-snug">
                          {course.roboticsProjectProfile.safetyValidation.map((item, idx) => (
                            <li key={idx}>· {item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Direct Build Links */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {course.roboticsProjectProfile.assemblyGuideUrl && (
                        <a
                          href={course.roboticsProjectProfile.assemblyGuideUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-zinc-200/80 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                        >
                          <span>Assembly Guide</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {course.roboticsProjectProfile.cadFilesUrl && (
                        <a
                          href={course.roboticsProjectProfile.cadFilesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-zinc-200/80 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                        >
                          <span>CAD / STL Files</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {course.roboticsProjectProfile.firmwareOrRepoUrl && (
                        <a
                          href={course.roboticsProjectProfile.firmwareOrRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-zinc-200/80 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                        >
                          <span>Code / Firmware Repo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {course.roboticsProjectProfile.demoUrl && (
                        <a
                          href={course.roboticsProjectProfile.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 border border-zinc-200/80 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                        >
                          <span>Demo / Docs</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Required Hardware & Software */}
              {((course.requiredHardware && course.requiredHardware.length > 0) ||
                (course.requiredSoftware && course.requiredSoftware.length > 0)) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.requiredHardware && course.requiredHardware.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                      <h4 className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                        <Cpu className="w-3 h-3" />
                        <span>Hardware / Bench Gear</span>
                      </h4>
                      <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-snug">
                        {course.requiredHardware.map((item, idx) => (
                          <li key={idx}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {course.requiredSoftware && course.requiredSoftware.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-white dark:bg-[#111114] border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                      <h4 className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                        <Wrench className="w-3 h-3" />
                        <span>Free Software / Tools</span>
                      </h4>
                      <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-300 leading-snug">
                        {course.requiredSoftware.map((item, idx) => (
                          <li key={idx}>· {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Safety Notes */}
              {course.safetyNotes && course.safetyNotes.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-300/70 dark:border-amber-500/30 space-y-1.5">
                  <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>Hardware & Lab Safety Notes</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-amber-950/90 dark:text-amber-200/90 leading-relaxed">
                    {course.safetyNotes.map((note, idx) => (
                      <li key={idx}>· {note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab Navigation */}
              <div className="border-b border-zinc-200/80 dark:border-zinc-800 overflow-x-auto">
                <div className="flex gap-5 text-[13px] font-medium whitespace-nowrap">
                  {course.modules.length > 0 && (
                    <button
                      onClick={() => setActiveTab('syllabus')}
                      className={`relative pb-3 transition-colors ${
                        activeTab === 'syllabus'
                          ? 'text-zinc-950 dark:text-white font-semibold'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <span>Syllabus ({course.modules.length})</span>
                      {completedCount > 0 && (
                        <span className="ml-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {completedCount}/{course.modules.length}
                        </span>
                      )}
                      {activeTab === 'syllabus' && (
                        <span className="absolute inset-x-0 bottom-0 h-[2px] bg-zinc-950 dark:bg-white rounded-full" />
                      )}
                    </button>
                  )}

                  {hasResourcesOrProjects && (
                    <button
                      onClick={() => setActiveTab('resources')}
                      className={`relative pb-3 transition-colors inline-flex items-center gap-1.5 ${
                        activeTab === 'resources'
                          ? 'text-zinc-950 dark:text-white font-semibold'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>
                        Resources & Projects ({totalResourcesTabCount})
                      </span>
                      {activeTab === 'resources' && (
                        <span className="absolute inset-x-0 bottom-0 h-[2px] bg-zinc-950 dark:bg-white rounded-full" />
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => setActiveTab('outcomes')}
                    className={`relative pb-3 transition-colors ${
                      activeTab === 'outcomes'
                        ? 'text-zinc-950 dark:text-white font-semibold'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    <span>Outcomes</span>
                    {activeTab === 'outcomes' && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-zinc-950 dark:bg-white rounded-full" />
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('notes')}
                    className={`relative pb-3 transition-colors inline-flex items-center gap-1.5 ${
                      activeTab === 'notes'
                        ? 'text-zinc-950 dark:text-white font-semibold'
                        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    <StickyNote className="w-3.5 h-3.5" />
                    <span>My Notes</span>
                    {userNotes[course.id] && (
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                    )}
                    {activeTab === 'notes' && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-zinc-950 dark:bg-white rounded-full" />
                    )}
                  </button>
                </div>
              </div>

              {/* Tab 1: Syllabus */}
              {activeTab === 'syllabus' && course.modules.length > 0 && (
                <div className="space-y-2">
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl overflow-hidden">
                    {course.modules.map((mod) => {
                      const isCompleted = completedLessons.includes(mod.id);
                      return (
                        <div
                          key={mod.id}
                          onClick={() => {
                            if (isPlayable && onPlayCourse) {
                              onPlayCourse(course, mod.id);
                            } else if (onToggleLessonComplete) {
                              onToggleLessonComplete(course.id, mod.id);
                            }
                          }}
                          className="group px-3.5 py-3 bg-white dark:bg-[#111114] hover:bg-zinc-50 dark:hover:bg-zinc-900/80 flex items-center justify-between gap-3 text-xs transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {onToggleLessonComplete ? (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleLessonComplete(course.id, mod.id);
                                }}
                                className="text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
                                title={isCompleted ? 'Mark incomplete' : 'Mark completed'}
                                aria-label={isCompleted ? 'Mark incomplete' : 'Mark completed'}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <Circle className="w-4 h-4 text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-500" />
                                )}
                              </button>
                            ) : (
                              <span className="font-mono text-[11px] text-zinc-400 w-5 text-center shrink-0 tabular-nums">
                                {mod.id}
                              </span>
                            )}
                            <div className="min-w-0">
                              <span
                                className={`font-medium block truncate transition-colors ${
                                  isCompleted
                                    ? 'text-zinc-400 dark:text-zinc-500 line-through'
                                    : 'text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                                }`}
                              >
                                {mod.title}
                              </span>
                              {mod.topic && (
                                <span className="text-[11px] text-zinc-400 dark:text-zinc-500 block truncate">
                                  {mod.topic}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0 font-mono text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums">
                            {mod.duration && <span>{mod.duration}</span>}
                            {isPlayable && onPlayCourse && (
                              <span className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 group-hover:bg-indigo-600 text-zinc-600 dark:text-zinc-300 group-hover:text-white flex items-center justify-center transition-colors">
                                <Play className="w-2.5 h-2.5 ml-0.5 fill-current" />
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {typeof course.lectureCount === 'number' && course.lectureCount > course.modules.length && (
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 text-center pt-1.5">
                      + {course.lectureCount - course.modules.length} additional lectures available on official platform
                    </p>
                  )}
                </div>
              )}

              {/* Tab: Verified Supplementary Resources, Research Papers, Datasets, Weights & Projects */}
              {activeTab === 'resources' && hasResourcesOrProjects && (
                <div className="space-y-6">
                  {researchPapers.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Research Papers ({researchPapers.length})
                      </h4>
                      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl overflow-hidden">
                        {researchPapers.map((paper, idx) => (
                          <div key={`${paper.url}-${idx}`} className="p-3.5 bg-white dark:bg-[#111114] space-y-1">
                            <a
                              href={paper.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug inline-flex items-center gap-1.5"
                            >
                              <span>{paper.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                            </a>
                            <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                              {paper.authors && <span>{paper.authors}</span>}
                              {paper.authors && paper.year && <span>·</span>}
                              {paper.year && <span>{paper.year}</span>}
                              {paper.venue && (
                                <>
                                  <span>·</span>
                                  <span>{paper.venue}</span>
                                </>
                              )}
                              <span>·</span>
                              <span className="text-emerald-700 dark:text-emerald-400">
                                {paper.accessStatus}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {pretrainedWeights.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Pretrained Model Weights ({pretrainedWeights.length})
                      </h4>
                      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl overflow-hidden">
                        {pretrainedWeights.map((w, idx) => (
                          <div key={`${w.url}-${idx}`} className="p-3.5 bg-white dark:bg-[#111114] space-y-1">
                            <a
                              href={w.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug inline-flex items-center gap-1.5"
                            >
                              <span>{w.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                            </a>
                            <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                              <span
                                className={
                                  w.accessStatus === 'Public pretrained weights'
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-amber-700 dark:text-amber-400'
                                }
                              >
                                {w.accessStatus}
                              </span>
                              {w.license && (
                                <>
                                  <span>·</span>
                                  <span>{w.license}</span>
                                </>
                              )}
                              {w.commercialUse && (
                                <>
                                  <span>·</span>
                                  <span>{w.commercialUse}</span>
                                </>
                              )}
                            </div>
                            {w.gpuRequirements && (
                              <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 leading-snug">
                                Compute: {w.gpuRequirements}
                              </p>
                            )}
                            {w.notes && (
                              <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 leading-snug">
                                {w.notes}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {datasets.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Robot Datasets ({datasets.length})
                      </h4>
                      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl overflow-hidden">
                        {datasets.map((ds, idx) => (
                          <div key={`${ds.url}-${idx}`} className="p-3.5 bg-white dark:bg-[#111114] space-y-1">
                            <a
                              href={ds.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug inline-flex items-center gap-1.5"
                            >
                              <span>{ds.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                            </a>
                            <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                              <span className="text-emerald-700 dark:text-emerald-400">{ds.accessStatus}</span>
                              {ds.license && (
                                <>
                                  <span>·</span>
                                  <span>{ds.license}</span>
                                </>
                              )}
                            </div>
                            {ds.notes && (
                              <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 leading-snug">
                                {ds.notes}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {assignments.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Labs, Problem Sets & Assignments ({assignments.length})
                      </h4>
                      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl overflow-hidden">
                        {assignments.map((asgn, idx) => (
                          <div key={`${asgn.title}-${idx}`} className="p-3.5 bg-white dark:bg-[#111114] space-y-1">
                            {asgn.url ? (
                              <a
                                href={asgn.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug inline-flex items-center gap-1.5"
                              >
                                <span>{asgn.title}</span>
                                <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                              </a>
                            ) : (
                              <div className="text-xs font-semibold text-zinc-950 dark:text-white leading-snug">
                                {asgn.title}
                              </div>
                            )}
                            <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 leading-snug">
                              {asgn.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {supplementaryResources.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Verified Supplementary Resources ({supplementaryResources.length})
                      </h4>
                      <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl overflow-hidden">
                        {supplementaryResources.map((res, idx) => (
                          <div key={`${res.url}-${idx}`} className="p-3.5 bg-white dark:bg-[#111114] space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <a
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors leading-snug inline-flex items-center gap-1.5"
                              >
                                <span>{res.title}</span>
                                <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                              </a>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                              <span>{res.kind}</span>
                              <span>·</span>
                              <span>{res.provider}</span>
                              <span>·</span>
                              <span className="text-emerald-700 dark:text-emerald-400">{res.accessStatus}</span>
                              {res.license && (
                                <>
                                  <span>·</span>
                                  <span>{res.license}</span>
                                </>
                              )}
                            </div>
                            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                              {res.description}
                            </p>
                            {res.accessLimitations && (
                              <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-snug">
                                Note: {res.accessLimitations}
                              </p>
                            )}
                            {res.evidenceNote && (
                              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 leading-snug">
                                {res.evidenceNote} (verified {res.verifiedAt})
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {practicalProjects.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Hands-On Practical Projects ({practicalProjects.length})
                      </h4>
                      <div className="space-y-2.5">
                        {practicalProjects.map((proj) => {
                          const isExpanded = expandedProjectIds.includes(proj.id);
                          return (
                            <div
                              key={proj.id}
                              className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden"
                            >
                              <button
                                onClick={() => toggleProjectExpanded(proj.id)}
                                className="w-full p-3.5 text-left flex items-start justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/70 transition-colors"
                              >
                                <div className="space-y-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                                    <span>Project #{proj.number}</span>
                                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                                    <span className="text-zinc-600 dark:text-zinc-300">{proj.difficulty}</span>
                                  </div>
                                  <h5 className="text-xs font-semibold text-zinc-950 dark:text-white leading-snug">
                                    {proj.title}
                                  </h5>
                                  <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 leading-snug">
                                    {proj.levelRationale}
                                  </p>
                                </div>
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                                )}
                              </button>

                              {isExpanded && (
                                <div className="px-3.5 pb-4 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 space-y-3 text-xs">
                                  <div>
                                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                      Prerequisites
                                    </span>
                                    <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                      {proj.prerequisites.join(' · ')}
                                    </p>
                                  </div>

                                  <div>
                                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                      Learning Objectives
                                    </span>
                                    <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                      {proj.learningObjectives.map((obj, idx) => (
                                        <li key={idx}>· {obj}</li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                      Build Outline
                                    </span>
                                    <ol className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-relaxed list-decimal list-inside">
                                      {proj.buildOutline.map((step, idx) => (
                                        <li key={idx}>{step}</li>
                                      ))}
                                    </ol>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                        Bill of Materials (BOM)
                                      </span>
                                      <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-snug">
                                        {proj.bom.map((item, idx) => (
                                          <li key={idx}>· {item}</li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div>
                                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                        Tools & Free Software
                                      </span>
                                      <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-snug">
                                        {proj.toolsAndSoftware.map((tool, idx) => (
                                          <li key={idx}>· {tool}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>

                                  <div>
                                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                      Deliverables & Acceptance Criteria
                                    </span>
                                    <ul className="space-y-1 text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                      {proj.deliverables.map((del, idx) => (
                                        <li key={`d-${idx}`}>· Deliverable: {del}</li>
                                      ))}
                                      {proj.acceptanceCriteria.map((ac, idx) => (
                                        <li key={`a-${idx}`} className="text-emerald-800 dark:text-emerald-300">
                                          · Pass criterion: {ac}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  {proj.safetyNotes.length > 0 && (
                                    <div className="p-2.5 rounded-lg bg-amber-50/70 dark:bg-amber-950/25 border border-amber-300/70 dark:border-amber-500/30 space-y-1">
                                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-300 font-semibold block">
                                        Safety Notes
                                      </span>
                                      <ul className="space-y-0.5 text-[11.5px] text-amber-950/90 dark:text-amber-200/90 leading-snug">
                                        {proj.safetyNotes.map((s, idx) => (
                                          <li key={idx}>· {s}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {proj.referenceLinks.length > 0 && (
                                    <div className="space-y-1">
                                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                                        Reference Links
                                      </span>
                                      <div className="flex flex-wrap gap-x-3 gap-y-1">
                                        {proj.referenceLinks.map((ref, idx) => (
                                          <a
                                            key={idx}
                                            href={ref.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                                            title={ref.provider}
                                          >
                                            <span>{ref.title}</span>
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        ))}
                                      </div>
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

                  {foundationProjects.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                        Associated Foundation Projects ({foundationProjects.length})
                      </h4>
                      <div className="space-y-2.5">
                        {foundationProjects.map((proj) => {
                          const isExpanded = expandedProjectIds.includes(proj.id);
                          return (
                            <div
                              key={proj.id}
                              className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden"
                            >
                              <button
                                onClick={() => toggleProjectExpanded(proj.id)}
                                className="w-full p-3.5 text-left flex items-start justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/70 transition-colors"
                              >
                                <div className="space-y-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] font-mono text-indigo-600 dark:text-indigo-400 tabular-nums">
                                    <span>Project #{proj.number}</span>
                                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                                    <span className="text-zinc-600 dark:text-zinc-300">{proj.track}</span>
                                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                                    <span className="text-zinc-600 dark:text-zinc-300">{proj.difficulty}</span>
                                  </div>
                                  <h5 className="text-xs font-semibold text-zinc-950 dark:text-white leading-snug">
                                    {proj.title}
                                  </h5>
                                  <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 leading-snug">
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
                                <div className="px-3.5 pb-4 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 space-y-2.5 text-xs">
                                  <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                                    <span>Language: {proj.implementationLanguage}</span>
                                    <span>·</span>
                                    <span>Libraries: {proj.suggestedLibraries.join(', ')}</span>
                                  </div>
                                  <div>
                                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                      Required Skills & Prerequisites
                                    </span>
                                    <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                      {proj.requiredSkills.join(' · ')}
                                    </p>
                                  </div>
                                  <div>
                                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block mb-1">
                                      Completion Criteria
                                    </span>
                                    <ul className="space-y-1 text-emerald-800 dark:text-emerald-300 leading-relaxed">
                                      {proj.completionCriteria.map((criterion, idx) => (
                                        <li key={idx}>· {criterion}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  {proj.relatedResources.length > 0 && (
                                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                                      {proj.relatedResources.map((ref, idx) => (
                                        <a
                                          key={idx}
                                          href={ref.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                                        >
                                          <span>{ref.title}</span>
                                          <ExternalLink className="w-3 h-3" />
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

                  {course.repoSource === 'robotics-hardware' && (
                    <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 overflow-hidden">
                      <button
                        onClick={() => setShowToolchainReference((v) => !v)}
                        className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left hover:bg-zinc-100/70 dark:hover:bg-zinc-900/80 transition-colors"
                      >
                        <div>
                          <span className="text-xs font-semibold text-zinc-950 dark:text-white block">
                            Recommended Free Software & Toolchain ({ROBOTICS_HARDWARE_TOOLCHAIN.length} Tools)
                          </span>
                          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            Open-source first CAD, EDA, RTOS, ROS 2, simulation, and testing stack with limitation disclosures
                          </span>
                        </div>
                        {showToolchainReference ? (
                          <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
                        )}
                      </button>

                      {showToolchainReference && (
                        <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800/80 border-t border-zinc-200/70 dark:border-zinc-800/80">
                          {ROBOTICS_HARDWARE_TOOLCHAIN.map((tool) => (
                            <div key={tool.id} className="p-3 bg-white dark:bg-[#111114] space-y-1 text-xs">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <a
                                    href={tool.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center gap-1 truncate"
                                  >
                                    <span className="truncate">{tool.name}</span>
                                    <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
                                  </a>
                                  {tool.repoUrl && (
                                    <a
                                      href={tool.repoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 hover:underline shrink-0"
                                    >
                                      GitHub
                                    </a>
                                  )}
                                </div>
                                <span className="text-[10.5px] font-mono text-zinc-400 dark:text-zinc-500 shrink-0">
                                  {tool.category}
                                </span>
                              </div>
                              <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                                {tool.accessStatus}
                                {tool.license ? ` · ${tool.license}` : ''}
                              </div>
                              <p className="text-[11.5px] text-zinc-600 dark:text-zinc-300 leading-snug">
                                {tool.description}
                              </p>
                              {tool.limitations && (
                                <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-snug">
                                  Limitation: {tool.limitations}
                                </p>
                              )}
                              {tool.hardwareCostNote && (
                                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                                  Hardware note: {tool.hardwareCostNote}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Learning Outcomes */}
              {activeTab === 'outcomes' && (
                <ul className="space-y-3 text-[13px] text-zinc-600 dark:text-zinc-300">
                  {course.learningOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tab 3: Study Notes */}
              {activeTab === 'notes' && (
                <div className="space-y-3">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Save personal study plans, lecture takeaways, or problem set milestones. Notes are stored locally in your browser.
                  </p>
                  <textarea
                    value={currentNote}
                    onChange={(e) => setCurrentNote(e.target.value)}
                    placeholder="Write your study notes, key formulas, or milestones..."
                    rows={6}
                    className="w-full p-3.5 text-xs bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 font-mono leading-relaxed"
                  />
                  <div className="flex items-center justify-between">
                    <button
                      onClick={handleSaveNote}
                      className="px-4 py-2 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold rounded-lg transition-colors"
                    >
                      Save Notes
                    </button>
                    {isSavedToastVisible && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium inline-flex items-center gap-1 animate-fade-in">
                        <Check className="w-3.5 h-3.5" />
                        Notes saved
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Collection Management */}
              <div className="pt-2 border-t border-zinc-200/75 dark:border-zinc-800/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                    Learning Collections
                  </h4>
                  <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 tabular-nums">
                    {collections.length} total
                  </span>
                </div>
                {collections.length === 0 ? (
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    Create a collection in the sidebar to organize courses into custom curricula.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {collections.map((col) => {
                      const isInCol = col.courseIds.includes(course.id);
                      return (
                        <button
                          key={col.id}
                          onClick={() => onToggleCourseInCollection(col.id, course.id)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium border transition-all ${
                            isInCol
                              ? 'bg-indigo-50/70 dark:bg-indigo-500/10 border-indigo-300 dark:border-indigo-500/40 text-indigo-950 dark:text-indigo-200'
                              : 'bg-white dark:bg-zinc-900/50 border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/80'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FolderPlus className={`w-3.5 h-3.5 shrink-0 ${isInCol ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400'}`} />
                            <span className="truncate">{col.name}</span>
                          </div>
                          <span className={`text-[11px] font-mono shrink-0 ${isInCol ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'text-zinc-400'}`}>
                            {isInCol ? 'Included' : '+ Add'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Related Courses */}
              {relatedCourses.length > 0 && (
                <div className="pt-2 border-t border-zinc-200/75 dark:border-zinc-800/80 space-y-3">
                  <h4 className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
                    Related Courses
                  </h4>
                  <div className="space-y-2">
                    {relatedCourses.map((rel) => (
                      <div
                        key={rel.id}
                        onClick={() => onSelectCourse(rel)}
                        className="p-3 bg-white dark:bg-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold mb-0.5">
                            #{rel.repoOrder} {rel.code} · {rel.institution}
                          </div>
                          <h5 className="text-xs font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                            {rel.title}
                          </h5>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                            {rel.instructor}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
