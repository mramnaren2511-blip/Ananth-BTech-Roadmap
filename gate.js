/* Ananth B.Tech Hub — GATE 2027 (IIT Madras) Prep: branch syllabus with progress, previous year papers, formula notes and PDF export.
   Official pattern (gate2027.iitm.ac.in/question_paper_pattern): General Aptitude = 15 marks, Engineering Mathematics = 13 marks,
   Core Subject = 72 marks (100 marks total; per-subject core mark splits vary by year and are not fixed by IIT Madras). */
(function () {
  const CHECK_KEY = 'ananth_gate_checks_v2';
  const BRANCH_KEY = 'ananth_gate_branch_v1';

  // Shared subjects. Ids are prefixed with the branch when used, so ticks never mix across branches.
  const APTITUDE = { id: 'ga', name: 'General Aptitude', marks: 15, topics: ['Verbal aptitude: grammar, vocabulary and reading', 'Quantitative aptitude: ratios, percentages, data interpretation', 'Analytical aptitude: logic and deduction', 'Spatial aptitude: shapes, patterns and paper folding'] };
  const MATHS = (extra) => ({ id: 'em', name: 'Engineering Mathematics', marks: 13, topics: ['Linear algebra', 'Calculus', 'Differential equations', 'Probability and statistics'].concat(extra || []) });

  const BRANCHES = {
    ece: {
      code: 'EC', name: 'Electronics and Communication', verified: true, syllabusPdf: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EC_GATE2027_Syllabus.pdf',
      subjects: [APTITUDE, MATHS(['Complex analysis', 'Vector analysis']),
        { id: 'nss', name: 'Networks, signals and systems', marks: null, topics: ['Network theorems and transient analysis', 'Continuous and discrete-time signals', 'Fourier, Laplace and z-transforms', 'LTI systems and sampling'] },
        { id: 'dev', name: 'Electronic devices', marks: null, topics: ['Semiconductor physics and carrier transport', 'P-N junction and BJT', 'MOS capacitor and MOSFET', 'Fabrication basics'] },
        { id: 'ana', name: 'Analog circuits', marks: null, topics: ['Diode circuits', 'BJT and MOSFET amplifiers', 'Op-amp circuits', 'Oscillators and feedback'] },
        { id: 'dig', name: 'Digital circuits', marks: null, topics: ['Number systems and Boolean algebra', 'Combinational circuits', 'Sequential circuits and timing', 'Data converters and memories'] },
        { id: 'ctl', name: 'Control systems', marks: null, topics: ['Transfer functions and block diagrams', 'Time response', 'Stability: Routh and root locus', 'Frequency response: Bode and Nyquist'] },
        { id: 'com', name: 'Communications', marks: null, topics: ['Random processes', 'Analog modulation', 'Digital modulation and error probability', 'Information theory'] },
        { id: 'emw', name: 'Electromagnetics', marks: null, topics: ['Maxwell’s equations', 'Plane waves', 'Transmission lines', 'Waveguides and antennas'] },
      ],
    },
    cse: {
      code: 'CS', name: 'Computer Science and Information Technology', verified: true, syllabusPdf: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf',
      subjects: [APTITUDE, Object.assign(MATHS(), { topics: ['Discrete mathematics: logic, sets, relations', 'Graph theory and combinatorics', 'Linear algebra', 'Calculus', 'Probability and statistics'] }),
        { id: 'dl', name: 'Digital logic', marks: null, topics: ['Boolean algebra and minimisation', 'Combinational and sequential circuits', 'Number representation and arithmetic'] },
        { id: 'coa', name: 'Computer organisation and architecture', marks: null, topics: ['Instruction formats and addressing', 'Pipelining and hazards', 'Cache and main memory', 'I/O and interrupts'] },
        { id: 'pds', name: 'Programming and data structures', marks: null, topics: ['Programming in C and recursion', 'Arrays, stacks, queues and linked lists', 'Trees, heaps and graphs'] },
        { id: 'alg', name: 'Algorithms', marks: null, topics: ['Asymptotic analysis and recurrences', 'Divide and conquer, greedy, dynamic programming', 'Graph algorithms and shortest paths', 'Sorting, searching and hashing'] },
        { id: 'toc', name: 'Theory of computation', marks: null, topics: ['Regular languages and finite automata', 'Context-free languages and pushdown automata', 'Turing machines and undecidability'] },
        { id: 'cd', name: 'Compiler design', marks: null, topics: ['Lexical analysis and parsing', 'Syntax-directed translation', 'Intermediate code and optimisation'] },
        { id: 'os', name: 'Operating systems', marks: null, topics: ['Processes, threads and scheduling', 'Synchronisation and deadlock', 'Memory management and virtual memory', 'File systems'] },
        { id: 'db', name: 'Databases', marks: null, topics: ['ER model and relational algebra', 'SQL', 'Normal forms', 'Transactions, concurrency and indexing'] },
        { id: 'cn', name: 'Computer networks', marks: null, topics: ['Layering and data link layer', 'IP addressing, routing and subnetting', 'TCP, UDP and congestion control', 'Application layer protocols'] },
      ],
    },
    me: {
      code: 'ME', name: 'Mechanical Engineering', verified: true, syllabusPdf: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/ME_GATE2027_Syllabus.pdf',
      subjects: [APTITUDE, MATHS(['Complex variables', 'Numerical methods']),
        { id: 'mech', name: 'Applied mechanics and design', marks: null, topics: ['Engineering mechanics', 'Mechanics of materials', 'Theory of machines', 'Vibrations', 'Machine design'] },
        { id: 'fts', name: 'Fluid mechanics and thermal sciences', marks: null, topics: ['Fluid mechanics', 'Heat transfer', 'Thermodynamics', 'Applications: power and refrigeration cycles, turbomachinery'] },
        { id: 'mmi', name: 'Materials, manufacturing and industrial engineering', marks: null, topics: ['Engineering materials', 'Casting, forming and joining', 'Machining and machine tools', 'Metrology and inspection', 'Production planning, inventory and operations research'] },
      ],
    },
    ee: {
      code: 'EE', name: 'Electrical Engineering', verified: true, syllabusPdf: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EE_GATE2027_Syllabus.pdf',
      subjects: [APTITUDE, MATHS(['Complex variables', 'Vector calculus']),
        { id: 'ckt', name: 'Electric circuits', marks: null, topics: ['Network elements and theorems', 'Transient and steady-state analysis', 'Resonance and three-phase circuits'] },
        { id: 'emf', name: 'Electromagnetic fields', marks: null, topics: ['Coulomb’s and Gauss’s laws', 'Biot-Savart and Ampere’s laws', 'Inductance and capacitance'] },
        { id: 'sig', name: 'Signals and systems', marks: null, topics: ['Signal representation', 'Fourier and Laplace transforms', 'Sampling and z-transform'] },
        { id: 'mac', name: 'Electrical machines', marks: null, topics: ['Transformers', 'DC machines', 'Induction machines', 'Synchronous machines'] },
        { id: 'pow', name: 'Power systems', marks: null, topics: ['Generation and transmission', 'Load flow and fault analysis', 'Protection and stability'] },
        { id: 'ctl', name: 'Control systems', marks: null, topics: ['Feedback and transfer functions', 'Stability analysis', 'Frequency response and compensators'] },
        { id: 'mea', name: 'Electrical and electronic measurements', marks: null, topics: ['Bridges and meters', 'Instrument transformers', 'Oscilloscopes and error analysis'] },
        { id: 'ade', name: 'Analog and digital electronics', marks: null, topics: ['Diodes, transistors and amplifiers', 'Op-amps', 'Combinational and sequential logic'] },
        { id: 'pe', name: 'Power electronics', marks: null, topics: ['Power semiconductor devices', 'DC-DC converters', 'Rectifiers and inverters'] },
      ],
    },
  };

  // Starter formulas in MathML. "where" lists which branch and subject each one belongs to.
  const m = (s) => `<math display="block">${s}</math>`;
  const FORMULAS = [
    { id: 'f-1', title: 'Eigenvalues, trace and determinant', where: { ece: 'em', cse: 'em', me: 'em', ee: 'em' },
      expr: m('<mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>λ</mi><mi>i</mi></msub><mo>=</mo><mi>tr</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>,</mo><mspace width="1.2em"></mspace><munderover><mo>∏</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>λ</mi><mi>i</mi></msub><mo>=</mo><mi>det</mi><mo>(</mo><mi>A</mi><mo>)</mo></mrow>'),
      note: 'Check candidate eigenvalues quickly: they must add up to the trace and multiply to the determinant.' },
    { id: 'f-2', title: 'Bayes’ theorem', where: { ece: 'em', cse: 'em', me: 'em', ee: 'em' },
      expr: m('<mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>|</mo><mi>A</mi><mo>)</mo><mspace width="0.2em"></mspace><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mfrac></mrow>'),
      note: 'Use it to reverse a conditional probability.' },
    { id: 'f-3', title: 'Master theorem', where: { cse: 'alg' },
      expr: m('<mrow><mi>T</mi><mo>(</mo><mi>n</mi><mo>)</mo><mo>=</mo><mi>a</mi><mspace width="0.1em"></mspace><mi>T</mi><mo>(</mo><mi>n</mi><mo>/</mo><mi>b</mi><mo>)</mo><mo>+</mo><mi>f</mi><mo>(</mo><mi>n</mi><mo>)</mo></mrow>'),
      note: 'Compare f(n) with n<sup>log<sub>b</sub>a</sup>. If f is polynomially smaller, T(n) = Θ(n<sup>log<sub>b</sub>a</sup>); if equal up to log<sup>k</sup>, multiply by log n; if larger (and regular), T(n) = Θ(f(n)).' },
    { id: 'f-4', title: 'Effective memory access time with a TLB', where: { cse: 'os' },
      expr: m('<mrow><mi>EMAT</mi><mo>=</mo><mi>h</mi><mo>(</mo><mi>c</mi><mo>+</mo><mi>m</mi><mo>)</mo><mo>+</mo><mo>(</mo><mn>1</mn><mo>−</mo><mi>h</mi><mo>)</mo><mo>(</mo><mi>c</mi><mo>+</mo><mn>2</mn><mi>m</mi><mo>)</mo></mrow>'),
      note: 'h is the TLB hit ratio, c the TLB lookup time and m one memory access. This assumes a single-level page table.' },
    { id: 'f-5', title: 'Sliding window link utilisation', where: { cse: 'cn' },
      expr: m('<mrow><mi>η</mi><mo>=</mo><mfrac><mrow><mi>W</mi><mspace width="0.15em"></mspace><msub><mi>T</mi><mi>t</mi></msub></mrow><mrow><msub><mi>T</mi><mi>t</mi></msub><mo>+</mo><mn>2</mn><msub><mi>T</mi><mi>p</mi></msub></mrow></mfrac><mo>≤</mo><mn>1</mn></mrow>'),
      note: 'W is the window size in frames, T<sub>t</sub> = L/B the transmission time and T<sub>p</sub> = d/v the propagation delay.' },
    { id: 'f-6', title: 'Setup and hold timing', where: { ece: 'dig' },
      expr: m('<mrow><msub><mi>T</mi><mi>clk</mi></msub><mo>≥</mo><msub><mi>t</mi><mi>cq</mi></msub><mo>+</mo><msub><mi>t</mi><mrow><mi>comb</mi><mo>,</mo><mi>max</mi></mrow></msub><mo>+</mo><msub><mi>t</mi><mi>su</mi></msub><mo>−</mo><msub><mi>t</mi><mi>skew</mi></msub></mrow>'),
      note: 'Hold check: t<sub>cq,min</sub> + t<sub>comb,min</sub> ≥ t<sub>hold</sub> + t<sub>skew</sub>.' },
    { id: 'f-7', title: 'Nyquist sampling rate', where: { ece: 'nss', ee: 'sig' },
      expr: m('<mrow><msub><mi>f</mi><mi>s</mi></msub><mo>≥</mo><mn>2</mn><msub><mi>f</mi><mi>max</mi></msub></mrow>'),
      note: 'The lowest sampling rate that rebuilds a band-limited signal without aliasing.' },
    { id: 'f-8', title: 'Ohm’s law and power', where: { ece: 'nss', ee: 'ckt' },
      expr: m('<mrow><mi>V</mi><mo>=</mo><mi>I</mi><mi>R</mi><mo>,</mo><mspace width="1.2em"></mspace><mi>P</mi><mo>=</mo><mi>V</mi><mi>I</mi><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mfrac><msup><mi>V</mi><mn>2</mn></msup><mi>R</mi></mfrac></mrow>'),
      note: 'Pick the form that uses the quantities you are given.' },
    { id: 'f-9', title: 'Rocket thrust', where: { me: 'fts' },
      expr: m('<mrow><mi>F</mi><mo>=</mo><mover><mi>m</mi><mo>˙</mo></mover><msub><mi>V</mi><mi>e</mi></msub><mo>+</mo><mo>(</mo><msub><mi>P</mi><mi>e</mi></msub><mo>−</mo><msub><mi>P</mi><mi>a</mi></msub><mo>)</mo><msub><mi>A</mi><mi>e</mi></msub></mrow>'),
      note: 'Outside the GATE ME syllabus, but useful for aerospace. Thrust is highest at ideal expansion, when P<sub>e</sub> = P<sub>a</sub>.' },
    { id: 'f-10', title: 'Carnot efficiency', where: { me: 'fts' },
      expr: m('<mrow><msub><mi>η</mi><mi>Carnot</mi></msub><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><msub><mi>T</mi><mi>C</mi></msub><msub><mi>T</mi><mi>H</mi></msub></mfrac></mrow>'),
      note: 'Always use absolute temperatures in kelvin.' },
  ];

  const YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016];
  const ORDER = ['ece', 'cse', 'me', 'ee'];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function init() {
    const root = $('gateRoot');
    if (!root) return;
    let checks = window.AnanthApp.getStore(CHECK_KEY, []);
    if (!Array.isArray(checks)) checks = [];
    let branch = window.AnanthApp.getStore(BRANCH_KEY, 'ece');
    const fromHash = location.hash.replace('#', '');
    if (BRANCHES[fromHash]) branch = fromHash;
    if (!BRANCHES[branch]) branch = 'ece';

    const tid = (b, s, i) => `${b}-${s}-${i}`;
    const save = () => window.AnanthApp.setStore(CHECK_KEY, checks);

    function renderTabs() {
      $('branchTabs').innerHTML = ORDER.map((k) => `<button type="button" role="tab" id="tab-${k}" class="gate-tab${k === branch ? ' active' : ''}" aria-selected="${k === branch}" aria-controls="gateRoot" tabindex="${k === branch ? 0 : -1}" data-branch="${k}"><span class="gate-tab-code">GATE ${BRANCHES[k].code}</span><span class="gate-tab-name">${BRANCHES[k].name}</span></button>`).join('');
      root.setAttribute('aria-labelledby', 'tab-' + branch);
      root.setAttribute('role', 'tabpanel');
    }

    function subjectStats(b, s) {
      const ids = s.topics.map((_, i) => tid(b, s.id, i));
      return { done: ids.filter((id) => checks.includes(id)).length, total: ids.length };
    }

    function updateProgress() {
      const B = BRANCHES[branch];
      let done = 0, total = 0;
      B.subjects.forEach((s) => {
        const st = subjectStats(branch, s);
        done += st.done; total += st.total;
        const card = root.querySelector(`[data-subject="${s.id}"]`);
        if (!card) return;
        card.querySelector('.progress-fill').style.width = (st.total ? (st.done / st.total) * 100 : 0) + '%';
        card.querySelector('.gate-subj-count').textContent = `${st.done} of ${st.total}`;
        card.classList.toggle('complete', st.done === st.total);
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      $('branchPct').textContent = pct + '%';
      $('branchCount').textContent = `${done} of ${total} topics done`;
      $('branchBar').style.width = pct + '%';
    }

    function renderSyllabus() {
      const B = BRANCHES[branch];
      $('branchSummary').textContent = `GATE 2027 (IIT Madras) · ${B.code}: ${B.name}. Official pattern: 15 marks General Aptitude + 13 marks Engineering Mathematics + 72 marks Core Subject.`;
      const sylLink = $('officialSyllabusLink');
      if (sylLink && B.syllabusPdf) {
        sylLink.href = B.syllabusPdf;
        sylLink.textContent = `Official GATE 2027 ${B.code} Syllabus PDF ↗`;
      }
      $('subjectList').innerHTML = B.subjects.map((s) => {
        const marks = s.marks == null ? '<span class="gate-tbc">Part of 72-mark core</span>' : `${s.marks} marks`;
        return `<article class="gate-subject" data-subject="${s.id}">
          <header class="gate-subj-head">
            <h3>${esc(s.name)}</h3>
            <div class="gate-subj-meta"><span class="gate-marks">Weightage: ${marks}</span><span class="gate-subj-count"></span></div>
            <div class="progress-track"><div class="progress-fill"></div></div>
          </header>
          <ul class="gate-topics">${s.topics.map((t, i) => {
            const id = tid(branch, s.id, i);
            return `<li><label class="gate-check"><input type="checkbox" data-check="${id}"${checks.includes(id) ? ' checked' : ''}><span>${esc(t)}</span></label></li>`;
          }).join('')}</ul>
        </article>`;
      }).join('');
      updateProgress();
    }

    function renderPapers() {
      const B = BRANCHES[branch];
      const dlUrl = 'https://gate2027.iitm.ac.in/download';
      $('papersBody').innerHTML = YEARS.map((y) => {
        const keyNote = y >= 2021
          ? `<a href="${dlUrl}" target="_blank" rel="noopener noreferrer">Official answer key ↗</a>`
          : '<span class="gate-pending">Included in 2007–2026 bulk zip</span>';
        return `<tr><th scope="row">${y}</th><td><a href="${dlUrl}" target="_blank" rel="noopener noreferrer">GATE ${B.code} ${y} paper ↗</a></td><td>${keyNote}</td></tr>`;
      }).join('');
    }

    function notesFor(b) {
      return BRANCHES[b].subjects.map((s) => ({ s, list: FORMULAS.filter((f) => f.where[b] === s.id) })).filter((x) => x.list.length);
    }

    function renderNotes() {
      const groups = notesFor(branch);
      $('notesList').innerHTML = groups.map(({ s, list }) => `<section class="gate-note-group" aria-label="${esc(s.name)}">
        <div class="gate-note-head"><h3>${esc(s.name)}</h3><button type="button" class="btn-outline btn-sm" data-print-subject="${s.id}">Download ${esc(s.name.toLowerCase())} notes (PDF)</button></div>
        <div class="grid-2">${list.map((f) => `<article class="bp-card gate-formula"><h4>${esc(f.title)}</h4><div class="gate-math">${f.expr}</div><p>${f.note}</p></article>`).join('')}</div>
      </section>`).join('') + '<p class="gate-starter">This is a starter set. Notes for every topic in the syllabus are being written and checked.</p>';
    }

    function render() {
      renderTabs(); renderSyllabus(); renderPapers(); renderNotes();
    }

    function setBranch(k, focus) {
      if (!BRANCHES[k] || k === branch) return;
      branch = k;
      window.AnanthApp.setStore(BRANCH_KEY, k);
      history.replaceState(null, '', '#' + k);
      render();
      if (focus) $('tab-' + k).focus();
    }

    // Build a print-only document and open the browser's print dialog (Save as PDF).
    function printNotes(subjectId) {
      const B = BRANCHES[branch];
      const groups = notesFor(branch).filter((g) => !subjectId || g.s.id === subjectId);
      const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
      const title = subjectId ? `${groups[0].s.name} notes` : 'Formula and short notes';
      $('printDoc').innerHTML = `<header class="pd-head"><h1>${esc(title)}</h1><p>GATE ${B.code}: ${esc(B.name)}</p><p>Ananth B.Tech Hub, printed ${date}</p></header>` +
        groups.map(({ s, list }) => `<section class="pd-subject"><h2>${esc(s.name)}</h2>${list.map((f) => `<div class="pd-formula"><h3>${esc(f.title)}</h3>${f.expr}<p>${f.note}</p></div>`).join('')}</section>`).join('') +
        '<footer class="pd-foot">Starter set. Check the official GATE syllabus for your exam year.</footer>';
      const prev = document.title;
      document.title = `Ananth-GATE-${B.code}-${subjectId ? groups[0].s.name.replace(/[^a-z]+/gi, '-') : 'notes'}`;
      document.body.classList.add('printing');
      const done = () => { document.body.classList.remove('printing'); document.title = prev; window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      window.print();
      setTimeout(() => { if (!matchMedia('print').matches) done(); }, 1000);
    }

    root.addEventListener('change', (e) => {
      const box = e.target.closest('[data-check]');
      if (!box) return;
      const id = box.dataset.check;
      checks = box.checked ? [...new Set(checks.concat(id))] : checks.filter((x) => x !== id);
      save();
      updateProgress();
    });
    root.addEventListener('click', (e) => {
      const p = e.target.closest('[data-print-subject]');
      if (p) printNotes(p.dataset.printSubject);
    });
    $('printBranchBtn').addEventListener('click', () => printNotes(null));
    $('resetBranchBtn').addEventListener('click', () => {
      const prefix = branch + '-';
      if (!checks.some((c) => c.startsWith(prefix))) { window.AnanthApp.toast('No ticks to clear for this branch'); return; }
      checks = checks.filter((c) => !c.startsWith(prefix));
      save(); renderSyllabus();
      window.AnanthApp.toast(`Ticks cleared for GATE ${BRANCHES[branch].code}`);
    });

    const tabs = $('branchTabs');
    tabs.addEventListener('click', (e) => { const t = e.target.closest('[data-branch]'); if (t) setBranch(t.dataset.branch); });
    tabs.addEventListener('keydown', (e) => {
      const i = ORDER.indexOf(branch);
      const map = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: ORDER.length - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      setBranch(ORDER[(map[e.key] + ORDER.length) % ORDER.length], true);
    });
    window.addEventListener('hashchange', () => {
      const h = location.hash.replace('#', '');
      if (BRANCHES[h]) { setBranch(h); $('syllabus').scrollIntoView(); }
    });

    render();
    if (BRANCHES[fromHash]) window.AnanthApp.setStore(BRANCH_KEY, fromHash);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
