export type CategoryType =
  | 'all'
  | 'calculus'
  | 'cybersecurity'
  | 'ai'
  | 'cs'
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'robotics'
  | 'engineering';

export type Difficulty = 'Introductory' | 'Intermediate' | 'Advanced';

export type Platform =
  | 'MIT OCW'
  | 'Stanford Online'
  | 'Harvard University'
  | 'UC Berkeley'
  | 'Carnegie Mellon'
  | 'Caltech'
  | 'YouTube'
  | 'YouTube Channel'
  | 'Google Drive'
  | 'edX'
  | 'Coursera'
  | 'University Courseware'
  | 'OSSU / Computer Science'
  | 'Zero to AI / GitHub'
  | 'Coding Interview University / GitHub'
  | 'AI Engineering from Scratch / Web'
  | 'Open Culture'
  | 'GitHub Repository'
  | 'GitLab Repository'
  | 'Open Courseware'
  | 'Technical Documentation'
  | 'Official Documentation'
  | 'Open Textbook'
  | 'Interactive Tutorial'
  | 'Online Course'
  | 'Programming Library'
  | 'Standards & Government'
  | 'Hugging Face'
  | 'arXiv / Research Paper'
  | 'Dataset Portal'
  | 'Simulation Framework'
  | 'NVIDIA Developer'
  | 'ETH Zurich'
  | 'University of Bonn'
  | 'University of Toronto'
  | 'PyTorch'
  | 'Google Developers'
  | 'fast.ai'
  | 'OpenAI'
  | 'ROS 2 Official'
  | 'Hardware Build Guide';

export type RoboticsHardwareSection =
  | '03 — Electronics for Robotics'
  | '04 — Mechanical Design and Manufacturing'
  | '05 — Actuators and Sensors'
  | '17 — Embedded and Real-Time Systems'
  | '18 — Robotics Safety, Testing, and Validation';

export type RoboticsCurriculumDomain =
  | 'Domain 01 — Mathematics & Programming Foundations'
  | 'Domain 02 — Hardware, Electronics & Embedded Systems'
  | 'Domain 03 — Kinematics, Dynamics, Control & Estimation'
  | 'Domain 04 — Perception, SLAM, Navigation, ROS 2 & Simulation'
  | 'Domain 05 — Robotics AI, RL, Imitation & Foundation Models'
  | 'Practical Robotics Projects';

export type HardwareRequirementLevel =
  | 'Software / CPU only'
  | 'GPU / Cloud compute recommended'
  | 'Physical hardware required';

export type ResourceKind =
  | 'Complete course'
  | 'Lecture series'
  | 'Video playlist'
  | 'Textbook'
  | 'Documentation'
  | 'Tutorial'
  | 'Interactive tutorial'
  | 'Exercise collection'
  | 'Assignment / Lab'
  | 'Assignment'
  | 'Simulation'
  | 'Simulation environment'
  | 'GitHub repository'
  | 'Programming library'
  | 'Practical project'
  | 'Project'
  | 'Practical tutorial'
  | 'Reference material'
  | 'Manufacturer application note'
  | 'Build guide'
  | 'Hardware guide'
  | 'CAD resource'
  | 'Circuit diagram'
  | 'Research paper'
  | 'Dataset'
  | 'Pretrained model'
  | 'Standard / Standard overview';

export type FreeAccessStatus =
  | 'Free access'
  | 'Open-source'
  | 'Public documentation'
  | 'Free to audit'
  | 'Free with limitations'
  | 'Full standard may require purchase';

export type FreeClassification =
  | 'Completely free'
  | 'Free course materials'
  | 'Free textbook'
  | 'Free documentation'
  | 'Free course'
  | 'Free to audit'
  | 'Free audit'
  | 'Free with registration'
  | 'Free registration required'
  | 'Freely available research paper'
  | 'Public source code'
  | 'Public pretrained weights'
  | 'Restricted pretrained weights'
  | 'Research-only license'
  | 'Paid hardware required'
  | 'Paid cloud compute potentially required'
  | 'Partially free'
  | 'Access requires verification'
  | 'Access unknown';

