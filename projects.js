/* Ananth B.Tech Hub — Project Blueprints (ECE, CSE, EEE, MECH) */
(function () {
  const BRANCH_META = {
    ece: {
      title: 'ECE Project Blueprints',
      desc: 'Embedded firmware, analog signal conditioning, FPGA processors, and edge-AI hardware builds.'
    },
    cse: {
      title: 'CSE Project Blueprints',
      desc: 'Systems programming, custom memory allocators, storage engines, and Linux container internals.'
    },
    eee: {
      title: 'EEE Project Blueprints',
      desc: 'Digital power electronics, harmonic instrumentation, grid-tied inverters, and motor drives.'
    },
    mech: {
      title: 'MECH Project Blueprints',
      desc: 'Mechatronics control, automated FEA structural optimization, EV braking rigs, and robotics kinematics.'
    }
  };

  const PROJECTS = {
    ece: [
      {
        title: '8-Channel USB Logic Analyzer on RP2040',
        tier: 'Minor',
        problem: 'Benchtop logic analyzers cost thousands, leaving students blind when debugging SPI, I2C, and UART timing glitches in college labs.',
        concepts: ['RP2040 PIO State Machines', '264 KB SRAM Burst DMA', 'USB CDC Transfer / RLE', 'Protocol Decoding (SPI/I2C/UART)'],
        arch: 'Target Signals (3.3V) → ESD Input Buffer → RP2040 PIO Sampler (25 MHz) → DMA → 264 KB SRAM Burst Buffer → USB CDC Dump → PulseView / Python Decoder',
        steps: [
          'Configure RP2040 PIO state machine to sample 8 GPIO pins deterministically at a fixed clock divider.',
          'Wire DMA into RP2040 internal SRAM for deterministic 25 MHz triggered burst capture (or ≤ 1 MHz RLE-compressed continuous streaming within USB 1.1 Full-Speed limits), then transfer over USB CDC.',
          'Add 3.3V clamping diodes and series resistors on a clean perfboard/PCB front-end.',
          'Write a Python/sigrok decoder script to render live SPI/I2C/UART frames with timing cursors.'
        ]
      },
      {
        title: 'Analog ECG Front-End & Real-Time 50 Hz Notch Filter',
        tier: 'Minor',
        problem: 'Raw millivolt biopotential signals from human skin are buried under 50 Hz mains hum and DC electrode offset.',
        concepts: ['Instrumentation Amplifier (INA128)', 'Right-Leg Drive (RLD)', 'Galvanic Isolation (ADuM3160 / BLE)', 'STM32 ADC + CMSIS-DSP'],
        arch: 'Ag/AgCl Electrodes + 47 kΩ Protection → INA128 (Split-Rail, Gain 10) → Active HPF (0.5 Hz) → LPF (40 Hz) → STM32 ADC + Digital Notch → ADuM3160 USB Isolator / BLE → Plotter',
        steps: [
          'Simulate the 3-stage analog front-end in LTspice and verify CMRR > 90 dB and flat passband.',
          'Assemble the INA128 (using a split-rail/virtual-ground 9V battery supply) with 10–47 kΩ series current-limiting resistors on each electrode input, and isolate the laptop link via an ADuM3160 USB isolator or wireless BLE/Wi-Fi telemetry (never connect a live human-electrode circuit directly to a mains-plugged PC).',
          'Sample at 500 Hz via STM32 timer-triggered ADC + DMA and apply a 2nd-order IIR 50 Hz notch filter.',
          'Plot live P-QRS-T waveforms and compute beat-to-beat heart rate using Pan-Tompkins peak detection.'
        ]
      },
      {
        title: '5-Stage Pipelined 32-Bit RISC-V (RV32I) Soft-Core on FPGA',
        tier: 'Major',
        problem: 'Most ECE graduates learn computer architecture only on paper without ever resolving real pipeline data hazards or timing closure on silicon.',
        concepts: ['SystemVerilog RTL', '5-Stage Pipeline (IF/ID/EX/MEM/WB)', 'Forwarding & Hazard Unit', 'Vivado Timing & UART Bootloader'],
        arch: 'Instruction ROM → IF/ID → Register File & ALU (EX) + Forwarding Muxes → Data BRAM (MEM) → WB → Memory-Mapped UART/GPIO on Artix-7 FPGA',
        steps: [
          'Implement single-cycle RV32I datapath and control unit in SystemVerilog and pass RISC-V compliance testbenches.',
          'Insert pipeline registers (IF/ID, ID/EX, EX/MEM, MEM/WB) and build the EX/MEM forwarding and load-use stall unit.',
          'Add branch prediction (2-bit saturating counter) and memory-mapped UART TX/RX peripherals.',
          'Synthesize on an Artix-7 FPGA (Basys 3 / Arty A7), close timing at >= 50 MHz, and run C programs compiled with riscv32-unknown-elf-gcc.'
        ]
      },
      {
        title: 'Edge-AI TinyML Motor Bearing Fault Detector on ESP32-S3',
        tier: 'Major',
        problem: 'Industrial motors fail catastrophically without warning, yet cloud-based vibration monitoring adds latency, bandwidth cost, and downtime.',
        concepts: ['MEMS Accelerometer (SPI)', 'Fixed-Point FFT Spectrograms', 'INT8 Quantized CNN (TFLite Micro)', 'MQTT Anomaly Telemetry'],
        arch: 'ICM-42688P SPI IMU (4–8 kHz ODR) → Ring Buffer → 256-pt FFT Feature Extractor → INT8 TinyML Model (ESP32-S3) → Local Relay + MQTT Alert',
        steps: [
          'Log labeled vibration datasets across normal, imbalance, loose-mount, and bearing-wear motor states at 4–8 kHz ODR over SPI using an ICM-42688P.',
          'Convert time-series windows into compact spectral band-energy features and train a lightweight 1D-CNN in Keras/TensorFlow for seamless TFLite Micro export.',
          'Quantize weights to INT8 (< 80 KB RAM footprint) and deploy with TensorFlow Lite for Microcontrollers on ESP32-S3.',
          'Benchmark inference latency (< 15 ms), measure current draw, and trigger instant OLED + MQTT fault alerts.'
        ]
      }
    ],
    cse: [
      {
        title: 'Zero-Copy Multi-Threaded HTTP/1.1 Server in C++17',
        tier: 'Minor',
        problem: 'Understanding how production web servers like Nginx handle thousands of concurrent connections without spawning a thread per request.',
        concepts: ['POSIX Sockets & epoll', 'Reactor Thread Pool', 'HTTP/1.1 Keep-Alive Parser', 'sendfile() Zero-Copy I/O'],
        arch: 'TCP Listener → Non-Blocking epoll Event Loop → Lock-Free Task Queue → Worker Pool → HTTP Parser → sendfile() Kernel-to-NIC',
        steps: [
          'Build a non-blocking TCP socket listener using Linux epoll in edge-triggered mode.',
          'Write a strict finite-state-machine HTTP/1.1 request parser supporting persistent keep-alive connections and path sanitization.',
          'Dispatch static file responses using Linux sendfile() to bypass user-space buffer copies.',
          'Load-test with wrk / hey at 10k concurrent connections and profile p99 latency and CPU flamegraphs.'
        ]
      },
      {
        title: 'Custom O(1) Slab & Arena Memory Allocator with Leak Profiler',
        tier: 'Minor',
        problem: 'General-purpose malloc suffers from heap fragmentation and unpredictable latency spikes in game engines, databases, and HFT systems.',
        concepts: ['mmap / Virtual Memory Pages', 'Intrusive Free Lists & Bitmaps', 'Cache-Line Alignment (64B)', 'Guard Canaries & Leak Tracking'],
        arch: 'alloc(size) → Size-Class Router (16B–4KB) → O(1) Bitmap/Slab Pool → Aligned Block + Out-of-Band / Tail Canary → free() O(1) Bitmap Clear & Audit',
        steps: [
          'Request raw OS pages via mmap/VirtualAlloc and partition them into fixed-size 64-byte aligned slabs.',
          'Implement O(1) allocation and deallocation using bitmaps or intrusive free-lists with zero per-object heap headers.',
          'Embed XOR-hashed boundary canaries (reserved inside each 64B slot or tracked out-of-band) to catch buffer overflows and double-free bugs immediately.',
          'Benchmark throughput and fragmentation against glibc malloc across realistic multi-size allocation traces.'
        ]
      },
      {
        title: 'Log-Structured Key-Value Storage Engine (LSM-Tree + WAL)',
        tier: 'Major',
        problem: 'B-Tree databases degrade under write-heavy workloads due to random disk I/O; modern engines (RocksDB, Cassandra) solve this with LSM-Trees.',
        concepts: ['Write-Ahead Log (WAL)', 'SkipList MemTable', 'Immutable SSTables & Bloom Filters', 'Background Leveled Compaction'],
        arch: 'Client Put/Get → Append-Only WAL → In-Memory SkipList → Flush to Sorted SSTable + Bloom Filter → Background Compactor → Crash Recovery',
        steps: [
          'Build an append-only CRC32-checksummed Write-Ahead Log and an in-memory sorted MemTable (SkipList or RB-Tree).',
          'Flush full MemTables to disk as immutable SSTables with sparse index blocks and per-table Bloom filters.',
          'Implement multi-level read lookup (MemTable → L0 → L1...) with tombstone handling for deletes.',
          'Add background compaction to merge overlapping SSTables and verify crash-recovery under simulated kill -9 tests.'
        ]
      },
      {
        title: 'Mini Linux Container Runtime from Scratch (C / Go)',
        tier: 'Major',
        problem: 'Docker feels like magic to most developers, hiding the Linux kernel primitives that actually isolate processes, filesystems, and resources.',
        concepts: ['Linux Namespaces (clone / SysProcAttr)', 'cgroups v2 CPU/RAM Limits', 'pivot_root & OverlayFS', 'veth Virtual Networking'],
        arch: 'CLI Image Unpacker → OverlayFS Rootfs → clone(PID/NET/MNT/UTS) → cgroups v2 Quota → pivot_root() → Isolated Container Process',
        steps: [
          'Spawn an isolated child process with UTS, PID, and Mount namespaces (using clone() directly in C, or os/exec re-exec with syscall.SysProcAttr.Cloneflags in Go to stay safe with Go\'s multi-threaded runtime).',
          'Mount a minimal Alpine root filesystem with OverlayFS and switch root cleanly via pivot_root().',
          'Enforce strict CPU and memory limits by writing container PIDs into cgroups v2 hierarchy files.',
          'Attach a veth pair + Linux bridge with NAT rules so containers can ping each other and reach the network.'
        ]
      }
    ],
    eee: [
      {
        title: 'Closed-Loop Buck-Boost DC-DC Converter with Digital PID',
        tier: 'Minor',
        problem: 'Battery-powered embedded and EV subsystems face wide input voltage swings (6V–18V) while requiring a rock-steady regulated 12V rail.',
        concepts: ['Synchronous Buck-Boost Topology', 'MOSFET Gate Drive & Dead-Time', 'High-Frequency PWM (100 kHz)', 'Discrete PID Control Loop'],
        arch: 'Variable DC Input → Power Stage (Inductor + MOSFETs) → Voltage/Current Sense → STM32 ADC → Digital PID Controller → Complementary PWM Gate Driver',
        steps: [
          'Calculate inductor ripple current, output capacitance, and MOSFET thermal losses; verify transient response in LTspice.',
          'Design a tight-loop power PCB separating high-di/dt switching paths from analog feedback traces.',
          'Implement a 50 kHz discrete PID control loop on an STM32 using hardware timers with dead-time insertion.',
          'Measure line/load regulation, efficiency curve (20%–100% load), and step-load overshoot on a DSO.'
        ]
      },
      {
        title: 'Smart Single-Phase Power Quality & Harmonic Analyzer',
        tier: 'Minor',
        problem: 'Non-linear loads (SMPS, VFDs, LED drivers) inject 3rd/5th harmonics into campus lines, distorting power factor and overheating neutrals.',
        concepts: ['ZMPT101B / CT Galvanic Isolation', 'Simultaneous V & I Sampling', 'FFT Harmonic Spectrum & THD%', 'True RMS & Power Factor'],
        arch: 'AC Mains (Isolated PT + CT in Enclosure) → Anti-Aliasing LPF + DC Bias → STM32 Dual-ADC / ADS131M02 (6.4 kHz) → 128-pt FFT → ESP32 Local Web Dashboard',
        steps: [
          'Build enclosed, isolated PT/CT voltage and current sensing channels with 1.65V DC bias, anti-aliasing filters, and software phase-offset calibration (compensating ZMPT101B/CT phase shift at higher harmonics).',
          'Sample voltage and current simultaneously at 128 samples per 50 Hz cycle (6.4 kHz) using STM32 dual-mode ADC or an external simultaneous ADC (ADS131M02) to prevent spectral leakage and inter-channel phase skew.',
          'Compute True RMS, Active/Reactive/Apparent Power, Power Factor, and THD% up to the 15th harmonic.',
          'Validate accuracy against a calibrated clamp meter across resistive (heater) and non-linear (laptop charger) loads.'
        ]
      },
      {
        title: 'MPPT Solar Micro-Inverter with Grid-Synchronized PLL',
        tier: 'Major',
        problem: 'Partial shading causes PV arrays to lose up to 40% harvest; micro-inverters optimize per-panel power while safely synchronizing to the AC grid.',
        concepts: ['Perturb & Observe / IncCond MPPT', 'H-Bridge SPWM Inverter', 'SOGI-PLL Grid Synchronization', 'LCL Filter & Anti-Islanding'],
        arch: 'PV Panel → Boost MPPT Stage → 400V DC Link (Simulink) / 24–48V DC (Bench) → H-Bridge SPWM → LCL Filter → SOGI-PLL Phase Lock → Isolated Load',
        steps: [
          'Model the two-stage converter (Boost MPPT + H-Bridge SPWM) and SOGI-PLL synchronization in MATLAB/Simulink.',
          'Implement Incremental Conductance MPPT on a scaled-down 24V/48V hardware prototype for safe bench validation.',
          'Add bipolar/unipolar sinusoidal PWM generation locked to a low-voltage AC reference via digital PLL.',
          'Test dynamic irradiance step tracking efficiency (> 97%) and verify harmonic compliance (< 5% THD).'
        ]
      },
      {
        title: '3-Phase Field-Oriented Control (FOC) BLDC Motor Drive',
        tier: 'Major',
        problem: 'Trapezoidal 6-step commutation creates torque ripple and acoustic whine in EVs and drones; FOC delivers silent, high-efficiency torque control.',
        concepts: ['Clarke & Park Transforms', 'Space Vector PWM (SVPWM)', 'Magnetic Encoder / Shunt Sensing', 'Dual dq-Axis PI Current Loops'],
        arch: 'Low-Side Shunts + AS5048A Encoder → STM32G4 / DRV8323 (Clarke/Park → Dual PI → Inverse Park → SVPWM) → 3-Phase MOSFET Inverter → BLDC',
        steps: [
          'Configure 3-phase center-aligned complementary PWM on an STM32G4 / B-G431B-ESC1 (or DRV8323 shield) with low-side shunt ADC sampling triggered at the PWM timer midpoint when all low-side MOSFETs conduct.',
          'Implement Clarke, Park, and Inverse Park transforms in fixed-point/float32 math running at 20 kHz ISR rate.',
          'Tune the inner dq-axis current PI loops first, then wrap the outer velocity/position PID loop.',
          'Compare acoustic noise, phase current sine purity, and low-speed torque ripple against standard 6-step control.'
        ]
      }
    ],
    mech: [
      {
        title: '2-Axis Brushless Self-Stabilizing Camera Gimbal',
        tier: 'Minor',
        problem: 'Handheld payloads and UAV cameras suffer severe pitch/roll jitter from rotor vibration and rapid frame maneuvers.',
        concepts: ['MPU6050 / BNO085 IMU Fusion', 'Complementary / Kalman Filter', 'Cascaded PID Control', 'CAD Balance & Inertia Matching'],
        arch: '6-DOF IMU (500 Hz) → Complementary/Kalman Pitch-Roll Estimator → Dual PID Loop → 3-Phase FOC Gimbal Driver (L6234 / DRV8313 / SimpleFOC) → 2204/2804 Hollow-Shaft BLDC Frame',
        steps: [
          'Design a 2-axis gimbal frame in SolidWorks/Fusion 360 ensuring the payload center of gravity intersects both motor axes.',
          'Read raw gyroscope and accelerometer data over I2C and implement a drift-free complementary/Kalman attitude filter.',
          'Tune roll and pitch PID gains using step-response plots to eliminate overshoot and high-frequency buzz.',
          'Validate stabilization accuracy (< 0.5° error) under ±30° base disturbances on a test rig.'
        ]
      },
      {
        title: 'Automated FEA Truss & Cantilever Topology Optimizer',
        tier: 'Minor',
        problem: 'Manual CAD-to-FEA iteration wastes days trying to hit minimum mass while staying under yield stress and deflection limits.',
        concepts: ['Direct Stiffness Matrix (FEM)', 'SIMP Topology Optimization', 'Von Mises Failure Criterion', 'Python + NumPy / CalculiX'],
        arch: 'Load & Boundary JSON → 2D/3D Mesh Generator → Sparse Stiffness Solver (KU=F) → SIMP Min-Compliance Filter & Von Mises Check → Marching-Cubes STL Export',
        steps: [
          'Code a verified 2D/3D finite-element stiffness solver in Python (SciPy sparse) and cross-check against hand-calculated beam deflection.',
          'Implement SIMP density-based minimum-compliance (maximum-stiffness) topology optimization with a volume-fraction constraint and sensitivity/checkerboard filter.',
          'Visualize iterative material convergence and Von Mises stress heatmaps automatically.',
          'Extract the iso-surface geometry to STL via marching cubes (scikit-image), 3D-print a scale specimen, and load-test it against a solid baseline.'
        ]
      },
      {
        title: 'Closed-Loop Regenerative Braking Test Rig for EV Go-Kart',
        tier: 'Major',
        problem: 'Mechanical disc brakes waste kinetic energy as heat in stop-and-go driving, slashing range on student Formula/EV go-karts.',
        concepts: ['Flywheel Inertia Modeling', 'Bidirectional Motor Regen Braking', 'Brake Force Blending (Hydraulic + Regen)', 'Data Acquisition & Energy Recovery'],
        arch: 'Drive Motor + Guarded Steel Flywheel → Torque/RPM Sensor → Brake Pedal Blending Controller → 4-Quadrant VESC / ODrive → LiFePO4 Pack + Over-Voltage Dump Resistor',
        steps: [
          'Size a benchtop flywheel inside a mandatory steel containment shroud to match scaled vehicle kinetic energy, with software/hardware overspeed limits and computed braking torque curves.',
          'Build a brake-pedal blending controller driving a 4-quadrant VESC/ODrive that prioritizes electric regen up to battery charge-current limits, with an over-voltage braking/dump resistor protecting against BMS cutoff spikes.',
          'Instrument bus voltage, regen current, wheel RPM, and disc temperature on an SD-card telemetry logger.',
          'Run repeatable 40-to-0 km/h stop cycles and quantify exact Wh energy recovered and thermal reduction.'
        ]
      },
      {
        title: '6-DOF Inverse-Kinematics Robotic Arm with Trajectory Planner',
        tier: 'Major',
        problem: 'Point-to-point servo commands produce jerky, colliding motions; real industrial arms require smooth analytical/numerical IK and cubic splines.',
        concepts: ['Denavit-Hartenberg (DH) Kinematics', 'Damped Least-Squares IK', 'Quintic Polynomial Trajectories', 'ROS 2 / MoveIt or Python + STM32'],
        arch: 'Target Pose (x,y,z,RPY) → IK Solver (DH Model) → Collision & Joint-Limit Check → Smooth Velocity Profile → CAN/UART Bus → 6-Axis Closed-Loop Actuators',
        steps: [
          'Derive the full forward kinematics (DH table) and verify workspace reachability in a 3D Python/URDF simulator.',
          'Implement an inverse kinematics solver with joint-limit clamping and singularity damping.',
          'Generate smooth quintic-spline joint trajectories so velocity and acceleration start and end at zero.',
          'Deploy to a desktop arm and benchmark pick-and-place repeatability (target ±2–5 mm on a 3D-printed servo build, or ±1 mm using aluminum links and planetary-geared closed-loop steppers sized for shoulder/elbow torque).'
        ]
      }
    ]
  };

  function initProjects() {
    const grid = document.getElementById('projGrid');
    const tabsWrap = document.getElementById('projBranchTabs');
    if (!grid || !tabsWrap) return;

    function render(branchKey) {
      const key = PROJECTS[branchKey] ? branchKey : 'ece';
      const meta = BRANCH_META[key];
      const list = PROJECTS[key];

      document.getElementById('projBranchTitle').textContent = meta.title;
      document.getElementById('projBranchDesc').textContent = meta.desc;
      const minors = list.filter((p) => p.tier === 'Minor').length;
      const majors = list.filter((p) => p.tier === 'Major').length;
      document.getElementById('projCountMeta').textContent = `${list.length} BLUEPRINTS · ${minors} MINOR / ${majors} MAJOR`;

      tabsWrap.querySelectorAll('[data-proj-branch]').forEach((btn) => {
        const active = btn.getAttribute('data-proj-branch') === key;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      grid.innerHTML = list.map((p) => `
        <article class="proj-card">
          <div class="proj-head">
            <h3>${p.title}</h3>
            <span class="proj-badge ${p.tier.toLowerCase()}">${p.tier}</span>
          </div>
          <div class="proj-block">
            <div class="proj-block-label">01 · Problem Statement</div>
            <p>${p.problem}</p>
          </div>
          <div class="proj-block">
            <div class="proj-block-label">02 · Core Concepts Used</div>
            <div class="proj-concepts">
              ${p.concepts.map((c) => `<span class="proj-concept-tag">${c}</span>`).join('')}
            </div>
          </div>
          <div class="proj-block">
            <div class="proj-block-label">03 · System Architecture Flow</div>
            <div class="proj-arch">${p.arch}</div>
          </div>
          <div class="proj-block">
            <div class="proj-block-label">04 · 4-Step Build Roadmap</div>
            <ol class="proj-steps">
              ${p.steps.map((s) => `<li>${s}</li>`).join('')}
            </ol>
          </div>
        </article>
      `).join('');
    }

    tabsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-proj-branch]');
      if (!btn) return;
      const b = btn.getAttribute('data-proj-branch');
      history.replaceState(null, '', '#' + b);
      render(b);
    });

    const hash = (window.location.hash || '').replace('#', '').toLowerCase();
    render(PROJECTS[hash] ? hash : 'ece');
  }

  document.addEventListener('DOMContentLoaded', initProjects);
})();
