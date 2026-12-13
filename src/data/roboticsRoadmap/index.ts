import { ROBOTICS_MODULES_01_TO_05 } from './modules01to05.ts';
import { ROBOTICS_MODULES_06_TO_10 } from './modules06to10.ts';
import { ROBOTICS_MODULES_11_TO_15 } from './modules11to15.ts';
import {
  ROBOTICS_MODULES_16_TO_19,
  ROBOTICS_PROGRESSIVE_STAGES,
} from './modules16to19.ts';
import { RoadmapModule, RoboticsRoadmapPhase } from '../../types/roadmap.ts';

export const ROBOTICS_ROADMAP_MODULES: RoadmapModule[] = [
  ...ROBOTICS_MODULES_01_TO_05,
  ...ROBOTICS_MODULES_06_TO_10,
  ...ROBOTICS_MODULES_11_TO_15,
  ...ROBOTICS_MODULES_16_TO_19,
];

export { ROBOTICS_PROGRESSIVE_STAGES };

export const ROBOTICS_ROADMAP_PHASES: RoboticsRoadmapPhase[] = [
  'Phase 1: Core Engineering Foundations',
  'Phase 2: Classical Robotics & Control',
  'Phase 3: Autonomy, ROS 2 & Simulation',
  'Phase 4: Embodied AI & Foundation Models',
  'Phase 5: Real-Time Deployment, Safety & Capstone Builds',
];

export const ROBOTICS_ROADMAP_STATS = (() => {
  const totalModules = ROBOTICS_ROADMAP_MODULES.length;
  const totalSubtopics = ROBOTICS_ROADMAP_MODULES.reduce(
    (sum, mod) => sum + mod.subtopics.length,
    0
  );
  const totalResources = ROBOTICS_ROADMAP_MODULES.reduce(
    (sum, mod) =>
      sum + mod.subtopics.reduce((subSum, sub) => subSum + sub.resources.length, 0),
    0
  );
  const linkedCorsoeCount = new Set(
    ROBOTICS_ROADMAP_MODULES.flatMap((mod) =>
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
  };
})();