export interface ResearchPaperRef {
  title: string;
  url: string;
  authors?: string;
  year?: number;
  venue?: string;
  accessStatus: FreeClassification;
}

export interface DatasetRef {
  title: string;
  url: string;
  license?: string;
  accessStatus: FreeClassification;
  notes?: string;
}

export interface PretrainedWeightRef {
  title: string;
  url: string;
  license?: string;
  accessStatus: FreeClassification;
  gpuRequirements?: string;
  commercialUse?: string;
  notes?: string;
}

export interface CourseAssignmentRef {
  title: string;
  url?: string;
  description: string;
}

export interface FoundationModelProfile {
  paperAvailability: string;
  sourceCodeAvailability: string;
  weightAvailability: string;
  datasetAvailability: string;
  inferenceInstructions: string;
  trainingInstructions: string;
  gpuRequirements: string;
  commercialUsePermissions: string;
}

export interface RoboticsProjectProfile {
  projectNumber: number;
  isFlagship: boolean;
  skills: string[];
  bom: string[];
  estimatedCostNote: string;
  assemblyGuideUrl?: string;
  circuitDiagramNotes?: string;
  cadFilesUrl?: string;
  firmwareOrRepoUrl?: string;
  demoUrl?: string;
  troubleshootingTips: string[];
  safetyValidation: string[];
  buildSteps: string[];
}

export interface SupplementaryResource {
  title: string;
  kind: ResourceKind;
  provider: string;
  url: string;
  description: string;
  accessStatus: FreeAccessStatus;
  accessLimitations?: string;
  license?: string;
  verifiedAt: string;
  evidenceNote: string;
}

export interface PracticalProject {
  id: string;
  number: number;
  title: string;
  difficulty: Difficulty;
  levelRationale: string;
  section: RoboticsHardwareSection;
  prerequisites: string[];
  learningObjectives: string[];
  buildOutline: string[];
  bom: string[];
  toolsAndSoftware: string[];
  deliverables: string[];
  acceptanceCriteria: string[];
  safetyNotes: string[];
  referenceLinks: { title: string; url: string; provider: string }[];
}

export interface FoundationProject {
  id: string;
  number: number;
  track: 'Mathematics Projects' | 'Programming Projects';
  title: string;
  description: string;
  requiredSkills: string[];
  prerequisiteCourses: string[];
  difficulty: Difficulty;
  implementationLanguage: string;
  suggestedLibraries: string[];
  completionCriteria: string[];
  relatedCourseIds: string[];
  relatedResources: { title: string; url: string }[];
}

export interface SoftwareToolEntry {
  id: string;
  name: string;
  category: string;
  url: string;
  repoUrl?: string;
  accessStatus: FreeAccessStatus;
  license?: string;
  limitations?: string;
  hardwareCostNote?: string;
  description: string;
  verifiedAt: string;
}

export interface ModuleItem {
  id: number;
  title: string;
  duration?: string;
  topic?: string;
  youtubeId?: string;
  driveFileId?: string;
}

export type RepoSourceType =
  | 'cs-video-courses'
  | 'math-science-video-lectures'
  | 'zero-to-ai'
  | 'coding-interview-university'
  | 'ai-engineering-from-scratch'
  | 'ethical-hacking-drive'
  | 'ethical-hacking-scratch'
  | 'open-culture-engineering'
  | 'open-culture-physics'
  | 'open-culture-math'
  | 'open-culture-astronomy'
  | 'open-culture-cs'
  | 'open-culture-biology'
  | 'ossu-cs'
  | 'ds-ml-github'
  | 'robotics-hardware'
  | 'robotics-math-programming'
  | 'robotics-curriculum'
  | 'custom';

