import { Course, RoboticsCurriculumDomain } from '../../types/index.ts';
import { FOUNDATIONS_HARDWARE_SUPPLEMENTS_COURSES } from './foundationsHardwareSupplementsData.ts';
import { KINEMATICS_CONTROL_COURSES } from './kinematicsControlData.ts';
import { PERCEPTION_ROS_COURSES } from './perceptionRosData.ts';
import { MACHINE_LEARNING_ROBOTICS_COURSES } from './machineLearningData.ts';
import { REINFORCEMENT_LEARNING_ROBOTICS_COURSES } from './reinforcementLearningData.ts';
import { IMITATION_LEARNING_DATASETS_COURSES } from './imitationLearningData.ts';
import { FOUNDATION_MODELS_ROBOTICS_COURSES } from './foundationModelsData.ts';
import { ROBOTICS_PROJECTS_COURSES } from './projectsData.ts';
import { ROBOTICS_LEARNING_PATHS } from './roboticsPathsData.ts';

export {
  FOUNDATIONS_HARDWARE_SUPPLEMENTS_COURSES,
  KINEMATICS_CONTROL_COURSES,
  PERCEPTION_ROS_COURSES,
  MACHINE_LEARNING_ROBOTICS_COURSES,
  REINFORCEMENT_LEARNING_ROBOTICS_COURSES,
  IMITATION_LEARNING_DATASETS_COURSES,
  FOUNDATION_MODELS_ROBOTICS_COURSES,
  ROBOTICS_PROJECTS_COURSES,
  ROBOTICS_LEARNING_PATHS,
};

/**
 * All newly added Complete Robotics Engineering Curriculum courses, research resources,
 * datasets, foundation models, simulation environments, and 23 practical projects.
 */
export const ROBOTICS_CURRICULUM_COURSES: Course[] = [
  ...FOUNDATIONS_HARDWARE_SUPPLEMENTS_COURSES,
  ...KINEMATICS_CONTROL_COURSES,
  ...PERCEPTION_ROS_COURSES,
  ...MACHINE_LEARNING_ROBOTICS_COURSES,
  ...REINFORCEMENT_LEARNING_ROBOTICS_COURSES,
  ...IMITATION_LEARNING_DATASETS_COURSES,
  ...FOUNDATION_MODELS_ROBOTICS_COURSES,
  ...ROBOTICS_PROJECTS_COURSES,
];

/**
 * Existing pre-catalog courses that are cross-linked into the Complete Robotics Engineering
 * Curriculum (Domains 01–05) without duplicating their canonical URLs.
 */
export const ROBOTICS_CURRICULUM_EXISTING_IDS: string[] = [
  // Domain 01 — Math & Programming core university & foundation tracks
  'mit-18-06-linear-algebra',
  'mit-18-01-calculus',
  'mit-18-02-multivariable',
  'mit-6-006-algorithms',
  'harvard-cs50-intro',
  'berkeley-cs61a-sicp',
  'rf-math-18-mit-1805-prob-stats',
  'rf-math-24-boyd-convex-optimization',
  'rf-math-23-filterpy',
  'rf-math-08-eigen-cpp-library',
  'rf-math-30-ros-rep-103',
  'rf-math-32-modern-robotics-github',
  'rf-prog-02-harvard-cs50p',
  'rf-prog-10-opencv',
  'rf-prog-11-learncpp',
  'rf-prog-15-ros2-tutorials',
  'rf-prog-16-ros2-examples',
  'rf-prog-23-pro-git-book',
  'rf-prog-29-linux-command-line',
  'rf-prog-32-docker-getting-started',
  'rf-yt-05-steve-brunton',
  'rf-yt-06-brian-douglas',
  // Domain 02 — Robotics Hardware, Electronics, Mechanical & Embedded (rh-01..rh-20)
  'rh-01-mit-6002-circuits-electronics',
  'rh-02-greatscott-electronic-basics',
  'rh-03-ben-eater-digital-electronics',
  'rh-04-mcwhorter-arduino-microcontrollers',
  'rh-05-digikey-kicad-pcb-design',
  'rh-06-esp32-espidf-buses-power',
  'rh-07-jeff-hanson-engineering-statics',
  'rh-08-jeff-hanson-mechanics-of-materials',
  'rh-09-mangojelly-freecad-v1-cad',
  'rh-10-mit-2007-design-manufacturing-i',
  'rh-11-mit-272-elements-mechanical-design',
  'rh-12-dronebot-build-a-real-robot',
  'rh-13-articulated-robotics-mobile-robot',
  'rh-14-simplefoc-odrive-bldc-foc',
  'rh-15-miro-samek-modern-embedded-c',
  'rh-16-digikey-intro-to-rtos-freertos',
  'rh-17-digikey-intro-to-zephyr-rtos',
  'rh-18-bootlin-embedded-realtime-linux',
  'rh-19-firmware-testing-sil-hil-validation',
  'rh-20-robotics-safety-iso10218-hazard-analysis',
  // Domain 03 & 05 pre-existing flagship university courses
  'ossu-cs-55-modern-robotics',
  'stanford-cs223a-robotics',
  'stanford-cs229-ml',
  'stanford-cs231n-vision',
];

