/* Ananth B.Tech Hub — Interview Prep: two hiring tracks, topic checklists with study links,
   readiness tracking and a 10-minute revision drawer. No dependencies.
   Study links: every URL below returned HTTP 200 and matched its topic on 2026-12-02.
   `link: null` means no verified free source yet (phase 2 fills these in). */
(function () {
  const STORE_KEY = 'ananth_placement_v2';
  const TRACK_KEY = 'ananth_placement_track_v1';

  const L = (url, source) => ({ url, source });
  const GFG = (path) => L('https://www.geeksforgeeks.org/' + path, 'GeeksforGeeks');

  const TRACK_DATA = {
    software: {
      title: 'Software and systems (SDE)',
      short: 'Online assessments, core CS, C++ and design rounds',
      subtitle: 'For SDE, backend and systems roles. Most companies start with an online coding test, then technical interviews and a behavioural round.',
      modules: [
        {
          id: 'oa', name: 'Online assessment patterns',
          note: 'The coding test is usually the first filter. Learn the patterns, not single problems.',
          items: [
            { id: 'sw-dsa-1', text: 'Arrays and hashing', link: GFG('dsa/hashing-data-structure/') },
            { id: 'sw-dsa-6', text: 'Two pointers', link: GFG('dsa/two-pointers-technique/') },
            { id: 'sw-dsa-7', text: 'Sliding window', link: GFG('dsa/window-sliding-technique/') },
            { id: 'sw-dsa-8', text: 'Binary search, including searching on the answer', link: GFG('dsa/binary-search/') },
            { id: 'sw-dsa-3', text: 'Trees, binary search trees and heaps', link: GFG('dsa/tree-data-structure/') },
            { id: 'sw-dsa-4', text: 'Graphs: BFS, DFS, shortest paths and topological sort', link: GFG('dsa/graph-data-structure-and-algorithms/') },
            { id: 'sw-dsa-5', text: 'Dynamic programming: 1D, 2D, knapsack and LIS', link: GFG('dsa/dynamic-programming/') },
            { id: 'sw-dsa-9', text: 'Work through one problem sheet from start to finish', link: L('https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet', "Striver's A2Z sheet") },
            { id: 'sw-dsa-10', text: 'Follow a pattern-by-pattern problem roadmap', link: L('https://neetcode.io/roadmap', 'NeetCode') }
          ]
        },
        {
          id: 'core', name: 'Core CS fundamentals',
          note: 'Asked in almost every technical interview, even for non-systems roles.',
          items: [
            { id: 'sw-os-1', text: 'Processes, threads and CPU scheduling', link: L('https://pages.cs.wisc.edu/~remzi/OSTEP/', 'OSTEP (free book)') },
            { id: 'sw-os-2', text: 'Concurrency: locks, semaphores, race conditions and deadlocks', link: L('https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf', 'OSTEP, concurrency chapter') },
            { id: 'sw-os-3', text: 'Memory: virtual memory, paging, the TLB and page replacement', link: L('https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf', 'OSTEP, memory chapter') },
            { id: 'sw-db-2', text: 'Database indexing: B+ trees and how queries use an index', link: L('https://use-the-index-luke.com/', 'Use The Index, Luke') },
            { id: 'sw-db-1', text: 'Transactions: ACID properties and isolation levels', link: GFG('dbms/acid-properties-in-dbms/') },
            { id: 'sw-db-4', text: 'How database indexes are stored and chosen', link: GFG('dbms/indexing-in-databases-set-1/') },
            { id: 'sw-db-3', text: 'SQL: joins, GROUP BY and window functions', link: null },
            { id: 'sw-cn-2', text: 'TCP: the three-way handshake, flow control and congestion control', link: GFG('computer-networks/tcp-3-way-handshake-process/') },
            { id: 'sw-cn-1', text: 'HTTP and HTTPS: requests, status codes and the DNS lookup', link: L('https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview', 'MDN Web Docs') }
          ]
        },
        {
          id: 'cpp', name: 'C and C++ memory and OOP',
          note: 'Expected for systems, embedded and C++ roles. Interviewers often ask you to explain what happens in memory.',
          items: [
            { id: 'sw-cpp-1', text: 'Stack and heap, pointers and references', link: L('https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/', 'LearnCpp') },
            { id: 'sw-cpp-2', text: 'RAII and smart pointers (unique_ptr, shared_ptr)', link: L('https://en.cppreference.com/cpp/language/raii', 'cppreference') },
            { id: 'sw-cpp-6', text: 'Ownership with std::unique_ptr and move semantics', link: L('https://en.cppreference.com/cpp/memory/unique_ptr', 'cppreference') },
            { id: 'sw-cpp-3', text: 'Virtual functions and how the vtable works', link: L('https://www.learncpp.com/cpp-tutorial/the-virtual-table/', 'LearnCpp') },
            { id: 'sw-cpp-4', text: 'Undefined behaviour and the pitfalls it causes', link: L('https://en.cppreference.com/cpp/language/ub', 'cppreference') },
            { id: 'sw-cpp-5', text: 'The four OOP pillars, with one example each', link: null }
          ]
        },
        {
          id: 'lld', name: 'Low-level design basics',
          note: 'Many companies now add a design round for freshers: model a small system with classes.',
          items: [
            { id: 'sw-lld-1', text: 'What a low-level design round looks for', link: GFG('system-design/what-is-low-level-design-or-lld-learn-system-design/') },
            { id: 'sw-lld-2', text: 'SOLID principles', link: GFG('system-design/solid-principle-in-programming-understand-with-real-life-examples/') },
            { id: 'sw-lld-3', text: 'Common design patterns: singleton, factory, strategy and observer', link: L('https://refactoring.guru/design-patterns', 'Refactoring.Guru') },
            { id: 'sw-lld-4', text: 'Practise: design a parking lot or a library system on paper', link: null }
          ]
        },
        {
          id: 'beh', name: 'Behavioural interviews',
          note: 'Usually the last round. A prepared story beats a clever answer.',
          items: [
            { id: 'sw-beh-1', text: 'The STAR method: situation, task, action, result', link: L('https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/', 'MIT Career Advising') },
            { id: 'sw-beh-2', text: 'Prepare five stories: a project, a conflict, a failure, leading others and a tight deadline', link: L('https://www.themuse.com/advice/star-interview-method', 'The Muse') },
            { id: 'sw-beh-3', text: 'Prepare two questions to ask the interviewer', link: null }
          ]
        }
      ]
    },
    ece: {
      title: 'Core ECE, embedded and VLSI',
      short: 'Digital, embedded C, Verilog, analog and signals',
      subtitle: 'For embedded firmware, VLSI and semiconductor roles. Expect a written test on core ECE, then technical interviews on digital design and embedded C.',
      modules: [
        {
          id: 'dig', name: 'Digital logic and timing',
          note: 'The most asked area in core ECE interviews.',
          items: [
            { id: 'ec-dig-1', text: 'Boolean algebra and K-map minimisation', link: GFG('digital-logic/introduction-of-k-map-karnaugh-map/') },
            { id: 'ec-dig-3', text: 'Flip-flops, counters and shift registers', link: GFG('digital-logic/counters-in-digital-logic/') },
            { id: 'ec-dig-5', text: 'Finite state machines: Mealy and Moore', link: GFG('theory-of-computation/mealy-and-moore-machines-in-toc/') },
            { id: 'ec-dig-4', text: 'Setup time, hold time and clock skew', link: null }
          ]
        },
        {
          id: 'emb', name: 'Embedded C and microcontrollers',
          note: 'Expect to write small C snippets and explain what the hardware does.',
          items: [
            { id: 'ec-emb-1', text: 'volatile, const and memory-mapped registers', link: L('https://en.cppreference.com/c/language/volatile', 'cppreference') },
            { id: 'ec-emb-5', text: 'Pointers in C, including pointer arithmetic', link: L('https://en.cppreference.com/c/language/pointer', 'cppreference') },
            { id: 'ec-emb-2', text: 'Interrupts and interrupt service routines', link: L('https://learn.sparkfun.com/tutorials/processor-interrupts-with-arduino', 'SparkFun Learn') },
            { id: 'ec-emb-3', text: 'UART serial communication', link: L('https://learn.sparkfun.com/tutorials/serial-communication', 'SparkFun Learn') },
            { id: 'ec-emb-6', text: 'SPI: clock, chip select and modes', link: L('https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi', 'SparkFun Learn') },
            { id: 'ec-emb-7', text: 'I2C: addressing, start and stop, acknowledgements', link: L('https://learn.sparkfun.com/tutorials/i2c', 'SparkFun Learn') }
          ]
        },
        {
          id: 'vlsi', name: 'CMOS and Verilog RTL',
          note: 'For VLSI roles. Be ready to draw a CMOS gate and write a small Verilog module.',
          items: [
            { id: 'ec-vl-1', text: 'The CMOS inverter: noise margin and power', link: GFG('electronics-engineering/cmos-inverter/') },
            { id: 'ec-vl-4', text: 'MOS devices and circuits in depth', link: L('https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/', 'MIT OpenCourseWare') },
            { id: 'ec-vl-3', text: 'Verilog blocking (=) and non-blocking (<=) assignments', link: L('https://chipverify.com/verilog/verilog-blocking-non-blocking-statements', 'ChipVerify') },
            { id: 'ec-vl-5', text: 'Writing a finite state machine in Verilog', link: L('https://chipverify.com/verilog/verilog-fsm', 'ChipVerify') },
            { id: 'ec-vl-6', text: 'Verilog from the basics', link: L('https://chipverify.com/verilog/verilog-tutorial', 'ChipVerify') },
            { id: 'ec-vl-2', text: 'The RTL flow: synthesis, timing analysis, place and route', link: null }
          ]
        },
        {
          id: 'ana', name: 'Analog circuits',
          note: 'Common in written tests and core company interviews.',
          items: [
            { id: 'ec-ana-3', text: 'Op-amps: ideal rules, inverting and non-inverting amplifiers', link: L('https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/', 'MIT OpenCourseWare') },
            { id: 'ec-ana-2', text: 'BJT and MOSFET biasing and small-signal models', link: null },
            { id: 'ec-ana-1', text: 'Diodes: clippers, clampers and Zener regulators', link: null }
          ]
        },
        {
          id: 'sig', name: 'Signals and systems',
          note: 'Asked by communication, DSP and semiconductor companies.',
          items: [
            { id: 'ec-sig-1', text: 'LTI systems, impulse response and convolution', link: L('https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/', 'MIT OpenCourseWare') },
            { id: 'ec-sig-2', text: 'Fourier, Laplace and Z-transforms', link: L('https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/', 'MIT OpenCourseWare') },
            { id: 'ec-sig-3', text: 'The Nyquist sampling theorem and aliasing', link: L('https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/', 'MIT OpenCourseWare') }
          ]
        }
      ]
    }
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function initPlacement() {
    const root = document.getElementById('placementRoot');
    if (!root) return;

    const valid = new Set();
    Object.values(TRACK_DATA).forEach((t) => t.modules.forEach((m) => m.items.forEach((it) => valid.add(it.id))));
    let checked = window.AnanthApp.getStore(STORE_KEY, []);
    if (!Array.isArray(checked)) checked = [];
    // Keep old ticks that are not on the page any more: they cost nothing and may come back.
    let activeTrack = window.AnanthApp.getStore(TRACK_KEY, 'software');
    if (!TRACK_DATA[activeTrack]) activeTrack = 'software';

    const count = (items) => {
      const total = items.length, done = items.filter((it) => checked.includes(it.id)).length;
      return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
    };
    const trackItems = (k) => TRACK_DATA[k].modules.flatMap((m) => m.items);

    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const list = document.getElementById('moduleList');

    function renderTabs() {
      tabs.forEach((tab) => {
        const k = tab.dataset.track, on = k === activeTrack, s = count(trackItems(k));
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        tab.querySelector('.tab-count').textContent = `${s.done} of ${s.total}`;
        tab.querySelector('.tab-bar i').style.transform = `scaleX(${s.pct / 100})`;
      });
      document.getElementById('trackPanel').setAttribute('aria-labelledby', 'tab-' + activeTrack);
    }

    function renderSummary() {
      const cur = TRACK_DATA[activeTrack], s = count(trackItems(activeTrack));
      document.getElementById('placeTrackTitle').textContent = cur.title;
      document.getElementById('placeTrackSub').textContent = cur.subtitle;
      document.getElementById('placePct').textContent = s.pct + '%';
      document.getElementById('placeBar').style.width = s.pct + '%';
      document.getElementById('placeMeta').textContent = s.done === s.total ? `All ${s.total} topics done. You are ready for this track.` : `${s.done} of ${s.total} topics done`;
    }

    function renderModules() {
      const cur = TRACK_DATA[activeTrack];
      list.innerHTML = cur.modules.map((m) => {
        const s = count(m.items);
        return `
          <section class="module" aria-labelledby="mod-${m.id}">
            <header class="module-head">
              <div>
                <h3 id="mod-${m.id}">${esc(m.name)}</h3>
                <p>${esc(m.note)}</p>
              </div>
              <span class="module-count" data-mod-count="${m.id}">${s.done} of ${s.total}</span>
            </header>
            <div class="module-bar" aria-hidden="true"><i data-mod-bar="${m.id}" style="transform:scaleX(${s.pct / 100})"></i></div>
            <ul class="topics">
              ${m.items.map((it) => {
                const on = checked.includes(it.id);
                return `
                  <li class="topic ${on ? 'is-done' : ''}">
                    <label class="topic-check">
                      <input type="checkbox" data-place-id="${it.id}" ${on ? 'checked' : ''}>
                      <span class="box" aria-hidden="true"></span>
                      <span class="topic-text">${esc(it.text)}</span>
                    </label>
                    ${it.link
                      ? `<a class="study" href="${esc(it.link.url)}" target="_blank" rel="noopener noreferrer">${esc(it.link.source)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`
                      : '<span class="study pending">Study link coming in the next update</span>'}
                  </li>`;
              }).join('')}
            </ul>
          </section>`;
      }).join('');
    }

    function renderAll() { renderTabs(); renderSummary(); renderModules(); }

    // Ticking a topic only updates numbers and bars, so the list never jumps.
    function onTick(cb) {
      const id = cb.dataset.placeId;
      if (cb.checked) { if (!checked.includes(id)) checked.push(id); }
      else checked = checked.filter((x) => x !== id);
      window.AnanthApp.setStore(STORE_KEY, checked);
      const li = cb.closest('.topic');
      li.classList.toggle('is-done', cb.checked);
      if (cb.checked) { li.classList.remove('just-done'); void li.offsetWidth; li.classList.add('just-done'); }
      TRACK_DATA[activeTrack].modules.forEach((m) => {
        const s = count(m.items);
        const c = list.querySelector(`[data-mod-count="${m.id}"]`), b = list.querySelector(`[data-mod-bar="${m.id}"]`);
        if (c) c.textContent = `${s.done} of ${s.total}`;
        if (b) b.style.transform = `scaleX(${s.pct / 100})`;
      });
      renderTabs(); renderSummary();
    }

    function selectTrack(k, focus) {
      if (!TRACK_DATA[k]) return;
      activeTrack = k;
      window.AnanthApp.setStore(TRACK_KEY, k);
      if (history.replaceState) history.replaceState(null, '', '#' + k);
      renderAll();
      if (focus) document.getElementById('tab-' + k).focus();
    }

    root.addEventListener('click', (e) => {
      const t = e.target.closest('[role="tab"]');
      if (t) selectTrack(t.dataset.track);
    });
    root.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const keys = tabs.map((t) => t.dataset.track), i = keys.indexOf(activeTrack);
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? keys.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length;
      selectTrack(keys[n], true);
    });
    list.addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-place-id]');
      if (cb) onTick(cb);
    });

    // 10-minute revision drawer: focus moves in, is trapped, and returns on close.
    const drawer = document.getElementById('revisionDrawerBackdrop');
    const panel = drawer.querySelector('.slide-drawer');
    const openBtns = document.querySelectorAll('[data-open-revision]');
    const closeBtn = document.getElementById('closeRevisionBtn');
    let returnTo = null;
    function openDrawer(from) {
      returnTo = from || document.activeElement;
      drawer.classList.remove('hidden');
      document.body.classList.add('drawer-open');
      requestAnimationFrame(() => drawer.classList.add('open'));
      closeBtn.focus();
    }
    function closeDrawer() {
      drawer.classList.remove('open');
      document.body.classList.remove('drawer-open');
      const done = () => drawer.classList.add('hidden');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) done(); else setTimeout(done, 260);
      if (location.hash === '#revision' && history.replaceState) history.replaceState(null, '', '#' + activeTrack);
      if (returnTo && document.contains(returnTo)) returnTo.focus();
    }
    openBtns.forEach((b) => b.addEventListener('click', () => openDrawer(b)));
    closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      const f = [...panel.querySelectorAll('a[href],button,[tabindex="0"]')];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });

    function fromHash() {
      const h = location.hash.replace('#', '');
      if (TRACK_DATA[h]) { if (h !== activeTrack) selectTrack(h); }
      else if (h === 'revision' && drawer.classList.contains('hidden')) openDrawer(document.querySelector('[data-open-revision]'));
    }
    window.AnanthPlacementHash = (hash) => { if (hash) location.hash = hash; fromHash(); };
    window.addEventListener('hashchange', fromHash);

    const h = location.hash.replace('#', '');
    if (TRACK_DATA[h]) activeTrack = h;
    renderAll();
    if (h === 'revision') openDrawer(document.querySelector('[data-open-revision]'));
  }

  document.addEventListener('DOMContentLoaded', initPlacement);
})();