export interface Course {
  id: string;
  code: string;
  title: string;
  description: string;
  category: CategoryType;
  subtopic: string;
  instructor?: string;
  institution: string;
  platform: Platform;
  difficulty: Difficulty;
  durationHours?: number;
  lectureCount?: number;
  sourceUrl: string;
  playlistId?: string;
  defaultVideoId?: string;
  driveFolderId?: string;
  thumbnailPattern:
    | 'ai-neural'
    | 'algorithms-graph'
    | 'calculus-curve'
    | 'cyber-security'
    | 'quantum-wave'
    | 'chemistry-lattice'
    | 'distributed-nodes'
    | 'classical-mechanics'
    | 'robotics-kinetics'
    | 'os-kernel'
    | 'linear-algebra'
    | 'data-systems'
    | 'nlp-transformer'
    | 'discrete-math';
  prerequisites: string[];
  learningOutcomes: string[];
  modules: ModuleItem[];
  year?: number;
  language: string;
  rating?: number;
  viewsEstimate?: string;
  format:
    | 'Full Lecture Series'
    | 'Complete Courseware'
    | 'Curated Video Lectures'
    | 'Full Courseware'
    | 'Practical Learning Track'
    | 'Interactive Notebooks & Exercises'
    | 'Curated Resource Track'
    | 'Reference & Practice Track'
    | 'Hands-On Project Track'
    | 'Documentation & Lab Reference'
    | 'Open Textbook & Interactive Labs'
    | 'Standards & Validation Guide'
    | 'Interactive Tutorial'
    | 'Programming Library & Reference'
    | 'YouTube Learning Channel'
    | 'Open-Source Repository'
    | 'Research Paper & Code'
    | 'Open Robot Dataset'
    | 'Foundation Model & Weights'
    | 'Simulation Framework'
    | 'Hardware & Build Project';
  repoOrder: number;
  repoSource: RepoSourceType;
  curriculumSection?: RoboticsHardwareSection;
  roboticsDomain?: RoboticsCurriculumDomain;
  hardwareRequirementLevel?: HardwareRequirementLevel;
  accessStatus?: FreeAccessStatus;
  accessLimitations?: string;
  commercialUseRestrictions?: string;
  license?: string;
  verifiedAt?: string;
  evidenceNote?: string;
  requiredHardware?: string[];
  requiredSoftware?: string[];
  safetyNotes?: string[];
  documentationUrl?: string;
  assignments?: CourseAssignmentRef[];
  researchPapers?: ResearchPaperRef[];
  datasets?: DatasetRef[];
  pretrainedWeights?: PretrainedWeightRef[];
  foundationModelProfile?: FoundationModelProfile;
  roboticsProjectProfile?: RoboticsProjectProfile;
  supplementaryResources?: SupplementaryResource[];
  practicalProjects?: PracticalProject[];
  // Robotics Mathematics & Programming Foundations structured metadata
  subcategory?: string;
  subject?: string;
  secondarySubjects?: string[];
  resourceType?: ResourceKind;
  provider?: string;
  topicsCovered?: string[];
  estimatedDuration?: string;
  exercisesAvailable?: boolean;
  projectsAvailable?: boolean;
  githubRepository?: string;
  accessType?: string;
  freeStatus?: FreeClassification;
  verificationStatus?: 'Verified' | 'Unverified';
  verificationNote?: string;
  lastVerified?: string;
  lastUpdated?: string;
  roboticsRelevance?: string;
  learningOrder?: number;
  tags?: string[];
  foundationProjects?: FoundationProject[];
}

export interface UserCollection {
  id: string;
  name: string;
  description?: string;
  courseIds: string[];
  createdAt: string;
  color?: string;
}

export interface LearningPathStage {
  stageNumber: number;
  title: string;
  focus: string;
  courseIds: string[];
  milestone: string;
  outcome: string;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  level: Difficulty;
  category: CategoryType;
  totalHours?: number;
  courseIds: string[];
  highlights: string[];
  stages?: LearningPathStage[];
  prerequisites?: string[];
  expectedOutcomes?: string[];
  practicalProjectIds?: string[];
  capstone?: string;
  domainGroup?: string;
}

export interface FilterState {
  search: string;
  category: CategoryType;
  subtopics: string[];
  difficulties: Difficulty[];
  platforms: string[];
  sort: 'repo' | 'learning-order' | 'popular' | 'rating' | 'duration-asc' | 'duration-desc' | 'lectures' | 'code' | 'title';
  viewMode: 'grid' | 'list';
  showOnlyBookmarked: boolean;
  activeCollectionId: string | null;
  activeLearningPathId: string | null;
}

export interface LessonCompletionEntry {
  courseId: string;
  lessonId: number;
  completedAt: string;
}