export const ROBOTICS_CURRICULUM_ALL_IDS: string[] = Array.from(
  new Set([
    ...ROBOTICS_CURRICULUM_EXISTING_IDS,
    ...ROBOTICS_CURRICULUM_COURSES.map((c) => c.id),
  ])
);

export interface RoboticsDomainMeta {
  id: RoboticsCurriculumDomain;
  shortLabel: string;
  code: string;
  summary: string;
}

export const ROBOTICS_CURRICULUM_DOMAINS: RoboticsDomainMeta[] = [
  {
    id: 'Domain 01 — Mathematics & Programming Foundations',
    shortLabel: 'Math & Programming',
    code: 'D01',
    summary: 'Linear algebra, calculus, Lie groups, optimization, Python, C++, CMake, Git, Linux & Docker.',
  },
  {
    id: 'Domain 02 — Hardware, Electronics & Embedded Systems',
    shortLabel: 'Hardware & Embedded',
    code: 'D02',
    summary: 'Circuits, op-amps, PCBs, CAD, 3D printing, actuators, RP2040/STM32/ESP32, RTOS, micro-ROS & safety.',
  },
  {
    id: 'Domain 03 — Kinematics, Dynamics, Control & Estimation',
    shortLabel: 'Kinematics & Control',
    code: 'D03',
    summary: 'MIT Underactuated/Manipulation, ETH Dynamics/AMR, Pinocchio, CasADi, Drake, MPC, Barfoot & Kalman filters.',
  },
  {
    id: 'Domain 04 — Perception, SLAM, Navigation, ROS 2 & Simulation',
    shortLabel: 'Perception, ROS 2 & Sim',
    code: 'D04',
    summary: 'ROS 2 Jazzy, ros2_control, Nav2, MoveIt 2, SLAM Toolbox, ORB-SLAM3, RTAB-Map, GTSAM, Open3D, Gazebo, MuJoCo & Isaac Lab.',
  },
  {
    id: 'Domain 05 — Robotics AI, RL, Imitation & Foundation Models',
    shortLabel: 'Robotics AI & VLAs',
    code: 'D05',
    summary: 'PyTorch, Deep RL (CS285/Spinning Up/CleanRL), LeRobot, ACT, Diffusion Policy, OXE/DROID/LIBERO, OpenPI (π0/π0.5), OpenVLA, GR00T & DreamerV3.',
  },
  {
    id: 'Practical Robotics Projects',
    shortLabel: '23 Practical Projects',
    code: 'PRJ',
    summary: '6 Flagship Builds (Line Follower, Self-Balancer, SO-101 Arm, ROS 2 SLAM, LeRobot Chore, Sim-to-Real Walking) + 17 specialist builds.',
  },
];
