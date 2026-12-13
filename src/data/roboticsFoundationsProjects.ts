import { FoundationProject } from '../types/index.ts';

export const ROBOTICS_FOUNDATIONS_PROJECTS: FoundationProject[] = [
  // ========================
  // MATHEMATICS PROJECTS (1–13)
  // ========================
  {
    id: 'rfp-01-vector-matrix-calculator',
    number: 1,
    track: 'Mathematics Projects',
    title: 'Vector and Matrix Calculator',
    description:
      'Build a tested Python/CLI calculator implementing dot products, cross products, matrix multiplication, transposes, determinants, inverses, and linear system solving (Gaussian elimination) from scratch and cross-checked against NumPy.',
    requiredSkills: ['Vector arithmetic', 'Matrix multiplication', 'Gaussian elimination', 'Unit testing'],
    prerequisiteCourses: ['3Blue1Brown — Essence of Linear Algebra', 'MIT 18.06 Linear Algebra', 'Official Python Tutorial'],
    difficulty: 'Introductory',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'pytest'],
    completionCriteria: [
      'Supports arbitrary-dimension vector dot/norm and 3D cross products with dimension mismatch validation.',
      'Solves Ax = b via partial-pivoting Gaussian elimination and detects singular matrices cleanly.',
      'All custom implementations agree with numpy.linalg within 1e-9 absolute tolerance across 20+ randomized test matrices.'
    ],
    relatedCourseIds: [
      'rf-math-01-3b1b-linear-algebra',
      'mit-18-06-linear-algebra',
      'rf-math-06-numpy-docs',
      'rf-prog-01-python-official-tutorial'
    ],
    relatedResources: [
      { title: '3Blue1Brown — Essence of Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
      { title: 'NumPy Documentation', url: 'https://numpy.org/doc/' }
    ]
  },
  {
    id: 'rfp-02-matrix-transformation-visualizer',
    number: 2,
    track: 'Mathematics Projects',
    title: 'Matrix Transformation Visualizer',
    description:
      'Create an interactive 2D/3D grid transformation visualizer demonstrating scaling, shearing, reflection, rotation, orthogonal projection, and determinant area/volume distortion in real time.',
    requiredSkills: ['Linear transformations', 'Basis vectors', 'Determinants', '2D/3D plotting'],
    prerequisiteCourses: ['3Blue1Brown — Essence of Linear Algebra', 'Interactive Linear Algebra — Georgia Tech', 'Matplotlib'],
    difficulty: 'Introductory',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'Matplotlib'],
    completionCriteria: [
      'Animates smooth linear interpolation from the identity grid I to any user-supplied 2x2 or 3x3 matrix A.',
      'Highlights transformed basis vectors (i-hat, j-hat, k-hat) and computes live determinant and rank.',
      'Visually distinguishes singular matrices (collapsed subspace) and reflection orientation flips (det < 0).'
    ],
    relatedCourseIds: [
      'rf-math-01-3b1b-linear-algebra',
      'rf-math-03-gatech-interactive-linear-algebra',
      'rf-prog-07-matplotlib'
    ],
    relatedResources: [
      { title: 'Interactive Linear Algebra — Georgia Tech', url: 'https://textbooks.math.gatech.edu/ila/' },
      { title: 'Matplotlib', url: 'https://matplotlib.org/' }
    ]
  },
  {
    id: 'rfp-03-eigenvalue-eigenvector-calculator',
    number: 3,
    track: 'Mathematics Projects',
    title: 'Eigenvalue and Eigenvector Calculator',
    description:
      'Implement power iteration, inverse iteration, and QR iteration to compute dominant and full eigensystems of symmetric and non-symmetric matrices, visualizing invariant directions used in inertia tensors and stability analysis.',
    requiredSkills: ['Eigenvalues & eigenvectors', 'QR factorization', 'Spectral theorem', 'Numerical convergence'],
    prerequisiteCourses: ['MIT 18.06 Linear Algebra', 'Linear Algebra Done Right — Sheldon Axler', 'SciPy Documentation'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Implements power iteration and QR iteration with convergence tolerance and iteration-cap diagnostics.',
      'Verifies A*v = lambda*v residuals < 1e-8 against scipy.linalg.eig on symmetric robotics inertia matrices.',
      'Plots invariant eigenvector axes overlaid on the transformed unit circle/sphere.'
    ],
    relatedCourseIds: [
      'mit-18-06-linear-algebra',
      'rf-math-04-axler-linear-algebra-done-right',
      'rf-math-07-scipy-docs'
    ],
    relatedResources: [
      { title: 'Linear Algebra Done Right — Sheldon Axler', url: 'https://linear.axler.net/' },
      { title: 'SciPy Documentation', url: 'https://docs.scipy.org/doc/scipy/' }
    ]
  },
  {
    id: 'rfp-04-pca-using-svd',
    number: 4,
    track: 'Mathematics Projects',
    title: 'PCA Implementation Using SVD',
    description:
      'Implement Principal Component Analysis from raw Singular Value Decomposition (SVD) to extract surface normals from 3D LiDAR point clouds and compress high-dimensional sensor datasets.',
    requiredSkills: ['Singular Value Decomposition (SVD)', 'Covariance matrices', 'Dimensionality reduction', 'Point-cloud geometry'],
    prerequisiteCourses: ['MIT 18.06 Linear Algebra', 'Deep Learning Book — Linear Algebra Chapters', 'NumPy Documentation'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Centers input data, computes economy SVD, and reports cumulative explained variance ratios.',
      'Fits dominant planes and surface normals to a synthetic noisy 3D point cloud with < 2 deg angular error.',
      'Demonstrates low-rank reconstruction error curve vs number of retained singular components.'
    ],
    relatedCourseIds: [
      'mit-18-06-linear-algebra',
      'rf-math-05-deep-learning-book-math',
      'rf-math-06-numpy-docs',
      'rf-math-07-scipy-docs'
    ],
    relatedResources: [
      { title: 'Deep Learning Book — Linear Algebra Chapters', url: 'https://www.deeplearningbook.org/' },
      { title: 'NumPy Documentation', url: 'https://numpy.org/doc/' }
    ]
  },
  {
    id: 'rfp-05-numerical-differentiation-tool',
    number: 5,
    track: 'Mathematics Projects',
    title: 'Numerical Differentiation Tool',
    description:
      'Develop a forward, backward, central-difference, and complex-step Jacobian calculator and compare truncation vs floating-point roundoff error against symbolic derivatives generated by SymPy.',
    requiredSkills: ['Partial derivatives', 'Jacobian matrices', 'Taylor error analysis', 'Symbolic differentiation'],
    prerequisiteCourses: ['MIT 18.01SC Single Variable Calculus', 'MIT 18.02SC Multivariable Calculus', 'SymPy'],
    difficulty: 'Introductory',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SymPy', 'Matplotlib'],
    completionCriteria: [
      'Computes scalar derivatives and vector-valued robot kinematics Jacobians via finite differences and complex-step.',
      'Generates a log-log error plot vs step size h from 1e-1 to 1e-15 illustrating optimal h for each method.',
      'Validates Jacobian entries symbolically against SymPy exact expressions.'
    ],
    relatedCourseIds: [
      'rf-math-09-mit-1801sc-single-var-calculus',
      'rf-math-10-mit-1802sc-multivar-calculus',
      'rf-math-15-sympy'
    ],
    relatedResources: [
      { title: 'MIT 18.02SC Multivariable Calculus', url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/' },
      { title: 'SymPy', url: 'https://www.sympy.org/' }
    ]
  },
  {
    id: 'rfp-06-ode-solver',
    number: 6,
    track: 'Mathematics Projects',
    title: 'ODE Solver',
    description:
      'Implement Forward Euler, Semi-Implicit Euler, Midpoint, and 4th-Order Runge-Kutta (RK4) integrators to simulate a nonlinear damped pendulum and mass-spring-damper robot joint, benchmarking accuracy against SciPy solve_ivp.',
    requiredSkills: ['First- and second-order ODEs', 'State-space representation', 'Runge-Kutta methods', 'Numerical stability'],
    prerequisiteCourses: ['Khan Academy — Differential Equations', 'Paul’s Online Math Notes', 'SciPy Integration'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Converts second-order mechanical equations into coupled first-order state-space form.',
      'Demonstrates energy drift in Forward Euler vs symplectic/RK4 integration over 100 oscillation periods.',
      'Matches scipy.integrate.solve_ivp (RK45) trajectories within 1e-5 at matched step budgets.'
    ],
    relatedCourseIds: [
      'rf-math-11-pauls-online-math-notes',
      'rf-math-12-khan-differential-equations',
      'rf-math-13-matlab-ode-docs',
      'rf-math-14-scipy-integrate'
    ],
    relatedResources: [
      { title: 'SciPy Integration', url: 'https://docs.scipy.org/doc/scipy/reference/integrate.html' },
      { title: 'Khan Academy — Differential Equations', url: 'https://www.khanacademy.org/math/differential-equations' }
    ]
  },
  {
    id: 'rfp-07-gaussian-distribution-simulator',
    number: 7,
    track: 'Mathematics Projects',
    title: 'Gaussian Distribution Simulator',
    description:
      'Build an interactive 1D and 2D multivariate Gaussian simulator plotting covariance ellipses, Mahalanobis distance contours, Monte Carlo sampling histograms, and linear propagation of sensor uncertainty.',
    requiredSkills: ['Probability density functions', 'Covariance matrices', 'Eigen-ellipse geometry', 'Monte Carlo sampling'],
    prerequisiteCourses: ['Seeing Theory — Brown University', 'MIT 18.05 Probability & Statistics', 'SciPy Statistics'],
    difficulty: 'Introductory',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Plots 1-sigma, 2-sigma, and 3-sigma confidence ellipses for arbitrary correlated 2D covariance matrices.',
      'Verifies empirical sample coverage percentages against analytical chi-square quantiles across 10,000 samples.',
      'Demonstrates linear transformation y = A*x + b covariance propagation Sigma_y = A * Sigma_x * A^T.'
    ],
    relatedCourseIds: [
      'rf-math-16-seeing-theory',
      'rf-math-18-mit-1805-prob-stats',
      'rf-math-21-scipy-stats'
    ],
    relatedResources: [
      { title: 'Seeing Theory — Brown University', url: 'https://seeing-theory.brown.edu/' },
      { title: 'SciPy Statistics', url: 'https://docs.scipy.org/doc/scipy/reference/stats.html' }
    ]
  },
  {
    id: 'rfp-08-bayesian-probability-calculator',
    number: 8,
    track: 'Mathematics Projects',
    title: 'Bayesian Probability Calculator',
    description:
      'Create a recursive Bayes filter and conjugate/MCMC Bayesian updater for discrete robot localization (occupancy grid cell belief updates) and noisy rangefinder parameter estimation.',
    requiredSkills: ['Bayes theorem', 'Prior & likelihood modeling', 'Recursive belief updates', 'Posterior inference'],
    prerequisiteCourses: ['Introduction to Probability', 'OpenIntro Statistics', 'PyMC'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'PyMC', 'Matplotlib'],
    completionCriteria: [
      'Implements exact discrete recursive Bayes updates across a 1D hallway robot localization grid.',
      'Demonstrates belief convergence under noisy door/wall detections and motion uncertainty.',
      'Includes a continuous sensor bias posterior estimation notebook comparing analytic conjugate update vs PyMC sampling.'
    ],
    relatedCourseIds: [
      'rf-math-17-probabilitycourse',
      'rf-math-20-openintro-statistics',
      'rf-math-22-pymc'
    ],
    relatedResources: [
      { title: 'Introduction to Probability', url: 'https://www.probabilitycourse.com/' },
      { title: 'PyMC', url: 'https://www.pymc.io/' }
    ]
  },
  {
    id: 'rfp-09-1d-kalman-filter',
    number: 9,
    track: 'Mathematics Projects',
    title: 'One-Dimensional Kalman Filter',
    description:
      'Implement a constant-velocity 1D Kalman Filter from first principles to fuse noisy wheel encoder odometry with intermittent position measurements, then cross-check against FilterPy.',
    requiredSkills: ['State-space models', 'Gaussian predict/update equations', 'Kalman gain tuning', 'Innovation residuals'],
    prerequisiteCourses: ['MIT 18.05 Probability & Statistics', 'FilterPy', 'NumPy Documentation'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'FilterPy', 'Matplotlib'],
    completionCriteria: [
      'Implements predict and update steps explicitly without black-box wrappers and verifies exact match with FilterPy.',
      'Plots ground truth, noisy measurements, filtered estimate, and +/- 2-sigma uncertainty bounds.',
      'Evaluates RMSE reduction and normalized innovation squared (NIS) consistency across varied Q and R tunings.'
    ],
    relatedCourseIds: [
      'rf-math-18-mit-1805-prob-stats',
      'rf-math-23-filterpy',
      'rf-math-06-numpy-docs'
    ],
    relatedResources: [
      { title: 'FilterPy', url: 'https://filterpy.readthedocs.io/' },
      { title: 'MIT 18.05 Probability & Statistics', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/' }
    ]
  },
  {
    id: 'rfp-10-gradient-descent-implementation',
    number: 10,
    track: 'Mathematics Projects',
    title: 'Gradient Descent Implementation',
    description:
      'Code vanilla gradient descent, momentum, backtracking line search, and Newton’s method on convex quadratic and non-convex Rosenbrock landscapes, comparing convergence rates against SciPy optimize.',
    requiredSkills: ['Gradients & Hessians', 'Step-size selection', 'Convexity', 'Convergence diagnostics'],
    prerequisiteCourses: ['Convex Optimization — Boyd & Vandenberghe', 'Deep Learning Book — Optimization Chapters', 'SciPy Optimization'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Visualizes optimization trajectories overlaid on 2D contour plots for ill-conditioned and non-convex functions.',
      'Demonstrates Armijo backtracking line search preventing divergence on steep valleys.',
      'Reports iteration count and wall-clock time comparisons against scipy.optimize.minimize (BFGS/L-BFGS).'
    ],
    relatedCourseIds: [
      'rf-math-24-boyd-convex-optimization',
      'rf-math-05-deep-learning-book-math',
      'rf-math-27-scipy-optimize'
    ],
    relatedResources: [
      { title: 'Convex Optimization — Boyd & Vandenberghe', url: 'https://web.stanford.edu/~boyd/cvxbook/' },
      { title: 'SciPy Optimization', url: 'https://docs.scipy.org/doc/scipy/reference/optimize.html' }
    ]
  },
  {
    id: 'rfp-11-least-squares-solver',
    number: 11,
    track: 'Mathematics Projects',
    title: 'Least-Squares Solver',
    description:
      'Implement linear ordinary/weighted least squares (via QR/SVD) and nonlinear Gauss-Newton / Levenberg-Marquardt solvers for 2D robot trilateration and sensor calibration.',
    requiredSkills: ['Normal equations', 'QR/SVD least squares', 'Gauss-Newton linearization', 'Convex quadratic programming'],
    prerequisiteCourses: ['MIT 18.06 Linear Algebra', 'Convex Optimization — Boyd & Vandenberghe', 'CVXPY', 'SciPy Optimization'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'CVXPY', 'Matplotlib'],
    completionCriteria: [
      'Solves noisy beacon trilateration via Gauss-Newton with Jacobian linearization and plots residual convergence.',
      'Demonstrates numerical stability advantage of QR/SVD over normal equations A^T A on ill-conditioned data.',
      'Cross-verifies constrained least-squares sensor calibration against a CVXPY formulation.'
    ],
    relatedCourseIds: [
      'mit-18-06-linear-algebra',
      'rf-math-24-boyd-convex-optimization',
      'rf-math-25-cvxpy',
      'rf-math-27-scipy-optimize'
    ],
    relatedResources: [
      { title: 'CVXPY', url: 'https://www.cvxpy.org/' },
      { title: 'SciPy Optimization', url: 'https://docs.scipy.org/doc/scipy/reference/optimize.html' }
    ]
  },
  {
    id: 'rfp-12-2d-3d-coordinate-transform-visualizer',
    number: 12,
    track: 'Mathematics Projects',
    title: '2D and 3D Coordinate Transformation Visualizer',
    description:
      'Build a rigid-body SE(2)/SE(3) transform tree visualizer implementing ROS REP-103 conventions (right-handed X-forward, Y-left, Z-up), frame chaining, inverse transforms, and point projection between world, base_link, and sensor frames.',
    requiredSkills: ['Homogeneous transformation matrices', 'SE(2) & SE(3) composition', 'ROS REP-103 frames', '3D visualization'],
    prerequisiteCourses: ['Modern Robotics — Northwestern University', 'ROS REP-103', 'SciPy Spatial Transformations'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy (spatial.transform)', 'Matplotlib'],
    completionCriteria: [
      'Renders nested world -> base_link -> lidar_link coordinate triads following ROS REP-103 conventions.',
      'Transforms synthetic 3D sensor readings into the world frame and verifies T * T^-1 = I within 1e-12.',
      'Demonstrates non-commutativity of sequential 3D rotations and translations interactively.'
    ],
    relatedCourseIds: [
      'ossu-cs-55-modern-robotics',
      'rf-math-30-ros-rep-103',
      'rf-math-31-scipy-spatial-transform',
      'rf-math-32-modern-robotics-github'
    ],
    relatedResources: [
      { title: 'ROS REP-103 — Standard Units and Coordinate Conventions', url: 'https://www.ros.org/reps/rep-0103.html' },
      { title: 'SciPy Spatial Transformations', url: 'https://docs.scipy.org/doc/scipy/reference/spatial.transform.html' }
    ]
  },
  {
    id: 'rfp-13-quaternion-conversion-calculator',
    number: 13,
    track: 'Mathematics Projects',
    title: 'Quaternion Conversion Calculator',
    description:
      'Implement a unit-quaternion library supporting rotation matrix, axis-angle, and Euler (XYZ/ZYX) conversions, quaternion composition, normalization, gimbal-lock demonstration, and Spherical Linear Interpolation (SLERP).',
    requiredSkills: ['Unit quaternions', 'SO(3) representations', 'Gimbal lock analysis', 'SLERP interpolation'],
    prerequisiteCourses: ['EuclideanSpace — Rotations', 'SciPy Spatial Transformations', 'Eigen Geometry Module'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python / C++',
    suggestedLibraries: ['NumPy', 'SciPy (spatial.transform)', 'Eigen'],
    completionCriteria: [
      'Converts cleanly between rotation matrices, unit quaternions, axis-angle, and ZYX Euler angles with unit-norm checks.',
      'Demonstrates gimbal lock at +/-90 deg pitch in Euler representation while SLERP interpolates smoothly.',
      'Passes 1,000 randomized round-trip orientation consistency tests against scipy.spatial.transform.Rotation.'
    ],
    relatedCourseIds: [
      'rf-math-29-euclideanspace-rotations',
      'rf-math-31-scipy-spatial-transform',
      'rf-math-08-eigen-cpp-library'
    ],
    relatedResources: [
      { title: 'EuclideanSpace — Rotations', url: 'https://www.euclideanspace.com/maths/geometry/rotations/' },
      { title: 'SciPy Spatial Transformations', url: 'https://docs.scipy.org/doc/scipy/reference/spatial.transform.html' }
    ]
  },

  // ========================
  // PROGRAMMING PROJECTS (14–23)
  // ========================
  {
    id: 'rfp-14-python-robot-math-toolkit',
    number: 14,
    track: 'Programming Projects',
    title: 'Python Robot Mathematics Toolkit',
    description:
      'Package your linear algebra, SE(3) transforms, quaternions, RK4 integrator, and Kalman filter into a clean, pip-installable Python library with type annotations, docstrings, and pytest CI checks.',
    requiredSkills: ['Modular Python architecture', 'Type hints', 'NumPy vectorization', 'Automated testing'],
    prerequisiteCourses: ['Harvard CS50P', 'Official Python Tutorial', 'NumPy', 'SciPy'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'pytest', 'Matplotlib'],
    completionCriteria: [
      'Structured as an installable package (pyproject.toml) with clean submodules for linalg, transforms, dynamics, and filters.',
      'Achieves >= 90% unit test coverage across mathematical invariants and edge cases.',
      'Includes runnable example scripts demonstrating end-to-end robot pose and state estimation.'
    ],
    relatedCourseIds: [
      'rf-prog-01-python-official-tutorial',
      'rf-prog-02-harvard-cs50p',
      'rf-prog-06-numpy',
      'rf-prog-09-scipy'
    ],
    relatedResources: [
      { title: 'Harvard CS50P', url: 'https://cs50.harvard.edu/python/' },
      { title: 'Official Python Tutorial', url: 'https://docs.python.org/3/tutorial/' }
    ]
  },
  {
    id: 'rfp-15-cpp-vector-matrix-library',
    number: 15,
    track: 'Programming Projects',
    title: 'C++ Vector and Matrix Library',
    description:
      'Implement a header-only modern C++17/C++20 templated fixed-size Vector/Matrix and SE(3) library using RAII, constexpr, and operator overloading, then benchmark performance against Eigen.',
    requiredSkills: ['Modern C++ templates', 'Operator overloading', 'Memory safety & RAII', 'CMake & benchmarking'],
    prerequisiteCourses: ['LearnCpp', 'cppreference', 'Eigen C++ Library'],
    difficulty: 'Intermediate',
    implementationLanguage: 'C++17 / C++20',
    suggestedLibraries: ['Standard C++ STL', 'Eigen (benchmark reference)', 'CMake'],
    completionCriteria: [
      'Supports compile-time dimension checking for Mat<R, C> multiplication, transpose, and 3D cross product.',
      'Compiles cleanly with -Wall -Wextra -Werror and passes AddressSanitizer / UndefinedBehaviorSanitizer with zero leaks.',
      'Reports throughput benchmark comparing naive loops vs Eigen SIMD-vectorized matrix multiplication.'
    ],
    relatedCourseIds: [
      'rf-prog-11-learncpp',
      'rf-prog-13-cppreference',
      'rf-math-08-eigen-cpp-library',
      'rf-gh-04-eigen-gitlab'
    ],
    relatedResources: [
      { title: 'LearnCpp', url: 'https://www.learncpp.com/' },
      { title: 'Eigen GitLab Repository', url: 'https://gitlab.com/libeigen/eigen' }
    ]
  },
  {
    id: 'rfp-16-pid-controller-simulator',
    number: 16,
    track: 'Programming Projects',
    title: 'PID Controller Simulator',
    description:
      'Build a discrete-time PID controller simulator with derivative filtering, actuator saturation, and anti-windup clamping controlling a simulated DC motor joint or 1D quadrotor altitude plant.',
    requiredSkills: ['Feedback control loops', 'Discrete-time integration', 'Anti-windup & saturation', 'Step-response metrics'],
    prerequisiteCourses: ['SciPy Integration', 'Python for Everybody', 'Brian Douglas (YouTube)'],
    difficulty: 'Introductory',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Computes rise time, percent overshoot, settling time, and steady-state error automatically for every gain sweep.',
      'Demonstrates integrator windup under actuator torque saturation and shows recovery with clamping anti-windup.',
      'Handles step disturbances and sensor noise cleanly using a low-pass filtered derivative term.'
    ],
    relatedCourseIds: [
      'rf-prog-03-python-for-everybody',
      'rf-math-14-scipy-integrate',
      'rf-yt-06-brian-douglas',
      'rf-yt-05-steve-brunton'
    ],
    relatedResources: [
      { title: 'Brian Douglas YouTube Channel', url: 'https://www.youtube.com/@BrianDouglas' },
      { title: 'Steve Brunton YouTube Channel', url: 'https://www.youtube.com/@SteveBrunton' }
    ]
  },
  {
    id: 'rfp-17-2d-robot-arm-simulator',
    number: 17,
    track: 'Programming Projects',
    title: '2D Robot Arm Simulator',
    description:
      'Create an interactive 2-DOF and 3-DOF planar manipulator simulator featuring analytical & Jacobian-pseudoinverse inverse kinematics, joint-limit enforcement, singularity damping, and workspace plotting.',
    requiredSkills: ['Forward & inverse kinematics', 'Manipulator Jacobian', 'Damped least squares', 'Interactive animation'],
    prerequisiteCourses: ['Modern Robotics — Northwestern University', 'MIT 18.06 Linear Algebra', 'Matplotlib'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib'],
    completionCriteria: [
      'Tracks arbitrary clickable/parametric end-effector target paths within < 1 mm steady-state error inside the reachable workspace.',
      'Uses damped least-squares (Levenberg-Marquardt) pseudoinverse to remain numerically stable near full-extension singularities.',
      'Plots joint-angle histories, Jacobian manipulability index, and workspace boundary envelope.'
    ],
    relatedCourseIds: [
      'ossu-cs-55-modern-robotics',
      'rf-math-32-modern-robotics-github',
      'rf-prog-07-matplotlib',
      'rf-prog-06-numpy'
    ],
    relatedResources: [
      { title: 'Modern Robotics — Northwestern University', url: 'https://modernrobotics.northwestern.edu/' },
      { title: 'Modern Robotics GitHub Repository', url: 'https://github.com/NxRLab/ModernRobotics' }
    ]
  },
  {
    id: 'rfp-18-sensor-data-visualizer',
    number: 18,
    track: 'Programming Projects',
    title: 'Sensor Data Visualizer',
    description:
      'Build a multi-panel robotics telemetry viewer ingesting CSV/logged IMU (accelerometer + gyroscope), 2D LiDAR polar scans, and camera frames with OpenCV edge/feature overlays and moving-average/Butterworth filtering.',
    requiredSkills: ['Signal filtering', 'Polar-to-Cartesian scan projection', 'Image processing basics', 'Data visualization'],
    prerequisiteCourses: ['freeCodeCamp — Scientific Computing with Python', 'Matplotlib', 'OpenCV', 'SciPy'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python',
    suggestedLibraries: ['NumPy', 'SciPy', 'Matplotlib', 'OpenCV'],
    completionCriteria: [
      'Plots synchronized time-series IMU traces (raw vs low-pass filtered) alongside 2D Cartesian LiDAR obstacle maps.',
      'Processes sample camera frames in OpenCV with undistortion/Canny edge or ORB keypoint visualization.',
      'Detects and highlights timestamp gaps or out-of-range sensor dropouts automatically.'
    ],
    relatedCourseIds: [
      'rf-prog-04-freecodecamp-scientific-python',
      'rf-prog-07-matplotlib',
      'rf-prog-10-opencv',
      'rf-prog-09-scipy'
    ],
    relatedResources: [
      { title: 'OpenCV', url: 'https://opencv.org/' },
      { title: 'Matplotlib', url: 'https://matplotlib.org/' }
    ]
  },
  {
    id: 'rfp-19-astar-pathfinding-visualizer',
    number: 19,
    track: 'Programming Projects',
    title: 'A* Pathfinding Visualizer',
    description:
      'Implement BFS, Dijkstra, and A* (with Manhattan, Euclidean, and Octile heuristics) over 2D occupancy grids with obstacle inflation and priority queues, visualizing explored nodes and optimal shortest paths.',
    requiredSkills: ['Graph traversal', 'Binary heaps / priority queues', 'Admissible heuristics', 'Occupancy grids'],
    prerequisiteCourses: ['OpenDSA', 'VisuAlgo', 'Competitive Programmer’s Handbook', 'The Algorithms — Python'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Python or C++',
    suggestedLibraries: ['heapq / std::priority_queue', 'NumPy', 'Matplotlib'],
    completionCriteria: [
      'Finds guaranteed shortest paths on random maze/warehouse occupancy grids and correctly reports unreachable goals.',
      'Compares expanded node counts and runtime of Dijkstra vs A* across 10+ grid topologies.',
      'Supports robot-radius obstacle inflation so planned paths maintain collision clearance.'
    ],
    relatedCourseIds: [
      'rf-prog-18-opendsa',
      'rf-prog-19-visualgo',
      'rf-prog-20-competitive-programmers-handbook',
      'rf-prog-21-the-algorithms-python',
      'rf-prog-22-the-algorithms-cpp'
    ],
    relatedResources: [
      { title: 'VisuAlgo', url: 'https://visualgo.net/en' },
      { title: 'The Algorithms — Python', url: 'https://github.com/TheAlgorithms/Python' }
    ]
  },
  {
    id: 'rfp-20-robot-trajectory-generator',
    number: 20,
    track: 'Programming Projects',
    title: 'Robot Trajectory Generator',
    description:
      'Generate time-parameterized smooth robot trajectories using cubic/quintic polynomials and trapezoidal velocity profiles subject to joint velocity and acceleration limits.',
    requiredSkills: ['Polynomial spline interpolation', 'Kinematics derivatives', 'Velocity/acceleration constraints', 'Optimization'],
    prerequisiteCourses: ['Modern Robotics — Northwestern University', 'SciPy Optimization', 'C++ or Python'],
    difficulty: 'Advanced',
    implementationLanguage: 'Python or C++',
    suggestedLibraries: ['NumPy', 'SciPy', 'CVXPY', 'Matplotlib'],
    completionCriteria: [
      'Generates continuous position, velocity, and acceleration profiles connecting multi-waypoint paths.',
      'Verifies peak velocity and peak acceleration remain strictly within configured actuator limits at every sample step.',
      'Exports time-stamped joint-space or Cartesian trajectory tables ready for playback in a simulator.'
    ],
    relatedCourseIds: [
      'ossu-cs-55-modern-robotics',
      'rf-math-32-modern-robotics-github',
      'rf-math-27-scipy-optimize',
      'rf-math-25-cvxpy'
    ],
    relatedResources: [
      { title: 'Modern Robotics GitHub Repository', url: 'https://github.com/NxRLab/ModernRobotics' },
      { title: 'Google OR-Tools', url: 'https://developers.google.com/optimization' }
    ]
  },
  {
    id: 'rfp-21-linux-robotics-dev-env',
    number: 21,
    track: 'Programming Projects',
    title: 'Linux Robotics Development Environment',
    description:
      'Automate a reproducible Ubuntu/Linux robotics workstation setup using Bash scripts, SSH keys, Git workflows, dotfiles, tmux sessions, and systemd/udev rules for serial hardware permissions.',
    requiredSkills: ['Linux shell scripting', 'Permissions & udev rules', 'Git branching & PR workflows', 'Process management'],
    prerequisiteCourses: ['MIT Missing Semester', 'The Linux Command Line', 'Bash Guide', 'Pro Git Book'],
    difficulty: 'Introductory',
    implementationLanguage: 'Bash / Shell',
    suggestedLibraries: ['GNU Bash', 'Git', 'tmux', 'ShellCheck'],
    completionCriteria: [
      'Idempotent setup script installs Python/C++ compilers, CMake, Git config, and project virtualenv without errors on repeated runs.',
      'Passes ShellCheck with zero high-severity warnings and includes an automated verification script.',
      'Version-controlled on GitHub using feature branches, clean commits, and a documented README.'
    ],
    relatedCourseIds: [
      'ossu-cs-10-the-missing-semester-of-your-cs-education',
      'rf-prog-28-linux-journey',
      'rf-prog-29-linux-command-line',
      'rf-prog-30-bash-guide',
      'rf-prog-23-pro-git-book'
    ],
    relatedResources: [
      { title: 'MIT Missing Semester', url: 'https://missing.csail.mit.edu/' },
      { title: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2' }
    ]
  },
  {
    id: 'rfp-22-dockerized-python-robotics-app',
    number: 22,
    track: 'Programming Projects',
    title: 'Dockerized Python Robotics Application',
    description:
      'Containerize a Python robotics simulation or sensor pipeline using a multi-stage Dockerfile, pinned dependencies, bind-mounted datasets, and Docker Compose orchestration.',
    requiredSkills: ['Dockerfiles & layers', 'Docker Compose', 'Volume mounting', 'Reproducible dependency pinning'],
    prerequisiteCourses: ['Docker Getting Started', 'Docker Compose Documentation', 'Official Python Tutorial'],
    difficulty: 'Intermediate',
    implementationLanguage: 'Dockerfile / YAML / Python',
    suggestedLibraries: ['Docker Engine', 'Docker Compose', 'Python 3', 'NumPy'],
    completionCriteria: [
      'Builds cleanly with docker compose build and runs non-root inside a slim Python container.',
      'Separates code and output telemetry volumes so logs/plots persist cleanly on the host.',
      'Includes healthcheck/smoke test command proving deterministic execution on any Docker-enabled machine.'
    ],
    relatedCourseIds: [
      'rf-prog-32-docker-getting-started',
      'rf-prog-33-docker-guides',
      'rf-prog-35-docker-getting-started-repo',
      'rf-prog-36-docker-compose-docs'
    ],
    relatedResources: [
      { title: 'Docker Getting Started', url: 'https://docs.docker.com/get-started/' },
      { title: 'Docker Compose Documentation', url: 'https://docs.docker.com/compose/' }
    ]
  },
  {
    id: 'rfp-23-ros2-development-environment',
    number: 23,
    track: 'Programming Projects',
    title: 'ROS 2 Development Environment',
    description:
      'Build a containerized ROS 2 C++/Python workspace with colcon, a custom publisher/subscriber node pair, a TF2 frame broadcaster following REP-103, and a launch file orchestrated via Docker Compose.',
    requiredSkills: ['ROS 2 nodes & topics', 'colcon build system', 'C++ & Python ROS 2 APIs', 'Docker networking'],
    prerequisiteCourses: ['ROS 2 Tutorials', 'ROS 2 Examples', 'Docker Compose Documentation', 'LearnCpp'],
    difficulty: 'Advanced',
    implementationLanguage: 'C++ / Python / Dockerfile',
    suggestedLibraries: ['ROS 2 (rclcpp, rclpy)', 'colcon', 'Docker Compose', 'Eigen'],
    completionCriteria: [
      'Container builds a clean colcon workspace containing both an rclcpp C++ node and an rclpy Python node.',
      'Demonstrates live pub/sub message exchange and a valid REP-103 TF2 transform tree verified via ros2 topic echo and ros2 run tf2_tools view_frames.',
      'Launches the multi-node stack with a single docker compose up command and shuts down cleanly on SIGINT.'
    ],
    relatedCourseIds: [
      'rf-prog-15-ros2-tutorials',
      'rf-prog-16-ros2-examples',
      'rf-prog-36-docker-compose-docs',
      'rf-math-30-ros-rep-103'
    ],
    relatedResources: [
      { title: 'ROS 2 Tutorials', url: 'https://docs.ros.org/en/rolling/Tutorials.html' },
      { title: 'ROS 2 Examples', url: 'https://github.com/ros2/examples' }
    ]
  }
];
