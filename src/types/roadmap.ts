import { PracticalProject, SoftwareToolEntry } from './index.ts';

export type RoadmapDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type RoadmapAccessStatus =
  | 'Completely Free'
  | 'Open-Source Code'
  | 'Free to Audit'
  | 'Free Educational Tier'
  | 'Restricted Standard (Free Summaries)';

export type RoadmapResourceKind =
  | 'University Course'
  | 'Video Playlist'
  | 'Open Textbook / PDF'
  | 'GitHub Repository'
  | 'Official Documentation'
  | 'Interactive Lab / Tutorial'
  | 'Research Paper + Code';

export type RoadmapResourceStatus =
  | 'Active'
  | 'Classic / Stable'
  | 'Legacy / Superseded Note';

export interface RoadmapResource {
  rank: number;
  title: string;
  provider: string;
  url: string;
  kind: RoadmapResourceKind;
  difficulty: RoadmapDifficulty;
  access: RoadmapAccessStatus;
  coverage: string;
  requirements: string;
  status: RoadmapResourceStatus;
  warningNote?: string;
  corsoeCourseId?: string;
}

export interface RoadmapSubtopic {
  id: string;
  title: string;
  summary: string;
  prerequisites: string[];
  estimatedDuration: string;
  recommendedSequence: string;
  practicalExercise: string;
  missingResourceWarning?: string;
  resources: RoadmapResource[];
}

export type RoadmapId = 'robotics-engineering' | 'robotics-hardware-embedded';

export type RoboticsRoadmapPhase =
  | 'Phase 1: Core Engineering Foundations'
  | 'Phase 2: Classical Robotics & Control'
  | 'Phase 3: Autonomy, ROS 2 & Simulation'
  | 'Phase 4: Embodied AI & Foundation Models'
  | 'Phase 5: Real-Time Deployment, Safety & Capstone Builds';

export interface RoadmapModule {
  id: string;
  number: string;
  phase: string;
  title: string;
  overview: string;
  estimatedDuration: string;
  prerequisites: string[];
  milestoneProject: string;
  subtopics: RoadmapSubtopic[];
}

export interface ProgressiveRoadmapStage {
  id: string;
  stageNumber: string;
  title: string;
  timeframe: string;
  level: RoadmapDifficulty | 'Beginner → Intermediate' | 'Intermediate → Advanced';
  goal: string;
  moduleNumbers: string[];
  capstoneOutcome: string;
  keyTools: string[];
}

export interface RoadmapDefinition {
  id: RoadmapId;
  shortTitle: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  progressiveTitle: string;
  progressiveSubtitle: string;
  checklistSubtitle: string;
  exportFilename: string;
  storageKey: string;
  phases: string[];
  modules: RoadmapModule[];
  progressiveStages: ProgressiveRoadmapStage[];
  practicalProjects?: PracticalProject[];
  toolchain?: SoftwareToolEntry[];
}
