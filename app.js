/* Ananth B.Tech Hub — shared shell: theme, menu, Quick-Jump search, toast, trace animation, scroll reveal.
   Anchors other pages rely on: placement.html#software #ece #revision, gate.html#ece #cse #me #ee #syllabus #papers #notes */
(function () {
  const THEME_KEY = 'ananth_btech_theme_v4';

  window.AnanthApp = {
    getStore(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    setStore(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {}
    },
    toast(msg) {
      let el = document.getElementById('globalToast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'globalToast';
        el.className = 'toast hidden';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.add('hidden'), 2400);
    },
    navigate(href) {
      if (typeof window.__SPA_NAVIGATE === 'function') {
        window.__SPA_NAVIGATE(href);
      } else {
        window.location.href = href;
      }
    }
  };

  // Dual-Realm Default (Doomsday + Odin + Dark + Light)
  let lastStandardTheme = 'light';
  const VALID_THEMES = ['doomsday', 'odin', 'dark', 'light'];

  function ensureOdinButton() {
    if (document.getElementById('odinToggleBtn')) return;
    const doomBtn = document.getElementById('doomsdayToggleBtn');
    if (!doomBtn || !doomBtn.parentNode) return;
    const odinBtn = document.createElement('button');
    odinBtn.id = 'odinToggleBtn';
    odinBtn.type = 'button';
    odinBtn.className = 'icon-btn';
    odinBtn.textContent = 'Odin';
    odinBtn.setAttribute('aria-pressed', 'false');
    doomBtn.parentNode.insertBefore(odinBtn, doomBtn.nextSibling);
  }

  function applyTheme(mode) {
    ensureOdinButton();
    document.documentElement.classList.remove('dark', 'doomsday', 'odin');
    if (mode === 'doomsday') {
      document.documentElement.classList.add('doomsday');
    } else if (mode === 'odin') {
      document.documentElement.classList.add('odin');
    } else if (mode === 'dark') {
      document.documentElement.classList.add('dark');
      lastStandardTheme = 'dark';
    } else {
      lastStandardTheme = 'light';
    }
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      const isDark = mode === 'dark';
      btn.textContent = isDark ? 'Light' : 'Dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    const doomBtn = document.getElementById('doomsdayToggleBtn');
    if (doomBtn) {
      doomBtn.textContent = 'Doom';
      const isDoom = mode === 'doomsday';
      doomBtn.classList.toggle('is-active', isDoom);
      doomBtn.setAttribute('aria-pressed', String(isDoom));
      doomBtn.setAttribute('aria-label', isDoom ? 'Exit Doom mode' : 'Switch to Doom mode');
    }
    const odinBtn = document.getElementById('odinToggleBtn');
    if (odinBtn) {
      const isOdin = mode === 'odin';
      odinBtn.classList.toggle('is-active', isOdin);
      odinBtn.setAttribute('aria-pressed', String(isOdin));
      odinBtn.setAttribute('aria-label', isOdin ? 'Exit Odin mode' : 'Switch to Odin mode');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', mode === 'odin' ? '#060503' : (mode === 'doomsday' ? '#050706' : (mode === 'dark' ? '#08122a' : '#f3f6f9')));
    }
    window.dispatchEvent(new CustomEvent('ananth:themechange', { detail: { mode } }));
  }

  let currentTheme = window.AnanthApp.getStore(THEME_KEY, 'doomsday');
  if (!VALID_THEMES.includes(currentTheme)) currentTheme = 'doomsday';
  applyTheme(currentTheme);

  window.AnanthApp.getTheme = () => currentTheme;
  window.AnanthApp.setTheme = (mode) => {
    if (!VALID_THEMES.includes(mode)) return;
    currentTheme = mode;
    window.AnanthApp.setStore(THEME_KEY, currentTheme);
    applyTheme(currentTheme);
  };

  document.addEventListener('DOMContentLoaded', () => {
    ensureOdinButton();
    applyTheme(currentTheme);
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('#themeToggleBtn')) {
      window.AnanthApp.setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    } else if (e.target.closest('#doomsdayToggleBtn')) {
      window.AnanthApp.setTheme(currentTheme === 'doomsday' ? lastStandardTheme : 'doomsday');
    } else if (e.target.closest('#odinToggleBtn')) {
      window.AnanthApp.setTheme(currentTheme === 'odin' ? 'doomsday' : 'odin');
    }
  });

  // Subtle Theme-Matched Orthogonal Silicon Signal Trace Animation (Replaces Static Grid)
  function initAmbientTechCanvas() {
    if (document.getElementById('ambientTechCanvas')) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'ambientTechCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0, H = 0;
    const STEP = 72;
    let traces = [];

    function spawnTrace() {
      const horiz = Math.random() > 0.45;
      const cols = Math.max(4, Math.floor(W / STEP));
      const rows = Math.max(4, Math.floor(H / STEP));
      const x = Math.floor(Math.random() * cols) * STEP + 36;
      const y = Math.floor(Math.random() * rows) * STEP + 36;
      const dir = Math.random() > 0.5 ? 1 : -1;
      const speed = 0.32 + Math.random() * 0.35;
      return {
        x, y,
        vx: horiz ? dir * speed : 0,
        vy: horiz ? 0 : dir * speed,
        len: 44 + Math.random() * 68,
        life: 0,
        maxLife: 240 + Math.random() * 220,
        turnAt: 100 + Math.random() * 110,
        turned: false,
        trail: []
      };
    }

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const count = Math.min(16, Math.max(7, Math.floor(W / 115)));
      traces = Array.from({ length: count }, spawnTrace);
    }

    function tick() {
      if (document.documentElement.classList.contains('doomsday') || document.documentElement.classList.contains('odin')) {
        ctx.clearRect(0, 0, W, H);
        window.requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      const isDark = document.documentElement.classList.contains('dark');
      const strokeRGB = isDark ? '96, 165, 250' : '20, 99, 214';
      const headRGB = isDark ? '147, 197, 253' : '14, 82, 184';

      for (let i = 0; i < traces.length; i++) {
        const t = traces[i];
        t.life += 1;

        // Clean 90-degree silicon bus turn once per trace
        if (!t.turned && t.life > t.turnAt) {
          t.turned = true;
          const speed = Math.abs(t.vx || t.vy);
          const dir = Math.random() > 0.5 ? 1 : -1;
          if (t.vx !== 0) { t.vx = 0; t.vy = dir * speed; }
          else { t.vy = 0; t.vx = dir * speed; }
        }

        t.x += t.vx;
        t.y += t.vy;
        t.trail.push({ x: t.x, y: t.y });
        if (t.trail.length > t.len) t.trail.shift();

        // Smooth fade in & out
        const fadeIn = Math.min(1, t.life / 45);
        const fadeOut = Math.min(1, (t.maxLife - t.life) / 55);
        const alpha = Math.max(0, Math.min(fadeIn, fadeOut)) * (isDark ? 0.2 : 0.12);

        if (t.trail.length > 2 && alpha > 0.004) {
          ctx.beginPath();
          ctx.moveTo(t.trail[0].x, t.trail[0].y);
          for (let j = 1; j < t.trail.length; j++) {
            ctx.lineTo(t.trail[j].x, t.trail[j].y);
          }
          ctx.strokeStyle = `rgba(${strokeRGB}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          // Tiny crisp square pulse head
          const head = t.trail[t.trail.length - 1];
          ctx.fillStyle = `rgba(${headRGB}, ${(alpha * 1.9).toFixed(3)})`;
          ctx.fillRect(head.x - 1.5, head.y - 1.5, 3, 3);
        }

        if (t.life >= t.maxLife || t.x < -80 || t.x > W + 80 || t.y < -80 || t.y > H + 80) {
          traces[i] = spawnTrace();
        }
      }

      window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    window.requestAnimationFrame(tick);
  }

  // 3D Crystal Cube Interactive Tilt
  function bindCubeTilt() {
    const stage = document.getElementById('cubeStage');
    const rig = document.getElementById('cubeRig');
    if (!stage || !rig) return;
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      rig.style.animationPlayState = 'paused';
      rig.style.transform = `rotateX(${(-16 - dy * 24).toFixed(1)}deg) rotateY(${(-26 + dx * 32).toFixed(1)}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      rig.style.transform = '';
      rig.style.animationPlayState = 'running';
    });
  }

  // Quick-Jump Index
  const QUICK_ITEMS = [
    { title: "Digital logic and truth table", cat: "Basic Labs", href: "./labs.html#logic", keys: "and or xor nand nor xnor not gate truth table led" },
    { title: "8-bit memory register and bitwise operations", cat: "Basic Labs", href: "./labs.html#bitwise", keys: "8-bit binary hex twos complement shift mask register" },
    { title: "Resistor colour code and Ohm's law", cat: "Basic Labs", href: "./labs.html#hardware", keys: "resistor color colour code ohm voltage current power wattage" },
    { title: "Core B.Tech and ECE courses", cat: "Roadmap", href: "./index.html#track-core", keys: "nptel mit linear algebra circuits freecodecamp" },
    { title: "Mechanical and design courses", cat: "Roadmap", href: "./index.html#track-mech", keys: "mechanics dynamics fluid cad manufacturing" },
    { title: "Computation and systems courses", cat: "Roadmap", href: "./index.html#track-systems", keys: "cs50x linux git c++17 learncpp nand2tetris" },
    { title: "Cybersecurity courses", cat: "Roadmap", href: "./index.html#track-cyber", keys: "overthewire bandit tryhackme picoctf" },
    { title: "AI and software courses", cat: "Roadmap", href: "./index.html#track-ai", keys: "python cs50p cs50ai fastai pytorch roadmap.sh" },
    { title: "Space and propulsion courses", cat: "Roadmap", href: "./index.html#track-space", keys: "aerospace rocket propulsion mit 16.50 16.512" },
    { title: "Send feedback or suggest a course", cat: "Roadmap", href: "./index.html#feedback", keys: "contact email feedback suggest broken link" },
    { title: "Software and systems (SDE) interview track", cat: "Interview Prep", href: "./placement.html#software", keys: "dsa online assessment c++ os networks dbms lld behavioural star sde" },
    { title: "Core ECE, embedded and VLSI interview track", cat: "Interview Prep", href: "./placement.html#ece", keys: "digital electronics embedded c microcontroller verilog cmos vlsi analog signals" },
    { title: "10-minute quick revision", cat: "Interview Prep", href: "./placement.html#revision", keys: "cheat sheet big-o pointers oop flip-flops revision" },
    { title: "GATE ECE syllabus", cat: "GATE Prep", href: "./gate.html#ece", keys: "electronics communication ec gate syllabus" },
    { title: "GATE CSE syllabus", cat: "GATE Prep", href: "./gate.html#cse", keys: "computer science cs gate syllabus" },
    { title: "GATE Mechanical syllabus", cat: "GATE Prep", href: "./gate.html#me", keys: "mechanical me gate syllabus" },
    { title: "GATE Electrical syllabus", cat: "GATE Prep", href: "./gate.html#ee", keys: "electrical ee gate syllabus" },
    { title: "GATE previous year papers", cat: "GATE Prep", href: "./gate.html#papers", keys: "pyq previous year question papers answer key pdf" },
    { title: "GATE formulas and short notes (PDF)", cat: "GATE Prep", href: "./gate.html#notes", keys: "formulas notes revision pdf download" },
    { title: "Project Blueprints (ECE, CSE, EEE, MECH)", cat: "Projects", href: "./projects.html", keys: "project blueprints minor major ece cse eee mech fpga risc-v lsm-tree foc" },
    { title: "Debug the Trap Arena (C/C++, Bitwise & ECE)", cat: "Debug Arena", href: "./debug.html", keys: "debug trap pointers bitwise memory padding endianness op-amp hold time cmos" },
    { title: "Experience / Playground Hub (Doom & Odin Games)", cat: "Playground", href: "./index.html#playground-hub", keys: "playground reflex chaos persona breach squad bifrost valhalla rune odinforce verdict story card" }
  ];

  function ensureQuickJumpModal() {
    if (document.getElementById('qjBackdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'qjBackdrop';
    backdrop.className = 'modal-backdrop hidden';
    backdrop.innerHTML = `
      <div class="qj-modal" role="dialog" aria-modal="true" aria-label="Quick-Jump Search">
        <div class="qj-input-wrap">
          <span class="kbd-hint" aria-hidden="true">/</span>
          <input id="qjInput" class="qj-input" type="search" placeholder="Search labs, courses, interview topics and GATE" aria-label="Search the hub" autocomplete="off">
          <button id="qjCloseBtn" type="button" class="icon-btn">Close</button>
        </div>
        <div id="qjResults" class="qj-results"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = document.getElementById('qjInput');
    const results = document.getElementById('qjResults');

    function renderQJ(q) {
      const term = (q || '').trim().toLowerCase();
      const matched = QUICK_ITEMS.filter(item => {
        if (!term) return true;
        return (`${item.title} ${item.cat} ${item.keys}`).toLowerCase().includes(term);
      });
      if (!matched.length) {
        results.innerHTML = '<div style="padding:18px;font-size:13px;color:var(--text-muted);">Nothing matches that search.</div>';
        return;
      }
      results.innerHTML = matched.map(item => `
        <a href="${item.href}" class="qj-item" data-qj-href="${item.href}">
          <span>${item.title}</span>
          <span class="tag">${item.cat}</span>
        </a>
      `).join('');
    }

    function openQJ() {
      backdrop.classList.remove('hidden');
      input.value = '';
      renderQJ('');
      setTimeout(() => input.focus(), 20);
    }

    function closeQJ() {
      backdrop.classList.add('hidden');
    }

    input.addEventListener('input', () => renderQJ(input.value));
    document.getElementById('qjCloseBtn').addEventListener('click', closeQJ);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeQJ();
      const a = e.target.closest('[data-qj-href]');
      if (a) {
        e.preventDefault();
        closeQJ();
        window.AnanthApp.navigate(a.getAttribute('data-qj-href'));
      }
    });

    let lastFocus = null;
    document.addEventListener('click', (e) => {
      if (e.target.closest('#quickJumpBtn')) { lastFocus = document.activeElement; openQJ(); }
    });
    backdrop.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = [...backdrop.querySelectorAll('input,button,a')];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    new MutationObserver(() => {
      if (backdrop.classList.contains('hidden') && lastFocus) { lastFocus.focus(); lastFocus = null; }
    }).observe(backdrop, { attributes: true, attributeFilter: ['class'] });

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (e.key === '/' && !typing) {
        e.preventDefault();
        openQJ();
      } else if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
        closeQJ();
      }
    });
  }

  function bindMenu() {
    const btn = document.getElementById('menuBtn'), nav = document.getElementById('mainNav');
    if (!btn || !nav) return;
    const set = (open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Close' : 'Menu'; };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  }

  // Blocks rise in once as they reach the screen. Anything already visible is left alone.
  function bindReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('[data-reveal], .section-head, .doors .door, .perk, #feedback .panel');
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rv');
      el.style.transitionDelay = (el.matches('.door, .perk') ? (i % 3) * 90 : 0) + 'ms';
      io.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initAmbientTechCanvas();
    bindCubeTilt();
    ensureQuickJumpModal();
    bindMenu();
    bindReveal();
  });
})();
