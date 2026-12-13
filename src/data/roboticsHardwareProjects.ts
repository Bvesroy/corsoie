import { PracticalProject, SoftwareToolEntry } from '../types/index.ts';

const VERIFIED_DATE = '2026-12-12';

export const ROBOTICS_HARDWARE_PROJECTS: PracticalProject[] = [
  // =========================================================================
  // BEGINNER PROJECTS (#1 – #7)
  // =========================================================================
  {
    id: 'rh-proj-01-ohms-law-led-lab',
    number: 1,
    title: "Ohm's Law & Resistor/LED Measurement Lab",
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because it requires no prior electronics or coding experience—only low-voltage DC (5V) bench measurements to connect theoretical Ohm’s law (V = IR) directly to physical multimeter readings.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Basic algebra (solving V = I × R and P = V × I)'],
    learningObjectives: [
      'Measure resistor values, node voltages, and series branch currents with a digital multimeter',
      'Calculate a current-limiting resistor for an LED from forward voltage (Vf) and target current (If)',
      'Verify Kirchhoff’s Voltage Law (KVL) across series resistor-LED branches'
    ],
    buildOutline: [
      'Measure actual resistance of 220 Ω, 470 Ω, 1 kΩ, and 10 kΩ resistors and compare against color-code tolerances.',
      'Build a single-LED circuit on a solderless breadboard powered from a regulated 5V supply.',
      'Measure supply voltage, resistor drop, and LED forward drop; break the loop to measure series current in mA.',
      'Repeat with two resistors in series and parallel, recording predicted vs. measured values in a lab table.'
    ],
    bom: [
      'Regulated 5V DC supply (USB 5V breakout or bench PSU with current limit)',
      'Solderless breadboard and male-to-male jumper wires',
      'Assorted 1/4W resistors (220 Ω, 330 Ω, 470 Ω, 1 kΩ, 10 kΩ)',
      'Standard 5mm red/green LEDs (rated ~20 mA max continuous)'
    ],
    toolsAndSoftware: [
      'Digital multimeter (DMM) with DC voltage, resistance, and mA current ranges',
      'Optional: Falstad Circuit Simulator to cross-check predictions before wiring'
    ],
    deliverables: [
      'Lab table comparing calculated vs. measured voltage, current, and resistor dissipation',
      'Annotated schematic showing meter probe placement for voltage (parallel) vs. current (series)'
    ],
    acceptanceCriteria: [
      'Measured LED current stays within ±10% of calculated value and below 15 mA continuous',
      'Sum of measured voltage drops around the series loop equals measured source voltage within ±0.05V'
    ],
    safetyNotes: [
      'Use only extra-low voltage (≤ 5V DC) with a current-limited source; never probe AC mains outlets.',
      'Never connect a multimeter in current (mA/A) mode directly across a voltage source—this shorts the supply and can blow the meter fuse.'
    ],
    referenceLinks: [
      {
        title: "Voltage, Current, Resistance, and Ohm's Law",
        url: 'https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law',
        provider: 'SparkFun Learn'
      },
      {
        title: 'How to Use a Multimeter',
        url: 'https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter',
        provider: 'SparkFun Learn'
      }
    ]
  },
  {
    id: 'rh-proj-02-breadboard-mosfet-switch',
    number: 2,
    title: 'Breadboard Circuit with Buttons, LEDs & Logic-Level MOSFET Switch',
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because it builds directly on Project #1 by introducing tactile switches, pull-down resistors, and low-side transistor switching at 5V DC without requiring firmware or high-energy batteries.',
    section: '03 — Electronics for Robotics',
    prerequisites: ["Ohm's Law & breadboard continuity (Project #1)"],
    learningObjectives: [
      'Wire a tactile pushbutton with a 10 kΩ pull-down resistor to prevent floating gate inputs',
      'Use a logic-level N-channel MOSFET (or NPN BJT) as a low-side load switch',
      'Measure gate/base threshold behavior and drain-source voltage drop (Vds) when saturated vs. off'
    ],
    buildOutline: [
      'Wire a pushbutton with a 10 kΩ pull-down resistor so the control node reads 0V when released and 5V when pressed.',
      'Connect the control node through a 220 Ω gate resistor to a logic-level N-channel MOSFET (e.g., 2N7000 for small loads or IRLZ44N/RFP30N06LE for higher currents).',
      'Place a status LED + current-limiting resistor (or small 5V buzzer/load with flyback diode if inductive) on the drain side.',
      'Verify clean on/off switching and measure Vgs and Vds in both states.'
    ],
    bom: [
      'Solderless breadboard, 5V regulated supply, jumper wires',
      'Tactile pushbutton switch',
      'Logic-level N-channel MOSFET (e.g., 2N7000 for <100 mA bench demo or IRLZ44N)',
      'Resistors: 220 Ω, 330 Ω, 10 kΩ',
      '5mm LED and 1N4007 / 1N5819 flyback diode (required if testing an inductive load)'
    ],
    toolsAndSoftware: [
      'Digital multimeter',
      'Falstad Circuit Simulator for schematic verification'
    ],
    deliverables: [
      'Working breadboard low-side switch circuit with pull-down resistor',
      'Short measurement log of Vgs, Vds, and load current in OFF and ON states'
    ],
    acceptanceCriteria: [
      'Load turns fully OFF (Vgs < 0.1V) when button is released—no floating-gate flicker when touching the wire',
      'MOSFET remains cool to the touch with low Vds drop when ON'
    ],
    safetyNotes: [
      'Always discharge static electricity (touch a grounded metal surface) before handling MOSFET gates.',
      'Check the MOSFET datasheet pinout (Gate-Drain-Source) before energizing; reversed pins can short the supply.'
    ],
    referenceLinks: [
      {
        title: 'How to Use a Breadboard',
        url: 'https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard',
        provider: 'SparkFun Learn'
      },
      {
        title: 'Electronic Basics (MOSFET & Transistor Episodes)',
        url: 'https://www.youtube.com/playlist?list=PLAROrg3NQn7cyu01HpOv5BWo217XWBZu0',
        provider: 'GreatScott!'
      }
    ]
  },
  {
    id: 'rh-proj-03-dc-load-power-measurement',
    number: 3,
    title: 'Voltage, Current & Power Characterization for a Small DC Load',
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because it extends basic bench measurements to real power budgets (P = VI), shunt voltage drop, and resistor wattage limits before learners size robot motor and battery rails.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Multimeter usage and Ohm’s Law (Project #1)'],
    learningObjectives: [
      'Measure simultaneous load voltage and current to compute real electrical power (Watts)',
      'Calculate power dissipation and temperature margin on resistors and small DC loads',
      'Understand voltage sag under load and why supply current ratings must exceed peak load current'
    ],
    buildOutline: [
      'Connect a small 5V–6V resistive load (e.g., 22 Ω–47 Ω 2W power resistor) or unloaded hobby DC motor to a current-limited bench supply.',
      'Measure open-circuit supply voltage, loaded supply voltage, and load current (directly with DMM or via a 1 Ω current-sense resistor).',
      'Compute P = V × I and compare against component wattage ratings (applying at least a 2× thermal derating margin).',
      'If testing a small DC motor, measure free-run current vs. brief light-load current (avoid prolonged stall).'
    ],
    bom: [
      'Current-limited 5V–6V DC power supply (or 4×AA NiMH battery pack with inline fuse)',
      'Power resistors (e.g., 47 Ω 2W, 100 Ω 1W) and 1 Ω 1W sense resistor',
      'Optional: small 6V brushed hobby DC motor (e.g., N20 or TT geared motor)'
    ],
    toolsAndSoftware: [
      'Digital multimeter (ideally two DMMs or sequential voltage/shunt measurement)',
      'Spreadsheet or notebook for power budget calculations'
    ],
    deliverables: [
      'Power measurement sheet showing V_open, V_load, I_load, computed Watts, and component power rating margin'
    ],
    acceptanceCriteria: [
      'Computed power P = V × I matches I²R within ±10% on resistive loads',
      'Selected resistors operate below 50% of their rated wattage and do not overheat'
    ],
    safetyNotes: [
      'Power resistors dissipate heat quickly—do not touch resistors while energized; calculate P = V²/R BEFORE applying power.',
      'Never stall a DC motor continuously on an unprotected supply; stall current can be 5–10× free-run current.'
    ],
    referenceLinks: [
      {
        title: 'MIT 6.002: Circuits and Electronics (Spring 2007)',
        url: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/',
        provider: 'MIT OpenCourseWare'
      },
      {
        title: 'How to Use a Multimeter',
        url: 'https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter',
        provider: 'SparkFun Learn'
      }
    ]
  },
  {
    id: 'rh-proj-04-falstad-analog-digital-sim',
    number: 4,
    title: 'Simulate Analog & Digital Robotics Circuits in Falstad',
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because browser-based interactive circuit simulation removes hardware cost and shock hazards while building intuition for RC filters, op-amps, H-bridges, and logic gates.',
    section: '03 — Electronics for Robotics',
    prerequisites: ["Ohm's Law and basic passive components (Project #1)"],
    learningObjectives: [
      'Simulate voltage dividers, RC low-pass filters, and op-amp comparators with real-time oscilloscope traces',
      'Model a 4-switch H-bridge with flyback diodes and observe shoot-through hazards safely in simulation',
      'Build a debounced digital input and basic combinational logic circuit'
    ],
    buildOutline: [
      'Open Falstad Circuit Simulator in a browser and construct a voltage divider feeding an ADC input model.',
      'Build a first-order RC low-pass filter (e.g., 1 kΩ + 100 nF) and inspect attenuation above the cutoff frequency fc = 1/(2πRC).',
      'Simulate an op-amp non-inverting amplifier and a comparator with hysteresis.',
      'Simulate an H-bridge driving an inductive motor model with 4 flyback diodes and observe inductive kickback when diodes are omitted.'
    ],
    bom: ['No physical hardware required (browser-only simulation)'],
    toolsAndSoftware: ['Falstad Circuit Simulator (https://falstad.com/circuit/)'],
    deliverables: [
      'Exported Falstad circuit text/link files for RC filter, op-amp comparator, and H-bridge simulations',
      'Brief written note explaining how flyback diodes clamp inductive voltage spikes'
    ],
    acceptanceCriteria: [
      'Simulated RC filter shows ~3 dB (−30% amplitude) attenuation at theoretical cutoff frequency fc',
      'Simulated H-bridge cleanly reverses load polarity without simultaneous high-side + low-side conduction on the same leg'
    ],
    safetyNotes: [
      'Simulation models ideal or simplified parts—always verify real voltage, current, and thermal limits on physical datasheets before building.'
    ],
    referenceLinks: [
      {
        title: 'Falstad Circuit Simulator Applet',
        url: 'https://falstad.com/circuit/',
        provider: 'Paul Falstad'
      },
      {
        title: 'MIT 6.002: Circuits and Electronics',
        url: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/',
        provider: 'MIT OpenCourseWare'
      }
    ]
  },
  {
    id: 'rh-proj-05-through-hole-soldering-continuity',
    number: 5,
    title: 'Solder a Through-Hole Protoboard Circuit & Test Continuity',
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because reliable through-hole soldering and multimeter continuity verification are foundational workshop skills required before assembling motor drivers or robot wiring harnesses.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Basic schematic reading and multimeter continuity mode (Project #1)'],
    learningObjectives: [
      'Produce clean, shiny, concave through-hole solder fillets without cold joints or solder bridges',
      'Plan neat component placement and power/ground bus routing on perfboard/protoboard',
      'Verify every net for continuity and check power-to-ground resistance before first power-up'
    ],
    buildOutline: [
      'Lay out a 5V indicator + header breakout circuit (2-pin power header, reverse-polarity diode, 330 Ω resistor, LED, and 4-pin sensor header) on plated perfboard.',
      'Solder components with lead-free (SAC305) or leaded rosin-core solder at proper iron temperature.',
      'Trim leads flush and inspect every joint under magnification for bridges or dry joints.',
      'Perform a full continuity check across intended nets and confirm no short between V+ and GND before applying 5V power.'
    ],
    bom: [
      'Double-sided plated-through-hole perfboard (e.g., 5×7 cm)',
      '2.54mm male/female pin headers, 330 Ω resistor, 5mm LED, 1N5819 Schottky diode',
      '22 AWG solid or stranded hookup wire and rosin-core solder'
    ],
    toolsAndSoftware: [
      'Temperature-controlled soldering iron with brass wool sponge and stand',
      'Flush cutters, needle-nose pliers, fume extractor, safety glasses, digital multimeter'
    ],
    deliverables: [
      'Completed, cleaned soldered protoboard circuit',
      'Pre-power-on continuity and short-circuit checklist signed off'
    ],
    acceptanceCriteria: [
      'Zero unintended continuity between V+ and GND (>10 kΩ measured cold)',
      'All intended nets measure < 0.5 Ω end-to-end and LED illuminates reliably on 5V power'
    ],
    safetyNotes: [
      'Wear safety glasses when clipping component leads—cut leads fly at high speed.',
      'Use fume extraction or work in a well-ventilated space; wash hands after soldering and never leave an unattended iron powered on.'
    ],
    referenceLinks: [
      {
        title: 'How to Solder: Through-Hole Soldering',
        url: 'https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering',
        provider: 'SparkFun Learn'
      },
      {
        title: 'Adafruit Guide to Excellent Soldering',
        url: 'https://learn.adafruit.com/adafruit-guide-excellent-soldering',
        provider: 'Adafruit Learning System'
      }
    ]
  },
  {
    id: 'rh-proj-06-mcu-gpio-adc-pwm-serial',
    number: 6,
    title: 'Arduino / ESP32 GPIO, ADC, PWM & Serial-Monitor Lab Suite',
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because it introduces the four core microcontroller peripherals (digital I/O, analog input, PWM output, and UART serial telemetry) at safe logic levels before connecting motors or sensors.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Breadboard wiring (Project #2)', 'Basic programming variables and loops'],
    learningObjectives: [
      'Configure digital GPIO inputs with internal pull-ups and software button debouncing',
      'Sample an analog potentiometer via ADC and convert raw counts to engineering units (Volts)',
      'Generate variable duty-cycle PWM output and stream timestamped CSV telemetry over UART serial'
    ],
    buildOutline: [
      'Flash a non-blocking blink sketch using millis() instead of delay() so the main loop stays responsive.',
      'Wire a potentiometer to an ADC pin (respecting 3.3V max on ESP32 or 5V on Arduino Uno) and print calibrated voltage at 20 Hz over UART.',
      'Map the potentiometer reading to PWM duty cycle controlling an LED brightness smoothly.',
      'Add a debounced pushbutton that toggles operating modes and logs mode transitions to the serial monitor.'
    ],
    bom: [
      'Arduino Uno / Nano (5V) OR ESP32 DevKit (3.3V logic — purchased separately)',
      'USB data cable, solderless breadboard, jumper wires',
      '10 kΩ linear potentiometer, tactile pushbutton, 330 Ω resistor, 5mm LED'
    ],
    toolsAndSoftware: ['Arduino IDE or PlatformIO', 'Serial Monitor / Serial Plotter'],
    deliverables: [
      'Version-controlled sketch using non-blocking timing (no busy-wait delay())',
      'Sample serial log showing timestamp, raw ADC count, voltage, PWM duty %, and button state'
    ],
    acceptanceCriteria: [
      'ADC reading tracks multimeter voltage on the wiper within ±5% across 0–100% travel',
      'Button toggle registers cleanly with zero double-triggers per press'
    ],
    safetyNotes: [
      'Never apply 5V directly to a 3.3V-only ESP32 GPIO or ADC pin—verify board logic voltage before wiring.',
      'Do not draw more than the microcontroller pin current limit (typically 12–20 mA per pin); never drive motors directly from GPIO pins.'
    ],
    referenceLinks: [
      {
        title: 'Arduino Official Documentation & Tutorials',
        url: 'https://docs.arduino.cc/learn/',
        provider: 'Arduino'
      },
      {
        title: 'Pulse Width Modulation (PWM)',
        url: 'https://learn.sparkfun.com/tutorials/pulse-width-modulation',
        provider: 'SparkFun Learn'
      }
    ]
  },
  {
    id: 'rh-proj-07-i2c-uart-sensor-readout',
    number: 7,
    title: 'Read a Temperature, Light, or Distance Sensor over I2C or UART',
    difficulty: 'Introductory',
    levelRationale:
      'Introductory because reading a single breakout sensor over I2C or UART teaches bus addressing, pull-up resistors, datasheet register verification, and basic noise filtering on safe 3.3V/5V logic.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Microcontroller GPIO & Serial Monitor (Project #6)'],
    learningObjectives: [
      'Wire an I2C (SDA/SCL) or UART (TX/RX crossover) sensor with matching logic levels',
      'Run an I2C bus scanner to confirm device address acknowledgement before reading data',
      'Validate sensor readings against a physical reference and apply a moving-average filter'
    ],
    buildOutline: [
      'Check sensor breakout datasheet for supply voltage (3.3V vs 5V), logic tolerance, and onboard I2C pull-up resistors.',
      'Wire power, ground, and SDA/SCL (or TX↔RX) to Arduino or ESP32.',
      'Run an I2C scanner sketch to verify the expected 7-bit address responds with ACK.',
      'Read raw measurements (e.g., VL53L0X ToF distance, BME280 temperature, or BH1750 light), convert to SI units, log sample rate, and test timeout handling when the sensor is disconnected.'
    ],
    bom: [
      'Arduino Uno or ESP32 DevKit',
      'One I2C or UART breakout sensor (e.g., VL53L0X Time-of-Flight distance sensor, BME280, or HC-SR04/UART ultrasonic module)',
      'Logic-level shifter (required if mixing 5V MCU with 3.3V-only sensor)',
      'Breadboard and jumper wires'
    ],
    toolsAndSoftware: ['Arduino IDE or PlatformIO / ESP-IDF', 'Serial Monitor'],
    deliverables: [
      'Firmware with I2C/UART initialization, error detection on missing device, and SI-unit serial output',
      'Calibration check comparing sensor reading against a ruler (distance) or reference thermometer'
    ],
    acceptanceCriteria: [
      'Firmware cleanly detects and reports sensor disconnect/timeout without hanging the main loop',
      'Distance/temperature readings match reference measurements within the sensor datasheet accuracy specification'
    ],
    safetyNotes: [
      'Double-check VCC and GND polarity before plugging in USB; reversed power destroys most I2C sensor ICs immediately.',
      'Verify 3.3V vs. 5V bus voltage compatibility so 5V pull-ups do not over-voltage 3.3V sensor pins.'
    ],
    referenceLinks: [
      {
        title: 'I2C Communication Tutorial',
        url: 'https://learn.sparkfun.com/tutorials/i2c',
        provider: 'SparkFun Learn'
      },
      {
        title: 'Serial Communication (UART)',
        url: 'https://learn.sparkfun.com/tutorials/serial-communication',
        provider: 'SparkFun Learn'
      }
    ]
  },

  // =========================================================================
  // INTERMEDIATE PROJECTS (#8 – #17)
  // =========================================================================
  {
    id: 'rh-proj-08-hbridge-dc-motor-driver',
    number: 8,
    title: 'Drive a Brushed DC Motor with a Properly Rated H-Bridge Driver',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because it separates logic power from high-current motor power, requires matching driver continuous/peak current ratings to motor stall current, and introduces inductive switching noise.',
    section: '03 — Electronics for Robotics',
    prerequisites: [
      'PWM & GPIO microcontroller control (Project #6)',
      'DC power & stall current concepts (Project #3)'
    ],
    learningObjectives: [
      'Size a MOSFET H-bridge driver (e.g., TB6612FNG or DRV8871) against motor nominal and stall current',
      'Separate logic (3.3V/5V) and motor power rails while establishing a clean common ground',
      'Implement forward, reverse, brake, coast, and PWM speed ramping with dead-time protection'
    ],
    buildOutline: [
      'Read motor datasheet (nominal voltage, no-load current, stall current) and select a modern MOSFET H-bridge rated above stall current (prefer TB6612FNG/DRV8871 over lossy L298N).',
      'Wire logic VCC, motor VMOT (with bulk decoupling capacitor and inline fuse), common GND, direction pins, and PWM pin.',
      'Write firmware that ramps PWM smoothly from 0% to 100%, pauses at zero before reversing direction, and supports a physical stop switch.',
      'Measure motor supply voltage sag, driver temperature, and current draw under light load.'
    ],
    bom: [
      '6V–12V brushed DC geared motor (e.g., Pololu 25D or N20 gearmotor)',
      'MOSFET H-bridge breakout (e.g., Pololu TB6612FNG or DRV8871, rated above motor stall current)',
      'Arduino or ESP32, current-limited motor power supply (6V–12V) with inline fuse, 100–470 µF electrolytic capacitor'
    ],
    toolsAndSoftware: ['Arduino IDE / PlatformIO', 'Digital multimeter (and oscilloscope if available)'],
    deliverables: [
      'Wiring diagram showing separated motor/logic power rails and star ground point',
      'Firmware with smooth PWM ramp, safe direction reversal, and bench current log'
    ],
    acceptanceCriteria: [
      'Motor smoothly accelerates, reverses without resetting the microcontroller, and stops immediately when stop input triggers',
      'H-bridge IC remains well within its datasheet thermal rating during 5 minutes of continuous operation'
    ],
    safetyNotes: [
      'Never power a DC motor from the microcontroller 5V/3.3V regulator or USB port.',
      'Secure the motor housing in a clamp before energizing and keep fingers/hair clear of spinning shafts.'
    ],
    referenceLinks: [
      {
        title: 'Pololu Brushed DC Motor Drivers & Product Guides',
        url: 'https://www.pololu.com/category/11/brushed-dc-motor-drivers',
        provider: 'Pololu'
      },
      {
        title: 'Motors and Selecting the Right One',
        url: 'https://learn.sparkfun.com/tutorials/motors-and-selecting-the-right-one',
        provider: 'SparkFun Learn'
      }
    ]
  },
  {
    id: 'rh-proj-09-quadrature-encoder-speed',
    number: 9,
    title: 'Measure Motor Position & Velocity with a Quadrature Encoder',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because accurate quadrature decoding requires hardware external interrupts (or hardware PCNT/timer encoder mode), volatile ISR variables, and atomic multi-byte reads.',
    section: '05 — Actuators and Sensors',
    prerequisites: ['H-bridge motor control (Project #8)', 'Microcontroller interrupts & timers'],
    learningObjectives: [
      'Decode 2-channel quadrature signals (A/B 90° phase offset) to determine both direction and counts',
      'Use hardware interrupts or dedicated timer/PCNT peripherals without missing ticks at full motor RPM',
      'Convert raw encoder ticks per sample period into radians/second and RPM accounting for gearbox ratio'
    ],
    buildOutline: [
      'Check encoder datasheet for CPR/PPR (counts per revolution on motor shaft vs. output shaft) and pull-up requirements.',
      'Connect channels A and B to interrupt-capable pins (or ESP32 PCNT / STM32 encoder timer).',
      'Implement an ISR that updates a volatile int32_t tick counter and read it atomically inside a fixed-period (e.g., 20 ms / 50 Hz) velocity loop.',
      'Verify direction sign (+ forward, − reverse) and validate 10 manual shaft revolutions against theoretical output-shaft counts.'
    ],
    bom: [
      'Brushed DC gearmotor with integrated magnetic or optical quadrature encoder',
      'H-bridge motor driver (from Project #8), Arduino or ESP32, motor power supply'
    ],
    toolsAndSoftware: ['Arduino IDE / PlatformIO / ESP-IDF', 'Serial Plotter for RPM graphing'],
    deliverables: [
      'Encoder driver module with atomic tick reading and RPM / rad/s velocity calculation',
      'Verification log comparing 10 physical shaft rotations against counted ticks'
    ],
    acceptanceCriteria: [
      'Manual 10-revolution test matches theoretical CPR × gear ratio within ±1% and returns to 0 after reversing 10 revolutions',
      'Zero missed-count runaway or negative overflow glitches at full rated RPM'
    ],
    safetyNotes: [
      'Mount the motor firmly before running at full speed and verify encoder pull-up voltage matches the MCU logic level (3.3V on ESP32).'
    ],
    referenceLinks: [
      {
        title: 'Build a Real Robot — Motors & Encoders',
        url: 'https://www.youtube.com/playlist?list=PLWNDWPAClRVqZITmi-J-7E9XSZd2aqqBh',
        provider: 'DroneBot Workshop'
      },
      {
        title: 'Pololu Technical Documentation',
        url: 'https://www.pololu.com/docs',
        provider: 'Pololu'
      }
    ]
  },
  {
    id: 'rh-proj-10-closed-loop-wheel-speed-pid',
    number: 10,
    title: 'Closed-Loop Wheel-Speed Control (Discrete PID)',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because it combines fixed-rate discrete timing, quadrature velocity feedback, H-bridge actuation, and PID anti-windup tuning under changing mechanical load.',
    section: '05 — Actuators and Sensors',
    prerequisites: ['H-bridge control (Project #8)', 'Quadrature encoder velocity measurement (Project #9)'],
    learningObjectives: [
      'Run a deterministic fixed-timestep (50–100 Hz) discrete PI/PID velocity controller',
      'Implement integral clamping (anti-windup) and PWM output saturation',
      'Measure step response (rise time, overshoot, steady-state error) and load disturbance rejection'
    ],
    buildOutline: [
      'Implement a fixed-dt control loop (e.g., dt = 0.02 s) that computes error = target_rad_s − measured_rad_s.',
      'Add proportional (Kp), integral (Ki with anti-windup clamping), and optional filtered derivative (Kd) terms driving the H-bridge PWM.',
      'Stream target velocity, measured velocity, and PWM command over serial to plot step responses.',
      'Apply gentle friction load to the wheel (using a safe wooden dowel or padded block, never bare fingers on high-torque wheels) and verify the controller compensates to hold target speed.'
    ],
    bom: [
      'DC gearmotor with quadrature encoder + rubber wheel',
      'MOSFET H-bridge driver, Arduino or ESP32, fused 6V–12V motor power supply'
    ],
    toolsAndSoftware: ['Arduino IDE / PlatformIO', 'Serial Plotter or Python Matplotlib for step-response plots'],
    deliverables: [
      'Discrete PID velocity controller source code with anti-windup and watchdog timeout (stops motor if setpoint stream stalls)',
      'Step-response plot showing steady-state tracking and disturbance recovery'
    ],
    acceptanceCriteria: [
      'Steady-state wheel speed tracks target within ±5% across 30%–80% rated speed range',
      'Motor stops cleanly on zero setpoint with zero audible hunting/chatter'
    ],
    safetyNotes: [
      'Always test wheel control elevated on a stand ("wheels-up") before placing a chassis on the floor.',
      'Implement a command timeout so the motor automatically sets PWM = 0 if serial commands stop arriving.'
    ],
    referenceLinks: [
      {
        title: 'Building a Mobile Robot — Motors & ros2_control',
        url: 'https://www.youtube.com/playlist?list=PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT',
        provider: 'Articulated Robotics'
      },
      {
        title: 'Pololu Dual MC33926 Motor Driver User Guide',
        url: 'https://www.pololu.com/docs/0J55',
        provider: 'Pololu'
      }
    ]
  },
  {
    id: 'rh-proj-11-imu-interfacing-calibration',
    number: 11,
    title: 'Interface & Calibrate a 6-DOF / 9-DOF IMU',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because raw IMU readings suffer from gyroscope bias drift, accelerometer vibration noise, and frame-alignment errors that require systematic static calibration and sensor fusion.',
    section: '05 — Actuators and Sensors',
    prerequisites: ['I2C/SPI sensor reading (Project #7)', 'Basic 3D coordinate axes & trigonometry'],
    learningObjectives: [
      'Configure IMU full-scale range, output data rate (ODR), and internal low-pass filter registers',
      'Estimate and subtract static gyroscope zero-rate bias and verify 1g accelerometer norm across all 6 orientations',
      'Fuse gyroscope and accelerometer measurements with a complementary filter to estimate drift-free roll and pitch'
    ],
    buildOutline: [
      'Wire a 6-DOF or 9-DOF IMU (e.g., ICM-20948, BMI088, or MPU-6050) over I2C/SPI on a rigid flat mounting plate.',
      'Capture 500 static samples on a level surface to compute mean gyro bias (bx, by, bz) and noise standard deviation.',
      'Perform a 6-face stationary gravity test (±X, ±Y, ±Z) to check accelerometer offset and scale error.',
      'Implement a complementary filter at 100 Hz combining integrated gyro rate with accelerometer tilt angle and verify against a known 45°/90° block.'
    ],
    bom: [
      'ESP32 or Arduino microcontroller',
      '6-DOF or 9-DOF IMU breakout (e.g., ICM-20948, BNO085, or MPU-6050)',
      'Rigid flat mounting block with clearly marked +X/+Y/+Z body axes'
    ],
    toolsAndSoftware: ['Arduino IDE / PlatformIO / ESP-IDF', 'Serial Plotter or Python visualization script'],
    deliverables: [
      'Calibration routine outputting gyro bias offsets and 6-face accelerometer check',
      'Real-time roll/pitch orientation stream verified against physical angle references'
    ],
    acceptanceCriteria: [
      'Stationary pitch and roll drift less than 1° over 60 seconds after calibration',
      'Tilted 90° reference test reads 90° ± 3° with correct right-hand-rule sign convention'
    ],
    safetyNotes: [
      'Mount the IMU away from high-current motor leads and unshielded inductors to reduce magnetic/EMI interference and thermal drift.'
    ],
    referenceLinks: [
      {
        title: 'I2C Tutorial',
        url: 'https://learn.sparkfun.com/tutorials/i2c',
        provider: 'SparkFun Learn'
      },
      {
        title: 'SPI Tutorial',
        url: 'https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi',
        provider: 'SparkFun Learn'
      }
    ]
  },
  {
    id: 'rh-proj-12-servo-stepper-limit-switches',
    number: 12,
    title: 'Operate Servo & Stepper Motors with Hardware Limit Switches',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because stepper drivers require precise current-limit (Vref) adjustment to prevent overheating, and homing routines require reliable normally-closed (NC) limit-switch failsafe logic.',
    section: '05 — Actuators and Sensors',
    prerequisites: ['Microcontroller GPIO/PWM (Project #6)', 'Separate motor power rail practice (Project #8)'],
    learningObjectives: [
      'Drive a hobby RC servo from a dedicated 5V–6V BEC while enforcing software min/max angle bounds',
      'Configure a step/dir stepper driver (e.g., A4988, DRV8825, or TMC2209) with proper current-limit calibration',
      'Implement a repeatable homing sequence using normally-closed (NC) mechanical limit switches'
    ],
    buildOutline: [
      'Power a hobby servo from an external 5V/2A BEC (common ground with MCU) and verify end-stop angles without mechanical binding.',
      'Wire a NEMA 17 stepper motor to a step/dir driver with a 100 µF decoupling capacitor across VMOT and set Vref according to the driver datasheet BEFORE enabling the motor.',
      'Wire two microswitches in normally-closed (NC) configuration so a broken wire triggers a safe stop.',
      'Write a homing state machine that slowly seeks the home switch, backs off, re-approaches at low speed, and zeroes position.'
    ],
    bom: [
      'Arduino or ESP32 microcontroller',
      'Standard hobby servo (e.g., MG996R or SG90) + dedicated 5V/2A DC-DC BEC',
      'NEMA 17 bipolar stepper motor + step/dir driver (e.g., A4988, DRV8825, or TMC2209) + 12V motor supply',
      'Two mechanical microswitches (wired NC)'
    ],
    toolsAndSoftware: ['Arduino IDE / PlatformIO', 'Digital multimeter (for setting stepper driver Vref)'],
    deliverables: [
      'Vref calculation and measured voltage log for the stepper driver',
      'Homing firmware with immediate stop on NC limit switch open or wire fault'
    ],
    acceptanceCriteria: [
      'Stepper homes repeatably to the same physical mark across 5 consecutive cycles without skipping steps',
      'Unplugging a limit switch immediately halts motion (fail-safe NC behavior)'
    ],
    safetyNotes: [
      'NEVER connect or disconnect stepper motor coils while driver VMOT power is ON—inductive kickback will destroy the driver IC.',
      'Stepper motors and drivers run hot; set Vref to ≤ 70–80% of rated motor phase current during initial bench tests and avoid pinch points.'
    ],
    referenceLinks: [
      {
        title: 'All About Stepper Motors',
        url: 'https://learn.adafruit.com/all-about-stepper-motors',
        provider: 'Adafruit Learning System'
      },
      {
        title: 'Adafruit Motor Selection Guide',
        url: 'https://learn.adafruit.com/adafruit-motor-selection-guide',
        provider: 'Adafruit Learning System'
      }
    ]
  },
  {
    id: 'rh-proj-13-fused-robot-power-distribution',
    number: 13,
    title: 'Design a Regulated, Fused Low-Voltage Robot Power Distribution Board',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because designing multi-rail robot power requires calculating wire ampacity, fuse sizing, reverse-polarity protection, buck converter efficiency, and safe isolation switching.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Power budget calculations (Project #3)', 'Through-hole soldering (Project #5)'],
    learningObjectives: [
      'Build a complete robot power budget separating high-current motor rails from regulated 5V/3.3V compute rails',
      'Select main and branch fuses, appropriate AWG wire gauges, keyed polarized connectors (XT60/XT30), and a main power switch',
      'Integrate a buck DC-DC converter, reverse-polarity protection, and low-voltage battery monitoring'
    ],
    buildOutline: [
      'Tabulate idle, continuous, and peak currents for every subsystem (motors, MCU, compute board, sensors).',
      'Draw a full power distribution schematic: battery input (e.g., 3S LiFePO4/LiPo or 12V NiMH) → main fuse → main switch / e-stop relay → fused motor branch + fused 5V buck converter branch.',
      'Assemble on heavy-trace protoboard or terminal busbar using appropriately rated AWG silicone wire and polarized XT30/XT60 connectors.',
      'Test with a current-limited bench power supply FIRST before ever connecting a real battery; measure rail ripple and voltage under dummy load.'
    ],
    bom: [
      'Polarized power connector (XT60 or XT30), automotive blade fuse holders + appropriately rated fuses (e.g., 10A main, 3A logic)',
      'High-current toggle switch or relay, 5V/3A+ synchronous buck converter module',
      '14–16 AWG wire (main/motor rail), 20–22 AWG wire (logic rail), voltage divider for battery monitoring',
      'Heat-shrink tubing and insulated crimp ferrules/terminals'
    ],
    toolsAndSoftware: ['Digital multimeter', 'Wire strippers, crimping tool, soldering iron, KiCad (for schematic)'],
    deliverables: [
      'Complete power budget spreadsheet and annotated power-tree schematic',
      'Bench-tested fused power distribution assembly with documented load test results'
    ],
    acceptanceCriteria: [
      '5V regulated logic rail stays within 4.9V–5.15V while motor branch switches on/off under load',
      'No connector or wire warms noticeably under continuous rated load; polarity is physically keyed against reverse insertion'
    ],
    safetyNotes: [
      'Place the main fuse as close as physically possible to the battery positive terminal so any downstream short clears immediately.',
      'Always test a new power distribution board with a current-limited bench supply before connecting a Li-ion/LiPo pack; insulate all exposed terminals with heat-shrink.'
    ],
    referenceLinks: [
      {
        title: 'Li-Ion & LiPoly Batteries Safety & Handling Guide',
        url: 'https://learn.adafruit.com/li-ion-and-lipoly-batteries',
        provider: 'Adafruit Learning System'
      },
      {
        title: 'Build a Real Robot — Episode 6: Power Distribution',
        url: 'https://www.youtube.com/playlist?list=PLWNDWPAClRVqZITmi-J-7E9XSZd2aqqBh',
        provider: 'DroneBot Workshop'
      }
    ]
  },
  {
    id: 'rh-proj-14-kicad-pcb-design-assembly',
    number: 14,
    title: 'Design a Custom 2-Layer Robot Sensor/Power PCB in KiCad',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because translating a breadboard circuit into a manufacturable PCB requires schematic ERC, footprint verification, trace-width ampacity math, ground-plane layout, and DRC sign-off.',
    section: '03 — Electronics for Robotics',
    prerequisites: ['Soldering & continuity testing (Project #5)', 'Microcontroller/sensor circuit experience (Project #7)'],
    learningObjectives: [
      'Create a clean multi-net schematic in KiCad with verified symbols, power flags, and zero ERC errors',
      'Assign and verify 1:1 physical footprints, mounting holes, and polarized connectors',
      'Route a 2-layer PCB with continuous ground pour, appropriate power trace widths, clear silkscreen labels, and zero DRC violations'
    ],
    buildOutline: [
      'Design a practical 2-layer robotics board (e.g., ESP32/Arduino motor+IMU carrier shield or fused sensor breakout hub).',
      'Run Electrical Rules Check (ERC) and resolve all warnings; assign footprints and inspect 3D view for mechanical clearance.',
      'Place connectors logically around the perimeter, route power traces wide enough for target current, add a solid bottom GND pour, and run Design Rules Check (DRC).',
      'Export Gerbers, drill files, interactive BOM, and PDF assembly drawing; print at 1:1 scale on paper to physically test component footprints before fabrication.'
    ],
    bom: [
      'Fabricated 2-layer PCB (optional if ordering externally) + BOM components (headers, decoupling caps, LED, fuse holder, connectors)'
    ],
    toolsAndSoftware: ['KiCad (free, open-source GPLv3)', 'Gerber viewer (built into KiCad)'],
    deliverables: [
      'Complete KiCad project repository (schematic, PCB, Gerber/drill zip, BOM CSV, and assembly notes)',
      'Clean ERC and DRC reports (zero errors)'
    ],
    acceptanceCriteria: [
      'Zero ERC and zero DRC errors against fab house minimum trace/clearance rules',
      '1:1 paper printout check confirms all headers, mounting holes, and polarized connectors match physical parts'
    ],
    safetyNotes: [
      'Keep power and logic traces clearly labeled on silkscreen (+V, GND, voltage rating) to prevent reversed hookups during bench assembly.',
      'Maintain generous creepage/clearance margins and stay strictly at extra-low DC voltage (≤ 24V DC) for beginner/intermediate PCBs.'
    ],
    referenceLinks: [
      {
        title: 'An Intro to KiCad (10-Part Playlist)',
        url: 'https://www.youtube.com/playlist?list=PL3bNyZYHcRSUhUXUt51W6nKvxx2ORvUQB',
        provider: 'Shawn Hymel / DigiKey'
      },
      {
        title: 'Official KiCad Documentation',
        url: 'https://docs.kicad.org/',
        provider: 'KiCad'
      }
    ]
  },
  {
    id: 'rh-proj-15-cad-3dprint-diffdrive-chassis',
    number: 15,
    title: 'Parametric CAD & 3D-Printed Two-Wheel Differential-Drive Robot Chassis',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because designing a physical robot chassis requires parametric CAD constraints, motor-mount tolerances, caster geometry, fastener clearances, and print-orientation planning for strength.',
    section: '04 — Mechanical Design and Manufacturing',
    prerequisites: ['Basic FreeCAD or Onshape sketch/extrude workflow', 'Digital caliper measurement'],
    learningObjectives: [
      'Model a parametric multi-part differential-drive chassis with motor mounts, battery bay, caster mount, and electronics deck',
      'Apply realistic 3D-printing clearances (+0.2–0.3 mm for sliding/fastener fits) and verify assembly interferences in CAD',
      'Generate engineering drawings and slice parts in PrusaSlicer with proper orientation, wall perimeters, and infill'
    ],
    buildOutline: [
      'Measure real gearmotors, wheels, caster, battery pack, and microcontroller board with calipers and record dimensions in a CAD parameter table.',
      'Model base plate, motor brackets, standoffs, and top sensor deck in FreeCAD (or Onshape) using fully constrained sketches.',
      'Assemble all parts with joints/mates to verify wheel clearance, battery center-of-gravity placement, and screwdriver access to fasteners.',
      'Export STEP/STL files, slice in PrusaSlicer (e.g., PLA/PETG, 3–4 perimeters, 20–30% gyroid infill), print a small motor-bracket fit-test coupon first, then print and assemble the chassis.'
    ],
    bom: [
      'PLA or PETG 3D-printing filament (~150–250 g)',
      'M3 machine screws, locknuts (or heat-set brass inserts), hex standoffs',
      'Two geared DC motors + wheels, one rear ball caster (for fit-check)'
    ],
    toolsAndSoftware: [
      'FreeCAD (open-source LGPL) or Onshape Free (public documents)',
      'PrusaSlicer (open-source AGPL)',
      'Digital calipers and FDM 3D printer (or local makerspace printer)'
    ],
    deliverables: [
      'Parametric CAD source files (.FCStd or STEP), 2D dimensioned assembly drawing, and PrusaSlicer project file (.3mf)',
      'Physically assembled chassis with motors, wheels, and caster mounted without rubbing'
    ],
    acceptanceCriteria: [
      'All sketches are fully constrained; updating wheel diameter or motor spacing rebuilds cleanly without broken geometry',
      'Wheels spin freely with ≥ 2 mm chassis clearance and chassis rests flat on both drive wheels and caster'
    ],
    safetyNotes: [
      'Keep hands clear of hot 3D printer nozzles (200–250 °C) and heated beds; wear eye protection when removing rigid supports or trimming plastic.'
    ],
    referenceLinks: [
      {
        title: 'Basic Beginners FreeCAD v1 Course (57 Videos)',
        url: 'https://www.youtube.com/playlist?list=PLWuyJLVUNtc3UYXXfSglVpfWdX31F-e5S',
        provider: 'MangoJelly Solutions'
      },
      {
        title: 'Prusa Knowledge Base (3D Printing & Slicing Guides)',
        url: 'https://help.prusa3d.com/',
        provider: 'Prusa Research'
      }
    ]
  },
  {
    id: 'rh-proj-16-integrated-mobile-robot-assembly',
    number: 16,
    title: 'Assemble a Mobile Robot with Encoders, IMU & Obstacle Sensors',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because it integrates mechanical assembly, fused power distribution, closed-loop differential drive, IMU orientation, and obstacle detection into one physically functioning mobile platform.',
    section: '05 — Actuators and Sensors',
    prerequisites: [
      'Closed-loop wheel control (Project #10)',
      'IMU calibration (Project #11)',
      'Fused power distribution (Project #13)',
      'Differential-drive chassis (Project #15)'
    ],
    learningObjectives: [
      'Integrate mechanical chassis, power distribution, dual-motor closed-loop control, IMU, and forward obstacle sensors with neat wire harnessing',
      'Compute differential-drive odometry (x, y, heading θ) from wheel encoders and cross-check heading against calibrated IMU yaw rate',
      'Implement deterministic obstacle-stop reflex behavior when a front distance sensor detects an obstruction'
    ],
    buildOutline: [
      'Mount fused power board, H-bridge, MCU, calibrated IMU (aligned with +X forward, +Z up), and front ToF/ultrasonic obstacle sensor onto the chassis.',
      'Route motor power wires twisted and separated from I2C/encoder signal cables with strain relief.',
      'Validate each subsystem individually on blocks (wheels-up) before floor testing.',
      'Run a 1-meter straight-line and 90° turn odometry benchmark and verify automatic stop when an obstacle enters < 25 cm.'
    ],
    bom: [
      '3D-printed chassis (Project #15), dual DC encoder gearmotors + wheels + caster',
      'Fused power distribution + battery pack (Project #13), dual H-bridge driver, ESP32/Arduino',
      'Calibrated IMU breakout + 1–2 front distance sensors (VL53L0X or ultrasonic), zip ties / wire loom'
    ],
    toolsAndSoftware: ['Arduino IDE / PlatformIO', 'Digital multimeter, tape measure, protractor'],
    deliverables: [
      'Fully assembled, wired mobile robot with system block diagram and wiring harness table',
      '1-meter straight-line and 90°-turn odometry error report + obstacle-stop test log'
    ],
    acceptanceCriteria: [
      '1-meter commanded straight drive lands within ±5 cm longitudinal error and ±5° heading drift',
      'Robot halts smoothly within stopping distance whenever a forward obstacle appears within 25 cm'
    ],
    safetyNotes: [
      'Always include an accessible top-mounted physical power cutoff switch before running floor tests.',
      'Perform initial software tests with wheels elevated off the bench so bugs cannot launch the robot off a table.'
    ],
    referenceLinks: [
      {
        title: 'Build a Real Robot (DB1 Series)',
        url: 'https://www.youtube.com/playlist?list=PLWNDWPAClRVqZITmi-J-7E9XSZd2aqqBh',
        provider: 'DroneBot Workshop'
      },
      {
        title: 'Building a Mobile Robot with ROS 2',
        url: 'https://www.youtube.com/playlist?list=PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT',
        provider: 'Articulated Robotics'
      }
    ]
  },
  {
    id: 'rh-proj-17-gripper-mechanism-load-test',
    number: 17,
    title: 'Design a Parallel Gripper or Small Actuator Mechanism & Load-Test It',
    difficulty: 'Intermediate',
    levelRationale:
      'Intermediate because designing a functional linkage or gear-driven gripper requires free-body force analysis, torque-to-grip-force sizing, backlash awareness, and quantitative payload testing.',
    section: '04 — Mechanical Design and Manufacturing',
    prerequisites: [
      'Engineering Statics free-body diagrams',
      'Parametric CAD & 3D printing (Project #15)',
      'Servo/stepper control (Project #12)'
    ],
    learningObjectives: [
      'Design a 4-bar parallel-jaw or rack-and-pinion robotic gripper with calculated mechanical advantage and jaw travel',
      'Estimate required actuator torque from target object mass, friction coefficient (μ), and safety factor (≥ 2.0)',
      'Instrument and load-test actual grip force, deflection, backlash, and motor current draw'
    ],
    buildOutline: [
      'Perform hand calculations for target payload (e.g., 200 g object, friction μ ≈ 0.5, factor of safety 2.5) to select servo torque and linkage/gear ratio.',
      'Model the gripper in FreeCAD/Onshape with proper pin clearances, bushings/bearings, and compliant rubber/silicone finger pads.',
      '3D-print, assemble with shoulder bolts or M3 hardware + locknuts, and wire servo power through a current-monitored 5V/6V BEC.',
      'Run repeatable lift-and-hold tests at 50%, 100%, and 125% target payload while measuring servo current and jaw deflection.'
    ],
    bom: [
      '3D-printed gripper body, links/gears, and jaws (PLA/PETG)',
      'High-torque metal-gear servo (e.g., MG996R or DS3218) + dedicated 5V–6V BEC',
      'M3 screws, nylon locknuts, washers/bushings, high-friction silicone/rubber pad strips',
      'Small kitchen scale or hanging spring scale for force measurement'
    ],
    toolsAndSoftware: ['FreeCAD or Onshape', 'PrusaSlicer', 'Digital calipers, multimeter'],
    deliverables: [
      'Force/torque calculation sheet, parametric CAD assembly, and load-test report comparing predicted vs. measured grip force'
    ],
    acceptanceCriteria: [
      'Mechanism opens and closes smoothly across full stroke without binding or stalling the servo',
      'Holds rated payload for 60 seconds without slipping and with servo current below continuous rating'
    ],
    safetyNotes: [
      'Keep fingers out of gear meshes and closing jaws while energized—even hobby metal-gear servos can pinch severely.',
      'Do not command servo positions beyond mechanical hard stops; stalled servos overheat rapidly and can draw >2A.'
    ],
    referenceLinks: [
      {
        title: 'MIT 2.007: Design and Manufacturing I',
        url: 'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/',
        provider: 'MIT OpenCourseWare'
      },
      {
        title: 'Online Statics Course (94 Videos)',
        url: 'https://www.youtube.com/playlist?list=PLRqDfxcafc23LXGoItpkYMKtUdHaQwSDC',
        provider: 'Prof. Jeff Hanson'
      }
    ]
  },

  // =========================================================================
  // ADVANCED PROJECTS (#18 – #25)
  // =========================================================================
  {
    id: 'rh-proj-18-bldc-foc-motor-control',
    number: 18,
    title: 'Closed-Loop BLDC Motor Control with Field-Oriented Control (SimpleFOC / ODrive)',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because 3-phase BLDC Field-Oriented Control requires Clarke/Park coordinate transforms, high-resolution magnetic/optical angle feedback, phase-current/voltage limits, and careful bench safety.',
    section: '05 — Actuators and Sensors',
    prerequisites: [
      'Closed-loop PID control (Project #10)',
      'SPI/I2C sensor interfacing (Project #7)',
      'Fused power & thermal management (Project #13)'
    ],
    learningObjectives: [
      'Understand 3-phase sinusoidal commutation, Clarke/Park transforms, and torque-producing q-axis current control',
      'Align a magnetic angle sensor (e.g., AS5048A/AS5600) with motor electrical zero and pole-pair count',
      'Tune torque, velocity, and position loops safely under strict voltage and current limits'
    ],
    buildOutline: [
      'Start with a low-voltage, high-resistance gimbal BLDC motor (e.g., 12V, >5 Ω phase resistance) on a SimpleFOC Shield + ESP32/STM32, OR an ODrive setup with a strictly current-limited bench supply.',
      'Verify magnetic encoder reading independently before enabling 3-phase driver outputs.',
      'Run open-loop low-voltage spin test (strictly clamped voltage limit per SimpleFOC docs), verify pole-pair count, and run sensor-alignment calibration.',
      'Close velocity and position loops, test smooth zero-speed holding torque, and log electrical angle, target angle, and phase voltage/current.'
    ],
    bom: [
      'Low-voltage gimbal BLDC motor (recommended for safe learning) + magnetic angle sensor (AS5048A/AS5600) + diametric magnet',
      'SimpleFOC Shield / B-G431B-ESC1 OR ODrive controller board',
      'Current-limited 12V bench power supply with inline fuse and accessible kill switch'
    ],
    toolsAndSoftware: [
      'SimpleFOC library (Arduino-FOC, MIT license) or ODrive firmware/odrivetool',
      'PlatformIO / Arduino IDE, serial telemetry plotter'
    ],
    deliverables: [
      'Motor + sensor calibration config with documented voltage_limit and current_limit safety caps',
      'Position and velocity step-response plots demonstrating smooth low-speed FOC torque control'
    ],
    acceptanceCriteria: [
      'Motor rotates smoothly down to < 1 rad/s without cogging jerk and tracks position commands within ±2°',
      'Driver and motor stay below 60 °C under continuous test with hard software voltage/current clamps active'
    ],
    safetyNotes: [
      'Low-resistance drone/hub BLDC motors can draw 20–60A instantly—begin with a high-resistance gimbal motor and a current-limited bench PSU (never an unprotected high-C LiPo).',
      'Mount the motor rigidly with zero loose propellers/arms attached during initial FOC alignment; unexpected full-speed spin can occur if encoder direction is inverted.'
    ],
    referenceLinks: [
      {
        title: 'SimpleFOC Documentation & FOC Theory',
        url: 'https://docs.simplefoc.com/foc_theory',
        provider: 'SimpleFOC'
      },
      {
        title: 'ODrive Official Documentation',
        url: 'https://docs.odriverobotics.com/',
        provider: 'ODrive Robotics'
      }
    ]
  },
  {
    id: 'rh-proj-19-can-multinode-embedded-robot',
    number: 19,
    title: 'CAN-Connected Multi-Node Embedded Robot Bus',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because distributed CAN robotics requires differential bus physics (120 Ω termination), message ID arbitration, structured binary packing, bus-off error recovery, and heartbeat watchdogs.',
    section: '17 — Embedded and Real-Time Systems',
    prerequisites: [
      'ESP32/STM32 embedded C firmware (Project #6)',
      'Motor/sensor node experience (Projects #9–#11)'
    ],
    learningObjectives: [
      'Wire a properly terminated 2-wire differential CAN 2.0B bus (twisted pair + 120 Ω resistors at both physical ends)',
      'Design a deterministic CAN frame ID & payload schema for motor setpoints, encoder/IMU feedback, and safety heartbeats',
      'Implement bus-off recovery and node heartbeat timeouts that put actuators into a safe stop state on link loss'
    ],
    buildOutline: [
      'Connect at least two ESP32 nodes (using built-in TWAI controller + external 3.3V CAN transceivers like SN65HVD230 or TJA1051T/3) over twisted-pair wire with 120 Ω termination resistors at each bus end.',
      'Define a documented CAN protocol table: Priority 0x010 E-Stop/Fault, 0x100 Velocity Command, 0x200 Encoder Feedback, 0x300 Heartbeat.',
      'Implement transmit/receive tasks with acceptance filters and error-counter monitoring via ESP-IDF TWAI driver.',
      'Fault-test by unplugging the CAN cable mid-run and verifying the motor node enters safe-zero output within 200 ms and recovers cleanly on reconnect.'
    ],
    bom: [
      '2–3 ESP32 DevKits (with native TWAI/CAN peripheral)',
      '2–3 3.3V CAN transceivers (e.g., SN65HVD230 or TJA1051T/3)',
      'Twisted-pair bus wire, two 120 Ω 1/4W termination resistors',
      'Optional: USB-to-CAN adapter (e.g., CANable) for Linux SocketCAN inspection'
    ],
    toolsAndSoftware: ['ESP-IDF (TWAI driver) or Zephyr CAN API', 'Optional: Linux can-utils (candump/cansend)'],
    deliverables: [
      'Documented CAN message ID & byte-layout specification (Markdown or DBC)',
      'Multi-node firmware with heartbeat watchdog and fault-injection test log'
    ],
    acceptanceCriteria: [
      'Sustained 100 Hz command + feedback exchange at 500 kbps with zero dropped frames or bus-off faults under normal load',
      'Disconnecting CAN_H/CAN_L forces actuator node to zero output within 200 ms and logs the fault'
    ],
    safetyNotes: [
      'Verify bus impedance measures ~60 Ω (two 120 Ω resistors in parallel) with power OFF before testing.',
      'Keep CAN common-mode ground reference connected between nodes to prevent transceiver latch-up.'
    ],
    referenceLinks: [
      {
        title: 'ESP-IDF TWAI (CAN 2.0) Driver Documentation',
        url: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/twai.html',
        provider: 'Espressif Systems'
      },
      {
        title: 'Zephyr RTOS Official Documentation',
        url: 'https://docs.zephyrproject.org/latest/',
        provider: 'Zephyr Project'
      }
    ]
  },
  {
    id: 'rh-proj-20-rtos-firmware-architecture',
    number: 20,
    title: 'FreeRTOS or Zephyr Multi-Task Firmware with Queues, Watchdogs & Telemetry',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because designing deterministic concurrent firmware requires task priority assignment, thread-safe queues/mutexes, stack high-water-mark auditing, and hardware watchdog supervision.',
    section: '17 — Embedded and Real-Time Systems',
    prerequisites: [
      'Embedded C pointers/volatile/interrupts',
      'Sensor & motor control loops (Projects #10–#11)'
    ],
    learningObjectives: [
      'Partition robot firmware into prioritized periodic tasks (high-priority control, medium-priority sensor I/O, low-priority telemetry)',
      'Exchange data safely via lock-free/bounded queues and prevent priority inversion when sharing I2C/SPI buses',
      'Monitor stack usage, loop execution jitter, and supervise task liveness with a hardware Task Watchdog Timer'
    ],
    buildOutline: [
      'Architect 4 tasks in FreeRTOS (ESP-IDF) or Zephyr: ControlTask (100 Hz, high priority), SensorTask (100 Hz), CommsTask (20 Hz), and TelemetryTask (5 Hz, low priority).',
      'Pass sensor structs and command setpoints exclusively through typed queues (zero unprotected shared globals); protect shared bus peripherals with priority-inheritance mutexes.',
      'Enable the hardware watchdog so every critical task must check in periodically; inject a simulated infinite loop to prove the watchdog triggers a safe reset.',
      'Measure and log task stack high-water marks and ControlTask period jitter over 10 minutes.'
    ],
    bom: ['ESP32 DevKit (FreeRTOS via ESP-IDF) OR STM32/nRF52 board (Zephyr RTOS)', 'IMU or encoder test peripheral'],
    toolsAndSoftware: ['ESP-IDF (FreeRTOS) or Zephyr SDK + West + CMake + GDB/OpenOCD'],
    deliverables: [
      'Task architecture diagram (priorities, periods, stack sizes, queues, mutexes)',
      'Firmware repository + 10-minute timing jitter, stack headroom, and watchdog recovery report'
    ],
    acceptanceCriteria: [
      'ControlTask meets its 10 ms deadline with bounded jitter and zero missed deadlines during heavy telemetry logging',
      'All tasks maintain ≥ 30% unused stack headroom; simulated task hang triggers hardware watchdog recovery into safe state'
    ],
    safetyNotes: [
      'Verify that on a watchdog reset, all motor-driver enable/PWM pins default to hardware pull-down (OFF) so motors never twitch during reboot.'
    ],
    referenceLinks: [
      {
        title: 'Introduction to RTOS (FreeRTOS 12-Part Course)',
        url: 'https://www.youtube.com/playlist?list=PLEBQazB0HUyQ4hAPU1cJED6t3DU0h34bz',
        provider: 'Shawn Hymel / DigiKey'
      },
      {
        title: 'Introduction to Zephyr RTOS (12-Part Course)',
        url: 'https://www.youtube.com/playlist?list=PLEBQazB0HUyTmK2zdwhaf8bLwuEaDH-52',
        provider: 'Shawn Hymel / DigiKey'
      }
    ]
  },
  {
    id: 'rh-proj-21-mcu-ros2-microros-integration',
    number: 21,
    title: 'Integrate a Microcontroller with ROS 2 via micro-ROS or ros2_control',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because bridging real-time bare-metal/RTOS microcontrollers with Linux ROS 2 computers requires deterministic serial/Ethernet framing, ros2_control HardwareInterface plugins, and QoS/timeout handling.',
    section: '17 — Embedded and Real-Time Systems',
    prerequisites: [
      'RTOS or structured embedded C firmware (Project #20)',
      'Closed-loop wheel control (Project #10)',
      'Linux CLI & ROS 2 Jazzy fundamentals'
    ],
    learningObjectives: [
      'Establish a bidirectional bridge between an ESP32/STM32 microcontroller and ROS 2 Jazzy (via micro-ROS or a custom ros2_control SystemInterface)',
      'Publish wheel encoder joint states / odometry at ≥ 50 Hz and subscribe to /cmd_vel Twist commands',
      'Configure dead-man command timeouts and inspect live latency with ROS 2 CLI tools'
    ],
    buildOutline: [
      'Option A (micro-ROS): Flash micro_ros_arduino or ESP-IDF micro-ROS agent client onto ESP32 and run the micro-ROS agent on Ubuntu/Raspberry Pi/Jetson.',
      'Option B (ros2_control): Implement a C++ SystemInterface plugin communicating over framed UART/USB with checksums to your wheel-control MCU.',
      'Configure diff_drive_controller and joint_state_broadcaster in ROS 2 Jazzy and drive the robot via teleop_twist_keyboard.',
      'Test unplugging the USB cable mid-drive to verify the microcontroller halts motors within 250 ms.'
    ],
    bom: [
      'ESP32 or Arduino microcontroller connected to dual encoder motors (from Project #16)',
      'Linux host computer, Raspberry Pi 4/5, or NVIDIA Jetson running Ubuntu + ROS 2 Jazzy'
    ],
    toolsAndSoftware: [
      'ROS 2 Jazzy, ros2_control, micro-ROS (micro_ros_arduino / micro-ROS agent)',
      'Git, CMake, colcon'
    ],
    deliverables: [
      'ROS 2 package + MCU firmware repository with launch file and URDF/ros2_control YAML configuration',
      'Recorded ros2 topic hz / latency log and communication-loss safety verification'
    ],
    acceptanceCriteria: [
      'Joint states publish steadily at ≥ 50 Hz and teleop Twist commands produce accurate differential wheel velocities',
      'Killing the ROS 2 node or unplugging USB stops all wheels within 250 ms'
    ],
    safetyNotes: [
      'Run initial teleop tests with wheels elevated; never rely on ROS 2 over Wi-Fi as the sole mechanism to stop a moving robot.'
    ],
    referenceLinks: [
      {
        title: 'ros2_control Jazzy Documentation',
        url: 'https://control.ros.org/jazzy/index.html',
        provider: 'ROS Controls'
      },
      {
        title: 'micro-ROS Official Portal',
        url: 'https://micro-ros.github.io/',
        provider: 'micro-ROS'
      }
    ]
  },
  {
    id: 'rh-proj-22-camera-lidar-robot-computer',
    number: 22,
    title: 'Integrate RGB/Depth Camera or 2D LiDAR with a Robot Compute Board',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because real perception hardware integration requires camera intrinsic calibration, URDF/TF2 sensor-to-base transforms, USB/power bandwidth budgeting, and Jetson/Linux driver setup.',
    section: '05 — Actuators and Sensors',
    prerequisites: [
      'Linux & ROS 2 hardware integration (Project #21)',
      'Basic 3D coordinate frames & transforms'
    ],
    learningObjectives: [
      'Mount and power a USB/CSI camera, depth camera (e.g., RealSense), or 2D LiDAR cleanly on a robot compute board (Raspberry Pi or NVIDIA Jetson)',
      'Calibrate camera intrinsics (focal length, principal point, lens distortion) using a printed checkerboard and OpenCV/ROS 2',
      'Define exact static TF2 transforms (base_link → sensor_frame) and verify synchronized visualization in RViz2'
    ],
    buildOutline: [
      'Budget USB 3.0 bandwidth and 5V peak current for the camera/LiDAR so the compute board never browns out.',
      'Install vendor/ROS 2 driver (e.g., librealsense or standard v4l2_camera / rplidar_ros) and verify native frame rate and exposure settings.',
      'Capture 20+ checkerboard views and run OpenCV camera calibration to save camera_info YAML with low reprojection error (< 0.5 px).',
      'Add the sensor link and physical offset measurements to your robot URDF, launch robot_state_publisher, and verify point cloud / laser scan alignment in RViz2 against real tape-measured distances.'
    ],
    bom: [
      'Robot compute board (Raspberry Pi 4/5 or NVIDIA Jetson Orin Nano — purchased separately) with regulated power supply',
      'One perception sensor: USB/CSI RGB camera, Intel RealSense depth camera, or 2D spinning LiDAR (e.g., RPLIDAR)',
      'Printed flat calibration checkerboard mounted on rigid backing'
    ],
    toolsAndSoftware: [
      'ROS 2 Jazzy + RViz2, OpenCV camera calibration tools, librealsense SDK (if using depth camera)',
      'NVIDIA JetPack / Jetson AI Lab software (if using Jetson)'
    ],
    deliverables: [
      'Calibrated camera_info YAML file with documented RMS reprojection error',
      'Updated URDF/TF2 launch package and RViz2 verification screenshot comparing measured vs. sensed obstacle distances'
    ],
    acceptanceCriteria: [
      'Camera calibration achieves < 0.5 pixel RMS reprojection error; LiDAR/depth distances match physical tape-measure target at 1.0 m and 2.0 m within sensor spec',
      'Zero USB disconnect or undervoltage throttling warnings during 15 minutes of continuous streaming'
    ],
    safetyNotes: [
      'Verify LiDAR laser safety class (Class 1 eye-safe for standard indoor 2D LiDARs) and never bypass enclosures or stare into optical emitters.',
      'Provide adequate airflow/heatsink cooling on Jetson/Raspberry Pi boards running continuous vision workloads.'
    ],
    referenceLinks: [
      {
        title: 'Building a Mobile Robot — Adding LiDAR, Cameras & Depth Cameras in ROS 2',
        url: 'https://www.youtube.com/playlist?list=PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT',
        provider: 'Articulated Robotics'
      },
      {
        title: 'RealSense SDK (librealsense) GitHub Repository',
        url: 'https://github.com/realsenseai/librealsense',
        provider: 'RealSense'
      }
    ]
  },
  {
    id: 'rh-proj-23-multiaxis-arm-torque-sizing',
    number: 23,
    title: 'Design & Build a Multi-Axis Robotic Arm with Documented Torque & Load Calculations',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because multi-DOF manipulators compound static gravity torque, link inertia, joint backlash, bearing loads, and structural deflection across chained joints.',
    section: '04 — Mechanical Design and Manufacturing',
    prerequisites: [
      'Statics & Mechanics of Materials (stress/deflection/factor of safety)',
      'CAD, 3D printing & gripper mechanism design (Projects #15, #17)',
      'Closed-loop actuator control (Projects #10 or #12)'
    ],
    learningObjectives: [
      'Compute worst-case static + dynamic joint torques at full horizontal extension including link masses and payload',
      'Select gearboxes/actuators, bearings (radial + axial thrust), and link cross-sections with documented safety factors',
      'Fabricate, assemble, wire with flexible cable routing, and validate workspace repeatability and deflection under rated load'
    ],
    buildOutline: [
      'Define requirements: e.g., 3–4 DOF desktop manipulator, 250 mm reach, 150–250 g payload, low-voltage ≤ 12V operation.',
      'Build a joint-by-joint torque spreadsheet: τ_i = Σ(m_j · g · r_j) + I_i · α_max, applying a ≥ 2.0× torque safety factor and gearbox efficiency correction.',
      'Model links with ribbed/box sections in FreeCAD/Onshape, include ball bearings at high-load joints, and verify cable bend radii across full joint limits.',
      'Assemble, calibrate joint zero offsets and soft/hard end-stops, and test repeatability across 10 pick-and-place cycles at full rated payload.'
    ],
    bom: [
      '3D-printed structural links (PETG/PLA+) and rigid base plate',
      'Sized smart serial servos, geared steppers, or high-torque servos per torque sheet + regulated fused power supply',
      '608 / 6804 ball bearings, M3/M4 hardware + locknuts, braided cable sleeve, microcontroller'
    ],
    toolsAndSoftware: [
      'FreeCAD or Onshape, PrusaSlicer',
      'Spreadsheet or Python script for torque/deflection math',
      'ROS 2 URDF viewer (optional) to verify joint axes'
    ],
    deliverables: [
      'Complete torque & beam-deflection calculation workbook',
      'Parametric CAD assembly, BOM, wiring/cable-routing diagram, and measured repeatability/deflection test sheet'
    ],
    acceptanceCriteria: [
      'Arm smoothly lifts and holds rated payload at full horizontal extension without actuator stall, gear slip, or > 5 mm tip sag',
      'Hardware end-stops and software joint limits prevent self-collision and wire wind-up'
    ],
    safetyNotes: [
      'Clamp or bolt the arm base securely to the workbench so full-extension motion cannot tip the mechanism.',
      'Keep hands clear of joint pinch points and provide a physical power cutoff switch within immediate reach.'
    ],
    referenceLinks: [
      {
        title: 'MIT 2.72: Elements of Mechanical Design',
        url: 'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/',
        provider: 'MIT OpenCourseWare'
      },
      {
        title: 'Online Mechanics of Materials (Solids) Course (84 Videos)',
        url: 'https://www.youtube.com/playlist?list=PLRqDfxcafc21wlI3E56IkDmRJ-33apMjv',
        provider: 'Prof. Jeff Hanson'
      }
    ]
  },
  {
    id: 'rh-proj-24-sil-gazebo-hil-test-bench',
    number: 24,
    title: 'Software-in-the-Loop (SIL) Simulation & Hardware-in-the-Loop (HIL) Test Bench',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because repeatable validation requires host-compiled unit tests for embedded C logic, physics-based Gazebo SIL simulation, and an automated physical HIL bench executing real firmware under fault injection.',
    section: '18 — Robotics Safety, Testing, and Validation',
    prerequisites: [
      'Embedded C & RTOS firmware (Project #20)',
      'ROS 2 / ros2_control integration (Project #21)'
    ],
    learningObjectives: [
      'Write automated host-side unit tests for embedded control/parsing logic using Unity C or CppUTest',
      'Build a Gazebo Harmonic SIL test running the same ROS 2 controller/navigation stack against a URDF robot model',
      'Build a physical benchtop HIL rig where an automated test script injects commands and simulated sensor faults into the real microcontroller and verifies pass/fail tolerances'
    ],
    buildOutline: [
      'Decouple hardware-independent firmware logic (PID math, packet CRC parser, state machine) from HAL drivers and cover it with ≥ 15 Unity or CppUTest unit tests in CI.',
      'Launch your robot URDF in Gazebo Harmonic with gz-sim + ros2_control to run automated SIL trajectory and obstacle-stop regression scenarios.',
      'Build a benchtop HIL test harness (MCU + real motor/encoder or loopback test board + test host script) that steps through normal operation, out-of-range commands, and forced communication timeout.',
      'Generate an automated timestamped pass/fail test report documenting coverage and clearly noting what physical tests still cannot be replaced by SIL/HIL.'
    ],
    bom: [
      'Target robot microcontroller (ESP32/STM32) + motor/sensor bench rig (wheels elevated or loopback load)',
      'Linux development host running Gazebo Harmonic + ROS 2 Jazzy + Python pytest / Unity / CppUTest'
    ],
    toolsAndSoftware: [
      'Unity C test framework or CppUTest',
      'Gazebo Sim (Harmonic) + ROS 2 Jazzy',
      'GCC, CMake, Git'
    ],
    deliverables: [
      'Automated unit test suite (Unity/CppUTest), Gazebo SIL launch/test scripts, and benchtop HIL test runner',
      'Pass/fail validation report comparing SIL behavior vs. real HIL hardware measurements'
    ],
    acceptanceCriteria: [
      'All unit tests pass deterministically on host with zero warnings; Gazebo SIL and HIL scripts automatically assert pass/fail thresholds',
      'HIL rig catches an intentionally injected firmware bug (e.g., inverted encoder sign or disabled watchdog)'
    ],
    safetyNotes: [
      'SIL and HIL testing dramatically reduce software regressions, but they NEVER substitute for physical risk assessment or supervised real-world hardware safety validation.'
    ],
    referenceLinks: [
      {
        title: 'Gazebo Harmonic Getting Started Documentation',
        url: 'https://gazebosim.org/docs/harmonic/getstarted/',
        provider: 'Open Robotics'
      },
      {
        title: 'Unity C Unit Testing Framework',
        url: 'https://github.com/ThrowTheSwitch/Unity',
        provider: 'ThrowTheSwitch'
      },
      {
        title: 'CppUTest Unit Testing & Mocking Framework',
        url: 'https://github.com/cpputest/cpputest',
        provider: 'CppUTest'
      }
    ]
  },
  {
    id: 'rh-proj-25-full-safety-validation-plan',
    number: 25,
    title: 'Full Robot Safety Assessment & Hardware Validation Plan (E-Stop, Fault, Thermal & Endurance)',
    difficulty: 'Advanced',
    levelRationale:
      'Advanced because commissioning a real robot requires structured hazard analysis (FMEA), fail-safe power cutoff verification, systematic fault injection, thermal soak testing, and traceable sign-off documentation.',
    section: '18 — Robotics Safety, Testing, and Validation',
    prerequisites: [
      'Completed mobile robot or manipulator build (Project #16 or #23)',
      'SIL/HIL testing workflow (Project #24)'
    ],
    learningObjectives: [
      'Conduct a structured hazard identification and FMEA covering electrical, battery, mechanical, firmware, and human-interaction hazards',
      'Design and verify a physical hard-wired actuator power cutoff (explicitly distinguishing benchtop/hobby e-stops from certified safety-rated ISO 13849 / ISO 10218 circuits)',
      'Execute and document repeatable commissioning tests: power fault, comm loss, sensor failure, thermal soak, and endurance run'
    ],
    buildOutline: [
      'Draft a formal Risk Assessment & FMEA table covering ≥ 12 failure modes (battery short, buck failure, stuck MOSFET, encoder disconnect, IMU freeze, Wi-Fi loss, runaway velocity, pinch hazard) with severity, likelihood, and mitigations.',
      'Verify hard-wired actuator cutoff switch removes motor power independently of software and requires intentional manual reset (no automatic restart on release).',
      'Run structured bench & floor fault-injection tests: pull fuse/power, unplug encoder/IMU, kill ROS 2 host, block sensor, and verify safe-state transition every time.',
      'Run a 30-minute supervised thermal & endurance soak test recording battery voltage curve, regulator/driver/motor temperatures, and post-run fastener inspection.'
    ],
    bom: [
      'Completed robot platform (Project #16 or #23)',
      'Hard-wired latching mushroom cutoff switch rated above max system DC current + contactor/relay if needed',
      'Digital multimeter, infrared thermometer (or thermistor probes), stopwatch, fire-safe LiPo charging/storage bag'
    ],
    toolsAndSoftware: [
      'Markdown/spreadsheet FMEA & test-traceability matrix',
      'OSHA Robotics & NIOSH guidance checklists'
    ],
    deliverables: [
      'Signed-off Hazard Analysis / FMEA document and Requirements-to-Test Traceability Matrix',
      'Commissioning & Validation Report containing emergency-stop, fault-injection, thermal soak, and endurance test evidence'
    ],
    acceptanceCriteria: [
      '100% of planned fault-injection tests transition the robot to a documented safe state without unintended restart',
      'All power components remain within datasheet thermal limits over the 30-minute endurance run with zero loose fasteners or wire chafing'
    ],
    safetyNotes: [
      'Do NOT claim a hobby or lab emergency-stop circuit is safety-rated or ISO 10218 / ISO 13849 certified unless designed with certified safety relays/PLCs and formally audited.',
      'Supervise all battery charging and endurance tests continuously; keep a suitable fire-safety plan for Li-ion/LiPo batteries and clear all bystanders from the test zone.'
    ],
    referenceLinks: [
      {
        title: 'OSHA Robotics Safety Overview & Standards Guidance',
        url: 'https://www.osha.gov/robotics',
        provider: 'OSHA (U.S. Dept. of Labor)'
      },
      {
        title: 'NIOSH: Robotics in the Workplace Overview',
        url: 'https://www.cdc.gov/niosh/robotics/about/index.html',
        provider: 'CDC / NIOSH'
      },
      {
        title: 'ISO 10218-1:2025 Official Catalogue Entry (Part 1: Industrial Robots)',
        url: 'https://www.iso.org/standard/73933.html',
        provider: 'ISO'
      },
      {
        title: 'ISO 10218-2:2025 Official Catalogue Entry (Part 2: Robot Applications & Cells)',
        url: 'https://www.iso.org/standard/73934.html',
        provider: 'ISO'
      }
    ]
  }
];

export const ROBOTICS_HARDWARE_TOOLCHAIN: SoftwareToolEntry[] = [
  {
    id: 'tool-falstad',
    name: 'Falstad Circuit Simulator',
    category: 'Circuit Simulation',
    url: 'https://falstad.com/circuit/',
    accessStatus: 'Open-source',
    license: 'GPL-2.0',
    description:
      'Browser-based interactive analog and digital circuit simulator with real-time current flow animation and virtual oscilloscopes.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-kicad',
    name: 'KiCad EDA',
    category: 'PCB Design',
    url: 'https://docs.kicad.org/',
    repoUrl: 'https://github.com/KiCad/kicad-source-mirror',
    accessStatus: 'Open-source',
    license: 'GPL-3.0',
    description:
      'Production-grade open-source schematic capture, SPICE simulation, multi-layer PCB layout, 3D viewer, and Gerber export suite with no board size or layer limits.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-freecad',
    name: 'FreeCAD',
    category: 'Mechanical CAD',
    url: 'https://www.freecad.org/',
    repoUrl: 'https://github.com/FreeCAD/FreeCAD',
    accessStatus: 'Open-source',
    license: 'LGPL-2.0-or-later',
    description:
      'Full-featured local parametric 3D CAD modeler (v1.0+) with Part Design, Sketcher, Assembly, TechDraw engineering drawings, and STEP export.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-onshape',
    name: 'Onshape (Free Plan & Learning Center)',
    category: 'Mechanical CAD',
    url: 'https://learn.onshape.com/',
    accessStatus: 'Free with limitations',
    limitations:
      'Cloud-hosted free personal plan makes all CAD documents publicly viewable/copyable; requires free account registration. Use FreeCAD for private local CAD files.',
    description:
      'Browser-native parametric CAD with strong assembly mates, version control, and self-paced interactive CAD courses.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-fusion360',
    name: 'Autodesk Fusion (Personal Use Tier)',
    category: 'Mechanical CAD',
    url: 'https://www.autodesk.com/products/fusion-360/personal',
    accessStatus: 'Free with limitations',
    limitations:
      'Commercial software with a restricted non-commercial Personal Use tier (limited to 10 active editable documents, reduced export/CAM/simulation features, requires Autodesk account). Prefer FreeCAD for unrestricted open-source CAD.',
    description:
      'Integrated CAD/CAM tool sometimes used in hobby robotics; included strictly with limitations disclosed and FreeCAD provided as the primary free alternative.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-openscad',
    name: 'OpenSCAD',
    category: 'Parametric Scripted CAD',
    url: 'https://openscad.org/',
    repoUrl: 'https://github.com/openscad/openscad',
    accessStatus: 'Open-source',
    license: 'GPL-2.0-or-later',
    description:
      'Code-driven solid 3D CAD modeler ideal for programmatic brackets, enclosures, gear generators, and Git-versioned mechanical parts.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-prusaslicer',
    name: 'PrusaSlicer',
    category: '3D Printing / Slicing',
    url: 'https://www.prusa3d.com/page/prusaslicer_424/',
    repoUrl: 'https://github.com/prusa3d/PrusaSlicer',
    accessStatus: 'Open-source',
    license: 'AGPL-3.0',
    hardwareCostNote: 'Software is free and open-source; physical 3D printer and filament require separate purchase or makerspace access.',
    description:
      'Open-source G-code slicer supporting most FDM and SLA printers with fine control over wall perimeters, tolerances, supports, and strength modifiers.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-arduino-ide',
    name: 'Arduino IDE & AVR Core',
    category: 'Firmware Development',
    url: 'https://docs.arduino.cc/',
    repoUrl: 'https://github.com/arduino/ArduinoCore-avr',
    accessStatus: 'Open-source',
    license: 'AGPL-3.0 / LGPL-2.1',
    hardwareCostNote: 'IDE and core libraries are free; Arduino/compatible development boards and sensors must be purchased separately.',
    description:
      'Accessible C/C++ microcontroller IDE and library ecosystem for rapid hardware bring-up and introductory embedded labs.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-platformio',
    name: 'PlatformIO Core',
    category: 'Firmware Development',
    url: 'https://platformio.org/',
    repoUrl: 'https://github.com/platformio/platformio-core',
    accessStatus: 'Open-source',
    license: 'Apache-2.0',
    description:
      'Cross-platform embedded build system, dependency manager, and unit-test runner supporting Arduino, ESP-IDF, STM32, and Zephyr targets.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-esp-idf',
    name: 'Espressif ESP-IDF',
    category: 'Firmware Development',
    url: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/',
    repoUrl: 'https://github.com/espressif/esp-idf',
    accessStatus: 'Open-source',
    license: 'Apache-2.0',
    hardwareCostNote: 'SDK and toolchain are free; ESP32 development boards and CAN transceivers require separate hardware purchase.',
    description:
      'Official CMake-based C/C++ framework for ESP32 SoCs integrating FreeRTOS, peripheral drivers (PWM/MCPWM, PCNT, I2C, SPI, TWAI/CAN), and debugging.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-gcc-cmake',
    name: 'GNU GCC & CMake',
    category: 'Compilers & Build Systems',
    url: 'https://gcc.gnu.org/',
    repoUrl: 'https://cmake.org/',
    accessStatus: 'Open-source',
    license: 'GPL-3.0 (GCC) / BSD-3-Clause (CMake)',
    description:
      'Industry-standard open-source C/C++ cross-compilers (arm-none-eabi-gcc) and build orchestration used by ESP-IDF, Zephyr, ROS 2, and bare-metal projects.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-freertos',
    name: 'FreeRTOS Kernel',
    category: 'Real-Time Operating System',
    url: 'https://www.freertos.org/Documentation/00-Overview',
    repoUrl: 'https://github.com/FreeRTOS/FreeRTOS-Kernel',
    accessStatus: 'Open-source',
    license: 'MIT',
    description:
      'Widely deployed MIT-licensed real-time kernel providing preemptive multitasking, queues, mutexes, semaphores, software timers, and SMP support.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-zephyr',
    name: 'Zephyr RTOS',
    category: 'Real-Time Operating System',
    url: 'https://docs.zephyrproject.org/latest/',
    repoUrl: 'https://github.com/zephyrproject-rtos/zephyr',
    accessStatus: 'Open-source',
    license: 'Apache-2.0',
    description:
      'Linux Foundation real-time OS featuring Devicetree hardware descriptions, Kconfig, unified CAN/SPI/I2C/sensor driver APIs, and broad MCU support.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-ros2-microros',
    name: 'ROS 2 Jazzy, ros2_control & micro-ROS',
    category: 'Robotics Middleware',
    url: 'https://control.ros.org/jazzy/index.html',
    repoUrl: 'https://github.com/ros-controls/ros2_control',
    accessStatus: 'Open-source',
    license: 'Apache-2.0',
    description:
      'Standard open-source robotics middleware, real-time hardware interface framework (ros2_control), and microcontroller bridge (micro-ROS).',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-gazebo',
    name: 'Gazebo Sim (Harmonic)',
    category: 'Robotics Simulation',
    url: 'https://gazebosim.org/docs/harmonic/getstarted/',
    repoUrl: 'https://github.com/gazebosim/gz-sim',
    accessStatus: 'Open-source',
    license: 'Apache-2.0',
    description:
      'Open-source physics and sensor simulator used for Software-in-the-Loop (SIL) verification of URDF robots, cameras, IMUs, LiDAR, and ros2_control.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-nvidia-jetson',
    name: 'NVIDIA Jetson Developer Software & Jetson AI Lab',
    category: 'Embedded Robot Compute',
    url: 'https://developer.nvidia.com/embedded/jetson-developer-kits',
    repoUrl: 'https://www.jetson-ai-lab.com/',
    accessStatus: 'Free with limitations',
    limitations:
      'JetPack SDK, documentation, and Jetson AI Lab tutorials are free to download/read (some SDK components are proprietary NVIDIA software), but require purchasing physical Jetson developer kit hardware.',
    hardwareCostNote: 'NVIDIA Jetson Orin Nano / AGX Orin developer kits are paid hardware platforms (~$249+); software access is separate from hardware cost.',
    description:
      'Official Linux-for-Tegra, CUDA/TensorRT developer tooling, and robotics edge-AI deployment guides for high-level robot perception and autonomy.',
    verifiedAt: VERIFIED_DATE
  },
  {
    id: 'tool-git-testing',
    name: 'Git, Unity C & CppUTest',
    category: 'Version Control & Firmware Testing',
    url: 'https://git-scm.com/doc',
    repoUrl: 'https://github.com/ThrowTheSwitch/Unity',
    accessStatus: 'Open-source',
    license: 'GPL-2.0 (Git) / MIT (Unity) / BSD-3-Clause (CppUTest)',
    description:
      'Essential version control (Git/GitHub) paired with lightweight C/C++ unit testing and mocking frameworks for off-target firmware verification.',
    verifiedAt: VERIFIED_DATE
  }
];
