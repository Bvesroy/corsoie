import {
  ROBOTICS_ROADMAP_MODULES,
  ROBOTICS_ROADMAP_PHASES,
  ROBOTICS_PROGRESSIVE_STAGES,
} from './roboticsRoadmap/index.ts';
import { HARDWARE_EMBEDDED_ROADMAP } from './hardwareRoadmap/index.ts';
import { RoadmapDefinition, RoadmapId } from '../types/roadmap.ts';

export const ROBOTICS_ENGINEERING_ROADMAP: RoadmapDefinition = {
  id: 'robotics-engineering',
  shortTitle: 'Robotics Engineering',
  title: 'Robotics Engineering Roadmap',
  subtitle:
    'Updated complete zero-paid-resource full-stack Robotics Engineering curriculum covering all 19 modules and 102 subtopics—from Math Foundations, Electronics, CAD, and Classical Control to ROS 2, Simulation, LeRobot, VLA Foundation Models, Real-Time Systems, ISO 10218:2025 Safety, and Real-World Builds.',
  badgeLabel: 'Updated · 19 Modules · 102 Subtopics',
  progressiveTitle:
    'Progressive Learning Path: Beginner to Autonomous Robot Engineer',
  progressiveSubtitle:
    'Follow these five sequential stages across 16–18 months (part-time) or 9–12 months (full-time). Every stage culminates in a real physical or sim-to-sim validated robot deliverable.',
  checklistSubtitle:
    'Track every required robotics topic from Math Foundations through Real-World Robot Projects.',
  exportFilename: 'robotics-engineering-roadmap-curriculum.md',
  storageKey: 'athenaeum_robotics_roadmap_progress',
  phases: ROBOTICS_ROADMAP_PHASES,
  modules: ROBOTICS_ROADMAP_MODULES,
  progressiveStages: ROBOTICS_PROGRESSIVE_STAGES,
};

export const ROADMAPS_REGISTRY: RoadmapDefinition[] = [
  ROBOTICS_ENGINEERING_ROADMAP,
  HARDWARE_EMBEDDED_ROADMAP,
];

export const getRoadmapById = (id: RoadmapId): RoadmapDefinition =>
  ROADMAPS_REGISTRY.find((r) => r.id === id) || ROBOTICS_ENGINEERING_ROADMAP;

export const getRoadmapStats = (roadmap: RoadmapDefinition) => {
  const totalModules = roadmap.modules.length;
  const totalSubtopics = roadmap.modules.reduce(
    (sum, mod) => sum + mod.subtopics.length,
    0
  );
  const totalResources = roadmap.modules.reduce(
    (sum, mod) =>
      sum + mod.subtopics.reduce((subSum, sub) => subSum + sub.resources.length, 0),
    0
  );
  const linkedCorsoeCount = new Set(
    roadmap.modules.flatMap((mod) =>
      mod.subtopics.flatMap((sub) =>
        sub.resources
          .map((res) => res.corsoeCourseId)
          .filter((id): id is string => Boolean(id))
      )
    )
  ).size;

  return {
    totalModules,
    totalSubtopics,
    totalResources,
    linkedCorsoeCount,
    totalProjects: roadmap.practicalProjects?.length ?? 0,
    totalTools: roadmap.toolchain?.length ?? 0,
  };
};
