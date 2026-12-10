/* Ananth E Tech — B.Tech Engineering Roadmap (24 Verified Free Courses, Branch x Year Guide, Bookmarks & PNG Card) */
(function () {
  const STORE_KEY = 'ananth_tech_builder_roadmap_v2';

  const TRACKS = [
    { id: 'all', label: 'All Tracks' },
    { id: 'core', label: 'Core B.Tech & ECE' },
    { id: 'mech', label: 'Mechanical & Design' },
    { id: 'systems', label: 'Computation & Systems' },
    { id: 'cyber', label: 'Cybersecurity' },
    { id: 'ai', label: 'AI & Software' },
    { id: 'space', label: 'Space & Propulsion' }
  ];

  const BRANCHES = [
    { id: 'all', label: 'All Branches' },
    { id: 'CSE', label: 'CSE / IT' },
    { id: 'ECE', label: 'ECE' },
    { id: 'EEE', label: 'EEE' },
    { id: 'Mech', label: 'Mechanical' },
    { id: 'Aero', label: 'Aerospace' }
  ];

  const YEARS = ['all', '1st Year', '2nd Year', '3rd–4th Year'];
  const LEVELS = ['all', 'Beginner', 'Intermediate', 'Advanced'];
  const YEAR_ORDER = { '1st Year': 1, '2nd Year': 2, '3rd–4th Year': 3 };

  const BRANCH_YEAR_GUIDES = {
    all: {
      '1st Year': '1st Year Focus (All Branches): Build core math (Linear Algebra), C/Python programming, Linux terminal habits, and foundational engineering concepts.',
      '2nd Year': '2nd Year Focus (All Branches): Move into branch-core subjects — Circuits, C++17, Dynamics, Fluid Mechanics, CAD, AI foundations, and hands-on labs.',
      '3rd–4th Year': '3rd–4th Year Focus (All Branches): Specialize deeply — CPU/OS architecture, Cybersecurity CTFs, Deep Learning, and Rocket/Space Propulsion.'
    },
    CSE: {
      'all': 'CSE / IT Path: Start with CS50x, Python, Linux & Linear Algebra in 1st Year, level up to Modern C++17, AI & Cybersecurity in 2nd Year, then build an OS/CPU & deep learning systems in 3rd–4th Year.',
      '1st Year': 'CSE / IT · 1st Year: Master C pointers & algorithms (CS50x), Python (CS50P), Linux/Git (Missing Semester), Linear Algebra, and web/coding basics.',
      '2nd Year': 'CSE / IT · 2nd Year: Master Modern C++17/20 (LearnCpp), AI algorithms (CS50 AI), networking/security labs (TryHackMe), and backend/system roadmaps.',
      '3rd–4th Year': 'CSE / IT · 3rd–4th Year: Build a computer & OS from NAND gates (Nand to Tetris), train PyTorch models (fast.ai), and solve binary/crypto CTFs (picoCTF).'
    },
    ECE: {
      'all': 'ECE Path: Combine core circuits & math with bare-metal C/C++, Linux, embedded/hardware architecture, and AI/security skills.',
      '1st Year': 'ECE · 1st Year: Build Linear Algebra (for signals & DSP), C/Python programming (CS50x/CS50P), NPTEL core lectures, and Linux terminal skills.',
      '2nd Year': 'ECE · 2nd Year: Master Circuits & Electronics (MIT 6.002), Modern C++17 for embedded/systems (LearnCpp), AI basics, and security/networking fundamentals.',
      '3rd–4th Year': 'ECE · 3rd–4th Year: Design digital logic, ALU & CPU architecture (Nand to Tetris), apply PyTorch to signal/vision tasks (fast.ai), and harden system security.'
    },
    EEE: {
      'all': 'EEE Path: Master circuits, Linear Algebra, and NPTEL core electrical engineering alongside Python/C++ automation and hardware systems.',
      '1st Year': 'EEE · 1st Year: Nail Linear Algebra, NPTEL core lectures, C/Python scripting (CS50x/CS50P), and Linux/Git workflow fundamentals.',
      '2nd Year': 'EEE · 2nd Year: Master MIT 6.002 Circuits & Electronics, Modern C++17 (LearnCpp), AI/control fundamentals (CS50 AI), and engineering skill roadmaps.',
      '3rd–4th Year': 'EEE · 3rd–4th Year: Explore computer hardware & architecture (Nand to Tetris) and electric/plasma space propulsion systems (MIT 16.522).'
    },
    Mech: {
      'all': 'Mechanical Path: Master Statics/Solids (MIT 2.001) in 1st Year, Dynamics, Fluid Mechanics & CAD Manufacturing (MIT 2.003SC/2.06/2.007) in 2nd Year, and Thermal Propulsion in 3rd–4th Year.',
      '1st Year': 'Mechanical · 1st Year: Master Mechanics & Materials I (statics, stress-strain, beams), Linear Algebra, NPTEL core lectures, and Python (CS50P) for engineering math.',
      '2nd Year': 'Mechanical · 2nd Year: Master Engineering Dynamics & vibrations (MIT 2.003SC), Fluid Dynamics (MIT 2.06), CAD & Manufacturing (MIT 2.007), and Aerospace Design (MIT 16.00).',
      '3rd–4th Year': 'Mechanical · 3rd–4th Year: Specialize in Thermal Propulsion Systems (MIT 16.50) and Chemical Rocket Propulsion — combustion, nozzles & cooling (MIT 16.512).'
    },
    Aero: {
      'all': 'Aerospace Path: Build solid mechanics & math in 1st Year, aerodynamics, dynamics, fluids & C++/AI in 2nd Year, and full MIT rocket & space propulsion in 3rd–4th Year.',
      '1st Year': 'Aerospace · 1st Year: Build Mechanics & Materials I (MIT 2.001), Linear Algebra (MIT 18.06), NPTEL fundamentals, and Python (CS50P) for orbital/flight scripting.',
      '2nd Year': 'Aerospace · 2nd Year: Master Intro to Aerospace (MIT 16.00), Dynamics (MIT 2.003SC), Fluid Dynamics (MIT 2.06), CAD Design (MIT 2.007), C++17, and CS50 AI.',
      '3rd–4th Year': 'Aerospace · 3rd–4th Year: Master MIT 16.50 Propulsion Systems, MIT 16.512 Rocket Propulsion, MIT 16.522 Electric/Space Propulsion, and PyTorch deep learning (fast.ai).'
    }
  };

  const RESOURCES = [
    { id: 'core-1', year: '1st Year', branches: ['CSE', 'ECE', 'EEE', 'Mech', 'Aero'], track: 'core', step: 1, level: 'Beginner', title: 'NPTEL Free IIT & IISc Engineering Courses', provider: 'IITs & IISc (Govt. of India)', url: 'https://nptel.ac.in/courses', desc: 'Complete semester video lectures across ECE, EEE, Mechanical, CSE, Civil, and Aerospace for college exams and GATE.', tags: ['All Branches', 'IIT/IISc', 'GATE'] },
    { id: 'core-2', year: '1st Year', branches: ['CSE', 'ECE', 'EEE', 'Mech', 'Aero'], track: 'core', step: 2, level: 'Beginner', title: 'MIT 18.06: Linear Algebra (Prof. Gilbert Strang)', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', desc: 'Matrices, eigenvalues, and vector spaces forming the core math for AI, signal processing, robotics, and physics.', tags: ['Math', 'Matrices', 'MIT'] },
    { id: 'core-3', year: '2nd Year', branches: ['ECE', 'EEE'], track: 'core', step: 3, level: 'Intermediate', title: 'MIT 6.002: Circuits and Electronics', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/', desc: 'Lumped circuit abstraction, MOSFETs, amplifiers, and digital logic from MIT EECS fundamentals.', tags: ['ECE', 'EEE', 'Hardware'] },
    { id: 'core-4', year: '1st Year', branches: ['CSE', 'ECE', 'EEE'], track: 'core', step: 4, level: 'Beginner', title: 'freeCodeCamp Full-Stack & Coding Curriculum', provider: 'freeCodeCamp.org', url: 'https://www.freecodecamp.org/', desc: 'Interactive zero-cost coding exercises, hands-on projects, and free verified developer certifications.', tags: ['Web Dev', 'Python', 'Free Certs'] },
    { id: 'mech-1', year: '1st Year', branches: ['Mech', 'Aero'], track: 'mech', step: 5, level: 'Beginner', title: 'MIT 2.001: Mechanics & Materials I', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/', desc: 'Core solid mechanics covering statics, equilibrium, stress-strain, axial loading, torsion, and beam bending.', tags: ['Mechanical', 'Statics', 'Solid Mechanics'] },
    { id: 'mech-2', year: '2nd Year', branches: ['Mech', 'Aero'], track: 'mech', step: 6, level: 'Intermediate', title: 'MIT 2.003SC: Engineering Dynamics', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/', desc: 'Kinematics, rigid-body motion, angular momentum, Lagrange equations, and mechanical vibration analysis.', tags: ['Dynamics', 'Vibrations', 'Robotics'] },
    { id: 'mech-3', year: '2nd Year', branches: ['Mech', 'Aero'], track: 'mech', step: 7, level: 'Intermediate', title: 'MIT 2.06: Fluid Dynamics', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/2-06-fluid-dynamics-spring-2013/', desc: 'Hydrostatics, Bernoulli equation, control volume analysis, viscous pipe flow, boundary layers, and lift/drag.', tags: ['Fluids', 'Thermo-Fluids', 'MIT'] },
    { id: 'mech-4', year: '2nd Year', branches: ['Mech', 'Aero'], track: 'mech', step: 8, level: 'Beginner', title: 'MIT 2.007: Design and Manufacturing I', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/', desc: 'Hands-on mechanical design covering CAD components, 2D kinematic mechanisms, gears, belts, and fabrication.', tags: ['CAD', 'Manufacturing', 'Machine Design'] },
    { id: 'sys-1', year: '1st Year', branches: ['CSE', 'ECE', 'EEE'], track: 'systems', step: 9, level: 'Beginner', title: 'Harvard CS50x: Intro to Computer Science', provider: 'Harvard University', url: 'https://cs50.harvard.edu/x/', desc: 'Algorithmic thinking, C pointers, memory layout, data structures, SQL, and Python from first principles.', tags: ['C', 'Memory', 'Algorithms'] },
    { id: 'sys-2', year: '1st Year', branches: ['CSE', 'ECE', 'EEE'], track: 'systems', step: 10, level: 'Beginner', title: 'The Missing Semester of Your CS Education', provider: 'MIT CSAIL', url: 'https://missing.csail.mit.edu/', desc: 'Real-world Linux terminal, shell scripting, Git workflows, debugging, and profiling tools college classes skip.', tags: ['Linux', 'Git', 'Shell'] },
    { id: 'sys-3', year: '2nd Year', branches: ['CSE', 'ECE', 'EEE', 'Aero'], track: 'systems', step: 11, level: 'Intermediate', title: 'LearnCpp.com Modern C++ Guide', provider: 'LearnCpp', url: 'https://www.learncpp.com/', desc: 'Thorough free guide to modern C++17 and C++20 covering references, bitwise operations, templates, and performance.', tags: ['C++17', 'Bitwise', 'Systems'] },
    { id: 'sys-4', year: '3rd–4th Year', branches: ['CSE', 'ECE', 'EEE'], track: 'systems', step: 12, level: 'Advanced', title: 'Nand to Tetris: Build a Computer From Scratch', provider: 'Hebrew Univ. / MIT Press', url: 'https://www.nand2tetris.org/', desc: 'Design logic gates, an ALU, a CPU, an assembler, a virtual machine, and a working OS starting from NAND gates.', tags: ['CPU', 'Architecture', 'OS'] },
    { id: 'cyb-1', year: '1st Year', branches: ['CSE', 'ECE'], track: 'cyber', step: 13, level: 'Beginner', title: 'OverTheWire: Bandit Wargame', provider: 'OverTheWire', url: 'https://overthewire.org/wargames/bandit/', desc: 'Hands-on SSH Linux wargame where every level teaches real command-line, file permissions, and networking skills.', tags: ['Linux', 'SSH', 'CLI'] },
    { id: 'cyb-2', year: '2nd Year', branches: ['CSE', 'ECE'], track: 'cyber', step: 14, level: 'Beginner', title: 'TryHackMe Free Beginner Cyber Path', provider: 'TryHackMe', url: 'https://tryhackme.com/resources/blog/free_path', desc: 'Free browser-based labs covering networking fundamentals, web vulnerabilities, and Linux/Windows security.', tags: ['Networking', 'Labs', 'Defense'] },
    { id: 'cyb-3', year: '3rd–4th Year', branches: ['CSE', 'ECE'], track: 'cyber', step: 15, level: 'Intermediate', title: 'picoCTF Security Practice Academy', provider: 'Carnegie Mellon University', url: 'https://picoctf.org/', desc: 'Solve real Capture-The-Flag challenges in binary exploitation, cryptography, forensics, and reverse engineering.', tags: ['CTF', 'Binary', 'Crypto'] },
    { id: 'cyb-4', year: '3rd–4th Year', branches: ['CSE', 'ECE'], track: 'cyber', step: 16, level: 'Advanced', title: 'System, Network & AI Security Paths', provider: 'TryHackMe', url: 'https://tryhackme.com/paths', desc: 'Structured offensive and defensive tracks covering system security engineering, web exploitation, and AI security.', tags: ['Red Team', 'Systems', 'AI Security'] },
    { id: 'ai-1', year: '1st Year', branches: ['CSE', 'ECE', 'EEE', 'Mech', 'Aero'], track: 'ai', step: 17, level: 'Beginner', title: 'Harvard CS50P: Programming with Python', provider: 'Harvard University', url: 'https://cs50.harvard.edu/python/', desc: 'Project-based Python foundations covering functions, libraries, unit testing, file I/O, and object-oriented design.', tags: ['Python', 'Testing', 'OOP'] },
    { id: 'ai-2', year: '2nd Year', branches: ['CSE', 'ECE', 'EEE', 'Aero'], track: 'ai', step: 18, level: 'Intermediate', title: 'CS50 Introduction to AI with Python', provider: 'Harvard University', url: 'https://cs50.harvard.edu/ai', desc: 'Build graph search engines, reinforcement learning agents, Bayesian networks, and neural nets in Python.', tags: ['AI', 'Search', 'RL'] },
    { id: 'ai-3', year: '3rd–4th Year', branches: ['CSE', 'ECE', 'Aero'], track: 'ai', step: 19, level: 'Intermediate', title: 'Practical Deep Learning for Coders', provider: 'fast.ai', url: 'https://course.fast.ai/', desc: 'Hands-on PyTorch course focused on training and deploying real computer vision, NLP, and tabular deep learning models.', tags: ['PyTorch', 'Vision', 'NLP'] },
    { id: 'ai-4', year: '2nd Year', branches: ['CSE', 'ECE', 'EEE'], track: 'ai', step: 20, level: 'Beginner', title: 'Developer & Engineering Skill Roadmaps', provider: 'roadmap.sh', url: 'https://roadmap.sh/roadmaps', desc: 'Interactive visual skill roadmaps for AI Engineer, Backend, DevOps, C++, and System Design.', tags: ['Roadmaps', 'Backend', 'DevOps'] },
    { id: 'spc-1', year: '2nd Year', branches: ['Aero', 'Mech'], track: 'space', step: 21, level: 'Beginner', title: 'MIT 16.00: Intro to Aerospace Engineering', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/16-00-introduction-to-aerospace-engineering-and-design-spring-2003/', desc: 'First-principles introduction to flight mechanics, orbital concepts, aerodynamics, and aerospace vehicle design.', tags: ['Aerospace', 'Orbital', 'Design'] },
    { id: 'spc-2', year: '3rd–4th Year', branches: ['Aero', 'Mech'], track: 'space', step: 22, level: 'Intermediate', title: 'MIT 16.50: Intro to Propulsion Systems', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/16-50-introduction-to-propulsion-systems-spring-2012/', desc: 'Thermodynamics, thrust equations, nozzle flow, and propulsion trade-offs for air and space vehicles.', tags: ['Propulsion', 'Thermo', 'Nozzles'] },
    { id: 'spc-3', year: '3rd–4th Year', branches: ['Aero', 'Mech'], track: 'space', step: 23, level: 'Advanced', title: 'MIT 16.512: Rocket Propulsion', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/16-512-rocket-propulsion-fall-2005/', desc: 'Chemical rocket engines covering solid motors, liquid combustion chambers, injector mixing, and thermal cooling.', tags: ['Rocketry', 'Liquid', 'Solid'] },
    { id: 'spc-4', year: '3rd–4th Year', branches: ['Aero', 'EEE'], track: 'space', step: 24, level: 'Advanced', title: 'MIT 16.522: Space Propulsion', provider: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/16-522-space-propulsion-spring-2015/', desc: 'Advanced space propulsion beyond chemical rockets: electric thrusters, plasma physics, and deep-space missions.', tags: ['Space', 'Electric', 'Plasma'] }
  ];

  const TRACK_COLORS = { core: '#123062', mech: '#6b7f8e', systems: '#1788ff', cyber: '#c23a0b', ai: '#0b7a55', space: '#b45309' };

  function initRoadmap() {
    const root = document.getElementById('roadmapRoot');
    if (!root) return;

    const validIds = new Set(RESOURCES.map(r => r.id));
    const savedRaw = window.AnanthApp.getStore(STORE_KEY, {});
    const state = {
      activeTrack: 'all',
      activeBranch: 'all',
      activeYear: 'all',
      activeLevel: 'all',
      savedOnly: false,
      searchQuery: '',
      completedIds: Array.isArray(savedRaw.completedIds) ? [...new Set(savedRaw.completedIds.filter(id => validIds.has(id)))] : [],
      savedIds: Array.isArray(savedRaw.savedIds) ? [...new Set(savedRaw.savedIds.filter(id => validIds.has(id)))] : []
    };

    function persist() {
      window.AnanthApp.setStore(STORE_KEY, {
        completedIds: state.completedIds,
        savedIds: state.savedIds
      });
    }

    function trackLabel(id) {
      const f = TRACKS.find(t => t.id === id);
      return f ? f.label : id;
    }

    function scopedPool() {
      return state.activeBranch === 'all'
        ? RESOURCES
        : RESOURCES.filter(r => r.branches.includes(state.activeBranch));
    }

    function trackCount(tid, scoped) {
      const pool = scoped ? scopedPool() : RESOURCES;
      return tid === 'all' ? pool.length : pool.filter(r => r.track === tid).length;
    }

    function trackDone(tid, scoped) {
      const pool = scoped ? scopedPool() : RESOURCES;
      const list = tid === 'all' ? pool : pool.filter(r => r.track === tid);
      return list.filter(r => state.completedIds.includes(r.id)).length;
    }

    function renderAll() {
      // Overall progress
      const done = state.completedIds.length;
      const pct = Math.round((done / RESOURCES.length) * 100);
      document.getElementById('overallPct').textContent = done ? `${pct}% of the roadmap. Keep going.` : 'Pick a course below and mark it done when you finish.';
      document.getElementById('overallBar').style.width = pct + '%';
      document.getElementById('overallCount').textContent = `${done} of ${RESOURCES.length} courses done`;

      // Track tabs
      document.getElementById('trackTabs').innerHTML = TRACKS.map(t => {
        const tot = trackCount(t.id, true);
        if (state.activeBranch !== 'all' && t.id !== 'all' && tot === 0) return '';
        const dn = trackDone(t.id, true);
        return `<button type="button" data-track="${t.id}" class="btn-outline btn-sm ${state.activeTrack === t.id ? 'active' : ''}" aria-pressed="${state.activeTrack === t.id}">${t.label} <span style="opacity:.7;font-variant-numeric:tabular-nums">${dn}/${tot}</span></button>`;
      }).join('');

      // Branch filters
      document.getElementById('branchFilters').innerHTML = BRANCHES.map(b =>
        `<button type="button" data-branch="${b.id}" class="btn-outline btn-sm ${state.activeBranch === b.id ? 'active' : ''}" aria-pressed="${state.activeBranch === b.id}">${b.label}</button>`
      ).join('');

      // Year filters + guide strip
      document.getElementById('yearFilters').innerHTML = YEARS.map(y =>
        `<button type="button" data-year="${y}" class="btn-outline btn-sm ${state.activeYear === y ? 'active' : ''}" aria-pressed="${state.activeYear === y}">${y === 'all' ? 'All Years' : y}</button>`
      ).join('');

      const guideMap = BRANCH_YEAR_GUIDES[state.activeBranch] || BRANCH_YEAR_GUIDES.all;
      const tip = guideMap[state.activeYear] || '';
      const banner = document.getElementById('yearGuideBanner');
      if (tip) {
        document.getElementById('yearGuideText').textContent = tip;
        banner.classList.remove('hidden');
      } else {
        banner.classList.add('hidden');
      }

      // Level filters & Saved button
      document.getElementById('levelFilters').innerHTML = LEVELS.map(l =>
        `<button type="button" data-level="${l}" class="btn-outline btn-sm ${state.activeLevel === l ? 'active' : ''}" aria-pressed="${state.activeLevel === l}">${l === 'all' ? 'All Levels' : l}</button>`
      ).join('');
      const savedBtn = document.getElementById('savedFilterBtn');
      savedBtn.classList.toggle('active', state.savedOnly);
      savedBtn.textContent = `Saved (${state.savedIds.length})`;

      // Cards
      const q = state.searchQuery.trim().toLowerCase();
      const filtered = RESOURCES.filter(r => {
        if (state.activeTrack !== 'all' && r.track !== state.activeTrack) return false;
        if (state.activeBranch !== 'all' && !r.branches.includes(state.activeBranch)) return false;
        if (state.activeYear !== 'all' && r.year !== state.activeYear) return false;
        if (state.activeLevel !== 'all' && r.level !== state.activeLevel) return false;
        if (state.savedOnly && !state.savedIds.includes(r.id)) return false;
        if (q && !(`${r.title} ${r.provider} ${r.desc} ${r.tags.join(' ')} ${r.branches.join(' ')} ${trackLabel(r.track)}`).toLowerCase().includes(q)) return false;
        return true;
      }).sort((a, b) => {
        if (state.activeBranch !== 'all' || state.activeYear !== 'all') {
          const ya = YEAR_ORDER[a.year] || 9;
          const yb = YEAR_ORDER[b.year] || 9;
          if (ya !== yb) return ya - yb;
        }
        return a.step - b.step;
      });

      const hasF = state.activeTrack !== 'all' || state.activeBranch !== 'all' || state.activeYear !== 'all' || state.activeLevel !== 'all' || state.savedOnly || q.length > 0;
      document.getElementById('clearFiltersBtn').classList.toggle('hidden', !hasF);
      document.getElementById('resultsMeta').textContent = `Showing ${filtered.length} of ${RESOURCES.length} courses`;

      const grid = document.getElementById('cardsGrid');
      const empty = document.getElementById('emptyState');
      if (!filtered.length) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        if (window.AnanthRoadmap && window.AnanthRoadmap.onRender) window.AnanthRoadmap.onRender(state);
        return;
      }
      empty.classList.add('hidden');
      grid.innerHTML = filtered.map((r) => {
        const isDone = state.completedIds.includes(r.id);
        const isSaved = state.savedIds.includes(r.id);
        return `
          <article class="bp-card course ${isDone ? 'done' : ''}" id="course-${r.id}" style="--c:${TRACK_COLORS[r.track]}">
            <div>
              <div class="meta">
                <span class="track">${trackLabel(r.track)}</span>
                <span style="display:flex;gap:6px;flex-wrap:wrap"><span class="tag">${r.year}</span><span class="tag">${r.level}</span></span>
              </div>
              <h3>${r.title}</h3>
              <p class="provider">${r.provider} · ${r.branches.length === 5 ? 'All branches' : r.branches.map(b => b === 'Mech' ? 'Mechanical' : b === 'Aero' ? 'Aerospace' : b).join(', ')}</p>
              <p class="desc">${r.desc}</p>
              <div class="tags">${r.tags.map(tg => `<span class="tag">${tg}</span>`).join('')}</div>
            </div>
            <div class="course-foot">
              <div class="filter-row">
                <button type="button" data-toggle-id="${r.id}" class="btn-outline btn-sm check-btn ${isDone ? 'active' : ''}" aria-pressed="${isDone}">${isDone ? 'Done ✓' : 'Mark as done'}</button>
                <button type="button" data-save-id="${r.id}" class="btn-outline btn-sm save-btn ${isSaved ? 'active' : ''}" aria-pressed="${isSaved}">${isSaved ? 'Saved' : 'Save'}</button>
              </div>
              <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="go-link" style="font-weight:620">Open course ↗</a>
            </div>
          </article>
        `;
      }).join('');
      if (window.AnanthRoadmap && window.AnanthRoadmap.onRender) window.AnanthRoadmap.onRender(state);
    }

    // PNG Progress Card (Doomsday Emerald & Steel when active, Blueprint otherwise)
    function downloadProgressCard() {
      const c = document.createElement('canvas');
      c.width = 1200; c.height = 630;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      const isDoom = document.documentElement.classList.contains('doomsday');
      const done = state.completedIds.length;
      const pct = Math.round((done / RESOURCES.length) * 100);

      if (isDoom) {
        // Deep Obsidian base + subtle radial emerald ambient glow (no gridlines)
        ctx.fillStyle = '#050807';
        ctx.fillRect(0, 0, 1200, 630);
        const rad = ctx.createRadialGradient(220, 140, 20, 220, 140, 560);
        rad.addColorStop(0, 'rgba(0, 230, 118, 0.14)');
        rad.addColorStop(1, 'rgba(5, 8, 7, 0)');
        ctx.fillStyle = rad;
        ctx.fillRect(0, 0, 1200, 630);

        // Elevated Surface sharp frame
        ctx.fillStyle = '#0B110E';
        ctx.fillRect(28, 28, 1144, 574);
        ctx.strokeStyle = '#1E2924';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, 1144, 574);
        ctx.fillStyle = '#00E676';
        ctx.fillRect(28, 28, 1144, 5);

        // Metallic steel corner ticks
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 3;
        [[20,20,1,1],[1180,20,-1,1],[20,610,1,-1],[1180,610,-1,-1]].forEach(([x,y,dx,dy]) => {
          ctx.beginPath(); ctx.moveTo(x, y + dy * 22); ctx.lineTo(x, y); ctx.lineTo(x + dx * 22, y); ctx.stroke();
        });

        // Header + DOOMSDAY EDITION • DEC 2026 badge
        ctx.fillStyle = '#00E676';
        ctx.font = 'bold 17px monospace';
        ctx.fillText('ANANTH B.TECH HUB  //  ENGINEERING ROADMAP', 72, 86);

        const badgeTxt = 'DOOMSDAY EDITION • DEC 2026';
        ctx.font = 'bold 15px monospace';
        const bw = ctx.measureText(badgeTxt).width + 32;
        ctx.fillStyle = '#050807';
        ctx.fillRect(1124 - bw, 60, bw, 34);
        ctx.strokeStyle = '#00E676';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(1124 - bw, 60, bw, 34);
        ctx.fillStyle = '#00E676';
        ctx.textAlign = 'center';
        ctx.fillText(badgeTxt, 1124 - bw / 2, 82);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#F1F5F9';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('Engineering Progress', 72, 166);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '20px monospace';
        ctx.fillText(`${done} / ${RESOURCES.length} verified free university courses completed`, 72, 210);

        ctx.fillStyle = '#00E676';
        ctx.font = 'bold 88px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pct + '%', 1124, 184);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#1E2924';
        ctx.fillRect(72, 246, 1052, 16);
        if (pct > 0) {
          const g = ctx.createLinearGradient(72, 0, 1124, 0);
          g.addColorStop(0, '#10B981'); g.addColorStop(1, '#00E676');
          ctx.fillStyle = g;
          ctx.fillRect(72, 246, Math.max(20, (1052 * pct) / 100), 16);
        }

        ['core', 'mech', 'systems', 'cyber', 'ai', 'space'].forEach((tid, i) => {
          const col = i < 3 ? 0 : 1;
          const row = i < 3 ? i : i - 3;
          const x = col === 0 ? 72 : 624;
          const y = 318 + row * 72;
          const td = trackDone(tid, false), tt = trackCount(tid, false);
          ctx.fillStyle = '#F1F5F9'; ctx.font = 'bold 18px sans-serif';
          ctx.fillText(trackLabel(tid), x, y);
          ctx.fillStyle = '#00E676'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'right';
          ctx.fillText(`${td}/${tt}`, x + 480, y); ctx.textAlign = 'left';
          ctx.fillStyle = '#1E2924'; ctx.fillRect(x, y + 12, 480, 10);
          if (td > 0) { ctx.fillStyle = '#10B981'; ctx.fillRect(x, y + 12, (480 * td) / tt, 10); }
        });

        ctx.fillStyle = '#94A3B8'; ctx.font = '15px monospace';
        ctx.fillText('Ananth B.Tech Hub  ·  DOOMSDAY EDITION DEC 2026  ·  @ananthetech', 72, 570);
      } else {
        ctx.fillStyle = '#0B1A36';
        ctx.fillRect(0, 0, 1200, 630);
        ctx.strokeStyle = 'rgba(27,141,255,0.12)';
        ctx.lineWidth = 1;
        for (let x = 0; x < 1200; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 630); ctx.stroke(); }
        for (let y = 0; y < 630; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1200, y); ctx.stroke(); }
        ctx.strokeStyle = '#1B8DFF';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, 1144, 574);

        ctx.fillStyle = '#60A5FA';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('ANANTH B.TECH HUB  //  ENGINEERING ROADMAP', 72, 92);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('Engineering Progress', 72, 168);
        ctx.fillStyle = '#98A8C8';
        ctx.font = '20px monospace';
        ctx.fillText(`${done} / ${RESOURCES.length} verified free university courses completed`, 72, 212);

        ctx.fillStyle = '#60A5FA';
        ctx.font = 'bold 88px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pct + '%', 1124, 174);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#0E1733';
        ctx.fillRect(72, 246, 1052, 18);
        if (pct > 0) {
          const g = ctx.createLinearGradient(72, 0, 1124, 0);
          g.addColorStop(0, '#1788FF'); g.addColorStop(1, '#FFD24A');
          ctx.fillStyle = g;
          ctx.fillRect(72, 246, Math.max(20, (1052 * pct) / 100), 18);
        }

        ['core', 'mech', 'systems', 'cyber', 'ai', 'space'].forEach((tid, i) => {
          const col = i < 3 ? 0 : 1;
          const row = i < 3 ? i : i - 3;
          const x = col === 0 ? 72 : 624;
          const y = 318 + row * 72;
          const td = trackDone(tid, false), tt = trackCount(tid, false);
          ctx.fillStyle = '#EDF2FA'; ctx.font = 'bold 18px sans-serif';
          ctx.fillText(trackLabel(tid), x, y);
          ctx.fillStyle = '#60A5FA'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'right';
          ctx.fillText(`${td}/${tt}`, x + 480, y); ctx.textAlign = 'left';
          ctx.fillStyle = '#0E1733'; ctx.fillRect(x, y + 12, 480, 10);
          if (td > 0) { ctx.fillStyle = '#1B8DFF'; ctx.fillRect(x, y + 12, (480 * td) / tt, 10); }
        });

        ctx.fillStyle = '#98A8C8'; ctx.font = '15px monospace';
        ctx.fillText('Ananth B.Tech Hub  ·  ananthetech@gmail.com  ·  @ananthetech', 72, 570);
      }

      const a = document.createElement('a');
      a.download = isDoom ? 'Ananth-BTech-Hub-Doomsday-Progress.png' : 'Ananth-E-Tech-Progress-Card.png';
      a.href = c.toDataURL('image/png');
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      window.AnanthApp.toast(isDoom ? 'Doomsday progress card downloaded' : 'Progress card downloaded');
    }

    // Event bindings
    root.addEventListener('click', (e) => {
      const tr = e.target.closest('[data-track]');
      if (tr) { state.activeTrack = tr.getAttribute('data-track'); renderAll(); return; }
      const br = e.target.closest('[data-branch]');
      if (br) {
        state.activeBranch = br.getAttribute('data-branch');
        if (state.activeTrack !== 'all' && trackCount(state.activeTrack, true) === 0) state.activeTrack = 'all';
        renderAll();
        return;
      }
      const yr = e.target.closest('[data-year]');
      if (yr) { state.activeYear = yr.getAttribute('data-year'); renderAll(); return; }
      const lv = e.target.closest('[data-level]');
      if (lv) { state.activeLevel = lv.getAttribute('data-level'); renderAll(); return; }
      const tg = e.target.closest('[data-toggle-id]');
      if (tg) {
        const id = tg.getAttribute('data-toggle-id');
        if (state.completedIds.includes(id)) state.completedIds = state.completedIds.filter(x => x !== id);
        else state.completedIds.push(id);
        persist(); renderAll(); return;
      }
      const sv = e.target.closest('[data-save-id]');
      if (sv) {
        const id = sv.getAttribute('data-save-id');
        if (state.savedIds.includes(id)) { state.savedIds = state.savedIds.filter(x => x !== id); window.AnanthApp.toast('Removed from saved queue'); }
        else { state.savedIds.push(id); window.AnanthApp.toast('Saved to study queue'); }
        persist(); renderAll(); return;
      }
    });

    document.getElementById('savedFilterBtn').addEventListener('click', () => { state.savedOnly = !state.savedOnly; renderAll(); });
    document.getElementById('searchInput').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderAll(); });
    document.getElementById('downloadCardBtn').addEventListener('click', downloadProgressCard);

    function clearAll() {
      state.activeTrack = 'all'; state.activeBranch = 'all'; state.activeYear = 'all';
      state.activeLevel = 'all'; state.savedOnly = false; state.searchQuery = '';
      document.getElementById('searchInput').value = '';
      renderAll();
    }
    document.getElementById('clearFiltersBtn').addEventListener('click', clearAll);
    document.getElementById('emptyResetBtn').addEventListener('click', clearAll);

    // Reset progress confirmation
    const resetBar = document.getElementById('resetConfirmBar');
    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (!state.completedIds.length) { window.AnanthApp.toast('No progress recorded yet'); return; }
      resetBar.classList.toggle('hidden');
    });
    document.getElementById('confirmResetNo').addEventListener('click', () => resetBar.classList.add('hidden'));
    document.getElementById('confirmResetYes').addEventListener('click', () => {
      state.completedIds = []; persist(); resetBar.classList.add('hidden'); renderAll();
      window.AnanthApp.toast('Progress cleared');
    });

    // Contact & Feedback
    document.getElementById('copyEmailBtn').addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('ananthetech@gmail.com').then(() => window.AnanthApp.toast('Copied: ananthetech@gmail.com')).catch(() => window.AnanthApp.toast('ananthetech@gmail.com'));
      } else { window.AnanthApp.toast('ananthetech@gmail.com'); }
    });

    // Shared with home.js (progress map, feedback)
    window.AnanthRoadmap = Object.assign(window.AnanthRoadmap || {}, {
      RESOURCES, TRACKS, TRACK_COLORS, state, trackLabel,
      toggleDone(id) { if (state.completedIds.includes(id)) state.completedIds = state.completedIds.filter(x => x !== id); else state.completedIds.push(id); persist(); renderAll(); },
      focusCourse(id) {
        if (state.activeTrack !== 'all' || state.activeBranch !== 'all' || state.activeYear !== 'all' || state.activeLevel !== 'all' || state.savedOnly || state.searchQuery) clearAll();
        const el = document.getElementById('course-' + id);
        if (!el) return;
        el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
        el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
      }
    });

    // Hash track support (#track-core, #track-mech, etc.)
    window.AnanthRoadmapHash = function (hash) {
      const m = (hash || '').match(/^#track-([a-z]+)$/);
      if (m && TRACKS.some(t => t.id === m[1])) {
        state.activeTrack = m[1];
        renderAll();
        const sec = document.getElementById('roadmap-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      }
    };

    renderAll();
    if (window.location.hash) window.AnanthRoadmapHash(window.location.hash);
  }

  document.addEventListener('DOMContentLoaded', initRoadmap);
})();
