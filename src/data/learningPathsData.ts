import { LearningPath } from '../types/index.ts';
import { ROBOTICS_LEARNING_PATHS } from './robotics/index.ts';

export const LEARNING_PATHS_DATA: LearningPath[] = [
  {
    id: 'ai-deep-learning-mastery',
    title: 'Foundations of Modern AI & Deep Learning',
    description: 'A comprehensive, mathematically grounded progression from classical machine learning theory to modern computer vision and deep transformer sequence modeling.',
    level: 'Advanced',
    category: 'ai',
    totalHours: 109,
    courseIds: ['stanford-cs229-ml', 'stanford-cs231n-vision', 'stanford-cs224n-nlp'],
    highlights: [
      'Derive gradient descent, SVM margin bounds, and GLMs from first mathematical principles',
      'Construct deep convolutional vision architectures and backpropagate spatial gradients',
      'Master transformer self-attention, token embeddings, and modern language model alignment'
    ]
  },
  {
    id: 'core-computer-systems',
    title: 'High-Performance Computer Systems Architecture',
    description: 'Master the full systems stack from fundamental algorithms and C memory models to operating systems, disk-oriented database engines, and fault-tolerant distributed networks.',
    level: 'Advanced',
    category: 'cs',
    totalHours: 148,
    courseIds: ['harvard-cs50-intro', 'mit-6-006-algorithms', 'berkeley-cs162-os', 'cmu-15445-databases', 'mit-6-824-distributed'],
    highlights: [
      'Bridge hardware-software abstraction boundaries with low-level C memory control',
      'Implement multi-level page tables, CPU preemption, and concurrency synchronization',
      'Build lock-free B+ Tree indexes, buffer pool managers, and write-ahead transaction logs',
      'Deploy replicated state machines with Raft consensus and Byzantine resilience'
    ]
  },
  {
    id: 'theoretical-physics-quantum',
    title: 'Theoretical Physics & The Quantum Universe',
    description: 'Explore the universe through the analytical minds of Walter Lewin and Leonard Susskind: Newtonian mechanics, electromagnetism, Hilbert space quantum theory, and curved spacetime.',
    level: 'Advanced',
    category: 'physics',
    totalHours: 121,
    courseIds: ['mit-8-01-classical-mechanics', 'mit-8-02-electricity-magnetism', 'stanford-physics-quantum-susskind', 'stanford-physics-relativity-susskind'],
    highlights: [
      'Verify physical laws through experimental conservation of momentum and energy',
      'Synthesize Maxwell four equations demonstrating light as an electromagnetic wave',
      'Formulate quantum states as vectors in Hilbert space and derive Heisenberg uncertainty',
      'Calculate geodesic paths in Riemannian curved spacetime metrics around black holes'
    ]
  },
  {
    id: 'mathematics-foundations',
    title: 'Pure & Applied Mathematics Mastery',
    description: 'Rigorous mathematical machinery essential for theoretical sciences and algorithmic engineering: calculus, linear algebra, multivariable vector analysis, and abstract algebra.',
    level: 'Intermediate',
    category: 'math',
    totalHours: 155,
    courseIds: ['mit-18-01-calculus', 'mit-18-02-multivariable', 'mit-18-06-linear-algebra', 'harvard-math55-abstract-algebra'],
    highlights: [
      'Master differential analysis, Riemann partitions, and Taylor polynomial approximations',
      'Compute vector flux integrals, Stokes circulation, and Gauss divergence theorems',
      'Unify vector spaces, spectral decompositions, and Singular Value Decomposition (SVD)',
      'Traverse abstract group theory, Sylow theorems, ring ideals, and Galois field extensions'
    ]
  },
  {
    id: 'zero-to-ai-fast-track',
    title: 'Zero to AI: LLMs, RAG & Autonomous Agents (Canonical Track)',
    description: 'The premier hands-on curriculum from PavanMudigonda/zero-to-ai. Progress from foundational Python through tokenization, prompt engineering, vector search, RAG pipelines, and autonomous MCP agents.',
    level: 'Intermediate',
    category: 'ai',
    totalHours: 153,
    courseIds: [
      'zero-to-ai-01-python',
      'zero-to-ai-04-tokenization',
      'zero-to-ai-11-prompt-engineering',
      'zero-to-ai-05-embeddings',
      'zero-to-ai-07-vector-databases',
      'zero-to-ai-08-rag',
      'zero-to-ai-15-agents'
    ],
    highlights: [
      'Work through 950+ browser-executable notebooks with zero local installation',
      'Construct hybrid RAG retrieval with reciprocal rank fusion and cross-encoder rerankers',
      'Implement Model Context Protocol (MCP) clients and autonomous agentic workflows',
      'Deploy local small models on consumer hardware using llama.cpp and Apple MLX'
    ]
  },
  {
    id: 'zero-to-ai-production-stack',
    title: 'Production AI Systems: Fine-Tuning & High-Throughput Serving',
    description: 'Advanced systems track: build neural transformers from scratch, train domain adapters with QLoRA, align with DPO, and serve with vLLM PagedAttention and KV-cache optimizations.',
    level: 'Advanced',
    category: 'ai',
    totalHours: 184,
    courseIds: [
      'zero-to-ai-06-neural-networks',
      'zero-to-ai-12-finetuning',
      'zero-to-ai-13-multimodal',
      'zero-to-ai-16-eval-safety',
      'zero-to-ai-09-mlops',
      'zero-to-ai-30-inference-opt'
    ],
    highlights: [
      'Build a complete decoder-only Transformer from scratch in PyTorch',
      'Quantize weights with 4-bit NormalFloat and fine-tune via QLoRA on single GPUs',
      'Deploy continuous batching and PagedAttention inference endpoints with vLLM',
      'Automate LLM-as-a-judge CI regression testing and adversarial red-teaming'
    ]
  },
  {
    id: 'coding-interview-university-track',
    title: 'Coding Interview University: Software Engineering Mastery',
    description: 'John Washam canonical multi-month curriculum to prepare for technical interviews at Amazon, Google, Meta, and Microsoft. Big-O analysis, linear structures, trees, heaps, graphs, dynamic programming, and web-scale system design.',
    level: 'Advanced',
    category: 'cs',
    totalHours: 269,
    courseIds: [
      'ciu-01-algorithmic-complexity',
      'ciu-02-linear-data-structures',
      'ciu-03-hash-tables',
      'ciu-04-trees-binary-search',
      'ciu-05-heaps-priority-queues',
      'ciu-06-sorting-searching-divide-conquer',
      'ciu-07-graphs-traversal-shortest-path',
      'ciu-08-dynamic-programming',
      'ciu-09-system-design-scalability'
    ],
    highlights: [
      'Master fundamental asymptotic analysis and master theorem recurrences',
      'Implement dynamic arrays, linked lists, hash tables, and self-balancing trees from scratch',
      'Solve canonical shortest paths, topological orderings, and dynamic programming state transitions',
      'Design fault-tolerant distributed web architectures capable of handling millions of requests'
    ]
  },
  {
    id: 'ai-engineering-from-scratch-track',
    title: 'AI Engineering from Scratch: Models, MCP Tools & Autonomous Runtimes',
    description: 'Rohit G 542-lesson curriculum implementing AI systems from first principles. Math foundations, deep learning frameworks, Transformers, LLM pretraining, Model Context Protocol (MCP), and agent runtimes.',
    level: 'Advanced',
    category: 'ai',
    totalHours: 242,
    courseIds: [
      'aifs-01-math-foundations',
      'aifs-03-deep-learning-core',
      'aifs-07-transformers-deep-dive',
      'aifs-10-llms-from-scratch',
      'aifs-11-llm-engineering',
      'aifs-13-tools-and-mcp',
      'aifs-14-agent-engineering',
      'aifs-17-infrastructure-production'
    ],
    highlights: [
      'Build a scalar autograd engine, tensor class, and neural framework from pure Python',
      'Code scaled dot-product attention, RoPE positional encodings, and KV-cache acceleration',
      'Implement Model Context Protocol (MCP) clients/servers and security firewalls in Rust',
      'Construct the autonomous Agent Loop and debug execution traces with token attribution'
    ]
  },
  {
    id: 'calculus-sequence-track',
    title: 'Complete Calculus Sequence: Single Variable to Vector Analysis',
    description: 'The definitive 4-course visual and rigorous calculus sequence by Dr. Trefor Bazett (University of Victoria). From limits and single-variable integrals to multivariable surfaces, line integrals, Green, Stokes, and Divergence theorems — all playable in-app.',
    level: 'Intermediate',
    category: 'math',
    totalHours: 103,
    courseIds: [
      'bazett-calculus-1-limits-derivatives-integrals',
      'bazett-calculus-2-integrals-series-vectors',
      'bazett-calculus-3-multivariable-calculus',
      'bazett-calculus-4-vector-calculus'
    ],
    highlights: [
      'Build rigorous geometric intuition for limits, derivatives, related rates, and Riemann integrals',
      'Master advanced integration techniques, infinite series convergence tests, and Taylor series',
      'Navigate 3D surfaces, partial derivatives, gradients, and Lagrange multipliers',
      'Harmonize vector fields, line and surface flux integrals, Green, Stokes, and Gauss Divergence'
    ]
  },
  {
    id: 'ethical-hacking-zero-to-hero-track',
    title: 'Complete Ethical Hacking Masterclass: Go from Zero to Hero',
    description: 'End-to-end 17-module cybersecurity and penetration testing curriculum featuring 341 in-app streaming video lectures from Google Drive: Kali Linux labs, anonymity, OSINT, WiFi/network pentesting, buffer overflows, OWASP/SQLi, forensics, Python scripting, and Metasploit.',
    level: 'Intermediate',
    category: 'cybersecurity',
    totalHours: 76,
    courseIds: [
      'eh-01-lab-setup-kali-linux',
      'eh-02-anonymity-privacy-proxies',
      'eh-03-osint-reconnaissance',
      'eh-04-wireless-wired-network-hacking',
      'eh-05-network-vulnerability-scanning',
      'eh-06-dos-ddos-resilience',
      'eh-07-sniffing-mitm-session-hijacking',
      'eh-08-buffer-overflows-memory-exploitation',
      'eh-09-cryptography-password-security',
      'eh-10-web-application-security-owasp',
      'eh-11-malware-system-cloud-security',
      'eh-12-social-engineering-human-factors',
      'eh-13-website-pentesting-sqli-xss',
      'eh-14-mobile-security-keylogger-internals',
      'eh-15-nmap-wireshark-digital-forensics',
      'eh-16-bug-bounty-dark-net-blockchain',
      'eh-17-python-security-metasploit-mastery'
    ],
    highlights: [
      'Stream all 341 HD video lectures directly inside the Athenaeum web player',
      'Build complete Kali Linux, Metasploitable, Windows, macOS, and mobile security labs',
      'Master Nmap, Wireshark, Nessus, OWASP ZAP, Burp/SQLi, Python sockets, and Metasploit',
      'Cover defensive forensics, responsible bug bounty disclosure, and cloud/endpoint hardening'
    ]
  },
  {
    id: 'ethical-hacking-scratch-track',
    title: 'Learn Ethical Hacking From Scratch (zSecurity Complete Track)',
    description: 'Zaid Sabih (zSecurity) hands-on 6-part ethical hacking curriculum featuring 136 in-app streaming video lectures across 24 chapters: Kali lab setup, WiFi/WPA cracking, MITM & post-connection attacks, server/client exploitation, social engineering, and full website pentesting (SQLi, XSS, LFI/RFI, CSRF).',
    level: 'Introductory',
    category: 'cybersecurity',
    totalHours: 16,
    courseIds: [
      'ehs-01-lab-setup-linux-basics',
      'ehs-02-network-hacking-wireless-cracking',
      'ehs-03-post-connection-mitm-security',
      'ehs-04-gaining-access-server-client-side',
      'ehs-05-social-engineering-post-exploitation',
      'ehs-06-website-hacking-sqli-xss-pentesting'
    ],
    highlights: [
      'Stream all 136 HD lectures from Google Drive directly inside the Athenaeum web player',
      'Build a safe virtual hacking lab with Kali Linux, Metasploitable, and Windows target machines',
      'Practice pre-connection & post-connection network attacks, ARP spoofing, and Wireshark analysis',
      'Master social engineering payloads, post-exploitation pivoting, and OWASP web vulnerabilities'
    ]
  },
  {
    id: 'open-culture-engineering-track',
    title: 'Core University Engineering Curriculum (MIT, Stanford, Cornell & IIT)',
    description: 'Curated multi-disciplinary engineering progression from Open Culture covering electronics, signals & Fourier transforms, linear dynamical systems, convex optimization, fluid & rigid-body dynamics, and FPGA/microcontroller hardware design.',
    level: 'Intermediate',
    category: 'engineering',
    totalHours: 234,
    courseIds: [
      'oc-eng-03-basic-electronics',
      'oc-eng-14-signals-and-systems-iit',
      'oc-eng-41-fourier-transform-applications',
      'oc-eng-33-linear-dynamical-systems',
      'oc-eng-07-convex-optimization-1',
      'oc-eng-17-engineering-dynamics',
      'oc-eng-21-fluid-mechanics-iit',
      'oc-eng-35-microcontroller-design',
      'oc-eng-36-verilog-altera-fpga-soc'
    ],
    highlights: [
      'Watch MIT, Stanford, Cornell, and IIT engineering video lectures directly in-app',
      'Master signals, Fourier analysis, convex optimization, and feedback control systems',
      'Bridge mechanical dynamics and fluid mechanics with embedded microcontroller & FPGA design',
      'Explore all 43 Open Culture engineering courses under the Engineering discipline'
    ]
  },
  {
    id: 'open-culture-physics-track',
    title: 'Complete Physics Journey: Mechanics & Quantum to QFT & Cosmology',
    description: 'Flagship physics progression drawn from Open Culture featuring Ramamurti Shankar (Yale), Allan Adams & Barton Zweibach (MIT), Mehran Kardar (MIT), Scott Hughes (MIT), Alan Guth (MIT), Hong Liu (MIT), and Edward Witten (Princeton).',
    level: 'Advanced',
    category: 'physics',
    totalHours: 274,
    courseIds: [
      'oc-phy-17-fundamentals-of-physics-i-yale-phys-200',
      'oc-phy-18-fundamentals-of-physics-ii-yale-phys-201',
      'oc-phy-50-quantum-physics-i-mit-8-04-allan-adams',
      'oc-phy-52-quantum-physics-ii-mit-8-05',
      'oc-phy-67-statistical-mechanics-i-statistical-mechanic',
      'oc-phy-19-general-relativity-mit-8-962',
      'oc-phy-76-the-early-universe-mit-8-286',
      'oc-phy-60-relativistic-quantum-field-theory-i-mit-8-32',
      'oc-phy-83-topics-in-high-energy-physics-princeton-phy-'
    ],
    highlights: [
      'Stream full Yale, MIT, Stanford, and Princeton physics lecture series directly in-app',
      'Build rock-solid mastery across classical mechanics, E&M, quantum mechanics, and statistical physics',
      'Advance into General Relativity, inflationary cosmology, and Relativistic Quantum Field Theory',
      'Browse all 85 Open Culture physics courses across 9 specialized subtopics'
    ]
  },
  {
    id: 'open-culture-math-track',
    title: 'Complete University Mathematics: Calculus, Linear Algebra, Analysis & Probability',
    description: 'Flagship mathematics sequence drawn from Open Culture featuring David Jerison & Denis Auroux (MIT), Gilbert Strang (MIT), Arthur Mattuck (MIT), Tom Leighton (MIT), Joseph Blitzstein (Harvard), Francis Su (Harvey Mudd), and Michael Sipser (MIT).',
    level: 'Intermediate',
    category: 'math',
    totalHours: 248,
    courseIds: [
      'oc-math-46-single-variable-calculus-mit-18-01-david-jer',
      'oc-math-39-multivariable-calculus-mit-18-02-denis-aurou',
      'oc-math-28-linear-algebra-mit-18-06-open-culture-editio',
      'oc-math-18-differential-equations-mit-18-03',
      'oc-math-36-mathematics-for-computer-science-mit-6-042j-',
      'oc-math-51-statistics-110-introduction-to-probability-h',
      'oc-math-43-real-analysis-harvey-mudd',
      'oc-math-54-theory-of-computation-mit-18-404j'
    ],
    highlights: [
      'Watch MIT, Harvard, Harvey Mudd, and UNSW mathematics lecture playlists directly in-app',
      'Master single & multivariable calculus, linear algebra, and ordinary differential equations',
      'Advance into proof-based Real Analysis, Stat 110 Probability, and Theory of Computation',
      'Browse all 56 Open Culture mathematics courses across 9 specialized subtopics'
    ]
  },
  {
    id: 'open-culture-astronomy-track',
    title: 'Astronomy & Cosmic Frontiers: Planets, Black Holes & Astrobiology',
    description: 'Explore planetary science, exoplanets, black holes, cosmology, and the search for life across the universe with Carl Sagan (Royal Institution), Charles Bailyn (Yale), Edmund Bertschinger (MIT), James Bullock (UC Irvine), and Lynn Rothschild (Stanford).',
    level: 'Introductory',
    category: 'physics',
    totalHours: 106,
    courseIds: [
      'oc-astro-16-the-planets-royal-institution-christmas-lect',
      'oc-astro-04-frontiers-and-controversies-in-astrophysics-',
      'oc-astro-01-astrobiology-and-space-exploration',
      'oc-astro-05-hunting-for-life-in-the-universe',
      'oc-astro-02-exploring-black-holes-general-relativity-ast',
      'oc-astro-07-introduction-to-cosmology-uc-irvine'
    ],
    highlights: [
      'Watch Yale, MIT, Stanford, and UC Irvine astronomy lectures directly inside the app',
      'Explore solar system formation, exoplanet habitability, and astrobiology biosignatures',
      'Investigate relativistic black holes, dark energy, and modern observational cosmology',
      'Discover all 16 Open Culture astronomy courses under Physics & Astronomy'
    ]
  },
  {
    id: 'open-culture-cs-track',
    title: 'Open Culture Computer Science Core: Algorithms, Systems, Security & AI',
    description: 'Flagship university CS sequence from Open Culture covering Python programming, data structures & algorithms, computer architecture, networks, systems security, parallel computing, and machine learning.',
    level: 'Intermediate',
    category: 'cs',
    totalHours: 230,
    courseIds: [
      'oc-cs-081-introduction-to-computer-science-and-program',
      'oc-cs-047-data-structures-and-algorithms',
      'oc-cs-078-introduction-to-algorithms',
      'oc-cs-003-advanced-data-structures',
      'oc-cs-030-computer-architecture',
      'oc-cs-035-computer-networks',
      'oc-cs-038-computer-systems-security',
      'oc-cs-138-parallel-computing',
      'oc-cs-014-artificial-intelligence-machine-learning-cs2'
    ],
    highlights: [
      'Stream MIT, Stanford, UNSW, and IIT computer science lecture series directly in-app',
      'Master algorithms, advanced data structures, architecture, networks, and systems security',
      'Scale into parallel computing and Stanford CS229 machine learning',
      'Browse all 187 Open Culture CS courses across 9 technical subtopics'
    ]
  },
  {
    id: 'open-culture-biology-track',
    title: 'Modern Biology, Genetics, Neuroscience & Biomedical Science',
    description: 'Comprehensive life sciences progression from Open Culture featuring Eric Lander (MIT), Kevin Ahern (Oregon State), Stephen Stearns (Yale), Marian Diamond (UC Berkeley), Robert Sapolsky (Stanford), Nancy Kanwisher (MIT), W. Mark Saltzman (Yale), and MIT Systems Biology.',
    level: 'Intermediate',
    category: 'chemistry',
    totalHours: 248,
    courseIds: [
      'oc-bio-19-fundamentals-of-biology-mit-7-01sc',
      'oc-bio-32-introduction-to-biochemistry-oregon-state-bb',
      'oc-bio-14-evolution-ecology-and-behavior-yale-eeb-122',
      'oc-bio-22-general-human-anatomy-uc-berkeley-ib-131',
      'oc-bio-31-human-behavioral-biology-stanford-bio-150',
      'oc-bio-45-the-human-brain-mit-9-13',
      'oc-bio-18-frontiers-in-biomedical-engineering-yale-ben',
      'oc-bio-16-foundations-of-computational-and-systems-bio'
    ],
    highlights: [
      'Stream MIT, Stanford, Yale, UC Berkeley, and Oregon State biology lectures directly in-app',
      'Build foundations across molecular biology, biochemistry, evolution, and human anatomy',
      'Explore Robert Sapolsky behavioral biology, Nancy Kanwisher neuroscience, and systems genomics',
      'Browse all 51 Open Culture biology courses under Chemistry & Biology'
    ]
  },
  {
    id: 'ossu-computer-science-track',
    title: 'OSSU Computer Science: Complete Open-Source CS Degree Core',
    description: 'Core progression from the Open Source Society University (OSSU) Computer Science curriculum covering systematic program design, discrete math, CS tools, Nand to Tetris, operating systems, networking, algorithms, databases, and fullstack capstone.',
    level: 'Intermediate',
    category: 'cs',
    totalHours: 740,
    courseIds: [
      'ossu-cs-01-systematic-program-design',
      'ossu-cs-03-programming-languages',
      'ossu-cs-09-mathematics-for-computer-science',
      'ossu-cs-10-the-missing-semester-of-your-cs-education',
      'ossu-cs-11-build-a-modern-computer-from-first-principles-fr',
      'ossu-cs-13-operating-systems-three-easy-pieces',
      'ossu-cs-14-computer-networking-a-top-down-approach',
      'ossu-cs-15-algorithms-design-and-analysis-part-1',
      'ossu-cs-23-databases-relational-databases-and-sql',
      'ossu-cs-54-fullstack-open'
    ],
    highlights: [
      'Follow the complete 62-course OSSU Core CS, Advanced CS, and Final Project degree roadmap',
      'Build a computer from logic gates to OS and compiler with Nand to Tetris and OSTEP',
      'Master algorithms, security, databases, theory of computation, and formal math foundations',
      'Complete real-world capstone engineering projects through Fullstack Open and specializations'
    ]
  },
  {
    id: 'ds-ml-github-practical-track',
    title: 'Data Science & Machine Learning: Open-Source GitHub Practical Track',
    description: 'Hands-on progression through top open-source GitHub repositories — from Python exercises, SQL practice (Chinook), pandas, and Think Stats 2 through Microsoft ML for Beginners, Homemade ML, Hands-on ML (3rd Ed.), Data Engineering Zoomcamp, and ML interview preparation.',
    level: 'Intermediate',
    category: 'ai',
    totalHours: 180,
    courseIds: [
      'dsml-02-python-basics-exercises',
      'dsml-14-chinook-sql-database',
      'dsml-05-pandas',
      'dsml-12-think-stats-2',
      'dsml-10-microsoft-ml-for-beginners',
      'dsml-03-homemade-machine-learning',
      'dsml-08-hands-on-machine-learning',
      'dsml-13-data-engineering-zoomcamp',
      'dsml-16-ml-interview-questions'
    ],
    highlights: [
      'Practice real Python exercises, relational SQL queries on Chinook, and pandas data workflows',
      'Master computational statistics with Think Stats 2 and from-scratch ML math with Homemade ML',
      'Work through 19 chapters of Hands-on ML notebooks and DataTalks.Club Data Engineering Zoomcamp',
      'Explore all 16 individual GitHub tracks inside the Data Science & Machine Learning collection'
    ]
  },
  {
    id: 'robotics-hardware-electronics-embedded-engineer',
    title: 'Robotics Hardware, Electronics & Embedded Systems Engineer',
    description:
      'A project-driven path from basic circuit theory and microcontroller programming through mechanical design, actuator/sensor integration, real-time firmware, robot assembly, safety engineering, and hardware validation.',
    level: 'Intermediate',
    category: 'robotics',
    courseIds: [
      'rh-01-mit-6002-circuits-electronics',
      'rh-02-greatscott-electronic-basics',
      'rh-03-ben-eater-digital-electronics',
      'rh-05-digikey-kicad-pcb-design',
      'rh-04-mcwhorter-arduino-microcontrollers',
      'rh-06-esp32-espidf-buses-power',
      'rh-12-dronebot-build-a-real-robot',
      'rh-14-simplefoc-odrive-bldc-foc',
      'rh-07-jeff-hanson-engineering-statics',
      'rh-08-jeff-hanson-mechanics-of-materials',
      'rh-09-mangojelly-freecad-v1-cad',
      'rh-10-mit-2007-design-manufacturing-i',
      'rh-11-mit-272-elements-mechanical-design',
      'rh-15-miro-samek-modern-embedded-c',
      'rh-16-digikey-intro-to-rtos-freertos',
      'rh-17-digikey-intro-to-zephyr-rtos',
      'rh-18-bootlin-embedded-realtime-linux',
      'rh-13-articulated-robotics-mobile-robot',
      'rh-19-firmware-testing-sil-hil-validation',
      'rh-20-robotics-safety-iso10218-hazard-analysis'
    ],
    highlights: [
      'Progress strictly by physical prerequisites: circuits and bench safety before motor power, embedded C before RTOS/CAN, and integration before HIL/safety validation',
      'Build 25 progressive hands-on hardware projects from Ohm’s law and KiCad PCBs to closed-loop wheel control, FreeCAD chassis, FOC BLDC drives, CAN buses, and SIL/HIL benches',
      'Uses 100% free-first university courseware, verified YouTube playlists, open-source CAD/PCB/RTOS/ROS 2 toolchains, and public OSHA/NIOSH/NIST/ISO safety guidance',
      'Separates free software/docs from physical hardware cost and clearly discloses ISO 10218:2025 full-text licensing requirements'
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Electrical Fundamentals & Safe Lab Practice',
        focus: 'Voltage, current, resistance, power, Ohm’s/Kirchhoff’s laws, multimeter technique, and browser simulation in Falstad.',
        courseIds: ['rh-01-mit-6002-circuits-electronics'],
        milestone: 'Projects #1, #3 & #4: Ohm’s law LED lab, DC load power budget, and Falstad RC/H-bridge simulations.',
        outcome: 'Measure circuits safely with a DMM, predict power dissipation before energizing, and debug resistive/reactive loops.'
      },
      {
        stageNumber: 2,
        title: 'Circuit Analysis, Components, Soldering & PCB Basics',
        focus: 'MOSFET switching, digital logic, battery protection, through-hole soldering, fused power distribution, and 2-layer KiCad PCBs.',
        courseIds: [
          'rh-02-greatscott-electronic-basics',
          'rh-03-ben-eater-digital-electronics',
          'rh-05-digikey-kicad-pcb-design'
        ],
        milestone: 'Projects #2, #5, #13 & #14: MOSFET switch, soldered protoboard, fused power board, and DRC-clean 2-layer KiCad PCB.',
        outcome: 'Produce reliable solder joints, separate logic/motor power rails with fuses, and generate fabrication-ready KiCad Gerbers and BOMs.'
      },
      {
        stageNumber: 3,
        title: 'Arduino / ESP32 Firmware & Serial Communication',
        focus: 'GPIO, ADC, PWM, interrupts, non-blocking timing, UART, I2C, SPI, and native ESP-IDF peripheral setup.',
        courseIds: [
          'rh-04-mcwhorter-arduino-microcontrollers',
          'rh-06-esp32-espidf-buses-power'
        ],
        milestone: 'Projects #6 & #7: Non-blocking GPIO/ADC/PWM suite and I2C/UART sensor readout with disconnect timeout handling.',
        outcome: 'Interface 3.3V/5V sensors reliably over UART, I2C, and SPI and stream structured telemetry without blocking delays.'
      },
      {
        stageNumber: 4,
        title: 'Motor Drivers, Motors, Encoders & Sensor Interfacing',
        focus: 'MOSFET H-bridges, quadrature encoders, discrete PID wheel-speed control, IMU calibration, servos/steppers with NC limit switches, and BLDC FOC.',
        courseIds: [
          'rh-12-dronebot-build-a-real-robot',
          'rh-14-simplefoc-odrive-bldc-foc'
        ],
        milestone: 'Projects #8, #9, #10, #11, #12 & #18: H-bridge drive, quadrature velocity, PID wheel control, calibrated IMU, homing stepper, and low-voltage FOC BLDC test.',
        outcome: 'Close deterministic velocity/position loops with verified hardware current/voltage limits and calibrated orientation feedback.'
      },
      {
        stageNumber: 5,
        title: 'CAD, Engineering Drawings, Gears, Bearings, Materials & Manufacturing',
        focus: 'Engineering Statics, Mechanics of Materials (stress/deflection/factor of safety), parametric FreeCAD/Onshape modeling, tolerances, and 3D printing.',
        courseIds: [
          'rh-07-jeff-hanson-engineering-statics',
          'rh-08-jeff-hanson-mechanics-of-materials',
          'rh-09-mangojelly-freecad-v1-cad',
          'rh-10-mit-2007-design-manufacturing-i'
        ],
        milestone: 'Project #15: Fully constrained parametric differential-drive chassis modeled in FreeCAD, sliced in PrusaSlicer, and 3D-printed.',
        outcome: 'Size structural parts and transmissions from first-principles load calculations and fabricate clearance-verified 3D-printed assemblies.'
      },
      {
        stageNumber: 6,
        title: 'Robot Chassis / Mechanism Design & Physical Assembly',
        focus: 'Machine elements, precision fits, serviceable wiring harnesses, gripper force testing, and integrated mobile-robot assembly.',
        courseIds: [
          'rh-10-mit-2007-design-manufacturing-i',
          'rh-11-mit-272-elements-mechanical-design',
          'rh-12-dronebot-build-a-real-robot'
        ],
        milestone: 'Projects #16 & #17: Load-tested gripper mechanism and assembled mobile robot with fused power, encoders, IMU, and obstacle stop.',
        outcome: 'Deliver a physically serviceable robot platform validated through 1-meter odometry, payload lift, and obstacle-stop benchmarks.'
      },
      {
        stageNumber: 7,
        title: 'Embedded C, FreeRTOS / Zephyr, CAN & Real-Time Fundamentals',
        focus: 'Bare-metal ARM Cortex-M registers/linker scripts, FreeRTOS & Zephyr task scheduling, queues/mutexes, priority inversion, CAN/TWAI, and EtherCAT.',
        courseIds: [
          'rh-15-miro-samek-modern-embedded-c',
          'rh-16-digikey-intro-to-rtos-freertos',
          'rh-17-digikey-intro-to-zephyr-rtos'
        ],
        milestone: 'Projects #19 & #20: Multi-node terminated CAN robot bus and multi-task FreeRTOS/Zephyr firmware with hardware watchdog & jitter logs.',
        outcome: 'Architect deterministic real-time embedded firmware with bounded latency, verified stack headroom, and automatic fault recovery.'
      },
      {
        stageNumber: 8,
        title: 'ROS 2 Hardware Integration & Higher-Level Robot Computing',
        focus: 'Embedded/Real-Time Linux (PREEMPT_RT), NVIDIA Jetson compute partitioning, ros2_control, micro-ROS, camera calibration, and 2D LiDAR/TF2.',
        courseIds: [
          'rh-18-bootlin-embedded-realtime-linux',
          'rh-13-articulated-robotics-mobile-robot'
        ],
        milestone: 'Projects #21 & #22: MCU↔ROS 2 bridge (micro-ROS or ros2_control) plus calibrated RGB/depth camera or 2D LiDAR aligned in RViz2.',
        outcome: 'Connect real-time microcontroller loops seamlessly to Linux/ROS 2 perception and control stacks with dead-man command timeouts.'
      },
      {
        stageNumber: 9,
        title: 'HIL / SIL, Diagnostics, Safety & System Validation',
        focus: 'Unity/CppUTest firmware unit testing, Gazebo Harmonic SIL simulation, benchtop HIL fault injection, FMEA hazard analysis, and ISO 10218:2025 overview.',
        courseIds: [
          'rh-19-firmware-testing-sil-hil-validation',
          'rh-20-robotics-safety-iso10218-hazard-analysis'
        ],
        milestone: 'Projects #24 & #25: Automated unit/SIL/HIL validation bench and complete FMEA, e-stop cutoff, thermal soak, and endurance test report.',
        outcome: 'Validate firmware and hardware repeatably before field operation while accurately distinguishing lab safety checks from certified industrial compliance.'
      },
      {
        stageNumber: 10,
        title: 'Capstone: Build, Document, Test & Validate a Complete Robot System',
        focus: 'End-to-end integration of mechanical sizing, custom/fused electronics, real-time firmware, ROS 2 sensing, and formal commissioning documentation.',
        courseIds: [
          'rh-11-mit-272-elements-mechanical-design',
          'rh-13-articulated-robotics-mobile-robot',
          'rh-19-firmware-testing-sil-hil-validation',
          'rh-20-robotics-safety-iso10218-hazard-analysis'
        ],
        milestone: 'Project #23 (Multi-Axis Manipulator with Torque/Deflection Analysis) OR full Autonomous ROS 2 Mobile Robot commissioned under Project #25 validation sign-off.',
        outcome: 'Ship a complete, reproducible hardware repository containing CAD/BOM, schematics, real-time firmware, SIL/HIL tests, FMEA, and endurance validation evidence.'
      }
    ]
  },
  {
    id: 'robotics-foundations-math-first',
    title: 'Robotics Foundations — Path 1: Mathematics First',
    description:
      'Rigorous seven-stage mathematical foundation for robotics engineering: Linear Algebra, Single & Multivariable Calculus, Differential Equations, Probability & Kalman Filtering, Convex Optimization, and 3D Rotations & Quaternions.',
    level: 'Intermediate',
    category: 'math',
    totalHours: 235,
    courseIds: [
      'rf-math-01-3b1b-linear-algebra',
      'mit-18-06-linear-algebra',
      'rf-math-03-gatech-interactive-linear-algebra',
      'rf-math-04-axler-linear-algebra-done-right',
      'rf-math-06-numpy-docs',
      'rf-math-09-mit-1801sc-single-var-calculus',
      'rf-math-11-pauls-online-math-notes',
      'rf-math-10-mit-1802sc-multivar-calculus',
      'rf-math-15-sympy',
      'rf-math-12-khan-differential-equations',
      'rf-math-14-scipy-integrate',
      'rf-yt-05-steve-brunton',
      'rf-math-16-seeing-theory',
      'rf-math-18-mit-1805-prob-stats',
      'rf-math-21-scipy-stats',
      'rf-math-23-filterpy',
      'rf-math-24-boyd-convex-optimization',
      'rf-math-25-cvxpy',
      'rf-math-27-scipy-optimize',
      'ossu-cs-55-modern-robotics',
      'rf-math-29-euclideanspace-rotations',
      'rf-math-30-ros-rep-103',
      'rf-math-31-scipy-spatial-transform',
      'rf-math-32-modern-robotics-github'
    ],
    highlights: [
      'Master vector spaces, matrix decompositions (SVD, eigendecomposition), and homogeneous 3D transformations',
      'Derive Jacobians, gradients, Hessians, and integrate nonlinear robot dynamics ODEs numerically',
      'Implement Bayesian sensor fusion, 1D/2D Kalman filters, and convex trajectory optimization with CVXPY',
      'Eliminate gimbal lock with unit quaternions, SLERP, and SE(3) Lie-group kinematics in Modern Robotics'
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Linear Algebra',
        focus: 'Vectors, dot/cross products, matrix transformations, eigenvalues/eigenvectors, SVD, least squares, and NumPy array operations.',
        courseIds: [
          'rf-math-01-3b1b-linear-algebra',
          'mit-18-06-linear-algebra',
          'rf-math-03-gatech-interactive-linear-algebra',
          'rf-math-04-axler-linear-algebra-done-right',
          'rf-math-06-numpy-docs'
        ],
        milestone: 'Projects #1–#3: 2D/3D transformation visualizer, custom Gaussian elimination & SVD toolkit, and PCA/SVD point-cloud normal estimator.',
        outcome: 'Reason geometrically about coordinate bases, Jacobians, covariance matrices, and numerical linear algebra.'
      },
      {
        stageNumber: 2,
        title: 'Single Variable Calculus',
        focus: 'Limits, differentiation, chain rule, Taylor approximations, and definite/indefinite integration for motion profiles.',
        courseIds: [
          'rf-math-09-mit-1801sc-single-var-calculus',
          'rf-math-11-pauls-online-math-notes'
        ],
        milestone: 'Project #4: Trapezoidal and S-curve velocity/acceleration profile generator verifying continuity bounds.',
        outcome: 'Analyze continuous position, velocity, acceleration, and jerk profiles for actuators.'
      },
      {
        stageNumber: 3,
        title: 'Multivariable Calculus',
        focus: 'Partial derivatives, gradients, directional derivatives, Jacobian matrices, Hessians, and symbolic differentiation with SymPy.',
        courseIds: [
          'rf-math-10-mit-1802sc-multivar-calculus',
          'rf-math-15-sympy'
        ],
        milestone: 'Project #5: Analytical & numerical Jacobian verification for a 3-DOF planar manipulator in SymPy and NumPy.',
        outcome: 'Compute manipulator Jacobians, gradient fields, and multivariate Taylor linearizations confidently.'
      },
      {
        stageNumber: 4,
        title: 'Differential Equations',
        focus: 'First/second-order ODEs, state-space dynamical systems, Laplace analysis, stability, and Runge-Kutta integration via SciPy.',
        courseIds: [
          'rf-math-12-khan-differential-equations',
          'rf-math-14-scipy-integrate',
          'rf-yt-05-steve-brunton'
        ],
        milestone: 'Project #6: Spring-mass-damper & inverted pendulum ODE simulator comparing RK45, Radau, and energy drift.',
        outcome: 'Model and numerically simulate continuous-time robot mechanical and electrical dynamics.'
      },
      {
        stageNumber: 5,
        title: 'Probability and Statistics',
        focus: 'Conditional probability, Bayes rule, multivariate Gaussians, sensor noise modeling, and discrete-time Kalman filtering.',
        courseIds: [
          'rf-math-16-seeing-theory',
          'rf-math-18-mit-1805-prob-stats',
          'rf-math-21-scipy-stats',
          'rf-math-23-filterpy'
        ],
        milestone: 'Projects #7–#8: Noisy IMU/wheel-encoder sensor simulator and 2D constant-velocity Kalman Filter tracker.',
        outcome: 'Quantify uncertainty and fuse noisy sensor measurements into optimal state estimates.'
      },
      {
        stageNumber: 6,
        title: 'Optimization',
        focus: 'Gradient descent, Newton/Gauss-Newton methods, constrained convex optimization (QP/SOCP), and SciPy/CVXPY solvers.',
        courseIds: [
          'rf-math-24-boyd-convex-optimization',
          'rf-math-25-cvxpy',
          'rf-math-27-scipy-optimize'
        ],
        milestone: 'Projects #9–#10: From-scratch gradient descent / Newton optimizer and minimum-snap convex trajectory planner in CVXPY.',
        outcome: 'Formulate and solve real-time robotics optimization problems for IK, SLAM, and MPC.'
      },
      {
        stageNumber: 7,
        title: '3D Rotations and Quaternions',
        focus: 'SO(3) rotation matrices, Euler angles & gimbal lock, axis-angle, unit quaternions, SLERP, ROS REP-103 conventions, and SE(3) kinematics.',
        courseIds: [
          'ossu-cs-55-modern-robotics',
          'rf-math-29-euclideanspace-rotations',
          'rf-math-30-ros-rep-103',
          'rf-math-31-scipy-spatial-transform',
          'rf-math-32-modern-robotics-github'
        ],
        milestone: 'Projects #11–#13: Quaternion/Euler/Axis-Angle converter, SLERP orientation animator, and 3D homogeneous transform chain.',
        outcome: 'Manipulate 3D rigid-body poses cleanly across Python, C++, and ROS 2 TF2 frames without singularities.'
      }
    ]
  },
  {
    id: 'robotics-foundations-programming-first',
    title: 'Robotics Foundations — Path 2: Programming First',
    description:
      'Production-grade six-stage software engineering foundation for robotics: Python & Scientific Computing, Data Structures & Algorithms, Modern C++ & Eigen/ROS 2, Git & GitHub, Linux CLI, and Docker Containerization.',
    level: 'Intermediate',
    category: 'cs',
    totalHours: 245,
    courseIds: [
      'rf-prog-01-python-official-tutorial',
      'rf-prog-02-harvard-cs50p',
      'rf-prog-06-numpy',
      'rf-prog-07-matplotlib',
      'rf-prog-09-scipy',
      'rf-prog-18-opendsa',
      'rf-prog-19-visualgo',
      'rf-prog-20-competitive-programmers-handbook',
      'rf-prog-21-the-algorithms-python',
      'rf-prog-11-learncpp',
      'rf-prog-13-cppreference',
      'rf-math-08-eigen-cpp-library',
      'rf-prog-15-ros2-tutorials',
      'rf-prog-16-ros2-examples',
      'rf-prog-23-pro-git-book',
      'rf-prog-25-learn-git-branching',
      'rf-prog-26-github-skills',
      'ossu-cs-10-the-missing-semester-of-your-cs-education',
      'rf-prog-29-linux-command-line',
      'rf-prog-30-bash-guide',
      'rf-prog-31-explainshell',
      'rf-prog-32-docker-getting-started',
      'rf-prog-35-docker-getting-started-repo',
      'rf-prog-36-docker-compose-docs'
    ],
    highlights: [
      'Write clean, vectorized scientific Python with NumPy, SciPy, Matplotlib, and automated pytest suites',
      'Implement Dijkstra, A* grid pathfinding, priority queues, and spatial KD-trees from scratch',
      'Build real-time Modern C++17/20 modules with RAII, Eigen linear algebra, and ROS 2 pub/sub nodes',
      'Package reproducible Linux + C++/Python robotics stacks using Git workflows, Bash automation, and Docker Compose'
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Python',
        focus: 'Core Python syntax, OOP, unit testing, virtual environments, vectorized NumPy arrays, Matplotlib telemetry plotting, and SciPy.',
        courseIds: [
          'rf-prog-01-python-official-tutorial',
          'rf-prog-02-harvard-cs50p',
          'rf-prog-06-numpy',
          'rf-prog-07-matplotlib',
          'rf-prog-09-scipy'
        ],
        milestone: 'Projects #14–#15: Structured robot telemetry logger/plotter and NumPy/SciPy differential-drive kinematics simulator.',
        outcome: 'Prototype, test, and visualize robotics algorithms rapidly in modular scientific Python.'
      },
      {
        stageNumber: 2,
        title: 'Data Structures and Algorithms',
        focus: 'Asymptotic complexity, hash maps, priority queues, trees, BFS/DFS, Dijkstra, A* path planning, and spatial search.',
        courseIds: [
          'rf-prog-18-opendsa',
          'rf-prog-19-visualgo',
          'rf-prog-20-competitive-programmers-handbook',
          'rf-prog-21-the-algorithms-python'
        ],
        milestone: 'Projects #18–#19: Occupancy-grid A*/Dijkstra path planner and 2D/3D KD-tree nearest-neighbor point-cloud query.',
        outcome: 'Select and implement low-latency data structures for real-time robot planning and perception.'
      },
      {
        stageNumber: 3,
        title: 'C++',
        focus: 'Modern C++17/20, pointers/references, RAII smart pointers, STL containers, CMake, Eigen linear algebra, and ROS 2 nodes.',
        courseIds: [
          'rf-prog-11-learncpp',
          'rf-prog-13-cppreference',
          'rf-math-08-eigen-cpp-library',
          'rf-prog-15-ros2-tutorials',
          'rf-prog-16-ros2-examples'
        ],
        milestone: 'Projects #16–#17: Header-only C++ vector/matrix library benchmarked against Eigen and multi-threaded sensor ring buffer.',
        outcome: 'Author memory-safe, deterministic C++ code for real-time robotics control and ROS 2 nodes.'
      },
      {
        stageNumber: 4,
        title: 'Git and GitHub',
        focus: 'Commit graphs, branching/rebasing, merge conflict resolution, pull requests, semantic tags, and GitHub Actions CI.',
        courseIds: [
          'rf-prog-23-pro-git-book',
          'rf-prog-25-learn-git-branching',
          'rf-prog-26-github-skills'
        ],
        milestone: 'Project #20: Multi-branch collaborative robotics repository with PR reviews, issue templates, and automated CI tests.',
        outcome: 'Manage multi-contributor robotics software and firmware repositories with clean Git history.'
      },
      {
        stageNumber: 5,
        title: 'Linux and Command Line',
        focus: 'Ubuntu shell fluency, permissions, SSH, pipes/redirection, systemd/process monitoring, and robust Bash scripting.',
        courseIds: [
          'ossu-cs-10-the-missing-semester-of-your-cs-education',
          'rf-prog-29-linux-command-line',
          'rf-prog-30-bash-guide',
          'rf-prog-31-explainshell'
        ],
        milestone: 'Project #21: Automated Bash robotics workspace setup, build, log-rotation, and health-check script suite.',
        outcome: 'Operate, troubleshoot, and automate Ubuntu/Linux workstations and onboard robot computers from the CLI.'
      },
      {
        stageNumber: 6,
        title: 'Docker',
        focus: 'Dockerfiles, multi-stage builds, bind mounts, networking, GPU/serial passthrough, and Docker Compose multi-service stacks.',
        courseIds: [
          'rf-prog-32-docker-getting-started',
          'rf-prog-35-docker-getting-started-repo',
          'rf-prog-36-docker-compose-docs'
        ],
        milestone: 'Projects #22–#23: Reproducible C++/Python/ROS 2 dev container and multi-service Docker Compose robotics simulation stack.',
        outcome: 'Ship portable, version-pinned robotics environments that run identically across laptops, CI, and robot hardware.'
      }
    ]
  },
  {
    id: 'robotics-foundations-integrated',
    title: 'Robotics Foundations — Path 3: Integrated Robotics Foundation',
    description:
      'Recommended 13-stage interleaved progression pairing mathematics directly with Python, C++, Linux, Git, Docker, and Modern Robotics programming exercises so every mathematical concept is implemented in code immediately.',
    level: 'Intermediate',
    category: 'robotics',
    totalHours: 320,
    courseIds: [
      'rf-prog-01-python-official-tutorial',
      'rf-prog-02-harvard-cs50p',
      'rf-math-01-3b1b-linear-algebra',
      'mit-18-06-linear-algebra',
      'rf-math-03-gatech-interactive-linear-algebra',
      'rf-math-09-mit-1801sc-single-var-calculus',
      'rf-math-10-mit-1802sc-multivar-calculus',
      'rf-math-12-khan-differential-equations',
      'rf-prog-06-numpy',
      'rf-prog-07-matplotlib',
      'rf-prog-09-scipy',
      'rf-math-14-scipy-integrate',
      'rf-math-16-seeing-theory',
      'rf-math-18-mit-1805-prob-stats',
      'rf-math-23-filterpy',
      'rf-prog-11-learncpp',
      'rf-math-08-eigen-cpp-library',
      'rf-prog-15-ros2-tutorials',
      'ossu-cs-55-modern-robotics',
      'rf-math-30-ros-rep-103',
      'rf-math-31-scipy-spatial-transform',
      'rf-math-24-boyd-convex-optimization',
      'rf-math-25-cvxpy',
      'rf-math-27-scipy-optimize',
      'rf-prog-18-opendsa',
      'rf-prog-19-visualgo',
      'rf-prog-22-the-algorithms-cpp',
      'ossu-cs-10-the-missing-semester-of-your-cs-education',
      'rf-prog-29-linux-command-line',
      'rf-prog-30-bash-guide',
      'rf-prog-23-pro-git-book',
      'rf-prog-25-learn-git-branching',
      'rf-prog-26-github-skills',
      'rf-prog-32-docker-getting-started',
      'rf-prog-35-docker-getting-started-repo',
      'rf-prog-36-docker-compose-docs',
      'rf-math-32-modern-robotics-github',
      'rf-prog-16-ros2-examples',
      'rf-gh-04-eigen-gitlab'
    ],
    highlights: [
      'Interleaves math theory and working code across all 13 recommended robotics foundation milestones',
      'Applies Linear Algebra, Calculus, Probability, and Quaternions immediately inside NumPy, SciPy, FilterPy, and Eigen',
      'Builds complete engineering hygiene: Linux CLI, Git/GitHub CI, Docker Compose, and Modern Robotics C++/Python labs',
      'Prepares you directly for Kinematics, Control, SLAM, Motion Planning, and ROS 2 hardware integration'
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Python Fundamentals',
        focus: 'Core Python syntax, functions, classes, file I/O, and automated testing.',
        courseIds: ['rf-prog-01-python-official-tutorial', 'rf-prog-02-harvard-cs50p'],
        milestone: 'Project #14: Structured robot telemetry parser and CLI visualizer.',
        outcome: 'Write clean, modular, tested Python scripts for robotics experimentation.'
      },
      {
        stageNumber: 2,
        title: 'Linear Algebra',
        focus: 'Geometric linear transformations, matrix decompositions, SVD, and orthogonality.',
        courseIds: [
          'rf-math-01-3b1b-linear-algebra',
          'mit-18-06-linear-algebra',
          'rf-math-03-gatech-interactive-linear-algebra'
        ],
        milestone: 'Projects #1–#2: 2D/3D frame visualizer and custom matrix/SVD solver.',
        outcome: 'Translate coordinate frames and linear constraints effortlessly into matrix algebra.'
      },
      {
        stageNumber: 3,
        title: 'Calculus & Differential Equations',
        focus: 'Single/multivariable derivatives, Jacobians, gradients, and continuous-time ODEs.',
        courseIds: [
          'rf-math-09-mit-1801sc-single-var-calculus',
          'rf-math-10-mit-1802sc-multivar-calculus',
          'rf-math-12-khan-differential-equations'
        ],
        milestone: 'Projects #4–#5: Motion profile generator and 3-DOF manipulator Jacobian verifier.',
        outcome: 'Derive equations of motion, velocity kinematics, and analytical gradients.'
      },
      {
        stageNumber: 4,
        title: 'NumPy and SciPy',
        focus: 'Vectorized numerical arrays, linear solvers, ODE integration, and scientific plotting.',
        courseIds: [
          'rf-prog-06-numpy',
          'rf-prog-07-matplotlib',
          'rf-prog-09-scipy',
          'rf-math-14-scipy-integrate'
        ],
        milestone: 'Projects #6 & #15: Pendulum ODE solver and differential-drive kinematic simulator.',
        outcome: 'Simulate continuous robot physics and plot multi-axis sensor telemetry efficiently.'
      },
      {
        stageNumber: 5,
        title: 'Probability and Statistics',
        focus: 'Bayesian inference, Gaussian noise propagation, and Kalman state estimation.',
        courseIds: [
          'rf-math-16-seeing-theory',
          'rf-math-18-mit-1805-prob-stats',
          'rf-math-23-filterpy'
        ],
        milestone: 'Projects #7–#8: Sensor noise simulator and 2D Kalman Filter state estimator.',
        outcome: 'Estimate robot pose reliably under realistic measurement and process noise.'
      },
      {
        stageNumber: 6,
        title: 'C++ & Eigen',
        focus: 'Modern C++17/20, RAII memory management, Eigen matrix math, and ROS 2 basics.',
        courseIds: [
          'rf-prog-11-learncpp',
          'rf-math-08-eigen-cpp-library',
          'rf-prog-15-ros2-tutorials'
        ],
        milestone: 'Projects #16–#17: C++ linear algebra library & thread-safe sensor ring buffer.',
        outcome: 'Implement low-latency C++ computation kernels suitable for onboard robot loops.'
      },
      {
        stageNumber: 7,
        title: '3D Geometry and Quaternions',
        focus: 'SO(3), SE(3), unit quaternions, SLERP, and ROS REP-103 coordinate conventions.',
        courseIds: [
          'ossu-cs-55-modern-robotics',
          'rf-math-30-ros-rep-103',
          'rf-math-31-scipy-spatial-transform'
        ],
        milestone: 'Projects #11–#13: Quaternion converter, SLERP animator, and 3D transform tree.',
        outcome: 'Compose, invert, and interpolate 3D rigid-body transforms without gimbal lock.'
      },
      {
        stageNumber: 8,
        title: 'Optimization',
        focus: 'Gradient/Newton solvers, constrained QP/convex optimization, and trajectory generation.',
        courseIds: [
          'rf-math-24-boyd-convex-optimization',
          'rf-math-25-cvxpy',
          'rf-math-27-scipy-optimize'
        ],
        milestone: 'Projects #9–#10: Custom gradient/Newton solver and CVXPY minimum-snap trajectory planner.',
        outcome: 'Solve numerical optimization problems underpinning IK, trajectory smoothing, and MPC.'
      },
      {
        stageNumber: 9,
        title: 'Data Structures and Algorithms',
        focus: 'Graph search (Dijkstra/A*), heaps, balanced trees, and spatial KD-trees in C++/Python.',
        courseIds: [
          'rf-prog-18-opendsa',
          'rf-prog-19-visualgo',
          'rf-prog-22-the-algorithms-cpp'
        ],
        milestone: 'Projects #18–#19: Occupancy-grid A* path planner and spatial KD-tree nearest-neighbor index.',
        outcome: 'Write fast planning and perception data structures with guaranteed runtime bounds.'
      },
      {
        stageNumber: 10,
        title: 'Linux & Command Line',
        focus: 'Ubuntu administration, SSH, shell pipelines, permissions, and Bash automation.',
        courseIds: [
          'ossu-cs-10-the-missing-semester-of-your-cs-education',
          'rf-prog-29-linux-command-line',
          'rf-prog-30-bash-guide'
        ],
        milestone: 'Project #21: Automated Bash robotics build, launch, and health-check toolkit.',
        outcome: 'Configure and debug headless Linux robotics machines fluently via terminal.'
      },
      {
        stageNumber: 11,
        title: 'Git and GitHub',
        focus: 'Branching, rebasing, pull requests, release tagging, and automated CI checks.',
        courseIds: [
          'rf-prog-23-pro-git-book',
          'rf-prog-25-learn-git-branching',
          'rf-prog-26-github-skills'
        ],
        milestone: 'Project #20: Collaborative robotics codebase with branching rules and CI test pipeline.',
        outcome: 'Collaborate cleanly on multi-package robotics repositories with reproducible history.'
      },
      {
        stageNumber: 12,
        title: 'Docker & Containerization',
        focus: 'Reproducible Dockerfiles, volume mounts, networking, and Docker Compose orchestration.',
        courseIds: [
          'rf-prog-32-docker-getting-started',
          'rf-prog-35-docker-getting-started-repo',
          'rf-prog-36-docker-compose-docs'
        ],
        milestone: 'Projects #22–#23: Containerized C++/Python dev image and multi-service Compose stack.',
        outcome: 'Package and deploy deterministic robotics software environments anywhere.'
      },
      {
        stageNumber: 13,
        title: 'Modern Robotics Programming Exercises',
        focus: 'Implementing forward/inverse kinematics, screw theory, dynamics, and ROS 2 nodes in Python & C++.',
        courseIds: [
          'rf-math-32-modern-robotics-github',
          'rf-prog-16-ros2-examples',
          'rf-gh-04-eigen-gitlab'
        ],
        milestone: 'Capstone integration: End-to-end containerized Modern Robotics kinematics & trajectory package tested in Python and C++.',
        outcome: 'Graduate ready for full Robotics Kinematics, Dynamics, Control, Perception, and SLAM engineering.'
      }
    ]
  },
  ...ROBOTICS_LEARNING_PATHS
];

