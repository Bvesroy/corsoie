import { Course, PracticalProject } from '../types/index.ts';
import {
  ROBOTICS_HARDWARE_PROJECTS,
  ROBOTICS_HARDWARE_TOOLCHAIN
} from './roboticsHardwareProjects.ts';

export { ROBOTICS_HARDWARE_PROJECTS, ROBOTICS_HARDWARE_TOOLCHAIN };

const VERIFIED_DATE = '2026-12-12';

const pickProjects = (...numbers: number[]): PracticalProject[] =>
  numbers
    .map((num) => ROBOTICS_HARDWARE_PROJECTS.find((p) => p.number === num))
    .filter((p): p is PracticalProject => Boolean(p));

export const ROBOTICS_HARDWARE_COURSES: Course[] = [
  // =========================================================================
  // SECTION 03 — ELECTRONICS FOR ROBOTICS (6 records)
  // =========================================================================
  {
    id: 'rh-01-mit-6002-circuits-electronics',
    code: 'MIT 6.002',
    title: 'Circuits and Electronics (MIT 6.002)',
    description:
      'Foundational MIT undergraduate electrical engineering course covering lumped-circuit abstraction, Ohm’s and Kirchhoff’s laws, resistive networks, MOSFET nonlinear amplification and switching, operational amplifiers, RC/RL/RLC transient dynamics, and AC sinusoidal steady-state analysis. Includes full MIT OCW lecture videos, notes, assignments, and exams.',
    category: 'engineering',
    subtopic: 'Electrical & Electronics',
    instructor: 'Prof. Anant Agarwal',
    institution: 'MIT OpenCourseWare',
    platform: 'MIT OCW',
    difficulty: 'Introductory',
    lectureCount: 26,
    sourceUrl: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/',
    playlistId: 'PL9F74AFA03AA06A11',
    defaultVideoId: 'AfQxyVuLeCs',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: [
      'Single-variable calculus and basic differential equations',
      'Introductory electricity and magnetism (voltage, current, charge)'
    ],
    learningOutcomes: [
      'Analyze linear resistive and reactive networks using KVL, KCL, node analysis, and Thevenin/Norton equivalents',
      'Understand MOSFET switch and amplifier models, saturation/cutoff regimes, and logic gate abstraction',
      'Design and analyze operational amplifier circuits, RC/RLC filters, and power dissipation limits'
    ],
    modules: [
      { id: 1, title: 'Lec 1 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'AfQxyVuLeCs' },
      { id: 2, title: 'Lec 2 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: '2vHGYdepKLw' },
      { id: 3, title: 'Lec 3 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'RsJ1eg7XNVs' },
      { id: 4, title: 'Lec 4 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: '4TCnYYpZxEc' },
      { id: 5, title: 'Lec 5 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'v6vqWasIHaw' },
      { id: 6, title: 'Lec 6 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'OGtElTMJidE' },
      { id: 7, title: 'Lec 7 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'JqvKtMNz3RQ' },
      { id: 8, title: 'Lec 8 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'bEJ0-8pANA4' },
      { id: 9, title: 'Lec 9 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'Nijya-QJ45Y' },
      { id: 10, title: 'Lec 9B | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'jURSAKBlIZA' },
      { id: 11, title: 'Lec 10 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: '9RqFFlZgf60' },
      { id: 12, title: 'Lec 11 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'R4KxlqsuZ0A' },
      { id: 13, title: 'Lec 12 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'COdQmA9g9S8' },
      { id: 14, title: 'Lec 13 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'TXJIhDHtHSI' },
      { id: 15, title: 'Lec 14 | MIT 6.002 Circuits and Electronics, Spring 2007', youtubeId: 'bX8i2yECWaU' }
    ],
    year: 2007,
    language: 'English',
    format: 'Complete Courseware',
    repoOrder: 1,
    repoSource: 'robotics-hardware',
    curriculumSection: '03 — Electronics for Robotics',
    accessStatus: 'Open-source',
    license: 'CC BY-NC-SA 4.0 (MIT OCW)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'MIT OCW course page (HTTP 200) and official MIT OCW YouTube playlist PL9F74AFA03AA06A11 (26 videos verified via YouTube feed). Includes syllabus, readings, homework, labs, and exams without registration.',
    requiredHardware: [
      'Optional for bench labs: Regulated 5V DC supply, solderless breadboard, digital multimeter, resistor/LED assortment (purchased separately)'
    ],
    requiredSoftware: ['Falstad Circuit Simulator (free browser-based simulation)'],
    safetyNotes: [
      'Restrict beginner bench experiments to extra-low voltage DC (≤ 12V DC) with a current-limited supply; never probe AC mains circuits.'
    ],
    supplementaryResources: [
      {
        title: 'Falstad Circuit Simulator Applet',
        kind: 'Simulation',
        provider: 'Paul Falstad',
        url: 'https://falstad.com/circuit/',
        description:
          'Interactive browser circuit simulator for DC/AC circuits, op-amps, RC filters, transistors, and H-bridges with real-time current flow and scope traces.',
        accessStatus: 'Open-source',
        license: 'GPL-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 directly in browser/fetch; runs completely free with no login.'
      },
      {
        title: 'All About Circuits — Online Electronics Textbook',
        kind: 'Textbook',
        provider: 'All About Circuits',
        url: 'https://www.allaboutcircuits.com/textbook/',
        description:
          'Multi-volume free online textbook covering DC circuits, AC circuits, semiconductors, digital logic, and practical worksheets.',
        accessStatus: 'Free access',
        accessLimitations: 'Free to read in standard web browsers (automated fetch encounters Cloudflare bot check); copyrighted free-to-read content, not open-source.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Canonical textbook URL verified; site applies Cloudflare anti-bot protection to headless requests.'
      },
      {
        title: "Voltage, Current, Resistance, and Ohm's Law",
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law',
        description:
          'Practical bench-oriented explanation of voltage, current, resistance, and safe Ohm’s law calculations for makers and robotics beginners.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200; publicly readable tutorial without registration.'
      },
      {
        title: 'How to Use a Multimeter',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter',
        description:
          'Step-by-step guide to safe voltage, resistance, continuity, and series current measurement without blowing meter fuses.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200; publicly readable tutorial without registration.'
      }
    ],
    practicalProjects: pickProjects(1, 3, 4)
  },
  {
    id: 'rh-02-greatscott-electronic-basics',
    code: 'ELEC-BASICS',
    title: 'Electronic Basics: Components, MOSFETs, Power Conversion & Motor Drivers',
    description:
      'Component-by-component practical electronics lecture series covering resistors, capacitors, inductors, diodes, BJTs, MOSFETs, op-amps, buck/boost DC-DC converters, battery protection/BMS, H-bridges, and practical bench debugging with oscilloscope demonstrations.',
    category: 'engineering',
    subtopic: 'Electrical & Electronics',
    instructor: 'GreatScott!',
    institution: 'GreatScott! (YouTube)',
    platform: 'YouTube',
    difficulty: 'Introductory',
    lectureCount: 68,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLAROrg3NQn7cyu01HpOv5BWo217XWBZu0',
    playlistId: 'PLAROrg3NQn7cyu01HpOv5BWo217XWBZu0',
    defaultVideoId: 'Q_5bna_cyBw',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['Basic algebra and introductory Ohm’s law concepts'],
    learningOutcomes: [
      'Select passive and active components (MOSFETs, diodes, relays, op-amps) using real datasheet parameters',
      'Understand buck/boost DC-DC converters, battery fuel gauges, Li-ion protection, and H-bridge switching losses',
      'Recognize grounding, decoupling, flyback protection, and signal-conditioning issues on real hardware'
    ],
    modules: [
      { id: 1, title: 'I Found the Secret to WiFi Antennas! EB#68', youtubeId: 'Q_5bna_cyBw' },
      { id: 2, title: 'This Forgotten Transistor is Making a Comeback?! (JFET) EB#67', youtubeId: '-fSjLF4u4kE' },
      { id: 3, title: 'The Amazing Secret in every Battery! (Fuel Gauge) EB#66', youtubeId: 'YzfEdZtpABI' },
      { id: 4, title: 'This Board knows Where You Are! (UWB) EB#65', youtubeId: 'ajKES2dd5BM' },
      { id: 5, title: 'Is it IMPOSSIBLE to make the Ultimate USB-C Cable? (Shielding) EB#64', youtubeId: 'LOIVrVVYBfA' },
      { id: 6, title: 'The Most Important Motor for our Electrical Future?! (PMSM) EB#63', youtubeId: 'cmRGhoF_ZEM' },
      { id: 7, title: 'Not a Microcontroller!...This is Better?! (PLC) EB#62', youtubeId: 'Y6ZND7Ed70k' },
      { id: 8, title: "The World's Simplest Audio Amp just got BETTER?! (MOSFET Amp) EB#61", youtubeId: 'ncu1Ep2Um2A' }
    ],
    language: 'English',
    format: 'Curated Video Lectures',
    repoOrder: 2,
    repoSource: 'robotics-hardware',
    curriculumSection: '03 — Electronics for Robotics',
    accessStatus: 'Free access',
    accessLimitations: 'Free to watch on YouTube (ad-supported platform; not openly licensed). Note that playlist is ordered newest-first (EB#68 down to EB#1).',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'YouTube playlist PLAROrg3NQn7cyu01HpOv5BWo217XWBZu0 verified directly (68 videos; latest episodes extracted from official YouTube Atom feed).',
    requiredHardware: [
      'Solderless breadboard, logic-level MOSFETs, resistors, LEDs, flyback diodes, and MOSFET H-bridge breakout for labs (purchased separately)'
    ],
    requiredSoftware: ['Falstad Circuit Simulator'],
    safetyNotes: [
      'Treat Li-ion/LiPo batteries with strict caution: never short-circuit cells, always use an inline fuse near the battery terminal, and charge only with a proper balance charger.',
      'Always add flyback diodes across inductive loads (relays, solenoids, motors) to protect switching MOSFETs.'
    ],
    supplementaryResources: [
      {
        title: 'How to Use a Breadboard',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard',
        description: 'Clear visual guide to breadboard power rails, terminal strips, and reliable prototyping practices.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200; publicly accessible without login.'
      },
      {
        title: 'Li-Ion & LiPoly Batteries Technical Guide',
        kind: 'Documentation',
        provider: 'Adafruit Learning System',
        url: 'https://learn.adafruit.com/li-ion-and-lipoly-batteries',
        description: 'Practical reference on Li-ion/LiPo chemistry, C-ratings, protection PCBs, safe charging, storage voltages, and hazard prevention.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200; free public guide on Adafruit Learning System.'
      },
      {
        title: 'Pololu Brushed DC Motor Drivers & Selection Reference',
        kind: 'Manufacturer application note',
        provider: 'Pololu',
        url: 'https://www.pololu.com/category/11/brushed-dc-motor-drivers',
        description: 'Manufacturer comparison tables, current/voltage rating notes, and wiring documentation for modern MOSFET H-bridge motor drivers.',
        accessStatus: 'Public documentation',
        accessLimitations: 'Documentation is free; physical motor driver boards must be purchased separately.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200; public manufacturer technical documentation.'
      }
    ],
    practicalProjects: pickProjects(2, 8)
  },
  {
    id: 'rh-03-ben-eater-digital-electronics',
    code: 'DIG-ELEC',
    title: 'Digital Electronics & Breadboard Computer Architecture',
    description:
      'Hands-on digital electronics lecture series building logic gates, 555 clock circuits, SR/D latches, flip-flops, registers, bus transceivers, RAM, and control logic from discrete 74LS ICs on solderless breadboards. Builds deep intuition for digital signal levels, pull-ups/pull-downs, timing, decoupling, and hardware debugging.',
    category: 'engineering',
    subtopic: 'Electrical & Electronics',
    instructor: 'Ben Eater',
    institution: 'Ben Eater (eater.net)',
    platform: 'YouTube',
    difficulty: 'Intermediate',
    lectureCount: 44,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLowKtXNTBypGqImE405J2565dvjafglHU',
    playlistId: 'PLowKtXNTBypGqImE405J2565dvjafglHU',
    defaultVideoId: 'HyznrdDSSGM',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['Basic DC circuits, binary numbers, and breadboard wiring'],
    learningOutcomes: [
      'Design and debug combinational and sequential digital logic circuits (latches, flip-flops, counters, registers)',
      'Understand clock edges, debouncing, tri-state buses, pull-up/pull-down resistors, and power-rail decoupling',
      'Bridge physical digital hardware signals to microcontroller/CPU instruction execution'
    ],
    modules: [
      { id: 1, title: '8-bit computer update', youtubeId: 'HyznrdDSSGM' },
      { id: 2, title: 'Astable 555 timer - 8-bit computer clock - part 1', youtubeId: 'kRlSFm519Bo' },
      { id: 3, title: 'Monostable 555 timer - 8-bit computer clock - part 2', youtubeId: '81BgFhm2vz8' },
      { id: 4, title: 'Bistable 555 - 8-bit computer clock - part 3', youtubeId: 'WCwJNnx36Rk' },
      { id: 5, title: 'Clock logic - 8-bit computer clock - part 4', youtubeId: 'SmQ5K7UQPMM' },
      { id: 6, title: 'SR latch', youtubeId: 'KM0DdEaY5sY' },
      { id: 7, title: 'D latch', youtubeId: 'peCh_859q7Q' },
      { id: 8, title: 'D flip-flop', youtubeId: 'YW-_GkUguMM' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 3,
    repoSource: 'robotics-hardware',
    curriculumSection: '03 — Electronics for Robotics',
    accessStatus: 'Free access',
    accessLimitations: 'All 44 videos are completely free on YouTube; optional physical 74LS breadboard kits sold on eater.net are separate paid hardware.',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLowKtXNTBypGqImE405J2565dvjafglHU (44 videos; initial module titles and IDs verified via official YouTube Atom feed).',
    requiredHardware: ['Optional: 5V supply, breadboards, 555 timer, 74HC/74LS logic ICs (or simulate free in Falstad)'],
    requiredSoftware: ['Falstad Circuit Simulator (for zero-cost digital logic simulation)'],
    safetyNotes: [
      'Always connect 0.1 µF decoupling capacitors near digital IC power pins and verify 5V polarity before energizing CMOS/TTL chips.'
    ],
    supplementaryResources: [
      {
        title: 'SparkFun Electronics & Digital Tutorials Index',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials',
        description: 'Free searchable tutorials covering pull-up resistors, logic levels, shift registers, ADC/DAC, and breadboard troubleshooting.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200; publicly accessible without account.'
      },
      {
        title: 'Falstad Circuit Simulator (Digital Logic & 555 Templates)',
        kind: 'Simulation',
        provider: 'Paul Falstad',
        url: 'https://falstad.com/circuit/',
        description: 'Simulate logic gates, flip-flops, 555 timers, and DAC/ADC circuits interactively without purchasing chips.',
        accessStatus: 'Open-source',
        license: 'GPL-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ]
  },
  {
    id: 'rh-04-mcwhorter-arduino-microcontrollers',
    code: 'MCU-ARDUINO',
    title: 'Arduino Microcontroller Fundamentals: GPIO, ADC, PWM, Sensors & Serial I/O',
    description:
      'Step-by-step introductory microcontroller course teaching digital I/O, breadboard wiring, binary numbers, analogRead (ADC), analogWrite (PWM), serial communication, servos, DC/stepper motors, ultrasonic/distance sensors, and I2C modules.',
    category: 'robotics',
    subtopic: 'Electronics & Microcontrollers',
    instructor: 'Paul McWhorter',
    institution: 'TopTechBoy / YouTube',
    platform: 'YouTube',
    difficulty: 'Introductory',
    lectureCount: 68,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLGs0VKk2DiYw-L-RibttcvK-WBZm8WLEP',
    playlistId: 'PLGs0VKk2DiYw-L-RibttcvK-WBZm8WLEP',
    defaultVideoId: 'fJWR7dBuc18',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['No prior microcontroller or C++ experience required'],
    learningOutcomes: [
      'Configure microcontroller GPIO inputs/outputs, internal pull-ups, ADC conversions, and hardware PWM channels',
      'Stream live sensor telemetry over UART serial and interface common I2C and ultrasonic breakout sensors',
      'Transition safely from breadboard LED exercises to externally powered servos, relays, and motor drivers'
    ],
    modules: [
      { id: 1, title: 'Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners', youtubeId: 'fJWR7dBuc18' },
      { id: 2, title: 'Arduino Tutorial 2: Understanding How Light Emitting Diodes (LEDs) Work', youtubeId: '9uHZB7-T_XA' },
      { id: 3, title: 'Arduino Tutorial 3: Understanding How Breadboards Work', youtubeId: 'CfdaJ4z4u4w' },
      { id: 4, title: 'Arduino Tutorial 4: Understanding Arduino Variables', youtubeId: 'nPOKOi1jIK0' },
      { id: 5, title: 'Arduino Tutorial 5: Understanding and Working With Binary Numbers', youtubeId: 'rTuKKVcYeMg' },
      { id: 6, title: 'Arduino Tutorial 6: Build an LED Binary Counter', youtubeId: 'Lg39qKrdySU' },
      { id: 7, title: 'Arduino Tutorial 7: Understanding the Arduino Analog Write Command', youtubeId: '6CRhpUV92ww' },
      { id: 8, title: 'Arduino Tutorial 8: Understanding Pulse Width Modulation (PWM) and the Arduino Analog Write Command', youtubeId: 'YfV-vYT3yfQ' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 4,
    repoSource: 'robotics-hardware',
    curriculumSection: '03 — Electronics for Robotics',
    accessStatus: 'Free access',
    accessLimitations: 'All 68 YouTube tutorials are free to watch; Arduino board and starter components must be purchased separately.',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLGs0VKk2DiYw-L-RibttcvK-WBZm8WLEP (68 videos; first 8 video titles and IDs verified via official YouTube Atom feed).',
    requiredHardware: [
      'Arduino Uno/Nano or compatible MCU board, breadboard, LEDs, resistors, potentiometer, pushbuttons, I2C/distance sensor (purchased separately)'
    ],
    requiredSoftware: ['Arduino IDE (open-source) or PlatformIO Core (Apache-2.0)'],
    safetyNotes: [
      'Do not draw motor or high-current servo power from the Arduino 5V pin or a laptop USB port; use a separate power supply with shared ground.'
    ],
    supplementaryResources: [
      {
        title: 'Arduino Official Documentation & Learning Hub',
        kind: 'Documentation',
        provider: 'Arduino',
        url: 'https://docs.arduino.cc/learn/',
        description: 'Official Arduino hardware pinouts, built-in peripheral guides, and language reference.',
        accessStatus: 'Public documentation',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on docs.arduino.cc and docs.arduino.cc/learn/.'
      },
      {
        title: 'ArduinoCore-avr Source Repository',
        kind: 'GitHub repository',
        provider: 'Arduino',
        url: 'https://github.com/arduino/ArduinoCore-avr',
        description: 'Official open-source AVR hardware abstraction layer—inspect how digitalWrite, analogRead, and timer interrupts actually touch MCU registers.',
        accessStatus: 'Open-source',
        license: 'LGPL-2.1',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'Pulse Width Modulation (PWM) Guide',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/pulse-width-modulation',
        description: 'Explains PWM duty cycle, frequency selection, LED dimming, servo pulses, and motor speed modulation.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ],
    practicalProjects: pickProjects(6, 7)
  },
  {
    id: 'rh-05-digikey-kicad-pcb-design',
    code: 'PCB-KICAD',
    title: 'Introduction to KiCad: Schematics, Footprints, PCB Layout & Assembly',
    description:
      'Complete 10-part hands-on PCB engineering course covering how PCBs are manufactured, schematic symbol creation, schematic capture, custom footprint design, netlist association, board outline & component placement, routing, Gerber/BOM generation, and soldering components onto the fabricated board.',
    category: 'engineering',
    subtopic: 'PCB Design & Soldering',
    instructor: 'Shawn Hymel',
    institution: 'DigiKey',
    platform: 'YouTube',
    difficulty: 'Intermediate',
    lectureCount: 10,
    sourceUrl: 'https://www.youtube.com/playlist?list=PL3bNyZYHcRSUhUXUt51W6nKvxx2ORvUQB',
    playlistId: 'PL3bNyZYHcRSUhUXUt51W6nKvxx2ORvUQB',
    defaultVideoId: 'vaCVh2SAZY4',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['Basic schematic reading', 'Breadboard circuit prototyping'],
    learningOutcomes: [
      'Capture error-free schematics with custom symbols, power flags, and Electrical Rules Checks (ERC)',
      'Create verified physical footprints, route 2-layer PCBs with ground planes, and pass Design Rules Checks (DRC)',
      'Export manufacturing Gerbers, drill files, and BOMs, and solder/inspect assembled boards safely'
    ],
    modules: [
      { id: 1, title: 'An Intro to KiCad – Part 1: How PCBs Are Made | DigiKey', youtubeId: 'vaCVh2SAZY4' },
      { id: 2, title: 'An Intro to KiCad – Part 2: Create a Schematic Symbol | DigiKey', youtubeId: 'c2niS9ZRBHo' },
      { id: 3, title: 'An Intro to KiCad – Part 3: Schematic Capture | DigiKey', youtubeId: '4Gtd7xY6zS4' },
      { id: 4, title: 'An Intro to KiCad – Part 4: Create a Footprint | DigiKey', youtubeId: 'ZHH4G_EWhm0' },
      { id: 5, title: 'An Intro to KiCad – Part 5: Associate Footprints and Generate Netlist | DigiKey', youtubeId: 'Ghv0bGiZFL8' },
      { id: 6, title: 'An Intro to KiCad – Part 6: Place Parts and Define Outline | DigiKey', youtubeId: 'dM5b_s2ysVk' },
      { id: 7, title: 'An Intro to KiCad – Part 7: Board Layout | DigiKey', youtubeId: 'jaQPr7PgImk' },
      { id: 8, title: 'An Intro to KiCad – Part 8: Generate Gerbers and Order Boards | DigiKey', youtubeId: 'ENmDnoKs2hM' },
      { id: 9, title: 'An Intro to KiCad – Part 9: Generate BOM and Order Parts | DigiKey', youtubeId: 'I7GUiGoD1w8' },
      { id: 10, title: 'An Intro to KiCad – Part 10: Solder Components to the PCB | DigiKey', youtubeId: 'Zkn_Au5aeLA' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 5,
    repoSource: 'robotics-hardware',
    curriculumSection: '03 — Electronics for Robotics',
    accessStatus: 'Free access',
    accessLimitations: 'Videos and KiCad software are completely free; videos were recorded on an earlier KiCad version so pair with current docs.kicad.org for KiCad 8/9 UI updates. Optional PCB fabrication and soldering tools cost money.',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PL3bNyZYHcRSUhUXUt51W6nKvxx2ORvUQB (all 10 videos and IDs extracted verbatim from YouTube Atom feed).',
    requiredHardware: ['Temperature-controlled soldering iron, rosin-core solder, flush cutters, multimeter, fume extraction (for physical assembly labs)'],
    requiredSoftware: ['KiCad EDA (free, open-source GPL-3.0)'],
    safetyNotes: [
      'Use fume extraction and eye protection when soldering or clipping leads; verify zero power-to-ground shorts with a multimeter before applying power to a newly assembled board.'
    ],
    supplementaryResources: [
      {
        title: 'Official KiCad Documentation',
        kind: 'Documentation',
        provider: 'KiCad',
        url: 'https://docs.kicad.org/',
        description: 'Up-to-date manual for KiCad Schematic Editor, PCB Editor, Footprint Editor, SPICE simulation, and manufacturing export.',
        accessStatus: 'Open-source',
        license: 'GPL-3.0 / CC BY 3.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'KiCad Source Mirror & Organization Repositories',
        kind: 'GitHub repository',
        provider: 'KiCad',
        url: 'https://github.com/KiCad',
        description: 'Official KiCad GitHub organization hosting the KiCad source mirror, symbol libraries, footprint libraries, and 3D models.',
        accessStatus: 'Open-source',
        license: 'GPL-3.0 / CC BY-SA 4.0 (libraries)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on github.com/KiCad and github.com/KiCad/kicad-source-mirror.'
      },
      {
        title: 'How to Solder: Through-Hole Soldering',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering',
        description: 'Illustrated guide to soldering iron temperature, wetting, inspecting good vs. cold joints, and desoldering mistakes.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'Adafruit Guide to Excellent Soldering',
        kind: 'Tutorial',
        provider: 'Adafruit Learning System',
        url: 'https://learn.adafruit.com/adafruit-guide-excellent-soldering',
        description: 'Bench soldering tools, solder wire selection, joint troubleshooting chart, and ESD/safety best practices.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ],
    practicalProjects: pickProjects(5, 13, 14)
  },
  {
    id: 'rh-06-esp32-espidf-buses-power',
    code: 'ESP-IDF-BUS',
    title: 'ESP32, ESP-IDF & Robotics Bus Protocols (UART, I2C, SPI, CAN/TWAI)',
    description:
      'Structured technical documentation and lab track for transitioning from hobby Arduino sketches to native Espressif ESP-IDF firmware on ESP32—covering GPIO, timers, interrupts, ADC, MCPWM/LEDC motor PWM, watchdogs, UART, I2C, SPI, and differential CAN 2.0 (TWAI) bus termination and error recovery. No single verified free complete university course covers ESP-IDF + all four robotics buses together; this track pairs Espressif’s official programming guide with verified protocol tutorials and open-source SDKs.',
    category: 'robotics',
    subtopic: 'Electronics & Microcontrollers',
    institution: 'Espressif Systems & Open Hardware Guides',
    platform: 'Technical Documentation',
    difficulty: 'Intermediate',
    sourceUrl: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: [
      'C programming basics and microcontroller fundamentals (Arduino or equivalent)',
      'Digital voltage-level and pull-up/pull-down understanding'
    ],
    learningOutcomes: [
      'Build, flash, and monitor native ESP-IDF projects using CMake, idf.py, and integrated FreeRTOS',
      'Configure hardware peripherals including ADC, MCPWM/LEDC, pulse counters (PCNT), and task watchdogs',
      'Wire, terminate, and debug UART, I2C, SPI, and CAN/TWAI robotics buses with proper voltage-level matching'
    ],
    modules: [],
    language: 'English',
    format: 'Documentation & Lab Reference',
    repoOrder: 6,
    repoSource: 'robotics-hardware',
    curriculumSection: '03 — Electronics for Robotics',
    accessStatus: 'Open-source',
    accessLimitations: 'ESP-IDF SDK and documentation are completely free and Apache-2.0 open-source; physical ESP32 DevKits and external 3.3V CAN transceivers must be purchased separately. Not a video lecture course.',
    license: 'Apache-2.0 (ESP-IDF)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified HTTP 200 on docs.espressif.com (ESP-IDF stable programming guide & TWAI API guide), github.com/espressif/esp-idf, github.com/espressif/arduino-esp32, and SparkFun UART/I2C/SPI tutorials.',
    requiredHardware: ['ESP32 DevKit (3.3V logic), USB data cable, external 3.3V CAN transceiver (e.g., SN65HVD230) & 120 Ω resistors for CAN labs (purchased separately)'],
    requiredSoftware: ['Espressif ESP-IDF (Apache-2.0)', 'PlatformIO or CMake + GCC'],
    safetyNotes: [
      'ESP32 GPIO pins are strictly 3.3V-rated and NOT 5V tolerant—use a bidirectional logic-level shifter when interfacing 5V peripherals.',
      'Always terminate differential CAN buses with 120 Ω resistors at both physical ends and maintain a common ground reference.'
    ],
    supplementaryResources: [
      {
        title: 'ESP-IDF TWAI (CAN 2.0) Peripheral Driver Guide',
        kind: 'Documentation',
        provider: 'Espressif Systems',
        url: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/twai.html',
        description: 'Official driver documentation covering CAN bit timing, acceptance filtering, alerts, and bus-off recovery on ESP32.',
        accessStatus: 'Public documentation',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'espressif/esp-idf Official Framework Repository',
        kind: 'GitHub repository',
        provider: 'Espressif Systems',
        url: 'https://github.com/espressif/esp-idf',
        description: 'Official ESP-IDF source code with hundreds of compilable peripheral examples (MCPWM, PCNT, I2C, SPI, UART, TWAI, FreeRTOS).',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'espressif/arduino-esp32 Core Repository',
        kind: 'GitHub repository',
        provider: 'Espressif Systems',
        url: 'https://github.com/espressif/arduino-esp32',
        description: 'Official Arduino framework layer built on top of ESP-IDF for comparing Arduino vs. native ESP-IDF patterns.',
        accessStatus: 'Open-source',
        license: 'LGPL-2.1',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'Serial Communication (UART), I2C, and SPI Tutorials',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/serial-communication',
        description: 'Clear hardware-level breakdown of UART framing and baud rates (paired with SparkFun I2C and SPI guides).',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on serial-communication, i2c, and serial-peripheral-interface-spi.'
      },
      {
        title: 'SPI Bus Protocol Deep Dive',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi',
        description: 'Covers MOSI/MISO/SCLK/CS wiring, clock polarity/phase modes, and multi-peripheral chip-select wiring.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'DroneBot Workshop — ESP32 Project & Peripheral Guides',
        kind: 'Build guide',
        provider: 'DroneBot Workshop',
        url: 'https://dronebotworkshop.com/category/esp32/',
        description: 'Practical ESP32 wiring diagrams, dual-core usage, PWM, sensors, and wireless robotics tutorials with downloadable sketches.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ]
  },

  // =========================================================================
  // SECTION 04 — MECHANICAL DESIGN AND MANUFACTURING (5 records)
  // =========================================================================
  {
    id: 'rh-07-jeff-hanson-engineering-statics',
    code: 'MECH-STATICS',
    title: 'Engineering Statics: Equilibrium, Free-Body Diagrams, Trusses & Frames',
    description:
      'Complete university-level Engineering Statics video course teaching 2D/3D force vectors, moments, equilibrium equations, free-body diagrams, trusses, frames, machines, centroids, moments of inertia, friction, and internal shear/bending diagrams—essential math for sizing robot arms, chassis, and grippers.',
    category: 'engineering',
    subtopic: 'Mechanical Design & CAD',
    instructor: 'Prof. Jeff Hanson',
    institution: 'Texas Tech University / YouTube',
    platform: 'YouTube',
    difficulty: 'Introductory',
    lectureCount: 94,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLRqDfxcafc23LXGoItpkYMKtUdHaQwSDC',
    playlistId: 'PLRqDfxcafc23LXGoItpkYMKtUdHaQwSDC',
    defaultVideoId: 'Y1K6ds9Ds7Q',
    thumbnailPattern: 'classical-mechanics',
    prerequisites: ['High school trigonometry and introductory vectors'],
    learningOutcomes: [
      'Construct clean free-body diagrams for linkages, robot chassis, and gripper mechanisms',
      'Solve 2D and 3D static equilibrium equations for joint reaction forces and required holding torques',
      'Calculate centroids, area moments of inertia, static friction limits, and internal bending moments'
    ],
    modules: [
      { id: 1, title: 'Statics: How to Use This Course Successfully Plus Book!', youtubeId: 'Y1K6ds9Ds7Q' },
      { id: 2, title: "Statics: Lesson 1 - Intro and Newton's Laws, Scalers, and Vectors", youtubeId: '5aHaf0KlT9s' },
      { id: 3, title: 'Statics: Lesson 2 - Vector Language, Intro to Vector Addition', youtubeId: 'XzXpsCiXst8' },
      { id: 4, title: 'Statics: Lesson 3 - The Triangle Rule for Adding Vectors to Find a Resultant', youtubeId: 'N-D39Tz5gQI' },
      { id: 5, title: 'Statics: Lesson 4 - Cartesian Notation & Vector Addition Explained!', youtubeId: '5OE3DV4ga2A' },
      { id: 6, title: 'Statics: Lesson 5 - Triangle Rule vs. Cartesian Components!', youtubeId: 'Z02C0VHwwTo' },
      { id: 7, title: 'Statics: Lesson 6 - The Most Missed Topic! | Cartesian Coordinates', youtubeId: 'rGIZcypq0QA' },
      { id: 8, title: 'Statics: Lesson 7- Finding the components of a vector in Non-Orthogonal Systems', youtubeId: 'elMAh5y9Hb8' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 7,
    repoSource: 'robotics-hardware',
    curriculumSection: '04 — Mechanical Design and Manufacturing',
    accessStatus: 'Free access',
    accessLimitations: 'All 94 lecture videos are free on YouTube; optional commercial textbook mentioned in video 1 is not required when paired with the free open-source Engineering Statics textbook linked below.',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLRqDfxcafc23LXGoItpkYMKtUdHaQwSDC (94 videos; initial lessons extracted verbatim from official YouTube Atom feed).',
    requiredSoftware: ['Calculator or spreadsheet for equilibrium checks'],
    supplementaryResources: [
      {
        title: 'Engineering Statics: Open and Interactive (Open Textbook)',
        kind: 'Textbook',
        provider: 'Daniel W. Baker & William Haynes',
        url: 'https://engineeringstatics.org/',
        description:
          'Completely free, openly licensed interactive digital Statics textbook with worked examples, interactive GeoGebra diagrams, and practice problems.',
        accessStatus: 'Open-source',
        license: 'CC BY-NC-SA 4.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on engineeringstatics.org.'
      }
    ]
  },
  {
    id: 'rh-08-jeff-hanson-mechanics-of-materials',
    code: 'MECH-SOLIDS',
    title: 'Mechanics of Materials (Solids): Stress, Strain, Deflection & Factor of Safety',
    description:
      'Complete university Mechanics of Materials lecture series covering axial/shear/bearing stress, strain, Poisson’s ratio, factor of safety, torsion in drive shafts, beam bending, combined loading, buckling, and beam deflection—critical for designing robot shafts, brackets, and manipulator links that do not bend or snap.',
    category: 'engineering',
    subtopic: 'Mechanical Design & CAD',
    instructor: 'Prof. Jeff Hanson',
    institution: 'Texas Tech University / YouTube',
    platform: 'YouTube',
    difficulty: 'Intermediate',
    lectureCount: 84,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLRqDfxcafc21wlI3E56IkDmRJ-33apMjv',
    playlistId: 'PLRqDfxcafc21wlI3E56IkDmRJ-33apMjv',
    defaultVideoId: 'RkS8DjzvEvM',
    thumbnailPattern: 'classical-mechanics',
    prerequisites: ['Engineering Statics (free-body diagrams, shear/moment diagrams)'],
    learningOutcomes: [
      'Calculate normal, shear, bearing, and torsional stresses in shafts, fasteners, and brackets',
      'Select materials and cross-sections with appropriate yield/fatigue factors of safety',
      'Predict elastic beam deflection and buckling limits for cantilevered robot arms and frames'
    ],
    modules: [
      { id: 1, title: 'Mechanics of Materials(Solids): How to Use This Online Course Successfully', youtubeId: 'RkS8DjzvEvM' },
      { id: 2, title: 'Mechanics of Materials: Lesson 1 - Intro to Solids, Statics Review Example Problem', youtubeId: 'Y8tXHk3irqE' },
      { id: 3, title: 'Mechanics of Materials: Lesson 2 - Normal Stress, Review of Units', youtubeId: '_muJSo9l18A' },
      { id: 4, title: 'Mechanics of Materials: Lesson 3 - Normal Stress with Distributed Load!', youtubeId: '-Ald9hA-1js' },
      { id: 5, title: 'Mechanics of Materials: Lesson 4 - Shear Stress, Single & Double Shear!', youtubeId: 'hAS42U0x40w' },
      { id: 6, title: 'Mechanics of Materials: Lesson 5 - Bearing Stress Explained, Example Problem', youtubeId: 'O3RrnBpcVB4' },
      { id: 7, title: 'Mechanics of Materials Lesson 6 | Factor of Safety Explained with Example Problem', youtubeId: '7s06qpjaUJA' },
      { id: 8, title: "Mechanics of Materials: Lesson 7 - Intro to Strain and Poisson's Ratio", youtubeId: 'pwHZLkeaJuM' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 8,
    repoSource: 'robotics-hardware',
    curriculumSection: '04 — Mechanical Design and Manufacturing',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLRqDfxcafc21wlI3E56IkDmRJ-33apMjv (84 videos; first 8 lessons extracted verbatim from official YouTube Atom feed).',
    supplementaryResources: [
      {
        title: 'MIT 2.001: Mechanics & Materials I (MIT OCW)',
        kind: 'Complete course',
        provider: 'MIT OpenCourseWare',
        url: 'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/',
        description:
          'MIT undergraduate courseware (syllabus, lecture notes, problem sets, and exams) on equilibrium, compatibility, and linear elasticity of rods, shafts, beams, and trusses.',
        accessStatus: 'Open-source',
        accessLimitations: 'Written courseware, notes, and problem sets are public; no full video lecture playlist.',
        license: 'CC BY-NC-SA 4.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on ocw.mit.edu.'
      }
    ]
  },
  {
    id: 'rh-09-mangojelly-freecad-v1-cad',
    code: 'CAD-FREECAD',
    title: 'Parametric 3D CAD with FreeCAD v1: Sketches, Constraints, Assemblies & 3D Printing',
    description:
      'Comprehensive step-by-step FreeCAD v1.0+ course covering fully constrained parametric sketches, Part Design vs. Part workbenches, design intent, multi-body parts, assemblies, technical drawings, and practical 3D-printing workflows—paired with Onshape, OpenSCAD, PrusaSlicer, and RepRap references.',
    category: 'engineering',
    subtopic: 'Mechanical Design & CAD',
    instructor: 'MangoJelly Solutions',
    institution: 'MangoJelly Solutions / FreeCAD Community',
    platform: 'YouTube',
    difficulty: 'Introductory',
    lectureCount: 57,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLWuyJLVUNtc3UYXXfSglVpfWdX31F-e5S',
    playlistId: 'PLWuyJLVUNtc3UYXXfSglVpfWdX31F-e5S',
    defaultVideoId: 't_yh_S31R9g',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['No prior CAD or 3D-printing experience required'],
    learningOutcomes: [
      'Build parametric, fully constrained 3D mechanical parts in FreeCAD v1 that rebuild cleanly when dimensions change',
      'Create multi-part robot assemblies, check clearances/interferences, and export dimensioned drawings and STEP/STL files',
      'Slice mechanical robot parts in PrusaSlicer with strength-appropriate print orientation, wall perimeters, tolerances, and supports'
    ],
    modules: [
      { id: 1, title: 'Basic Beginners FreeCAD v1.0 : Introduction to Course', youtubeId: 't_yh_S31R9g' },
      { id: 2, title: 'How to Install FreeCAD on all OS | Basic Beginners FreeCAD v1 | Lesson 1 | (upd: AUG 2025)', youtubeId: '9TrUSYzOHUM' },
      { id: 3, title: 'Essential Preferences and Settings | Basic Beginners FreeCAD v1 | Lesson 2 | (upd: 2025)', youtubeId: 'dHUHwelt3q4' },
      { id: 4, title: 'How To Customize FreeCAD Toolbars and Panels | Basic Beginners FreeCAD v1 Lesson 3 (upd: 2025)', youtubeId: 'hIO1ZKMYUDs' },
      { id: 5, title: 'Basic 3D Navigation & Selections in FreeCAD v1 | Basic Beginners Course Lesson 4 (upd: AUG 2025)', youtubeId: '3aiD7CsU-4o' },
      { id: 6, title: 'Workbench Choice in FreeCAD, Part Design vs Part? | Basic Beginners FreeCAD v1 Course | Lesson 5', youtubeId: 'ffNOA9XmaU8' },
      { id: 7, title: 'How To Start Modelling Subjects In FreeCAD | Basic Beginners FreeCAD v1 Course | Lesson 6', youtubeId: 'O6MZs20oGGM' },
      { id: 8, title: 'Create Your First FreeCAD Basic Model | Basic Beginners FreeCAD v1 Course | Lesson 7 (Upd: Aug 2025)', youtubeId: 'D9vRm922c6I' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 9,
    repoSource: 'robotics-hardware',
    curriculumSection: '04 — Mechanical Design and Manufacturing',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLWuyJLVUNtc3UYXXfSglVpfWdX31F-e5S (57 videos; initial lessons extracted verbatim from official YouTube Atom feed).',
    requiredHardware: ['Optional for fabrication: Digital calipers and FDM 3D printer or makerspace access (purchased separately)'],
    requiredSoftware: ['FreeCAD v1.0+ (LGPL open-source)', 'PrusaSlicer (AGPL open-source)', 'Optional: OpenSCAD or Onshape Free'],
    safetyNotes: [
      'Keep hands away from hot printer extruders (200–250 °C) and heated beds; wear safety glasses when breaking away 3D-printed supports.'
    ],
    supplementaryResources: [
      {
        title: 'FreeCAD Official Website & Source Repository',
        kind: 'GitHub repository',
        provider: 'FreeCAD',
        url: 'https://github.com/FreeCAD/FreeCAD',
        description: 'Official FreeCAD open-source CAD repository and releases (LGPL-2.0-or-later); pair with https://www.freecad.org/.',
        accessStatus: 'Open-source',
        license: 'LGPL-2.0-or-later',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on freecad.org and github.com/FreeCAD/FreeCAD (note: legacy freecad.org/documentation.php returns 404; use freecad.org or wiki.freecad.org).'
      },
      {
        title: 'Onshape Learning Center (Free Self-Paced CAD Courses)',
        kind: 'Complete course',
        provider: 'Onshape / PTC',
        url: 'https://learn.onshape.com/',
        description:
          'Structured interactive courses on parametric sketching, assemblies, mates, and engineering drawings in browser-based CAD.',
        accessStatus: 'Free with limitations',
        accessLimitations: 'Free personal/student account required; all models created on the free tier are publicly viewable/copyable. Use FreeCAD for private local CAD.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on learn.onshape.com.'
      },
      {
        title: 'OpenSCAD & Official Repository (Code-Based Parametric CAD)',
        kind: 'GitHub repository',
        provider: 'OpenSCAD',
        url: 'https://github.com/openscad/openscad',
        description: 'Scripted solid CAD ideal for parametric motor brackets, gear profiles, and reproducible enclosures (official site: https://openscad.org/).',
        accessStatus: 'Open-source',
        license: 'GPL-2.0-or-later',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on openscad.org and github.com/openscad/openscad.'
      },
      {
        title: 'Prusa Knowledge Base & PrusaSlicer',
        kind: 'Documentation',
        provider: 'Prusa Research',
        url: 'https://help.prusa3d.com/',
        description:
          'Extensive free 3D-printing knowledge base covering material selection (PLA, PETG, ASA, TPU), print orientation, tolerances, supports, and PrusaSlicer guides.',
        accessStatus: 'Public documentation',
        license: 'PrusaSlicer software is AGPL-3.0 (github.com/prusa3d/PrusaSlicer)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on help.prusa3d.com, prusa3d.com/page/prusaslicer_424/, and github.com/prusa3d/PrusaSlicer.'
      },
      {
        title: 'RepRap Wiki — Open-Source 3D Printing & Hardware Engineering',
        kind: 'Documentation',
        provider: 'RepRap Community',
        url: 'https://reprap.org/wiki/RepRap',
        description: 'Community-maintained reference on FDM mechanics, belts, lead screws, stepper drives, and print troubleshooting.',
        accessStatus: 'Open-source',
        license: 'GNU FDL',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on reprap.org/wiki/RepRap.'
      },
      {
        title: 'Autodesk Fusion for Personal Use (Disclosed Commercial Tier)',
        kind: 'Documentation',
        provider: 'Autodesk',
        url: 'https://www.autodesk.com/products/fusion-360/personal',
        description:
          'Official page for Autodesk’s restricted non-commercial personal tier; listed for awareness alongside unrestricted open-source FreeCAD.',
        accessStatus: 'Free with limitations',
        accessLimitations: 'Non-commercial personal use only; limited to 10 active editable documents with restricted export/simulation features and account login required.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Canonical personal-use URL (blocks automated bot fetch with HTTP 403; opens in standard browser).'
      }
    ],
    practicalProjects: pickProjects(15)
  },
  {
    id: 'rh-10-mit-2007-design-manufacturing-i',
    code: 'MIT 2.007',
    title: 'Design and Manufacturing I: Robot Mechanisms, Transmissions & Prototyping (MIT 2.007)',
    description:
      'Iconic MIT mechanical engineering robot-design courseware covering systematic mechanism ideation, torque and power sizing, gears/belts/pulleys/chains, fasteners, bearings, chassis structures, prototyping, and design for assembly. Public MIT OCW release includes syllabus, lecture notes, labs, and project documentation (no full video playlist).',
    category: 'robotics',
    subtopic: 'Mechanical Design & CAD',
    institution: 'MIT OpenCourseWare',
    platform: 'MIT OCW',
    difficulty: 'Intermediate',
    sourceUrl: 'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['Engineering Statics', 'Introductory CAD modeling'],
    learningOutcomes: [
      'Perform torque, speed, force, inertia, and gear-ratio sizing for mobile robots and manipulator linkages',
      'Select gears, belts, pulleys, lead screws, bearings, shafts, and fasteners with realistic efficiency and backlash budgets',
      'Design serviceable, manufacturable robot sub-assemblies with clear load paths'
    ],
    modules: [],
    year: 2009,
    language: 'English',
    format: 'Complete Courseware',
    repoOrder: 10,
    repoSource: 'robotics-hardware',
    curriculumSection: '04 — Mechanical Design and Manufacturing',
    accessStatus: 'Open-source',
    accessLimitations: 'OCW syllabus, lecture notes, and design project handouts are freely downloadable; full semester lecture videos are not published in this OCW archive.',
    license: 'CC BY-NC-SA 4.0 (MIT OCW)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote: 'Verified HTTP 200 on ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/.',
    requiredHardware: ['3D printer or workshop tools, fasteners, bushings/bearings, hobby servo/gearmotor for gripper project (purchased separately)'],
    requiredSoftware: ['FreeCAD or Onshape', 'PrusaSlicer'],
    safetyNotes: [
      'Guard exposed gear meshes and linkage pinch points; keep fingers clear of powered grippers and rotary transmissions.'
    ],
    practicalProjects: pickProjects(17)
  },
  {
    id: 'rh-11-mit-272-elements-mechanical-design',
    code: 'MIT 2.72',
    title: 'Elements of Mechanical Design: Machine Elements, Tolerances & Precision Systems (MIT 2.72)',
    description:
      'Advanced MIT mechanical design courseware covering precision machine elements (bearings, gears, shafts, couplings, lead screws, compliant mechanisms), exact-constraint design, error budgeting, fits, clearances, tolerances, and Design for Manufacturing (paired with MIT 2.008 Spring 2025 courseware).',
    category: 'engineering',
    subtopic: 'Mechanical Design & CAD',
    institution: 'MIT OpenCourseWare',
    platform: 'MIT OCW',
    difficulty: 'Advanced',
    sourceUrl: 'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/',
    thumbnailPattern: 'classical-mechanics',
    prerequisites: [
      'Engineering Statics & Mechanics of Materials',
      'MIT 2.007 or equivalent CAD & prototyping experience'
    ],
    learningOutcomes: [
      'Size rolling-element bearings, shafts, gearboxes, and bolted joints for static, fatigue, and stiffness requirements',
      'Apply kinematic exact-constraint principles, fits/clearances, engineering tolerances, and error budgets',
      'Evaluate manufacturing process tradeoffs across 3D printing, machining, sheet metal, and assembly'
    ],
    modules: [],
    year: 2009,
    language: 'English',
    format: 'Complete Courseware',
    repoOrder: 11,
    repoSource: 'robotics-hardware',
    curriculumSection: '04 — Mechanical Design and Manufacturing',
    accessStatus: 'Open-source',
    accessLimitations: 'OCW lecture notes, readings, and design project materials are freely downloadable; no full semester video playlist.',
    license: 'CC BY-NC-SA 4.0 (MIT OCW)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote: 'Verified HTTP 200 on ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/ and 2-008-design-and-manufacturing-ii-spring-2025/.',
    requiredHardware: ['Multi-axis robotic arm build components (servos/steppers, bearings, fasteners, 3D-printed links — purchased separately)'],
    requiredSoftware: ['FreeCAD or Onshape', 'Spreadsheet / Python for torque and deflection calculations'],
    safetyNotes: [
      'Bolt or clamp multi-axis arms firmly to a bench before testing at full horizontal reach; enforce physical end-stops and pinch-point clearance.'
    ],
    supplementaryResources: [
      {
        title: 'MIT 2.008: Design and Manufacturing II (Spring 2025 OCW)',
        kind: 'Complete course',
        provider: 'MIT OpenCourseWare',
        url: 'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/',
        description:
          'Modern MIT manufacturing courseware covering Design for Manufacturing (DFM), process variation, tolerances, tooling, and quality engineering.',
        accessStatus: 'Open-source',
        license: 'CC BY-NC-SA 4.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on ocw.mit.edu.'
      }
    ],
    practicalProjects: pickProjects(23)
  },

  // =========================================================================
  // SECTION 05 — ACTUATORS AND SENSORS (3 records)
  // =========================================================================
  {
    id: 'rh-12-dronebot-build-a-real-robot',
    code: 'ACT-DB1',
    title: 'Build a Real Robot (DB1): Motors, Drivers, Encoders, Power & Sensor Buses',
    description:
      'End-to-end physical mobile robot hardware build series walking through chassis base design, brushed DC gearmotor sizing, wheel selection, H-bridge motor controllers, quadrature encoders, power distribution, and multi-sensor bus integration with companion schematics and code.',
    category: 'robotics',
    subtopic: 'Actuators & Sensors',
    instructor: 'Bill (DroneBot Workshop)',
    institution: 'DroneBot Workshop',
    platform: 'YouTube',
    difficulty: 'Introductory',
    lectureCount: 13,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLWNDWPAClRVqZITmi-J-7E9XSZd2aqqBh',
    playlistId: 'PLWNDWPAClRVqZITmi-J-7E9XSZd2aqqBh',
    defaultVideoId: 'dy6tyhBvuw8',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: ['Basic DC electronics and introductory Arduino/ESP32 programming'],
    learningOutcomes: [
      'Compare brushed DC, stepper, servo, and linear actuators using torque-speed curves and voltage/current datasheets',
      'Wire quadrature encoders, H-bridge motor drivers, limit switches, and fused multi-rail power distribution',
      'Integrate wheels, motors, IMU, and obstacle sensors into a working physical mobile robot base'
    ],
    modules: [
      { id: 1, title: 'Build a Real Robot - Episode 1 - Project Introduction', youtubeId: 'dy6tyhBvuw8' },
      { id: 2, title: 'Build a REAL Robot - Episode 2 - Base Design', youtubeId: '7p4fTYJhKKI' },
      { id: 3, title: 'Build a REAL Robot Episode 3 - Selecting Motors', youtubeId: 'q-LSxYCuaso' },
      { id: 4, title: 'Build a REAL Robot - Episode 4 - Selecting Wheels', youtubeId: 'QC55JnGFRRc' },
      { id: 5, title: 'Build a REAL Robot - Episode 5 - Base Electronics', youtubeId: 'dmGhFQjkvxw' },
      { id: 6, title: 'Build a REAL Robot - Episode 6 - Power Distribution', youtubeId: 'TQOlcbhsMX8' },
      { id: 7, title: 'Build a REAL Robot - Episode 7 - Motor Test', youtubeId: 'TRpyb4pulFk' },
      { id: 8, title: 'Build a REAL Robot Episode 8 - Motor Controller Part 1', youtubeId: 'PUxuEeXyY2Y' },
      { id: 9, title: 'Build a Real Robot - Episode 9 - Motor Controllers Part 2', youtubeId: 'qrBoVllmoYY' },
      { id: 10, title: 'Build a Real Robot - Episode 10 - Project Recap', youtubeId: 'aF_Ed7b8CWk' },
      { id: 11, title: 'Build a Real Robot - Episode 12 - Project Update', youtubeId: 'CKUlp4MEn1E' },
      { id: 12, title: 'Build a Real Robot - Episode 14 - Sensor Bus', youtubeId: 'dLB5ospITZ0' },
      { id: 13, title: 'DB1 Episode 16 - Going Forward & I/O Documentation', youtubeId: 'ZQTn5lrTE10' }
    ],
    language: 'English',
    format: 'Hands-On Project Track',
    repoOrder: 12,
    repoSource: 'robotics-hardware',
    curriculumSection: '05 — Actuators and Sensors',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLWNDWPAClRVqZITmi-J-7E9XSZd2aqqBh (all 13 videos and IDs extracted verbatim from YouTube Atom feed) plus dronebotworkshop.com/category/robots/.',
    requiredHardware: ['DC encoder gearmotors, MOSFET H-bridge driver, servo/stepper with limit switches, IMU, distance sensor, fused battery pack (purchased separately)'],
    requiredSoftware: ['Arduino IDE / PlatformIO'],
    safetyNotes: [
      'Always bench-test motor control with wheels elevated off the table and include an accessible main power cutoff switch.',
      'Never disconnect stepper motor coils while driver power is energized.'
    ],
    supplementaryResources: [
      {
        title: 'DroneBot Workshop — Robotics Articles & Wiring Guides',
        kind: 'Build guide',
        provider: 'DroneBot Workshop',
        url: 'https://dronebotworkshop.com/category/robots/',
        description: 'Written companion wiring diagrams, BOM notes, and Arduino/ESP32 code for motor controllers, encoders, ultrasonic/ToF sensors, and robot builds.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'Adafruit Motor Selection Guide',
        kind: 'Documentation',
        provider: 'Adafruit Learning System',
        url: 'https://learn.adafruit.com/adafruit-motor-selection-guide',
        description: 'Practical comparison of brushed DC, gearmotors, servos, steppers, and solenoids with torque/speed/control tradeoffs.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'All About Stepper Motors',
        kind: 'Tutorial',
        provider: 'Adafruit Learning System',
        url: 'https://learn.adafruit.com/all-about-stepper-motors',
        description: 'Covers bipolar vs. unipolar windings, step angles, microstepping, current-limiting drivers, and holding torque.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'Pololu Technical Documentation & Motor Driver Guides',
        kind: 'Manufacturer application note',
        provider: 'Pololu',
        url: 'https://www.pololu.com/docs',
        description: 'Datasheets, pinouts, current-sensing formulas, and thermal derating guides for Pololu motor drivers, encoders, and regulators.',
        accessStatus: 'Public documentation',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on pololu.com/docs and pololu.com/docs/0J55.'
      },
      {
        title: 'Motors and Selecting the Right One',
        kind: 'Tutorial',
        provider: 'SparkFun Learn',
        url: 'https://learn.sparkfun.com/tutorials/motors-and-selecting-the-right-one',
        description: 'Introduces nominal voltage, stall torque, stall current, RPM, and gearbox selection for hobby and engineering robots.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ],
    practicalProjects: pickProjects(9, 10, 12, 16)
  },
  {
    id: 'rh-13-articulated-robotics-mobile-robot',
    code: 'ACT-ROS2BOT',
    title: 'Building a Mobile Robot with ROS 2: Power, Motors, LiDAR, Cameras & ros2_control',
    description:
      'Practical hardware-to-ROS-2 integration series taking a real differential-drive robot from URDF modeling and power architecture through DC encoder motors, 2D LiDAR, RGB/depth cameras, coordinate frames, and real-time ros2_control hardware interfaces—paired with open-source Articubot One and Linorobot2 repositories.',
    category: 'robotics',
    subtopic: 'Actuators & Sensors',
    instructor: 'Josh Newans',
    institution: 'Articulated Robotics',
    platform: 'YouTube',
    difficulty: 'Intermediate',
    lectureCount: 23,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT',
    playlistId: 'PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT',
    defaultVideoId: 'OWeLUSzxMsw',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: [
      'Linux command line basics',
      'Microcontroller motor/encoder fundamentals (Projects #8–#10)'
    ],
    learningOutcomes: [
      'Architect the division of responsibility between a low-level motor-control MCU and a high-level Linux/ROS 2 computer',
      'Integrate 2D LiDAR, RGB cameras, depth cameras, and IMUs with calibrated intrinsics and accurate URDF/TF2 frames',
      'Configure ros2_control hardware interfaces and diff_drive_controller for both Gazebo simulation and real hardware'
    ],
    modules: [
      { id: 1, title: 'Why do I think you should build this robot?', youtubeId: 'OWeLUSzxMsw' },
      { id: 2, title: 'Creating a rough 3D model of our robot with URDF', youtubeId: 'BcjHyhV0kIs' },
      { id: 3, title: 'Driving your virtual robot!', youtubeId: 'IjFcr5r0nMs' },
      { id: 4, title: 'Giving Our Robot a Brain - Raspberry Pi', youtubeId: 'RAqFgU3Gfv0' },
      { id: 5, title: 'EVERYTHING you need to know about about robot power', youtubeId: 'Iye4uVLmj8o' },
      { id: 6, title: 'Robot Power 2: Electric Boogaloo', youtubeId: '_FGYVgAti9M' },
      { id: 7, title: 'The Ultimate Guide to using Motors in Robotics (including ROS, Raspberry Pi)', youtubeId: '-PCuDnpgiew' },
      { id: 8, title: 'How do we add LIDAR to a ROS robot?', youtubeId: 'eJZXRncGaGM' },
      { id: 9, title: 'How to use Cameras in ROS (Sim Camera and Pi Camera)', youtubeId: 'A3nw2M47K50' },
      { id: 10, title: 'How to get your robot to see in 3D! (Depth Cameras in ROS)', youtubeId: 'T9xZ22i9-Ys' },
      { id: 11, title: 'Designing a chassis for our robot! (+ other fixes)', youtubeId: 'RjhBRn6lDSM' },
      { id: 12, title: 'Solving the problem EVERY robot has (with ros2_control)', youtubeId: '4QKsDf1c4hc' },
      { id: 13, title: 'Using ros2_control to drive our robot (off the edge of the bench...)', youtubeId: '4VVrTCnxvSw' },
      { id: 14, title: 'Easy wireless control for your homemade robot!', youtubeId: 'F5XlNiCKbrY' }
    ],
    language: 'English',
    format: 'Hands-On Project Track',
    repoOrder: 13,
    repoSource: 'robotics-hardware',
    curriculumSection: '05 — Actuators and Sensors',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT (23 videos; first 14 video titles and IDs extracted verbatim from YouTube Atom feed) and companion repo github.com/joshnewans/articubot_one.',
    requiredHardware: ['Linux PC for simulation; optional Raspberry Pi/Jetson, encoder motors, MCU, 2D LiDAR, and RGB/depth camera for physical build (purchased separately)'],
    requiredSoftware: ['ROS 2 Jazzy', 'ros2_control', 'Gazebo Sim', 'OpenCV'],
    safetyNotes: [
      'Always test ros2_control velocity commands with wheels off the ground first—as Episode 13 famously demonstrates, unsecured benchtop tests can drive straight off the table.',
      'Verify LiDAR eye-safety rating (Class 1) and never rely on Wi-Fi teleop as a safety stop.'
    ],
    supplementaryResources: [
      {
        title: 'joshnewans/articubot_one Companion Repository',
        kind: 'GitHub repository',
        provider: 'Articulated Robotics',
        url: 'https://github.com/joshnewans/articubot_one',
        description: 'Complete ROS 2 URDF, Gazebo launch files, and ros2_control configuration accompanying the mobile robot series.',
        accessStatus: 'Open-source',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'ros2_control Official Documentation (Jazzy) & Demos',
        kind: 'Documentation',
        provider: 'ROS Controls',
        url: 'https://control.ros.org/jazzy/index.html',
        description: 'Official ros2_control architecture, HardwareInterface plugin API, and controller manager manuals (repos: ros-controls/ros2_control & ros2_control_demos).',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on control.ros.org/jazzy/index.html, github.com/ros-controls/ros2_control, and github.com/ros-controls/ros2_control_demos.'
      },
      {
        title: 'linorobot/linorobot2 Open-Source ROS 2 Hardware Robot',
        kind: 'GitHub repository',
        provider: 'Linorobot',
        url: 'https://github.com/linorobot/linorobot2',
        description: 'Production-tested open-source ROS 2 autonomous mobile robot stack (2WD, 4WD, Mecanum) with BOM, microcontroller firmware, IMU, and LiDAR support.',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'RealSense SDK (librealsense) Repository',
        kind: 'GitHub repository',
        provider: 'RealSense',
        url: 'https://github.com/realsenseai/librealsense',
        description: 'Open-source stereo depth camera SDK, calibration tools, and ROS 2 integration references for RGB-D perception.',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 (IntelRealSense/librealsense redirects cleanly to realsenseai/librealsense).'
      },
      {
        title: 'OpenCV Camera Calibration Tutorial',
        kind: 'Tutorial',
        provider: 'OpenCV',
        url: 'https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html',
        description: 'Official tutorial on pinhole camera intrinsics, radial/tangential lens distortion, checkerboard capture, and reprojection error calculation.',
        accessStatus: 'Open-source',
        accessLimitations: 'Opens free in standard browsers (automated fetch encounters Cloudflare bot check).',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Canonical OpenCV 4.x documentation URL.'
      }
    ],
    practicalProjects: pickProjects(11, 22)
  },
  {
    id: 'rh-14-simplefoc-odrive-bldc-foc',
    code: 'ACT-FOC',
    title: 'Brushless Motor Control & Field-Oriented Control (FOC) with SimpleFOC & ODrive',
    description:
      'Advanced actuator engineering reference track covering 3-phase BLDC motor physics, Hall/magnetic/optical encoders, current sensing, Clarke/Park transforms, space-vector PWM, and closed-loop torque/velocity/position Field-Oriented Control using open-source SimpleFOC and ODrive stacks. No single verified free complete university course covers practical embedded FOC end-to-end; this track combines verified official theory guides and open-source firmware repositories.',
    category: 'robotics',
    subtopic: 'Actuators & Sensors',
    institution: 'SimpleFOC & ODrive Open-Source Communities',
    platform: 'Technical Documentation',
    difficulty: 'Advanced',
    sourceUrl: 'https://docs.simplefoc.com/',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: [
      'Closed-loop PID motor control and quadrature encoders (Projects #9–#10)',
      '3-phase AC/trigonometry fundamentals and SPI/I2C interfacing'
    ],
    learningOutcomes: [
      'Derive Clarke and Park transformations linking 3-phase stator currents to d-q torque and flux axes',
      'Calibrate magnetic/optical angle sensors, pole-pair counts, and phase-current shunt/inline sensing',
      'Configure safe voltage, current, and velocity limits for low-voltage BLDC gimbal and actuator drives'
    ],
    modules: [],
    language: 'English',
    format: 'Documentation & Lab Reference',
    repoOrder: 14,
    repoSource: 'robotics-hardware',
    curriculumSection: '05 — Actuators and Sensors',
    accessStatus: 'Open-source',
    accessLimitations: 'SimpleFOC documentation/code and ODrive docs are free; physical BLDC motors, magnetic encoders, and controller boards must be purchased separately. Not a video lecture course.',
    license: 'MIT (SimpleFOC / Arduino-FOC)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified HTTP 200 on docs.simplefoc.com, docs.simplefoc.com/foc_theory, github.com/simplefoc/Arduino-FOC, docs.odriverobotics.com, and github.com/odriverobotics/ODrive.',
    requiredHardware: ['High-resistance 12V gimbal BLDC motor (recommended for safe bench learning), magnetic encoder (AS5048A/AS5600), SimpleFOC Shield or ODrive, current-limited PSU (purchased separately)'],
    requiredSoftware: ['SimpleFOC (Arduino-FOC)', 'PlatformIO / Arduino IDE', 'Optional: odrivetool'],
    safetyNotes: [
      'Start with a high-resistance gimbal BLDC motor (> 5 Ω) and a current-limited bench power supply before attempting high-power low-resistance hobby BLDC motors.',
      'Clamp the motor securely with zero loose arms/propellers attached during encoder alignment and always set explicit voltage and current limits in firmware.'
    ],
    supplementaryResources: [
      {
        title: 'SimpleFOC — Field-Oriented Control Theory & Coordinate Transforms',
        kind: 'Documentation',
        provider: 'SimpleFOC',
        url: 'https://docs.simplefoc.com/foc_theory',
        description: 'Clear visual derivation of 3-phase sinusoidal modulation, Clarke/Park transforms, and torque/voltage/current control loops.',
        accessStatus: 'Open-source',
        license: 'MIT',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'simplefoc/Arduino-FOC Source Repository',
        kind: 'GitHub repository',
        provider: 'SimpleFOC',
        url: 'https://github.com/simplefoc/Arduino-FOC',
        description: 'Open-source C++ FOC library supporting BLDC and stepper motors across ESP32, STM32, Arduino, and RP2040 with hardware examples.',
        accessStatus: 'Open-source',
        license: 'MIT',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'ODrive Robotics Official Documentation',
        kind: 'Documentation',
        provider: 'ODrive Robotics',
        url: 'https://docs.odriverobotics.com/',
        description: 'Industrial-grade BLDC servo controller documentation covering calibration, brake resistors, encoder setup, CANSimple protocol, and safe power wiring.',
        accessStatus: 'Public documentation',
        accessLimitations: 'Documentation is free; ODrive hardware boards are commercial paid hardware.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'odriverobotics/ODrive Firmware & Tools Repository',
        kind: 'GitHub repository',
        provider: 'ODrive Robotics',
        url: 'https://github.com/odriverobotics/ODrive',
        description: 'Reference open-source firmware and Python odrivetool codebase for high-performance dual-axis FOC motor controllers.',
        accessStatus: 'Open-source',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub (note: check repository branch/hardware version compatibility before building).'
      }
    ],
    practicalProjects: pickProjects(18)
  },

  // =========================================================================
  // SECTION 17 — EMBEDDED AND REAL-TIME SYSTEMS (4 records)
  // =========================================================================
  {
    id: 'rh-15-miro-samek-modern-embedded-c',
    code: 'EMB-C-BARE',
    title: 'Modern Embedded Systems Programming Course (Bare-Metal C, Registers & Linker)',
    description:
      'Rigorous bare-metal embedded systems video course inspecting ARM Cortex-M machine code, pointers, volatile memory-mapped peripheral registers, bit manipulation, call stacks, stack overflow diagnostics, CMSIS, startup code, vector tables, interrupts, linker scripts, RTOS kernels from scratch, and event-driven firmware architecture.',
    category: 'engineering',
    subtopic: 'Embedded & Real-Time Systems',
    instructor: 'Miro Samek',
    institution: 'Quantum Leaps (state-machine.com)',
    platform: 'YouTube',
    difficulty: 'Introductory',
    lectureCount: 58,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLPW8O6W-1chwyTzI3BHwBLbGQoPFxPAPM',
    playlistId: 'PLPW8O6W-1chwyTzI3BHwBLbGQoPFxPAPM',
    defaultVideoId: 'hnj-7XwTYRI',
    thumbnailPattern: 'os-kernel',
    prerequisites: ['Basic programming literacy (no prior C or embedded hardware required)'],
    learningOutcomes: [
      'Write deterministic embedded C using stdint.h, pointers, volatile qualifiers, bitmasks, and CMSIS register structs',
      'Trace MCU boot from reset vector through startup code, linker sections (.text/.data/.bss), and interrupt vector tables',
      'Understand stack frames, race conditions, and why bare-metal superloops evolve into RTOS or active-object architectures'
    ],
    modules: [
      { id: 1, title: '#0 Modern Embedded Systems Programming: Getting Started', youtubeId: 'hnj-7XwTYRI' },
      { id: 2, title: '#1 How computers count?', youtubeId: 'gQOv8o5lS2k' },
      { id: 3, title: '#2 How to change the flow of control through your code', youtubeId: 'cZj284kfuE8' },
      { id: 4, title: '#3 Variables and Pointers', youtubeId: 'o9WpXYBqdPU' },
      { id: 5, title: '#4 How to control the world outside?', youtubeId: '1Kjh0CAgnl4' },
      { id: 6, title: '#5 Preprocessor and the "volatile" keyword in C', youtubeId: '5MzilJ2-MGY' },
      { id: 7, title: '#6 Bit-wise operators in C', youtubeId: '7Iru_LM3qY0' },
      { id: 8, title: '#7 Arrays and Pointer Arithmetic', youtubeId: 'pQs8vp7JOSk' },
      { id: 9, title: '#8 Functions in C and the call stack', youtubeId: 'Ju4KivZIL1g' },
      { id: 10, title: '#9 Modules, Recursion, ARM Application Procedure Call Standard (AAPCS)', youtubeId: '_I-SeeC07Jo' },
      { id: 11, title: '#10 Stack Overflow and Other Pitfalls of Functions', youtubeId: 'jmzvued3w3Y' },
      { id: 12, title: '#11 Standard integers (stdint.h) and mixing integer types', youtubeId: '9uvj6eugbJE' },
      { id: 13, title: '#12 Structures in C and Cortex Microcontroller Software Interface Standard (CMSIS)', youtubeId: 'A0r3O2TxtiU' },
      { id: 14, title: '#13 Startup Code Part-1: What is startup code and how the CPU gets from reset to main?', youtubeId: 'zFAnW7Tzu4U' },
      { id: 15, title: '#14 Startup Code Part-2: Replacing the vector-table, embedded software build process', youtubeId: 'DfiwWxTRIZE' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 15,
    repoSource: 'robotics-hardware',
    curriculumSection: '17 — Embedded and Real-Time Systems',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLPW8O6W-1chwyTzI3BHwBLbGQoPFxPAPM (58 videos; first 15 lessons extracted verbatim from YouTube Atom feed) and companion course site state-machine.com/video-course (HTTP 200).',
    requiredHardware: ['Optional: ARM Cortex-M dev board (e.g., STM32 Nucleo or TI LaunchPad — purchased separately); early lessons also run in free debugger/simulator'],
    requiredSoftware: ['GNU GCC (arm-none-eabi-gcc)', 'CMake', 'PlatformIO Core'],
    supplementaryResources: [
      {
        title: 'Quantum Leaps Companion Course Page & Project Downloads',
        kind: 'Assignment / Lab',
        provider: 'Quantum Leaps',
        url: 'https://www.state-machine.com/video-course',
        description: 'Official companion website hosting downloadable lesson project zips, code examples, and errata for the 58-part series.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'Prof. Jonathan Valvano — UT Austin ARM Cortex-M Embedded Systems Resources',
        kind: 'Complete course',
        provider: 'University of Texas at Austin',
        url: 'https://users.ece.utexas.edu/~valvano/',
        description:
          'Official faculty portal hosting free ARM Cortex-M starter projects, real-time interfacing lab outlines, SysTick/UART/DMA/ADC code, and EE319K/EE445L materials.',
        accessStatus: 'Free access',
        accessLimitations: 'Companion code and course notes are free; print textbooks are commercial (not required to study the open lab materials).',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on users.ece.utexas.edu/~valvano/.'
      },
      {
        title: 'GNU GCC & CMake Official Documentation',
        kind: 'Documentation',
        provider: 'GNU Project & Kitware',
        url: 'https://gcc.gnu.org/',
        description: 'Official compiler manual (paired with https://cmake.org/) for cross-compilation flags, linker scripts, and reproducible embedded builds.',
        accessStatus: 'Open-source',
        license: 'GPL-3.0 (GCC) / BSD-3-Clause (CMake)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on gcc.gnu.org and cmake.org.'
      },
      {
        title: 'PlatformIO Core Embedded Build & Test Ecosystem',
        kind: 'GitHub repository',
        provider: 'PlatformIO',
        url: 'https://github.com/platformio/platformio-core',
        description: 'Open-source embedded build orchestration, toolchain management, and unit-test runner supporting Arduino, ESP-IDF, STM32, and Zephyr.',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on platformio.org and github.com/platformio/platformio-core.'
      }
    ]
  },
  {
    id: 'rh-16-digikey-intro-to-rtos-freertos',
    code: 'EMB-FREERTOS',
    title: 'Introduction to RTOS (FreeRTOS): Scheduling, Queues, Mutexes, Interrupts & Multicore',
    description:
      'Complete 12-part hands-on FreeRTOS course teaching preemptive task scheduling, heap/stack memory management, thread-safe queues, mutexes, semaphores, software timers, hardware ISR deferral, deadlock/starvation, priority inversion, and dual-core ESP32 SMP—paired with official FreeRTOS kernel docs and micro-ROS.',
    category: 'robotics',
    subtopic: 'Embedded & Real-Time Systems',
    instructor: 'Shawn Hymel',
    institution: 'DigiKey',
    platform: 'YouTube',
    difficulty: 'Intermediate',
    lectureCount: 12,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz',
    playlistId: 'PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz',
    defaultVideoId: 'F321087yYy4',
    thumbnailPattern: 'os-kernel',
    prerequisites: [
      'C/C++ pointers and microcontroller basics (Projects #6–#7)',
      'Basic understanding of interrupts and timers'
    ],
    learningOutcomes: [
      'Architect multi-task real-time firmware using preemptive priorities, queues, mutexes, and binary/counting semaphores',
      'Diagnose and prevent stack overflow, race conditions, deadlocks, starvation, and priority inversion',
      'Integrate FreeRTOS microcontrollers cleanly with CAN buses and ROS 2 via micro-ROS'
    ],
    modules: [
      { id: 1, title: 'Introduction to RTOS Part 1 - What is a Real-Time Operating System (RTOS)? | Digi-Key Electronics', youtubeId: 'F321087yYy4' },
      { id: 2, title: 'Introduction to RTOS Part 2 - Getting Started with FreeRTOS | Digi-Key Electronics', youtubeId: 'JIr7Xm_riRs' },
      { id: 3, title: 'Introduction to RTOS Part 3 - Task Scheduling | Digi-Key Electronics', youtubeId: '95yUbClyf3E' },
      { id: 4, title: 'Introduction to RTOS Part 4 - Memory Management | Digi-Key Electronics', youtubeId: 'Qske3yZRW5I' },
      { id: 5, title: 'Introduction to RTOS Part 5 - Queue | Digi-Key Electronics', youtubeId: 'pHJ3lxOoWeI' },
      { id: 6, title: 'Introduction to RTOS Part 6 - Mutex | Digi-Key Electronics', youtubeId: 'I55auRpbiTs' },
      { id: 7, title: 'Introduction to RTOS Part 7 - Semaphore | Digi-Key Electronics', youtubeId: '5JcMtbA9QEE' },
      { id: 8, title: 'Introduction to RTOS Part 8 - Software Timer | Digi-Key Electronics', youtubeId: 'b1f1Iex0Tso' },
      { id: 9, title: 'Introduction to RTOS Part 9 - Hardware Interrupts | Digi-Key Electronics', youtubeId: 'qsflCf6ahXU' },
      { id: 10, title: 'Introduction to RTOS Part 10 - Deadlock and Starvation | Digi-Key Electronics', youtubeId: 'hRsWi4HIENc' },
      { id: 11, title: 'Introduction to RTOS Part 11 - Priority Inversion | Digi-Key Electronics', youtubeId: 'C2xKhxROmhA' },
      { id: 12, title: 'Introduction to RTOS Part 12 - Multicore Systems | Digi-Key Electronics', youtubeId: 'LPSHUcH5aQc' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 16,
    repoSource: 'robotics-hardware',
    curriculumSection: '17 — Embedded and Real-Time Systems',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz (all 12 videos and IDs extracted verbatim from YouTube Atom feed) and companion GitHub repo ShawnHymel/introduction-to-rtos (HTTP 200).',
    requiredHardware: ['ESP32 DevKit (dual-core, runs FreeRTOS natively — purchased separately); optional CAN transceivers & Linux ROS 2 host for Projects #19 and #21'],
    requiredSoftware: ['ESP-IDF or Arduino-ESP32 / PlatformIO', 'FreeRTOS Kernel', 'micro-ROS'],
    safetyNotes: [
      'Always enable a hardware Task Watchdog Timer on real-time motor-control tasks and configure motor enable pins with hardware pull-down resistors so resets default to OFF.'
    ],
    supplementaryResources: [
      {
        title: 'ShawnHymel/introduction-to-rtos Companion Code & Challenges',
        kind: 'GitHub repository',
        provider: 'Shawn Hymel',
        url: 'https://github.com/ShawnHymel/introduction-to-rtos',
        description: 'Official companion repository containing every episode’s code examples, challenge prompts, solutions, and lecture slides.',
        accessStatus: 'Open-source',
        license: 'CC BY 4.0 / Zero-Clause BSD (check repo)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'FreeRTOS Official Documentation & Mastering FreeRTOS Guides',
        kind: 'Documentation',
        provider: 'FreeRTOS',
        url: 'https://www.freertos.org/Documentation/00-Overview',
        description: 'Authoritative kernel API reference, timing/determinism guides, memory allocation schemes, and ISR-safe API rules.',
        accessStatus: 'Public documentation',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on freertos.org and freertos.org/Documentation/00-Overview.'
      },
      {
        title: 'FreeRTOS/FreeRTOS-Kernel Official Repository',
        kind: 'GitHub repository',
        provider: 'FreeRTOS',
        url: 'https://github.com/FreeRTOS/FreeRTOS-Kernel',
        description: 'MIT-licensed FreeRTOS kernel C source code for studying scheduler lists, context switching, and port layers.',
        accessStatus: 'Open-source',
        license: 'MIT',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'micro-ROS Official Portal & micro_ros_arduino Repository',
        kind: 'GitHub repository',
        provider: 'micro-ROS',
        url: 'https://github.com/micro-ROS/micro_ros_arduino',
        description: 'Official ROS 2 microcontroller client library (portal: https://micro-ros.github.io/) for bridging FreeRTOS/Zephyr nodes into ROS 2.',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on micro-ros.github.io and github.com/micro-ROS/micro_ros_arduino (note: legacy micro.ros.org displays a moved notice).'
      }
    ],
    practicalProjects: pickProjects(19, 20, 21)
  },
  {
    id: 'rh-17-digikey-intro-to-zephyr-rtos',
    code: 'EMB-ZEPHYR',
    title: 'Introduction to Zephyr RTOS: CMake, Kconfig, Devicetree, Drivers & Multithreading',
    description:
      'Complete 12-part hands-on Zephyr RTOS engineering course covering workspace setup, CMake, Kconfig, Devicetree hardware descriptions, custom device drivers, OpenOCD/GDB hardware debugging, multithreading, interrupts/timers, and custom board definitions—paired with Zephyr docs and open-source EtherCAT master SOEM.',
    category: 'engineering',
    subtopic: 'Embedded & Real-Time Systems',
    instructor: 'Shawn Hymel',
    institution: 'DigiKey',
    platform: 'YouTube',
    difficulty: 'Advanced',
    lectureCount: 12,
    sourceUrl: 'https://www.youtube.com/playlist?list=PLEBQazB0HUyTmK2zdwhaf8bLwuEaDH-52',
    playlistId: 'PLEBQazB0HUyTmK2zdwhaf8bLwuEaDH-52',
    defaultVideoId: 'mTJ_vKlMS_4',
    thumbnailPattern: 'os-kernel',
    prerequisites: [
      'Solid C programming and Git/Linux CLI proficiency',
      'Prior microcontroller or FreeRTOS fundamentals'
    ],
    learningOutcomes: [
      'Configure portable embedded robotics firmware using Zephyr CMake, Kconfig, and Devicetree overlays',
      'Write custom sensor/actuator device drivers and debug real-time firmware live with OpenOCD and GDB',
      'Understand industrial fieldbus options (CAN-FD and EtherCAT) and deterministic multi-threaded scheduling'
    ],
    modules: [
      { id: 1, title: 'Introduction to Zephyr Part 1: Getting Started - Installation and Blink | DigiKey', youtubeId: 'mTJ_vKlMS_4' },
      { id: 2, title: 'Introduction to Zephyr Part 2: CMake Tutorial | DigiKey', youtubeId: 'HSWazjB63cU' },
      { id: 3, title: 'Introduction to Zephyr Part 3: Kconfig Tutorial | DigiKey', youtubeId: 'dXx1Wc15NZE' },
      { id: 4, title: 'Introduction to Zephyr Part 4: Devicetree Tutorial | DigiKey', youtubeId: 'fOMJyjwowNk' },
      { id: 5, title: 'Introduction to Zephyr Part 5: Devicetree Bindings | DigiKey', youtubeId: 'nL1kZ3kPyo0' },
      { id: 6, title: 'Introduction to Zephyr Part 6: How to Write a Device Driver | DigiKey', youtubeId: 'vXAg_UbEurc' },
      { id: 7, title: 'Introduction to Zephyr Part 7: Debugging with OpenOCD and GDB | DigiKey', youtubeId: 'XGTtMYa7IiM' },
      { id: 8, title: 'Introduction to Zephyr Part 8: Multithreading | DigiKey', youtubeId: '3OSKV2jrAHM' },
      { id: 9, title: 'Introduction to Zephyr Part 9: Interrupts, Timers, and Counters | DigiKey', youtubeId: 'nidpvkzVYGU' },
      { id: 10, title: 'Introduction to Zephyr Part 10: Graphics with LVGL and Display Drivers | DigiKey', youtubeId: 'Kfgln6RdoYc' },
      { id: 11, title: 'Introduction to Zephyr Part 11: WiFi and IoT | DigiKey', youtubeId: '0ONIU4JRnHE' },
      { id: 12, title: 'Introduction to Zephyr Part 12: How to Create a Custom Board Definition | DigiKey', youtubeId: 'Hdbr_6Ww2B0' }
    ],
    language: 'English',
    format: 'Full Lecture Series',
    repoOrder: 17,
    repoSource: 'robotics-hardware',
    curriculumSection: '17 — Embedded and Real-Time Systems',
    accessStatus: 'Free access',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified YouTube playlist PLEBQazB0HUyTmK2zdwhaf8bLwuEaDH-52 (all 12 videos and IDs extracted verbatim from YouTube Atom feed) and companion repo ShawnHymel/introduction-to-zephyr (HTTP 200).',
    requiredHardware: ['ESP32, STM32, or nRF52 dev board + SWD/JTAG debug probe for GDB labs (purchased separately; QEMU targets also supported in Zephyr)'],
    requiredSoftware: ['Zephyr SDK & West', 'CMake', 'OpenOCD & GDB'],
    supplementaryResources: [
      {
        title: 'ShawnHymel/introduction-to-zephyr Companion Code Repository',
        kind: 'GitHub repository',
        provider: 'Shawn Hymel',
        url: 'https://github.com/ShawnHymel/introduction-to-zephyr',
        description: 'Companion Devicetree overlays, driver demos, and lab workspaces for all 12 Zephyr episodes.',
        accessStatus: 'Open-source',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'Zephyr Project Official Documentation & Source',
        kind: 'Documentation',
        provider: 'Linux Foundation / Zephyr Project',
        url: 'https://docs.zephyrproject.org/latest/',
        description: 'Complete RTOS reference covering scheduling, CAN/CAN-FD, I2C, SPI, sensor subsystem, and hardware abstraction (repo: zephyrproject-rtos/zephyr).',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on zephyrproject.org, docs.zephyrproject.org/latest/, and github.com/zephyrproject-rtos/zephyr.'
      },
      {
        title: 'SOEM — Simple Open Source EtherCAT Master',
        kind: 'GitHub repository',
        provider: 'Open EtherCAT Society',
        url: 'https://github.com/OpenEtherCATsociety/SOEM',
        description: 'Open-source C EtherCAT master stack widely used in humanoid and industrial robotics for deterministic sub-millisecond actuator synchronization.',
        accessStatus: 'Open-source',
        license: 'GPL-2.0 / GPL-3.0 (check repo)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      }
    ]
  },
  {
    id: 'rh-18-bootlin-embedded-realtime-linux',
    code: 'EMB-RTLINUX',
    title: 'Embedded Linux, Kernel Drivers & Real-Time Linux (PREEMPT_RT) Training Materials',
    description:
      'Openly licensed professional training slides and hands-on lab workbooks published by Bootlin covering Embedded Linux system architecture, bootloaders, kernel/device-driver development, debugging/profiling, and Real-Time Linux (PREEMPT_RT latency/jitter measurement)—paired with NVIDIA Jetson embedded compute developer resources.',
    category: 'engineering',
    subtopic: 'Embedded & Real-Time Systems',
    institution: 'Bootlin',
    platform: 'Open Courseware',
    difficulty: 'Advanced',
    sourceUrl: 'https://bootlin.com/docs/',
    thumbnailPattern: 'os-kernel',
    prerequisites: [
      'Strong C programming and Linux command-line fluency',
      'Operating systems concepts (processes, memory, interrupts)'
    ],
    learningOutcomes: [
      'Build custom embedded Linux root filesystems, configure bootloaders, and interface hardware via device trees and kernel drivers',
      'Measure and minimize scheduling latency and jitter on Real-Time Linux (PREEMPT_RT) using cyclictest and tracing tools',
      'Architect clean workload separation between real-time microcontrollers and high-level embedded computers (Raspberry Pi / NVIDIA Jetson)'
    ],
    modules: [],
    language: 'English',
    format: 'Complete Courseware',
    repoOrder: 18,
    repoSource: 'robotics-hardware',
    curriculumSection: '17 — Embedded and Real-Time Systems',
    accessStatus: 'Open-source',
    accessLimitations: 'Full slide decks, practical lab instructions, and LaTeX/source repositories are free and CC BY-SA 3.0 licensed; live instructor-led commercial sessions are optional paid services. No bundled video lectures.',
    license: 'CC BY-SA 3.0 (Bootlin Training Materials)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified HTTP 200 on bootlin.com/docs/, github.com/bootlin/training-materials, developer.nvidia.com/embedded/jetson-developer-kits, and jetson-ai-lab.com.',
    requiredHardware: ['Linux host with QEMU (free emulation) OR physical SBC (BeaglePlay/Raspberry Pi/NVIDIA Jetson developer kit — purchased separately)'],
    requiredSoftware: ['Linux + GCC + Buildroot/QEMU', 'Optional: NVIDIA JetPack SDK (for Jetson hardware)'],
    supplementaryResources: [
      {
        title: 'bootlin/training-materials Source Repository',
        kind: 'GitHub repository',
        provider: 'Bootlin',
        url: 'https://github.com/bootlin/training-materials',
        description: 'Open-source repository for all Bootlin Embedded Linux, Linux Kernel Driver, Buildroot, Debugging, and Real-Time Linux slides and labs.',
        accessStatus: 'Open-source',
        license: 'CC BY-SA 3.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'Linux Foundation Real-Time Linux (PREEMPT_RT) Wiki',
        kind: 'Documentation',
        provider: 'Linux Foundation',
        url: 'https://wiki.linuxfoundation.org/realtime/start',
        description: 'Official PREEMPT_RT documentation covering real-time scheduling policies (SCHED_FIFO), memory locking (mlockall), and rt-tests / cyclictest.',
        accessStatus: 'Public documentation',
        accessLimitations: 'Public wiki in standard browsers (automated fetch encounters Cloudflare bot check).',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Canonical Linux Foundation RT wiki URL.'
      },
      {
        title: 'NVIDIA Jetson Developer Kits & Software Documentation',
        kind: 'Documentation',
        provider: 'NVIDIA Developer',
        url: 'https://developer.nvidia.com/embedded/jetson-developer-kits',
        description: 'Official hardware datasheets, JetPack Linux/CUDA SDK guides, GPIO/CAN pinouts, and robotics deployment docs for Jetson embedded computers.',
        accessStatus: 'Free with limitations',
        accessLimitations: 'Documentation and JetPack SDK are free to access, but physical Jetson developer kits are paid hardware and parts of JetPack are proprietary NVIDIA software.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'NVIDIA Jetson AI Lab — Edge Robotics & Perception Tutorials',
        kind: 'Tutorial',
        provider: 'NVIDIA Jetson AI Lab',
        url: 'https://www.jetson-ai-lab.com/',
        description: 'Hands-on tutorials for running real-time vision, depth, and edge AI models on Jetson alongside ROS 2.',
        accessStatus: 'Free with limitations',
        accessLimitations: 'Tutorials are free; requires Jetson hardware to run GPU-accelerated containers.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ]
  },

  // =========================================================================
  // SECTION 18 — ROBOTICS SAFETY, TESTING, AND VALIDATION (2 records)
  // =========================================================================
  {
    id: 'rh-19-firmware-testing-sil-hil-validation',
    code: 'VAL-SIL-HIL',
    title: 'Robotics Firmware Testing, SIL Simulation (Gazebo) & HIL Validation Bench',
    description:
      'Practical verification and testing reference track combining off-target embedded C/C++ unit testing (Unity & CppUTest), Software-in-the-Loop (SIL) physics simulation in Gazebo Harmonic + ROS 2 Jazzy, and Hardware-in-the-Loop (HIL) benchtop fault-injection workflows. No single verified free complete university course covers embedded unit testing + SIL + HIL robotics validation end-to-end; this track assembles the canonical open-source tools and documentation.',
    category: 'robotics',
    subtopic: 'Safety, Testing & Validation',
    institution: 'Open Robotics, ThrowTheSwitch & CppUTest',
    platform: 'Technical Documentation',
    difficulty: 'Intermediate',
    sourceUrl: 'https://gazebosim.org/docs/harmonic/getstarted/',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: [
      'C/C++ embedded firmware development',
      'ROS 2 URDF & controller basics (Project #21)'
    ],
    learningOutcomes: [
      'Write automated host-run unit tests and hardware mocks for embedded control, sensor parsing, and state-machine code',
      'Execute repeatable Software-in-the-Loop (SIL) regression tests in Gazebo Harmonic before touching physical motors',
      'Design a Hardware-in-the-Loop (HIL) bench rig that validates timeouts, sensor faults, actuator saturation, and thermal/endurance metrics'
    ],
    modules: [],
    language: 'English',
    format: 'Documentation & Lab Reference',
    repoOrder: 19,
    repoSource: 'robotics-hardware',
    curriculumSection: '18 — Robotics Safety, Testing, and Validation',
    accessStatus: 'Open-source',
    accessLimitations: 'All software tools (Gazebo Sim, ROS 2, Unity, CppUTest) are completely free and open-source; HIL testing requires your target microcontroller/robot hardware. Not a video lecture course.',
    license: 'Apache-2.0 (Gazebo/ROS 2) / MIT (Unity) / BSD-3-Clause (CppUTest)',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified HTTP 200 on gazebosim.org/docs/harmonic/getstarted/, github.com/gazebosim/gz-sim, github.com/ThrowTheSwitch/Unity, and github.com/cpputest/cpputest.',
    requiredHardware: ['Linux/macOS/Windows dev PC for unit tests & Gazebo SIL; target robot MCU + bench rig for physical HIL'],
    requiredSoftware: ['Gazebo Sim (Harmonic)', 'ROS 2 Jazzy', 'Unity C', 'CppUTest', 'GCC + CMake'],
    safetyNotes: [
      'SIL and HIL simulation catch logic and regression bugs early, but they NEVER substitute for physical hazard analysis or supervised real-world safety validation.'
    ],
    supplementaryResources: [
      {
        title: 'ThrowTheSwitch/Unity — C Unit Testing Framework for Embedded Systems',
        kind: 'GitHub repository',
        provider: 'ThrowTheSwitch',
        url: 'https://github.com/ThrowTheSwitch/Unity',
        description: 'Lightweight ANSI-C unit testing framework tailored for embedded microcontrollers and off-target CI verification.',
        accessStatus: 'Open-source',
        license: 'MIT',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'cpputest/cpputest — C/C++ Unit Testing & Mocking Framework',
        kind: 'GitHub repository',
        provider: 'CppUTest',
        url: 'https://github.com/cpputest/cpputest',
        description: 'Portable C/C++ test harness with built-in memory-leak detection and CppUMock for testing embedded hardware abstraction layers.',
        accessStatus: 'Open-source',
        license: 'BSD-3-Clause',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'gazebosim/gz-sim — Open-Source Robotics Physics Simulator',
        kind: 'GitHub repository',
        provider: 'Open Robotics',
        url: 'https://github.com/gazebosim/gz-sim',
        description: 'Modern Gazebo simulator source code and sensor plugins (IMU, LiDAR, RGB/depth cameras, joint torque/velocity) for SIL validation.',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200 on GitHub.'
      },
      {
        title: 'ROS 2 Jazzy Official Documentation & Testing Guides',
        kind: 'Documentation',
        provider: 'Open Robotics',
        url: 'https://docs.ros.org/en/jazzy/',
        description: 'Official ROS 2 Jazzy tutorials, lifecycle nodes, diagnostics, and launch_testing automated integration test framework.',
        accessStatus: 'Open-source',
        license: 'Apache-2.0',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Canonical ROS 2 Jazzy docs URL (returns anti-bot page to automated fetch; opens cleanly in standard browser).'
      }
    ],
    practicalProjects: pickProjects(24)
  },
  {
    id: 'rh-20-robotics-safety-iso10218-hazard-analysis',
    code: 'SAFE-ISO10218',
    title: 'Robotics Safety Engineering, Hazard Analysis (FMEA) & ISO 10218:2025 Standards Overview',
    description:
      'Authoritative public safety reference covering electrical, battery, and mechanical hazard identification, risk assessment, emergency-stop architecture, fail-safe watchdogs, commissioning validation, and the official scope/metadata of ISO 10218-1:2025 (3rd Ed., Feb 2025) and ISO 10218-2:2025 (2nd Ed., Feb 2025). No free complete university course exists that provides normative ISO 10218 text; this guide pairs free OSHA, NIOSH, and NIST public safety resources with official ISO catalogue entries and explicitly marks the full ISO standards as paid.',
    category: 'robotics',
    subtopic: 'Safety, Testing & Validation',
    institution: 'OSHA, NIOSH, NIST & ISO Official Catalogue',
    platform: 'Standards & Government',
    difficulty: 'Advanced',
    sourceUrl: 'https://www.osha.gov/robotics',
    thumbnailPattern: 'robotics-kinetics',
    prerequisites: [
      'Experience building and powering physical robot hardware (Sections 03, 04, 05, 17)'
    ],
    learningOutcomes: [
      'Identify and mitigate electrical, Li-ion/LiPo battery, mechanical pinch/crush, stored-energy, and human-interaction robot hazards',
      'Author structured FMEA/risk-assessment tables, commissioning acceptance checklists, and traceable validation test reports',
      'Navigate the structure and scope of ISO 10218-1:2025 (Industrial Robots) and ISO 10218-2:2025 (Robot Applications & Cells, absorbing ISO/TS 15066 collaborative guidance)'
    ],
    modules: [],
    year: 2025,
    language: 'English',
    format: 'Standards & Validation Guide',
    repoOrder: 20,
    repoSource: 'robotics-hardware',
    curriculumSection: '18 — Robotics Safety, Testing, and Validation',
    accessStatus: 'Free with limitations',
    accessLimitations:
      'OSHA, NIOSH, and NIST public guidance documents are completely free public-domain/government materials. However, the full normative texts of ISO 10218-1:2025 and ISO 10218-2:2025 are copyrighted ISO standards that require purchase from ISO or a national standards body—free summaries do NOT replace the official standards for regulatory compliance.',
    verifiedAt: VERIFIED_DATE,
    evidenceNote:
      'Verified HTTP 200 on osha.gov/robotics, cdc.gov/niosh/robotics/about/index.html, and nist.gov/el/intelligent-systems-division-73500. ISO 10218-1:2025 (3rd Ed., Feb 2025, catalogue 73933) and ISO 10218-2:2025 (2nd Ed., Feb 2025, catalogue 73934) verified via official metadata search.',
    requiredHardware: ['Completed robot build, hard-wired physical power cutoff switch, multimeter, infrared thermometer, fire-safe LiPo storage/charging bag'],
    safetyNotes: [
      'Never claim a hobby or prototype emergency-stop switch is safety-rated or ISO 10218 / ISO 13849 certified unless engineered with certified safety components and formally validated.',
      'Free government overviews and standard summaries are educational references only—never a legal or engineering substitute for purchasing and complying with the full official ISO 10218-1:2025 and ISO 10218-2:2025 standards on commercial/industrial deployments.'
    ],
    supplementaryResources: [
      {
        title: 'OSHA Robotics Safety Overview & Workplace Guidance',
        kind: 'Documentation',
        provider: 'OSHA (U.S. Department of Labor)',
        url: 'https://www.osha.gov/robotics',
        description: 'Official public guidance covering industrial and collaborative robot hazards, safeguarding, lockout/tagout, risk assessment, and training.',
        accessStatus: 'Public documentation',
        license: 'Public Domain (U.S. Federal Government)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'NIOSH: Robotics in the Workplace Overview',
        kind: 'Documentation',
        provider: 'CDC / NIOSH Center for Occupational Robotics Research',
        url: 'https://www.cdc.gov/niosh/robotics/about/index.html',
        description: 'Research-backed guidance on human-robot interaction hazards, mobile robot safety, maintenance risks, and safe workplace integration.',
        accessStatus: 'Public documentation',
        license: 'Public Domain (U.S. Federal Government)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'NIST Intelligent Systems Division — Robotics Measurement & Safety Research',
        kind: 'Documentation',
        provider: 'NIST',
        url: 'https://www.nist.gov/el/intelligent-systems-division-73500',
        description: 'Public NIST research programs on robot performance metrics, perception/manipulation test methods, and industrial/collaborative robot safety.',
        accessStatus: 'Public documentation',
        license: 'Public Domain (U.S. Federal Government)',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      },
      {
        title: 'ISO 10218-1:2025 — Robotics — Safety Requirements — Part 1: Industrial Robots (Official Catalogue)',
        kind: 'Standard / Standard overview',
        provider: 'ISO (International Organization for Standardization)',
        url: 'https://www.iso.org/standard/73933.html',
        description:
          'Third edition (published February 2025, replaces ISO 10218-1:2011). Covers inherently safe design, Class I/II classifications, functional safety, cybersecurity, and manufacturer information for industrial robots.',
        accessStatus: 'Full standard may require purchase',
        accessLimitations: 'Public ISO catalogue page displays scope, edition, publication date, and preview metadata only; full normative text requires purchase from ISO or a national member body.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Official ISO catalogue ID 73933 verified (Feb 2025 3rd Ed.); iso.org applies Cloudflare bot challenge to headless fetches.'
      },
      {
        title: 'ISO 10218-2:2025 — Robotics — Safety Requirements — Part 2: Industrial Robot Applications and Robot Cells (Official Catalogue)',
        kind: 'Standard / Standard overview',
        provider: 'ISO (International Organization for Standardization)',
        url: 'https://www.iso.org/standard/73934.html',
        description:
          'Second edition (published February 2025, replaces ISO 10218-2:2011 and absorbs ISO/TS 15066 collaborative application requirements). Covers robot cell integration, risk assessment, safeguarding, and end-effector guidance.',
        accessStatus: 'Full standard may require purchase',
        accessLimitations: 'Public ISO catalogue page displays scope and publication metadata only; full normative text requires purchase.',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Official ISO catalogue ID 73934 verified (Feb 2025 2nd Ed.); iso.org applies Cloudflare bot challenge to headless fetches.'
      },
      {
        title: 'Adafruit Li-Ion & LiPoly Battery Safety Reference',
        kind: 'Documentation',
        provider: 'Adafruit Learning System',
        url: 'https://learn.adafruit.com/li-ion-and-lipoly-batteries',
        description: 'Practical lab safety guidance on lithium battery charging, over-discharge protection, thermal runaway risks, mechanical puncture prevention, and safe disposal.',
        accessStatus: 'Free access',
        verifiedAt: VERIFIED_DATE,
        evidenceNote: 'Verified HTTP 200.'
      }
    ],
    practicalProjects: pickProjects(25)
  }
];
