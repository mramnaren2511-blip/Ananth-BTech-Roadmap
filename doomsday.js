/* Ananth B.Tech Hub — FINAL DUAL-REALM EDITION (DOOM + ODIN)
   1. DOOM MODE: Pure Gravity & Reality Warp Physics (Magnetic Flux Field Lines, Dimensional Reality Rifts, Gravitational Containment Waves, Implosion-to-Shockwave Click — ZERO LIGHTNING).
   2. ODIN MODE: Raw Solar-Gold Thunder Storm (Realistic White-Hot Golden Branching Lightning, Double-Flicker Flash, Pitch Storm Obsidian — ZERO BLUE).
   3. Branch-Specific + Mode-Specific Hilarious B.Tech Quiz (5 Branches x 2 Modes) & 10 Unique 1080x1920 Artworks.
   4. Viral 1% Secret Black-Card Terminal Reward (`blackcard` 1080x1920 3D-Tilt Collector Foil PNG). */
(function () {
  const TARGET_UTC_MS = Date.parse('2026-12-17T00:00:00+05:30');
  const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCRAMBLE_CHARS = '01#X9$%&@!?/\\[]<>';
  const SFX_KEY = 'ananth_doomsday_sfx_v1';
  const ELITE_CMDS_KEY = 'ananth_terminal_cmds_v1';
  const ELITE_UNLOCK_KEY = 'ananth_elite_clearance_v1';
  const SERIAL_KEY = 'ananth_blackcard_serial_v1';
  const AGENT_NAME_KEY = 'ananth_agent_name_v1';

  function isOdin() { return document.documentElement.classList.contains('odin'); }
  function isRealmActive() { return document.documentElement.classList.contains('doomsday') || isOdin(); }

  function isEliteUnlocked() {
    try { return JSON.parse(localStorage.getItem(ELITE_UNLOCK_KEY)) === true; } catch (e) { return false; }
  }
  function getTrackedCommands() {
    try {
      const arr = JSON.parse(localStorage.getItem(ELITE_CMDS_KEY));
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function recordTerminalCommand(cmdKey) {
    const tracked = new Set(getTrackedCommands());
    const wasUnlocked = isEliteUnlocked();
    tracked.add(cmdKey);
    try { localStorage.setItem(ELITE_CMDS_KEY, JSON.stringify([...tracked])); } catch (e) {}
    if (!wasUnlocked && tracked.size >= 3) {
      try { localStorage.setItem(ELITE_UNLOCK_KEY, 'true'); } catch (e) {}
      return true;
    }
    return false;
  }
  function getBlackCardSerial() {
    try {
      const existing = localStorage.getItem(SERIAL_KEY);
      if (existing) return existing;
      const num = String(((Math.random() * 88 + 11) | 0)).padStart(4, '0');
      localStorage.setItem(SERIAL_KEY, num);
      return num;
    } catch (e) { return '0042'; }
  }
  function getSavedAgentName() {
    try { return (localStorage.getItem(AGENT_NAME_KEY) || '').trim(); } catch (e) { return ''; }
  }
  function saveAgentName(name) {
    try { if (name && name.trim()) localStorage.setItem(AGENT_NAME_KEY, name.trim().slice(0, 18)); } catch (e) {}
  }

  /* ========================================================================
     1. PURE WEB AUDIO TACTICAL SFX + DEEP THUNDER RUMBLE SYNTHESIZER
     ======================================================================== */
  const SFX = (function () {
    let ctx = null;
    let enabled = true;
    try {
      const saved = localStorage.getItem(SFX_KEY);
      if (saved !== null) enabled = JSON.parse(saved) !== false;
    } catch (e) {}

    function ensureCtx() {
      if (!enabled) return null;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
      } catch (e) { return null; }
    }

    function tone(freq, dur, type, vol, endFreq) {
      const ac = ensureCtx();
      if (!ac) return;
      try {
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol || 0.03, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain); gain.connect(ac.destination);
        osc.start(now); osc.stop(now + dur + 0.01);
      } catch (e) {}
    }

    function thunder() {
      const ac = ensureCtx();
      if (!ac) return;
      try {
        const now = ac.currentTime;
        const dur = 1.05;
        const bufSize = Math.floor(ac.sampleRate * dur);
        const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          const env = i < bufSize * 0.08 ? 1 : Math.exp(-(i - bufSize * 0.08) / (bufSize * 0.36));
          data[i] = (Math.random() * 2 - 1) * env;
        }
        const src = ac.createBufferSource(); src.buffer = buf;
        const filter = ac.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, now);
        filter.frequency.exponentialRampToValueAtTime(62, now + dur);
        const gain = ac.createGain();
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(filter); filter.connect(gain); gain.connect(ac.destination);
        src.start(now);
        tone(96, 0.42, 'sawtooth', 0.045, 38);
      } catch (e) {}
    }

    return {
      isEnabled() { return enabled; },
      setEnabled(val) { enabled = Boolean(val); try { localStorage.setItem(SFX_KEY, JSON.stringify(enabled)); } catch (e) {} },
      click() { tone(isOdin() ? 820 : 720, 0.028, 'triangle', 0.024, isOdin() ? 480 : 400); },
      key() { tone(900, 0.015, 'square', 0.012, 580); },
      ok() { tone(520, 0.075, 'triangle', 0.036, 780); setTimeout(() => tone(780, 0.11, 'sine', 0.03, 1040), 65); },
      err() { tone(180, 0.11, 'sawtooth', 0.03, 105); },
      overdrive() { tone(110, 0.36, 'sawtooth', 0.042, 340); setTimeout(() => tone(220, 0.28, 'triangle', 0.03, 520), 90); },
      thunder
    };
  })();
  window.AnanthSFX = SFX;

  document.addEventListener('click', (e) => {
    if (!isRealmActive()) return;
    if (e.target.closest('.proj-tab, .lab-tab, .gate-tab, .btn-doomsday, .rank-branch-btn, .term-chip, #doomsdayToggleBtn, #odinToggleBtn, #terminalToggleBtn')) {
      SFX.click();
    }
  });

  /* ========================================================================
     2. TACTICAL TEXT DECRYPT (400ms rAF)
     ======================================================================== */
  function decryptText(targetNode, finalText, durationMs) {
    if (!targetNode || !finalText) return;
    if (REDUCED_MOTION) { targetNode.textContent = finalText; return; }
    const dur = durationMs || 400;
    const len = finalText.length;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - start) / dur);
      const locked = Math.floor(progress * len);
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = finalText[i];
        if (i < locked || ch === ' ' || ch === '•' || ch === '–' || ch === '-' || ch === ':') out += ch;
        else out += SCRAMBLE_CHARS[(Math.random() * SCRAMBLE_CHARS.length) | 0];
      }
      targetNode.textContent = out;
      if (progress < 1) requestAnimationFrame(frame);
      else targetNode.textContent = finalText;
    }
    requestAnimationFrame(frame);
  }

  /* ========================================================================
     3. ODIN-ONLY REALISTIC SOLAR-GOLD BRANCHING LIGHTNING
     ======================================================================== */
  function buildLightningBolt(x1, y1, x2, y2, depth, jitter) {
    const main = [], branches = [];
    function subdivide(ax, ay, bx, by, d, j, isBranch) {
      if (d <= 0) { (isBranch ? branches : main).push([ax, ay, bx, by]); return; }
      const mx = (ax + bx) * 0.5 + (Math.random() - 0.5) * j;
      const my = (ay + by) * 0.5 + (Math.random() - 0.5) * j * 0.42;
      subdivide(ax, ay, mx, my, d - 1, j * 0.54, isBranch);
      subdivide(mx, my, bx, by, d - 1, j * 0.54, isBranch);
      if (!isBranch && d >= 2 && Math.random() < 0.48) {
        const ang = Math.atan2(by - ay, bx - ax) + (Math.random() > 0.5 ? 0.48 : -0.48);
        const len = Math.hypot(bx - ax, by - ay) * (0.34 + Math.random() * 0.16);
        subdivide(mx, my, mx + Math.cos(ang) * len, my + Math.sin(ang) * len, d - 2, j * 0.45, true);
      }
    }
    subdivide(x1, y1, x2, y2, depth || 5, jitter || 105, false);
    return { main, branches };
  }

  function renderSolarLightning(ctx, bolt, alpha, coreWidth) {
    ctx.save();
    ctx.lineCap = 'square';
    ctx.shadowColor = '#F59E0B'; ctx.shadowBlur = 16;
    ctx.strokeStyle = `rgba(245, 158, 11, ${(alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = (coreWidth || 1.2) + 1.4;
    ctx.beginPath();
    for (let i = 0; i < bolt.main.length; i++) { const s = bolt.main[i]; ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }
    ctx.stroke();

    ctx.shadowBlur = 10;
    ctx.strokeStyle = `rgba(250, 204, 21, ${(alpha * 0.62).toFixed(3)})`;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    for (let i = 0; i < bolt.branches.length; i++) { const s = bolt.branches[i]; ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }
    ctx.stroke();

    ctx.shadowBlur = 6; ctx.shadowColor = '#FEF08A';
    ctx.strokeStyle = `rgba(255, 251, 235, ${alpha.toFixed(3)})`;
    ctx.lineWidth = coreWidth || 1.2;
    ctx.beginPath();
    for (let i = 0; i < bolt.main.length; i++) { const s = bolt.main[i]; ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }
    ctx.stroke();
    ctx.restore();
  }

  /* ========================================================================
     4. DUAL-REALM BACKGROUND CANVAS
        DOOM: Pure Gravity, Magnetic Flux Lines & Dimensional Reality Rifts (ZERO LIGHTNING)
        ODIN: Solar-Gold Branching Lightning & Brooding Storm
     ======================================================================== */
  let triggerBgThunder = function () {};
  let triggerDoomRift = function () {};

  function initReactorCanvas() {
    if (REDUCED_MOTION || document.getElementById('doomsdayReactorCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'doomsdayReactorCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0, H = 0, dpr = 1;
    let bgSparks = [], fgSparks = [];
    let pulses = [];
    let containmentWaves = [];
    let rifts = []; // DOOM ONLY: Dimensional Reality Rifts (zero lightning)
    let odinStrikes = []; // ODIN ONLY: Solar-Gold Branching Lightning
    let flashEvents = [];
    let pointerX = -9999, pointerY = -9999;
    let smoothX = 0, smoothY = 0;
    let ringAngle = 0;
    let nextEventAt = performance.now() + 3600;
    let nextContainmentAt = performance.now() + 4500;

    function spawnSpark(isFg, randomY) {
      const isHot = Math.random() < (isFg ? 0.34 : 0.18);
      return {
        x: Math.random() * W,
        y: randomY ? Math.random() * H : H + Math.random() * 50,
        vy: isFg ? -(0.18 + Math.random() * 0.30) : -(0.38 + Math.random() * 0.54),
        vx: (Math.random() - 0.5) * (isFg ? 0.12 : 0.18),
        size: isFg ? (1.7 + Math.random() * 1.0) : (1.1 + Math.random() * 0.8),
        alpha: isFg ? (0.30 + Math.random() * 0.26) : (0.18 + Math.random() * 0.20),
        phase: Math.random() * Math.PI * 2,
        hot: isHot
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const isMobile = W < 640;
      bgSparks = Array.from({ length: isMobile ? 16 : 34 }, () => spawnSpark(false, true));
      fgSparks = Array.from({ length: isMobile ? 9 : 18 }, () => spawnSpark(true, true));
      smoothX = W * 0.72;
      smoothY = H * 0.34;
    }

    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', (e) => { pointerX = e.clientX; pointerY = e.clientY; }, { passive: true });
    }

    // Doom: 150ms inward gravitational pull -> heavy expanding emerald & gold shockwave
    // Odin: crisp thin golden-white electromagnetic pulse ring
    window.addEventListener('pointerdown', (e) => {
      if (!isRealmActive()) return;
      pulses.push({ x: e.clientX, y: e.clientY, start: performance.now(), odin: isOdin() });
      if (pulses.length > 5) pulses.shift();
    }, { passive: true });

    triggerBgThunder = function (strong) {
      const startX = W * (0.18 + Math.random() * 0.64);
      const endX = startX + (Math.random() - 0.5) * 240;
      const bolt = buildLightningBolt(startX, -10, endX, H * (0.58 + Math.random() * 0.32), 5, 110);
      const now = performance.now();
      odinStrikes.push({ bolt, start: now, dur: strong ? 560 : 420, strong: Boolean(strong) });
      flashEvents.push({ start: now, peak: strong ? 0.11 : 0.065, odin: true });
      pulses.push({ x: W * 0.5, y: H * 0.42, start: now, odin: true });
      if (pulses.length > 6) pulses.shift();
    };
    window.AnanthOdinSurge = function (strong) {
      if (!isOdin()) return;
      triggerBgThunder(Boolean(strong));
      if (strong) {
        setTimeout(() => { if (isOdin()) triggerBgThunder(true); }, 180);
      }
      if (SFX && SFX.thunder) SFX.thunder();
    };
    let prevWasOdin = isOdin();
    window.addEventListener('ananth:themechange', () => {
      const nowOdin = isOdin();
      if (nowOdin && !prevWasOdin && !REDUCED_MOTION) {
        triggerBgThunder(true);
        if (SFX && SFX.thunder) SFX.thunder();
      }
      prevWasOdin = nowOdin;
    });

    triggerDoomRift = function (strong) {
      const rx = W * (0.14 + Math.random() * 0.72);
      const ry = H * (0.18 + Math.random() * 0.58);
      const angle = (Math.random() - 0.5) * 0.55; // sleek vertical or slightly angled dimensional seam
      const halfLen = (strong ? 165 : 115) + Math.random() * 65;
      const maxWidth = strong ? 14 : 9;
      const pullers = Array.from({ length: W < 640 ? 8 : 14 }, () => ({
        side: Math.random() > 0.5 ? 1 : -1,
        dist: 36 + Math.random() * 72,
        along: (Math.random() - 0.5) * halfLen * 1.4,
        sz: 1.2 + Math.random() * 1.6,
        gold: Math.random() < 0.25
      }));
      const now = performance.now();
      rifts.push({ x: rx, y: ry, angle, halfLen, maxWidth, pullers, start: now, dur: strong ? 2100 : 1650, strong: Boolean(strong) });
      if (strong) flashEvents.push({ start: now, peak: 0.075, odin: false });
    };

    function drawPrecisionHalo(cx, cy, odin, overdrive) {
      ctx.save();
      ctx.translate(cx, cy);
      const baseR = Math.min(W, H) * 0.32;

      if (odin) {
        ctx.strokeStyle = overdrive ? 'rgba(250, 204, 21, 0.28)' : 'rgba(146, 107, 39, 0.16)';
        ctx.lineWidth = overdrive ? 1.3 : 0.9;
        for (let i = 0; i < 4; i++) {
          const a0 = ringAngle + (i * Math.PI) / 2;
          ctx.beginPath(); ctx.arc(0, 0, baseR, a0, a0 + Math.PI * 0.34); ctx.stroke();
        }
        ctx.strokeStyle = overdrive ? 'rgba(254, 240, 138, 0.24)' : 'rgba(245, 158, 11, 0.12)';
        ctx.lineWidth = 0.85;
        for (let i = 0; i < 3; i++) {
          const a0 = -ringAngle * 1.25 + (i * Math.PI * 2) / 3;
          ctx.beginPath(); ctx.arc(0, 0, baseR * 0.74, a0, a0 + Math.PI * 0.38); ctx.stroke();
        }
      } else {
        // DOOM: Magnetic Gravity-Well Field Lines curving around the rotating steel halo
        ctx.save();
        ctx.rotate(ringAngle * 0.4);
        for (let k = 1; k <= 3; k++) {
          const rx = baseR * (0.85 + k * 0.24);
          const ry = baseR * (0.42 + k * 0.16);
          ctx.strokeStyle = k === 2
            ? (overdrive ? 'rgba(39, 161, 94, 0.26)' : 'rgba(39, 161, 94, 0.13)')
            : (overdrive ? 'rgba(197, 160, 89, 0.20)' : 'rgba(138, 153, 168, 0.085)');
          ctx.lineWidth = 0.85;
          ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, k * 0.52, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();

        // Razor-thin forged-steel halo arcs
        ctx.strokeStyle = overdrive ? 'rgba(39, 161, 94, 0.30)' : 'rgba(138, 153, 168, 0.12)';
        ctx.lineWidth = overdrive ? 1.25 : 0.95;
        for (let i = 0; i < 4; i++) {
          const a0 = ringAngle + (i * Math.PI) / 2;
          ctx.beginPath(); ctx.arc(0, 0, baseR, a0, a0 + Math.PI * 0.36); ctx.stroke();
        }
        ctx.strokeStyle = overdrive ? 'rgba(197, 160, 89, 0.28)' : 'rgba(39, 161, 94, 0.12)';
        ctx.lineWidth = 0.85;
        for (let i = 0; i < 3; i++) {
          const a0 = -ringAngle * 1.3 + (i * Math.PI * 2) / 3;
          ctx.beginPath(); ctx.arc(0, 0, baseR * 0.72, a0, a0 + Math.PI * 0.42); ctx.stroke();
        }
      }

      ctx.strokeStyle = odin ? 'rgba(168, 162, 158, 0.10)' : 'rgba(138, 153, 168, 0.09)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 24; i++) {
        const a = ringAngle * 0.5 + (i * Math.PI * 2) / 24;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (baseR - 5), Math.sin(a) * (baseR - 5));
        ctx.lineTo(Math.cos(a) * (baseR + (i % 6 === 0 ? 8 : 3)), Math.sin(a) * (baseR + (i % 6 === 0 ? 8 : 3)));
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawDimensionalRift(r, now) {
      const p = (now - r.start) / r.dur;
      if (p >= 1) return false;
      // Smooth open (0..0.28) -> pulse hold (0.28..0.68) -> seal shut (0.68..1)
      let openFactor = 1;
      if (p < 0.28) openFactor = Math.sin((p / 0.28) * (Math.PI / 2));
      else if (p > 0.68) openFactor = Math.cos(((p - 0.68) / 0.32) * (Math.PI / 2));

      const w = r.maxWidth * openFactor;
      const h = r.halfLen * (0.35 + 0.65 * openFactor);

      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.rotate(r.angle);

      // Deep emerald atmospheric rift aura
      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, h * 0.85);
      aura.addColorStop(0, `rgba(39, 161, 94, ${(0.28 * openFactor).toFixed(3)})`);
      aura.addColorStop(0.5, `rgba(15, 61, 36, ${(0.16 * openFactor).toFixed(3)})`);
      aura.addColorStop(1, 'rgba(5, 7, 6, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.ellipse(0, 0, w * 7 + 28, h * 1.05, 0, 0, Math.PI * 2); ctx.fill();

      // Sleek tapered dimensional fracture seam (no jagged lightning)
      ctx.shadowColor = '#27A15E';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(0, -h);
      ctx.quadraticCurveTo(w, 0, 0, h);
      ctx.quadraticCurveTo(-w, 0, 0, -h);
      ctx.closePath();
      ctx.fillStyle = `rgba(5, 7, 6, ${(0.92 * openFactor).toFixed(3)})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(39, 161, 94, ${(0.88 * openFactor).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glowing white-green inner core line (#DCFCE7)
      ctx.shadowColor = '#DCFCE7';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = `rgba(220, 252, 231, ${(0.85 * openFactor).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.8, w * 0.22);
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.82);
      ctx.lineTo(0, h * 0.82);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Dark-emerald & gold particles pulling inward toward the rift seam
      for (let i = 0; i < r.pullers.length; i++) {
        const pt = r.pullers[i];
        const pullP = Math.min(1, p * 1.15);
        const curDist = pt.dist * (1 - pullP * pullP);
        const px = pt.side * curDist;
        const py = pt.along * (1 - pullP * 0.3);
        const pa = openFactor * (1 - pullP * 0.5) * 0.72;
        ctx.fillStyle = pt.gold ? `rgba(197, 160, 89, ${pa.toFixed(3)})` : `rgba(39, 161, 94, ${pa.toFixed(3)})`;
        ctx.fillRect(px - pt.sz * 0.5, py - pt.sz * 0.5, pt.sz, pt.sz);
      }

      ctx.restore();
      return true;
    }

    function tick(now) {
      requestAnimationFrame(tick);
      if (!isRealmActive()) return;

      const odin = isOdin();
      const overdrive = document.documentElement.classList.contains('doomsday-overdrive');
      const speedMul = overdrive ? 2.6 : 1.0;

      ctx.clearRect(0, 0, W, H);

      // 1. Volumetric Atmospheric Clouds
      const m1x = W * (0.26 + 0.14 * Math.sin(now * 0.00016));
      const m1y = H * (0.28 + 0.10 * Math.cos(now * 0.00014));
      const mist1 = ctx.createRadialGradient(m1x, m1y, 20, m1x, m1y, Math.max(W, H) * 0.52);
      if (odin) {
        mist1.addColorStop(0, overdrive ? 'rgba(180, 83, 9, 0.24)' : 'rgba(146, 107, 39, 0.16)');
        mist1.addColorStop(0.55, 'rgba(38, 31, 20, 0.10)');
        mist1.addColorStop(1, 'rgba(6, 5, 3, 0)');
      } else {
        mist1.addColorStop(0, overdrive ? 'rgba(39, 161, 94, 0.34)' : 'rgba(15, 61, 36, 0.32)');
        mist1.addColorStop(0.55, 'rgba(30, 130, 76, 0.11)');
        mist1.addColorStop(1, 'rgba(5, 7, 6, 0)');
      }
      ctx.fillStyle = mist1;
      ctx.fillRect(0, 0, W, H);

      const m2x = W * (0.76 + 0.12 * Math.cos(now * 0.00013));
      const m2y = H * (0.74 + 0.12 * Math.sin(now * 0.00015));
      const mist2 = ctx.createRadialGradient(m2x, m2y, 20, m2x, m2y, Math.max(W, H) * 0.48);
      if (odin) {
        mist2.addColorStop(0, overdrive ? 'rgba(245, 158, 11, 0.18)' : 'rgba(180, 83, 9, 0.11)');
        mist2.addColorStop(0.6, 'rgba(20, 15, 9, 0.06)');
        mist2.addColorStop(1, 'rgba(6, 5, 3, 0)');
      } else {
        mist2.addColorStop(0, overdrive ? 'rgba(39, 161, 94, 0.24)' : 'rgba(15, 61, 36, 0.20)');
        mist2.addColorStop(0.6, 'rgba(15, 61, 36, 0.05)');
        mist2.addColorStop(1, 'rgba(5, 7, 6, 0)');
      }
      ctx.fillStyle = mist2;
      ctx.fillRect(0, 0, W, H);

      // 2. Halo + Doom Magnetic Gravity-Well Field Lines
      const tx = pointerX > 0 ? (W * 0.5 + (pointerX - W * 0.5) * 0.2) : W * 0.72;
      const ty = pointerY > 0 ? (H * 0.5 + (pointerY - H * 0.5) * 0.2) : H * 0.34;
      smoothX += (tx - smoothX) * 0.028;
      smoothY += (ty - smoothY) * 0.028;
      ringAngle += 0.0016 * speedMul;
      drawPrecisionHalo(smoothX, smoothY, odin, overdrive);

      // 3. Rising Embers / Charged Static Sparks
      function drawLayer(list, isFg) {
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          s.y += s.vy * speedMul;
          s.x += (s.vx + Math.sin(now * 0.001 + s.phase) * (isFg ? 0.14 : 0.09)) * speedMul;
          if (s.y < -24 || s.x < -24 || s.x > W + 24) { list[i] = spawnSpark(isFg, false); continue; }
          const flicker = 0.72 + 0.28 * Math.sin(now * 0.0034 + s.phase);
          const a = Math.min(0.65, s.alpha * flicker * (overdrive ? 1.5 : 1));
          ctx.fillStyle = odin
            ? (s.hot ? `rgba(254, 240, 138, ${a.toFixed(3)})` : `rgba(245, 158, 11, ${a.toFixed(3)})`)
            : (s.hot ? `rgba(197, 160, 89, ${a.toFixed(3)})` : `rgba(39, 161, 94, ${a.toFixed(3)})`);
          ctx.fillRect(s.x, s.y, s.size, s.size);
        }
      }
      drawLayer(bgSparks, false);
      drawLayer(fgSparks, true);

      // 4A. DOOM ONLY: Heavy Gravitational Containment Waves (every 6s)
      if (!odin && now >= nextContainmentAt) {
        containmentWaves.push({ x: smoothX, y: smoothY, start: now });
        nextContainmentAt = now + 6000;
      }
      for (let i = containmentWaves.length - 1; i >= 0; i--) {
        const cw = containmentWaves[i];
        const p = Math.max(0, (now - cw.start) / 2400);
        if (p >= 1 || odin) { containmentWaves.splice(i, 1); continue; }
        const maxR = Math.max(W, H) * 0.68;
        const r = Math.min(W, H) * 0.24 + (1 - Math.pow(1 - p, 2.2)) * maxR;
        const a = (1 - p) * (overdrive ? 0.36 : 0.22);
        ctx.strokeStyle = `rgba(39, 161, 94, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.arc(cw.x, cw.y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = `rgba(197, 160, 89, ${(a * 0.65).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.arc(cw.x, cw.y, r * 0.94, 0, Math.PI * 2); ctx.stroke();
      }

      // 4B. Periodic Realm Signature Events (DOOM: Dimensional Rifts 4-6s | ODIN: Solar-Gold Lightning 4-6s)
      if (now >= nextEventAt) {
        if (odin) {
          triggerBgThunder(false);
          nextEventAt = now + 4000 + Math.random() * 2000;
        } else {
          triggerDoomRift(overdrive);
          nextEventAt = now + (overdrive ? 1800 : 4000 + Math.random() * 2000);
        }
      }

      // Draw active Doom Dimensional Rifts (zero lightning!)
      for (let i = rifts.length - 1; i >= 0; i--) {
        if (odin || !drawDimensionalRift(rifts[i], now)) rifts.splice(i, 1);
      }

      // Atmospheric flashes
      for (let i = flashEvents.length - 1; i >= 0; i--) {
        const fe = flashEvents[i];
        const dt = now - fe.start;
        if (dt > 340) { flashEvents.splice(i, 1); continue; }
        let intensity = 0;
        if (dt < 70) intensity = (1 - dt / 70) * fe.peak;
        else if (dt > 120 && dt < 220) intensity = (1 - (dt - 120) / 100) * (fe.peak * 0.65);
        if (intensity > 0.002) {
          ctx.fillStyle = fe.odin
            ? `rgba(250, 204, 21, ${intensity.toFixed(3)})`
            : `rgba(39, 161, 94, ${intensity.toFixed(3)})`;
          ctx.fillRect(0, 0, W, H);
        }
      }

      // Draw active Odin Solar-Gold Lightning strikes (ODIN ONLY)
      for (let i = odinStrikes.length - 1; i >= 0; i--) {
        const d = odinStrikes[i];
        const p = Math.max(0, (now - d.start) / d.dur);
        if (p >= 1 || !odin) { odinStrikes.splice(i, 1); continue; }
        const flickerMul = (p > 0.22 && p < 0.34) ? 0.35 : 1;
        const alpha = Math.max(0, (1 - p) * (d.strong ? 0.92 : 0.60) * flickerMul);
        renderSolarLightning(ctx, d.bolt, alpha, d.strong ? 1.4 : 1.15);
      }

      // 5. Click / Tap Pulses (DOOM: 150ms inward gravity pull -> heavy expanding shockwave | ODIN: golden-white ring)
      for (let i = pulses.length - 1; i >= 0; i--) {
        const sw = pulses[i];
        const dt = Math.max(0, now - sw.start);
        if (sw.odin) {
          const p = dt / 440;
          if (p >= 1) { pulses.splice(i, 1); continue; }
          const rad = (1 - Math.pow(1 - p, 3)) * 145;
          const alpha = (1 - p) * 0.42;
          ctx.strokeStyle = `rgba(254, 240, 138, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2 * (1 - p * 0.45);
          ctx.beginPath(); ctx.arc(sw.x, sw.y, rad, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = `rgba(245, 158, 11, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath(); ctx.arc(sw.x, sw.y, rad * 0.74, 0, Math.PI * 2); ctx.stroke();
        } else {
          if (dt > 600) { pulses.splice(i, 1); continue; }
          if (dt < 150) {
            // Phase 1: 150ms inward gravitational pull ring
            const p = dt / 150;
            const rad = 82 * (1 - p * p) + 6;
            const alpha = (0.2 + 0.55 * p);
            ctx.strokeStyle = `rgba(220, 252, 231, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(sw.x, sw.y, rad, 0, Math.PI * 2); ctx.stroke();
          } else {
            // Phase 2: Heavy expanding emerald & antique-gold shockwave
            const p = (dt - 150) / 450;
            const rad = 8 + (1 - Math.pow(1 - p, 3)) * 150;
            const alpha = (1 - p) * 0.48;
            ctx.strokeStyle = `rgba(39, 161, 94, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.6 * (1 - p * 0.4);
            ctx.beginPath(); ctx.arc(sw.x, sw.y, rad, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = `rgba(197, 160, 89, ${(alpha * 0.6).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath(); ctx.arc(sw.x, sw.y, rad * 0.78, 0, Math.PI * 2); ctx.stroke();
          }
        }
      }
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     5. LIVE IST COUNTDOWN + REALM-ADAPTIVE TICKER & HERO CTA SYNC
     ======================================================================== */
  function formatCountdown() {
    const diff = TARGET_UTC_MS - Date.now();
    if (diff <= 0) return '00 : 00 : 00 : 00 • LIVE';
    const totalSec = Math.floor(diff / 1000);
    const dd = Math.floor(totalSec / 86400);
    const hh = Math.floor((totalSec % 86400) / 3600);
    const mm = Math.floor((totalSec % 3600) / 60);
    const ss = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(dd)} : ${pad(hh)} : ${pad(mm)} : ${pad(ss)}`;
  }

  const DOOM_ALERTS = [
    'DOOMSDAY EDITION (DEC 10–20) • SEMESTER COLLAPSE IMMINENT',
    'DOOMSDAY EDITION (DEC 10–20) • ATTENDANCE THRESHOLD: CRITICAL',
    'DOOMSDAY EDITION (DEC 10–20) • ONLY THE PREPARED SURVIVE DEC 17'
  ];
  const ODIN_ALERTS = [
    'ODIN REALM (DEC 10–20) • THE GOLDEN STORM GATHERS',
    'ODIN REALM (DEC 10–20) • ALLFATHER WATCHES YOUR 75% ATTENDANCE',
    'ODIN REALM (DEC 10–20) • CONQUER SEMESTERS, LABS & GATE'
  ];

  function initCountdownAndRealmSync() {
    const el = document.getElementById('doomsdayCountdown');
    if (el) {
      const render = () => { el.textContent = formatCountdown(); };
      render();
      setInterval(render, 1000);
    }

    const label = document.querySelector('.doomsday-strip-label');
    let textNode = null;
    if (label) {
      for (let i = 0; i < label.childNodes.length; i++) {
        if (label.childNodes[i].nodeType === 3 && label.childNodes[i].textContent.trim().length > 4) {
          textNode = label.childNodes[i];
          break;
        }
      }
    }

    let alertIdx = 0;
    function syncRealmUI() {
      const odin = isOdin();
      const cta = document.getElementById('openDoomsdayRankBtn');
      if (cta) cta.textContent = odin ? 'Claim your Odin Rank' : 'Get your Doomsday Rank';
      if (textNode) {
        const pool = odin ? ODIN_ALERTS : DOOM_ALERTS;
        decryptText(textNode, pool[alertIdx % pool.length], 400);
      }
    }
    syncRealmUI();
    window.addEventListener('ananth:themechange', syncRealmUI);

    setInterval(() => {
      if (!isRealmActive() || !textNode) return;
      alertIdx += 1;
      const pool = isOdin() ? ODIN_ALERTS : DOOM_ALERTS;
      decryptText(textNode, pool[alertIdx % pool.length], 400);
    }, 6000);
  }

  /* ========================================================================
     6. INTERACTIVE BORDER SPOTLIGHT + STAGGERED SCROLL REVEAL
     ======================================================================== */
  function initBorderSpotlight() {
    if (REDUCED_MOTION) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let activeCard = null;
    document.addEventListener('pointermove', (e) => {
      if (!isRealmActive()) return;
      const card = e.target.closest('.door, .bp-card, .proj-card, .trap-card');
      if (activeCard && activeCard !== card) {
        activeCard.style.setProperty('--spot-on', '0');
        activeCard.style.setProperty('--mx', '-999px');
        activeCard.style.setProperty('--my', '-999px');
        activeCard = null;
      }
      if (!card) return;
      activeCard = card;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left).toFixed(1) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top).toFixed(1) + 'px');
      card.style.setProperty('--spot-on', '1');
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      if (!activeCard) return;
      if (!e.relatedTarget || !activeCard.contains(e.relatedTarget)) {
        activeCard.style.setProperty('--spot-on', '0');
        activeCard.style.setProperty('--mx', '-999px');
        activeCard.style.setProperty('--my', '-999px');
        activeCard = null;
      }
    }, { passive: true });
  }

  function initStaggeredReveal() {
    if (REDUCED_MOTION || !('IntersectionObserver' in window)) return;
    const selector = '.proj-card, .trap-card, .bp-card.course, .rail';
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('doom-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });

    function observeTargets() {
      document.querySelectorAll(selector).forEach((el, i) => {
        if (el.dataset.doomRvBound) return;
        el.dataset.doomRvBound = '1';
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) return;
        el.classList.add('doom-rv');
        el.style.transitionDelay = ((i % 4) * 55) + 'ms';
        io.observe(el);
      });
    }
    observeTargets();
    const mo = new MutationObserver(() => observeTargets());
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
  }

  /* ========================================================================
     7. 3D TILT HELPER + SECRET 1% HACKER BLACK-CARD (1080x1920 IG STORY PNG)
     ======================================================================== */
  function bind3DTilt(stage, card, glare) {
    if (!stage || !card || REDUCED_MOTION) return;
    function move(clientX, clientY) {
      const r = stage.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      const py = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
      card.style.transform = `rotateX(${((0.5 - py) * 16).toFixed(2)}deg) rotateY(${((px - 0.5) * 18).toFixed(2)}deg)`;
      if (glare) {
        glare.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        glare.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
        glare.style.setProperty('--go', '1');
      }
    }
    function reset() {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (glare) glare.style.setProperty('--go', '0');
    }
    stage.addEventListener('pointermove', (e) => move(e.clientX, e.clientY));
    stage.addEventListener('pointerleave', reset);
    stage.addEventListener('pointerup', reset);
    stage.addEventListener('pointercancel', reset);
  }

  function drawBlackCard(canvas, agentName, odin) {
    const W = 1080, H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const serial = getBlackCardSerial();
    const cmdCount = Math.max(3, getTrackedCommands().length);
    const cleanName = (agentName || 'CONSOLE OPERATOR').trim().toUpperCase().slice(0, 18);
    let seed = parseInt(serial, 10) * 137 + cmdCount * 31;
    for (let i = 0; i < cleanName.length; i++) seed = (seed * 31 + cleanName.charCodeAt(i)) & 0x7fffffff;

    // 1. Ultra-clean Matte Pitch Black (#030403)
    ctx.fillStyle = '#030403';
    ctx.fillRect(0, 0, W, H);

    // Subtle brushed horizontal metallic micro-grain
    ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
    for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1);

    // Subtle foil core aura
    const aura = ctx.createRadialGradient(540, 740, 20, 540, 740, 540);
    if (odin) {
      aura.addColorStop(0, 'rgba(250, 204, 21, 0.18)');
      aura.addColorStop(0.45, 'rgba(180, 83, 9, 0.10)');
      aura.addColorStop(1, 'rgba(3, 4, 3, 0)');
    } else {
      aura.addColorStop(0, 'rgba(39, 161, 94, 0.20)');
      aura.addColorStop(0.45, 'rgba(197, 160, 89, 0.08)');
      aura.addColorStop(1, 'rgba(3, 4, 3, 0)');
    }
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, W, H);

    // 2. Double-Chamfered Luxury Foil Frame (strictly inside IG Safe Zones: top >= 220, bottom <= 1680)
    const fx = 58, fy = 224, fw = 964, fh = 1448, cut = 52;
    function traceChamfer(x, y, w, h, c) {
      ctx.beginPath();
      ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c); ctx.lineTo(x + w, y + h - c);
      ctx.lineTo(x + w - c, y + h); ctx.lineTo(x + c, y + h); ctx.lineTo(x, y + h - c); ctx.lineTo(x, y + c);
      ctx.closePath();
    }

    const foilGrad = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh);
    if (odin) {
      foilGrad.addColorStop(0, '#926B27'); foilGrad.addColorStop(0.28, '#FEF08A');
      foilGrad.addColorStop(0.55, '#F59E0B'); foilGrad.addColorStop(0.82, '#FEF08A'); foilGrad.addColorStop(1, '#926B27');
    } else {
      foilGrad.addColorStop(0, '#1E824C'); foilGrad.addColorStop(0.28, '#C5A059');
      foilGrad.addColorStop(0.55, '#27A15E'); foilGrad.addColorStop(0.82, '#E5C687'); foilGrad.addColorStop(1, '#1E824C');
    }

    traceChamfer(fx, fy, fw, fh, cut);
    ctx.fillStyle = 'rgba(7, 9, 8, 0.94)';
    ctx.fill();
    ctx.strokeStyle = foilGrad;
    ctx.lineWidth = 4.5;
    ctx.stroke();

    traceChamfer(fx + 14, fy + 14, fw - 28, fh - 28, cut - 8);
    ctx.strokeStyle = odin ? 'rgba(254, 240, 138, 0.45)' : 'rgba(197, 160, 89, 0.52)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 3. Top Classification + Limited Serial Number
    const lx = 114;
    ctx.fillStyle = odin ? '#FACC15' : '#C5A059';
    ctx.font = '800 22px monospace';
    ctx.fillText('SECRET ACCESS  //  ONLY 1% FOUND THIS', lx, 294);

    ctx.fillStyle = '#8A99A8';
    ctx.font = '700 20px monospace';
    ctx.fillText(`NO. ${serial} / LIMITED DEC 2026`, lx, 330);

    // Top-right 1% diamond seal
    ctx.strokeStyle = odin ? '#FEF08A' : '#C5A059';
    ctx.lineWidth = 2;
    ctx.strokeRect(844, 266, 120, 62);
    ctx.fillStyle = odin ? '#FEF08A' : '#C5A059';
    ctx.font = '900 30px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1%', 904, 308);
    ctx.textAlign = 'left';

    ctx.fillStyle = odin ? '#261F14' : '#1B2620';
    ctx.fillRect(lx, 360, 852, 2);

    // 4. Centerpiece: Holographic Foil Monogram / Sovereign Sigil (centered at 540, 675)
    ctx.save();
    ctx.translate(540, 675);
    const sigilPrimary = odin ? '#FACC15' : '#27A15E';
    const sigilGold = odin ? '#FEF08A' : '#C5A059';

    // Concentric precision foil rings
    [232, 198, 152].forEach((r, idx) => {
      ctx.strokeStyle = idx === 1 ? sigilGold : (idx === 0 ? 'rgba(148, 163, 184, 0.35)' : sigilPrimary);
      ctx.lineWidth = idx === 1 ? 2.5 : 1.5;
      ctx.beginPath(); ctx.arc(0, 0, r, idx * 0.7, idx * 0.7 + Math.PI * 1.72); ctx.stroke();
    });

    if (odin) {
      // 8-Point Asgardian Star-Astrolabe Sigil
      ctx.shadowColor = '#F59E0B'; ctx.shadowBlur = 22;
      for (let i = 0; i < 2; i++) {
        ctx.save(); ctx.rotate((i * Math.PI) / 4);
        ctx.strokeStyle = i === 0 ? '#FEF08A' : '#F59E0B';
        ctx.lineWidth = 3.5;
        ctx.strokeRect(-118, -118, 236, 236);
        ctx.restore();
      }
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#030403';
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#FEF08A'; ctx.font = '900 58px monospace'; ctx.textAlign = 'center';
      ctx.fillText('>_', 0, 20);
    } else {
      // Hexagonal Sovereign Sigil + Twin-Chevron Armored Lattice
      ctx.shadowColor = '#27A15E'; ctx.shadowBlur = 22;
      const drawHex = (rad, col, lw) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 - Math.PI / 6;
          const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
      };
      drawHex(174, '#C5A059', 3.5);
      drawHex(126, '#27A15E', 3);
      ctx.shadowBlur = 0;
      // Twin-chevron lattice
      ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-78, -42); ctx.lineTo(0, -88); ctx.lineTo(78, -42);
      ctx.moveTo(-78, 42); ctx.lineTo(0, 88); ctx.lineTo(78, 42);
      ctx.stroke();
      ctx.fillStyle = '#DCFCE7'; ctx.font = '900 56px monospace'; ctx.textAlign = 'center';
      ctx.fillText('>_', 0, 20);
    }
    ctx.restore();

    // 5. Bold Flex Copy
    ctx.textAlign = 'center';
    ctx.fillStyle = odin ? '#FEF08A' : '#F1F5F9';
    ctx.font = '900 66px sans-serif';
    ctx.fillText(odin ? 'CHOSEN OF ASGARD' : "DOOM'S INNER CIRCLE", 540, 1020);

    ctx.fillStyle = odin ? '#FACC15' : '#C5A059';
    ctx.fillRect(465, 1046, 150, 4);

    ctx.fillStyle = '#A8A29E';
    ctx.font = '600 28px sans-serif';
    ctx.fillText('"You browsed the site. I cracked the console."', 540, 1098);
    ctx.textAlign = 'left';

    // 6. Agent Plate + Verified Console Operator Gold Foil Stamp
    const plateY = 1168;
    ctx.fillStyle = '#080B09';
    ctx.fillRect(lx, plateY, 852, 118);
    ctx.strokeStyle = odin ? '#F59E0B' : '#C5A059';
    ctx.lineWidth = 2;
    ctx.strokeRect(lx, plateY, 852, 118);
    ctx.fillStyle = sigilPrimary;
    ctx.fillRect(lx, plateY, 8, 118);

    ctx.fillStyle = '#8A99A8';
    ctx.font = '700 18px monospace';
    ctx.fillText('OPERATOR', lx + 28, plateY + 38);
    ctx.fillText('COMMANDS MASTERED', lx + 560, plateY + 38);

    ctx.fillStyle = '#FFFBEB';
    ctx.font = cleanName.length > 13 ? '800 30px sans-serif' : '800 36px sans-serif';
    ctx.fillText(cleanName, lx + 28, plateY + 88);

    ctx.fillStyle = sigilGold;
    ctx.font = '900 38px monospace';
    ctx.fillText(String(cmdCount).padStart(2, '0'), lx + 560, plateY + 88);

    // Tilted VERIFIED CONSOLE OPERATOR gold foil stamp
    ctx.save();
    ctx.translate(540, 1396);
    ctx.rotate((-3 * Math.PI) / 180);
    ctx.fillStyle = odin ? 'rgba(245, 158, 11, 0.14)' : 'rgba(197, 160, 89, 0.12)';
    ctx.fillRect(-260, -40, 520, 80);
    ctx.strokeStyle = sigilGold;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-260, -40, 520, 80);
    ctx.strokeStyle = 'rgba(255, 251, 235, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-252, -32, 504, 64);
    ctx.textAlign = 'center';
    ctx.fillStyle = sigilGold;
    ctx.font = '800 25px monospace';
    ctx.fillText('VERIFIED CONSOLE OPERATOR', 0, 9);
    ctx.restore();

    // 7. Bottom Safe-Zone Callout + 2D Matrix Code
    const footY = 1516;
    ctx.fillStyle = odin ? '#261F14' : '#1B2620';
    ctx.fillRect(lx, footY, 852, 2);

    const mx = lx, my = footY + 24, cell = 11;
    ctx.strokeStyle = sigilGold; ctx.lineWidth = 1.5;
    ctx.strokeRect(mx - 5, my - 5, cell * 8 + 10, cell * 8 + 10);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const bit = ((seed >> ((r * 8 + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        const corner = (r < 2 && c < 2) || (r < 2 && c > 5) || (r > 5 && c < 2);
        if (corner || bit) {
          ctx.fillStyle = corner ? sigilGold : '#FFFBEB';
          ctx.fillRect(mx + c * cell, my + r * cell, cell - 2, cell - 2);
        }
      }
    }

    ctx.fillStyle = '#FFFBEB';
    ctx.font = '800 24px monospace';
    ctx.fillText('FIND THE >_ CONSOLE AT', lx + 124, footY + 58);
    ctx.fillStyle = sigilGold;
    ctx.font = '900 28px monospace';
    ctx.fillText('ANANTH B.TECH HUB', lx + 124, footY + 96);
  }

  function openBlackCardModal(initialName) {
    let backdrop = document.getElementById('blackCardBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'blackCardBackdrop';
      backdrop.className = 'doom-backdrop hidden';
      backdrop.innerHTML = `
        <div class="doom-modal bc-modal" role="dialog" aria-modal="true" aria-label="Secret 1% Hacker Black-Card">
          <div class="doom-modal-head">
            <span class="doom-modal-title">SECRET 1% BLACK-CARD // 9:16 FOIL PNG</span>
            <button id="bcCloseBtn" type="button" class="doom-modal-close">CLOSE</button>
          </div>
          <div class="doom-modal-body" style="justify-items:center;">
            <div class="bc-name-row">
              <input id="bcNameInput" class="rank-input" type="text" maxlength="18" placeholder="YOUR NAME FOR CARD">
            </div>
            <div id="bcTiltStage" class="rank-tilt-stage">
              <div id="bcTiltCard" class="rank-tilt-card">
                <canvas id="blackCardCanvas" class="rank-canvas-preview" aria-label="Secret 1% Black-Card Poster"></canvas>
                <div id="bcTiltGlare" class="rank-tilt-glare" aria-hidden="true"></div>
              </div>
            </div>
            <div class="rank-actions">
              <button id="bcDownloadBtn" type="button" class="doom-btn-primary">Download 9:16 Secret Story PNG</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);

      const nameInput = document.getElementById('bcNameInput');
      const canvas = document.getElementById('blackCardCanvas');
      const renderCard = () => {
        const nm = (nameInput.value || '').trim();
        if (nm) saveAgentName(nm);
        drawBlackCard(canvas, nm || 'CONSOLE OPERATOR', isOdin());
      };

      nameInput.addEventListener('input', renderCard);
      document.getElementById('bcDownloadBtn').addEventListener('click', () => {
        SFX.ok();
        const safe = (nameInput.value || 'Operator').trim().replace(/[^a-zA-Z0-9_-]+/g, '-') || 'Operator';
        const a = document.createElement('a');
        a.download = `Ananth-1-Percent-BlackCard-${safe}.png`;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        if (window.AnanthApp && window.AnanthApp.toast) window.AnanthApp.toast('Secret 1% Black-Card PNG downloaded');
      });
      document.getElementById('bcCloseBtn').addEventListener('click', () => backdrop.classList.add('hidden'));
      backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.classList.add('hidden'); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) backdrop.classList.add('hidden'); });
      bind3DTilt(document.getElementById('bcTiltStage'), document.getElementById('bcTiltCard'), document.getElementById('bcTiltGlare'));
    }

    const inp = document.getElementById('bcNameInput');
    const chosen = (initialName || '').trim() || getSavedAgentName();
    if (inp) inp.value = chosen;
    drawBlackCard(document.getElementById('blackCardCanvas'), chosen || 'CONSOLE OPERATOR', isOdin());
    backdrop.classList.remove('hidden');
  }

  /* ========================================================================
     8. MATURE SOVEREIGN TERMINAL (>_) + SECRET 1% BLACKCARD REWARD
     ======================================================================== */
  const DECREES = [
    'DOOM DOES NOT BEG FOR ATTENDANCE. DOOM NEGOTIATES WITH THE HOD.',
    'A 7.5 CGPA WITH BARE-METAL SKILLS CONQUERS A 9.5 CGPA BUILT ON MEMORIZED PDFS.',
    'THE COMPILER DOES NOT CARE ABOUT YOUR FEELINGS. FIX THE POINTER AND MOVE ON.',
    'SLEEP IS A TEMPORARY CONSTRUCT. THE 9 AM END-SEM IS ETERNAL.',
    'NO MULTIVERSE CAN SAVE A STUDENT WHO PUSHES DIRECTLY TO MAIN WITHOUT TESTING.',
    'KNEEL BEFORE ZERO-COPY MEMORY. EVERYTHING ELSE IS BLOAT.'
  ];
  const PROPHECIES = [
    'THE RAVENS HAVE SPOKEN: Unit 3 shall carry 20 marks tomorrow, yet you only mastered Unit 1.',
    'BY THE ALLFATHER\'S DECREE: Your code will compile cleanly on the 17th attempt at 3:42 AM.',
    'HEED THIS DECREE: One more bunk in Signals & Systems and the gates of Hall Ticket Valhalla close.',
    'WRITTEN IN BRONZE & FIRE: The external examiner will ask the exact diagram you skipped.',
    'THE ALLFATHER SEES ALL: Master pointers and GATE PYQs, and a legendary offer shall cross the storm.',
    'SOLAR VERDICT: Build real hardware and systems; let resumes speak in silicon, not buzzwords.'
  ];
  const EXCUSES = [
    'Sir, my Linux kernel panicked while compiling the assignment and wiped my Wi-Fi driver. Rebuilding the module now.',
    'Ma\'am, a sudden voltage spike in the hostel corridor fried my breadboard regulator right before I could log the final readings.',
    'Sir, Git rebase encountered a recursive merge conflict with my local branch; I am recovering the commit history as we speak.',
    'Sir, my laptop entered a mandatory 3-hour firmware BIOS update right as I was exporting the lab report PDF.',
    'Ma\'am, the university proxy blocked my package mirror during simulation, so I am re-running the testbench offline.',
    'Sir, an unexpected memory leak in the lab VM corrupted the output trace; I have isolated the pointer bug and am re-verifying.'
  ];

  let overdriveTimer = null;
  function triggerOverdrive() {
    document.documentElement.classList.add('doomsday-overdrive');
    SFX.overdrive();
    if (!isOdin()) triggerDoomRift(true);
    clearTimeout(overdriveTimer);
    overdriveTimer = setTimeout(() => document.documentElement.classList.remove('doomsday-overdrive'), 5000);
    if (window.AnanthApp && window.AnanthApp.toast) {
      window.AnanthApp.toast(isOdin() ? 'SOLAR STORM SURGE ACTIVE (5.0s)' : 'DOOMSDAY OVERDRIVE ACTIVE (5.0s)');
    }
  }

  function initTerminal() {
    if (document.getElementById('terminalBackdrop')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'terminalBackdrop';
    backdrop.className = 'doom-backdrop hidden';
    backdrop.innerHTML = `
      <div class="doom-modal term-modal" role="dialog" aria-modal="true" aria-label="Ananth B.Tech Hub Sovereign Terminal">
        <div class="doom-modal-head">
          <span class="doom-modal-title">
            <span id="termTitleText">&gt;_ DOOM // SOVEREIGN CONSOLE</span>
            <span id="termEliteBadge" class="term-elite-badge ${isEliteUnlocked() ? '' : 'hidden'}">TOP 1%</span>
          </span>
          <button id="termCloseBtn" type="button" class="doom-modal-close">ESC</button>
        </div>
        <div class="doom-modal-body" style="gap:12px;">
          <div id="termScreenWrap" class="term-screen-wrap">
            <div id="termOutput" class="term-output" aria-live="polite"></div>
          </div>
          <form id="termForm" class="term-input-row" autocomplete="off">
            <span id="termPromptEl" class="term-prompt">doom@ananth:~$</span>
            <input id="termInput" class="term-input" type="text" placeholder="type 'help' or tap a command..." aria-label="Terminal command input">
          </form>
          <div id="termChips" class="term-chips" aria-label="Quick commands"></div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const screenWrap = document.getElementById('termScreenWrap');
    const out = document.getElementById('termOutput');
    const form = document.getElementById('termForm');
    const input = document.getElementById('termInput');
    const titleEl = document.getElementById('termTitleText');
    const promptEl = document.getElementById('termPromptEl');
    const chipsEl = document.getElementById('termChips');

    const history = [];
    let histIdx = -1;
    let lastDecree = -1, lastExcuse = -1, lastProphecy = -1;
    let fxCancel = null;

    function currentPrompt() { return isOdin() ? 'odin@asgard:~$' : 'doom@ananth:~$'; }

    function syncTerminalRealm() {
      const odin = isOdin();
      const elite = isEliteUnlocked();
      const eb = document.getElementById('termEliteBadge');
      if (eb) eb.classList.toggle('hidden', !elite);
      if (titleEl) titleEl.textContent = odin ? '>_ ODIN // ASGARDIAN CONSOLE' : '>_ DOOM // SOVEREIGN CONSOLE';
      if (promptEl) promptEl.textContent = currentPrompt();
      const chips = odin
        ? ['help', 'thunder', 'bifrost', 'storm', 'solar', 'runes', 'prophecy', 'bunk 40 55', 'realm', 'sfx', 'clear']
        : ['help', 'reactor', 'matrix', 'overdrive', 'decree', 'bunk 40 55', 'excuse', 'realm', 'sfx', 'clear'];
      if (elite) chips.splice(1, 0, 'blackcard');
      if (chipsEl) {
        chipsEl.innerHTML = chips.map((c) => `<button type="button" class="term-chip ${c === 'blackcard' ? 'term-chip-gold' : ''}" data-term-cmd="${c}">${c}</button>`).join('');
      }
    }

    function appendLine(text, cls) {
      const div = document.createElement('div');
      div.className = cls;
      div.textContent = text;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
      return div;
    }

    function bootBanner() {
      out.innerHTML = '';
      if (isOdin()) {
        appendLine('ASGARD_OS [ODIN SOLAR REALM — DEC 10–20, 2026]', 'term-line-sys');
        appendLine('Commands: thunder | bifrost | storm | solar | runes | prophecy | realm', 'term-line-sys');
      } else {
        appendLine('ANANTH_OS [DOOM SOVEREIGN — DEC 10–20, 2026]', 'term-line-sys');
        appendLine('Commands: reactor | matrix | overdrive | decree | bunk <att> <tot> | realm', 'term-line-sys');
      }
      if (isEliteUnlocked()) appendLine('SECRET CLEARANCE ACTIVE — Type "blackcard" to forge your 1% IG Story Pass.', 'term-line-gold');
      else appendLine(`Run 3 unique commands to unlock SECRET 1% CLEARANCE. Audio SFX: ${SFX.isEnabled() ? 'ON' : 'OFF'}`, 'term-line-sys');
    }

    syncTerminalRealm();
    bootBanner();
    window.addEventListener('ananth:themechange', syncTerminalRealm);

    function clearOverlayFx() { if (fxCancel) { fxCancel(); fxCancel = null; } }

    function runTerminalOverlay(durationMs, onStartMsg, onEndMsg, drawFactory) {
      clearOverlayFx();
      const mc = document.createElement('canvas');
      mc.className = 'term-matrix-canvas';
      screenWrap.appendChild(mc);
      const mctx = mc.getContext('2d');
      mc.width = out.clientWidth || 600;
      mc.height = out.clientHeight || 298;
      appendLine(onStartMsg, 'term-line-accent');
      let alive = true;
      const start = performance.now(), end = start + durationMs;
      const drawFrame = drawFactory(mctx, mc.width, mc.height);
      fxCancel = () => { alive = false; mc.remove(); };
      function loop(now) {
        if (!alive) return;
        if (now >= end) { clearOverlayFx(); if (onEndMsg) appendLine(onEndMsg, 'term-line-sys'); return; }
        drawFrame(now - start, (now - start) / durationMs);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    }

    function handleMatrix() {
      SFX.overdrive();
      runTerminalOverlay(6000, '[MATRIX STREAM INITIATED — 6.0s]', '[MATRIX STREAM TERMINATED]', (mctx, w, h) => {
        const fs = 14, cols = Math.max(10, Math.floor(w / fs));
        const drops = Array.from({ length: cols }, () => (Math.random() * -20) | 0);
        const glyphs = '01A9F4X#Z$%&<>[]';
        return () => {
          mctx.fillStyle = 'rgba(5, 7, 6, 0.16)'; mctx.fillRect(0, 0, w, h);
          mctx.font = `700 ${fs}px monospace`;
          for (let i = 0; i < drops.length; i++) {
            const ch = glyphs[(Math.random() * glyphs.length) | 0];
            mctx.fillStyle = Math.random() > 0.90 ? '#C5A059' : '#27A15E';
            mctx.fillText(ch, i * fs, drops[i] * fs);
            if (drops[i] * fs > h && Math.random() > 0.96) drops[i] = 0;
            drops[i] += 1;
          }
        };
      });
    }

    function handleReactor() {
      SFX.overdrive();
      runTerminalOverlay(6000, '[SOVEREIGN REACTOR TELEMETRY — 6.0s]', '[REACTOR TELEMETRY COMPLETE]', (mctx, w, h) => {
        const octV = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
        const octE = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [4, 3], [3, 5], [5, 2]];
        const cx = w * 0.34, cy = h * 0.5, scale = Math.min(w, h) * 0.3;
        function project(v, ax, ay) {
          let [x, y, z] = v;
          const cy1 = Math.cos(ay), sy1 = Math.sin(ay);
          const x1 = x * cy1 - z * sy1, z1 = x * sy1 + z * cy1;
          const cx1 = Math.cos(ax), sx1 = Math.sin(ax);
          const y2 = y * cx1 - z1 * sx1, z2 = y * sx1 + z1 * cx1;
          const p = 2.6 / (2.6 - z2);
          return [cx + x1 * scale * p, cy + y2 * scale * p];
        }
        return (elapsed) => {
          mctx.fillStyle = '#050706'; mctx.fillRect(0, 0, w, h);
          const g = mctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.4);
          g.addColorStop(0, 'rgba(39, 161, 94, 0.32)'); g.addColorStop(0.6, 'rgba(15, 61, 36, 0.14)'); g.addColorStop(1, 'rgba(5, 7, 6, 0)');
          mctx.fillStyle = g; mctx.beginPath(); mctx.arc(cx, cy, scale * 1.4, 0, Math.PI * 2); mctx.fill();
          const ay = elapsed * 0.0014, ax = elapsed * 0.0008;
          mctx.strokeStyle = 'rgba(197, 160, 89, 0.45)'; mctx.lineWidth = 1.2;
          mctx.beginPath(); mctx.ellipse(cx, cy, scale * 1.15, scale * 0.36, Math.sin(ay * 0.5) * 0.3, 0, Math.PI * 2); mctx.stroke();
          const pts = octV.map((v) => project(v, ax, ay));
          mctx.strokeStyle = '#27A15E'; mctx.lineWidth = 1.5; mctx.beginPath();
          octE.forEach(([a, b]) => { mctx.moveTo(pts[a][0], pts[a][1]); mctx.lineTo(pts[b][0], pts[b][1]); }); mctx.stroke();
          pts.forEach(([px, py]) => { mctx.fillStyle = '#C5A059'; mctx.fillRect(px - 2.5, py - 2.5, 5, 5); });
          const wx = w * 0.58, wy = h * 0.52, ww = w * 0.36;
          mctx.strokeStyle = '#1B2620'; mctx.strokeRect(wx, wy - 56, ww, 112);
          mctx.strokeStyle = '#27A15E'; mctx.lineWidth = 1.6; mctx.beginPath();
          for (let x = 0; x <= ww; x += 3) {
            const t = x / ww, amp = Math.sin(t * Math.PI) * 34;
            const y = wy + Math.sin(t * 22 - elapsed * 0.012) * amp * (0.65 + 0.35 * Math.sin(elapsed * 0.004 + t * 8));
            if (x === 0) mctx.moveTo(wx + x, y); else mctx.lineTo(wx + x, y);
          }
          mctx.stroke();
          mctx.fillStyle = '#C5A059'; mctx.font = '700 11px monospace'; mctx.fillText('CORE FREQ: 4.82 GHz', wx, wy - 66);
          mctx.fillStyle = '#8A99A8'; mctx.fillText('FLUX STABILITY: 99.4%', wx, wy + 74);
        };
      });
    }

    function handleRunes() {
      SFX.overdrive();
      runTerminalOverlay(6000, '[ASGARDIAN RUNES STREAMING — 6.0s]', '[RUNE STREAM SEALED]', (mctx, w, h) => {
        const fs = 16, cols = Math.max(10, Math.floor(w / fs));
        const drops = Array.from({ length: cols }, () => (Math.random() * -18) | 0);
        const runes = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
        return () => {
          mctx.fillStyle = 'rgba(6, 5, 3, 0.16)'; mctx.fillRect(0, 0, w, h);
          mctx.font = `700 ${fs}px monospace`;
          for (let i = 0; i < drops.length; i++) {
            const ch = runes[(Math.random() * runes.length) | 0];
            mctx.fillStyle = Math.random() > 0.78 ? '#FEF08A' : '#F59E0B';
            mctx.fillText(ch, i * fs, drops[i] * fs);
            if (drops[i] * fs > h && Math.random() > 0.95) drops[i] = 0;
            drops[i] += 1;
          }
        };
      });
    }

    function handleSolar() {
      SFX.overdrive();
      runTerminalOverlay(6000, '[SOLAR ASTROLABE INITIALIZED — 6.0s]', '[ASTROLABE LOCKED — STORM CONTAINED]', (mctx, w, h) => {
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.38;
        const sparks = Array.from({ length: 32 }, () => ({ x: Math.random() * w, y: Math.random() * h, vy: -(0.6 + Math.random() * 1.4), sz: 1 + Math.random() * 1.6 }));
        let bolt = buildLightningBolt(cx - R, cy - 20, cx + R, cy + 20, 4, 42), nextBolt = 450;
        return (elapsed) => {
          mctx.fillStyle = 'rgba(6, 5, 3, 0.25)'; mctx.fillRect(0, 0, w, h);
          const g = mctx.createRadialGradient(cx, cy, 4, cx, cy, R * 1.3);
          g.addColorStop(0, 'rgba(254, 240, 138, 0.35)'); g.addColorStop(0.35, 'rgba(245, 158, 11, 0.18)'); g.addColorStop(1, 'rgba(6, 5, 3, 0)');
          mctx.fillStyle = g; mctx.beginPath(); mctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2); mctx.fill();
          const a = elapsed * 0.0012;
          mctx.strokeStyle = '#F59E0B'; mctx.lineWidth = 1.4; mctx.beginPath(); mctx.arc(cx, cy, R, a, a + Math.PI * 1.6); mctx.stroke();
          mctx.strokeStyle = '#926B27'; mctx.lineWidth = 1.1; mctx.beginPath(); mctx.ellipse(cx, cy, R * 0.92, R * 0.42, a * 0.7, 0, Math.PI * 2); mctx.stroke();
          mctx.strokeStyle = '#FEF08A'; mctx.lineWidth = 1.1; mctx.beginPath(); mctx.ellipse(cx, cy, R * 0.72, R * 0.28, -a * 1.1, 0, Math.PI * 2); mctx.stroke();
          if (elapsed > nextBolt) {
            const a1 = Math.random() * Math.PI * 2, a2 = a1 + Math.PI * (0.6 + Math.random() * 0.7);
            bolt = buildLightningBolt(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R, cx + Math.cos(a2) * R, cy + Math.sin(a2) * R, 4, 34);
            nextBolt = elapsed + 360 + Math.random() * 420;
          }
          renderSolarLightning(mctx, bolt, 0.72, 1.0);
          sparks.forEach((s) => { s.y += s.vy; if (s.y < 0) { s.y = h; s.x = Math.random() * w; } mctx.fillStyle = s.sz > 1.8 ? '#FEF08A' : '#F59E0B'; mctx.fillRect(s.x, s.y, s.sz, s.sz); });
        };
      });
    }

    function handleThunder() {
      SFX.thunder();
      triggerBgThunder(true);
      runTerminalOverlay(950, '[SOLAR THUNDER STRIKE SUMMONED]', '[STORM SUBSIDED — THE REALM TREMBLES]', (mctx, w, h) => {
        const bolt1 = buildLightningBolt(w * 0.28, 0, w * 0.64, h, 5, 86);
        const bolt2 = buildLightningBolt(w * 0.72, 0, w * 0.40, h, 4, 72);
        return (_, prog) => {
          mctx.clearRect(0, 0, w, h);
          const flash = (prog < 0.14 ? (1 - prog / 0.14) : (prog > 0.24 && prog < 0.38 ? (1 - (prog - 0.24) / 0.14) * 0.55 : 0)) * 0.22;
          if (flash > 0.008) { mctx.fillStyle = `rgba(250, 204, 21, ${flash.toFixed(3)})`; mctx.fillRect(0, 0, w, h); }
          const alpha = Math.max(0, 1 - prog * 1.12);
          renderSolarLightning(mctx, bolt1, alpha, 1.4);
          renderSolarLightning(mctx, bolt2, alpha * 0.75, 1.0);
        };
      });
    }

    function handleBifrost() {
      SFX.thunder();
      triggerBgThunder(true);
      runTerminalOverlay(4200, '[BIFROST BRIDGE ALIGNMENT — GOLDEN CONDUIT OPEN]', '[BIFROST SEALED — REALMS LOCKED]', (mctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        return (elapsed, prog) => {
          mctx.fillStyle = 'rgba(6, 5, 3, 0.22)';
          mctx.fillRect(0, 0, w, h);
          const beamW = Math.max(12, Math.sin(prog * Math.PI) * 140);
          const grad = mctx.createLinearGradient(cx - beamW, 0, cx + beamW, 0);
          grad.addColorStop(0, 'rgba(200, 155, 43, 0)');
          grad.addColorStop(0.28, 'rgba(245, 158, 11, 0.35)');
          grad.addColorStop(0.5, 'rgba(254, 240, 138, 0.85)');
          grad.addColorStop(0.72, 'rgba(245, 158, 11, 0.35)');
          grad.addColorStop(1, 'rgba(200, 155, 43, 0)');
          mctx.fillStyle = grad;
          mctx.fillRect(cx - beamW, 0, beamW * 2, h);
          for (let r = 1; r <= 3; r++) {
            const rad = ((elapsed * 0.16 + r * 58) % 180) + 22;
            mctx.strokeStyle = `rgba(250, 204, 21, ${(1 - rad / 210) * 0.65})`;
            mctx.lineWidth = 1.6;
            mctx.beginPath();
            mctx.ellipse(cx, cy, rad * 1.4, rad * 0.34, 0, 0, Math.PI * 2);
            mctx.stroke();
          }
        };
      });
    }

    function handleStorm() {
      SFX.thunder();
      triggerBgThunder(true);
      setTimeout(() => { if (isOdin()) triggerBgThunder(true); }, 320);
      setTimeout(() => { if (isOdin()) triggerBgThunder(true); }, 720);
      runTerminalOverlay(3400, '[ASGARDIAN STORM SURGE — MULTI-BOLT DISCHARGE]', '[STORM CONTAINED]', (mctx, w, h) => {
        let bolts = [
          buildLightningBolt(w * 0.2, 0, w * 0.48, h, 5, 82),
          buildLightningBolt(w * 0.8, 0, w * 0.52, h, 5, 82)
        ];
        let nextAt = 320;
        return (elapsed) => {
          mctx.fillStyle = 'rgba(6, 5, 3, 0.26)';
          mctx.fillRect(0, 0, w, h);
          if (elapsed > nextAt) {
            bolts = [
              buildLightningBolt(w * (0.15 + Math.random() * 0.3), 0, w * (0.3 + Math.random() * 0.4), h, 5, 84),
              buildLightningBolt(w * (0.55 + Math.random() * 0.3), 0, w * (0.3 + Math.random() * 0.4), h, 4, 70)
            ];
            nextAt = elapsed + 260 + Math.random() * 240;
          }
          bolts.forEach((b, idx) => renderSolarLightning(mctx, b, idx === 0 ? 0.92 : 0.68, idx === 0 ? 1.35 : 1.0));
        };
      });
    }

    function handleBunk(args) {
      if (args.length < 2) { appendLine('Usage: bunk <attended> <total>   Example: bunk 42 55', 'term-line-err'); return; }
      const attended = Number(args[0]), total = Number(args[1]);
      if (!Number.isFinite(attended) || !Number.isFinite(total) || total <= 0 || attended < 0 || attended > total) {
        appendLine('Invalid numbers. Ensure 0 <= attended <= total and total > 0.', 'term-line-err'); return;
      }
      const pct = (attended / total) * 100;
      if (pct >= 75) {
        const canBunk = Math.floor(attended / 0.75 - total);
        const afterPct = canBunk > 0 ? ((attended / (total + canBunk)) * 100).toFixed(2) : pct.toFixed(2);
        SFX.ok();
        appendLine(`[ATTENDANCE] ${attended}/${total} = ${pct.toFixed(2)}% (SAFE >= 75%)\n` + (canBunk > 0 ? `Margin: Safely bunk ${canBunk} consecutive class${canBunk === 1 ? '' : 'es'} (drops to ${afterPct}%).` : 'Margin: 0 bunks available. One skip drops you below 75%.'), 'term-line-accent');
      } else {
        const mustAttend = Math.ceil((0.75 * total - attended) / 0.25);
        const afterPct = (((attended + mustAttend) / (total + mustAttend)) * 100).toFixed(2);
        SFX.err();
        appendLine(`[ATTENDANCE ALERT] ${attended}/${total} = ${pct.toFixed(2)}% (CRITICAL < 75%)\nRecovery Required: Attend the next ${mustAttend} straight class${mustAttend === 1 ? '' : 'es'} to hit ${afterPct}%.`, 'term-line-err');
      }
    }

    function runCommand(raw) {
      const cmd = (raw || '').trim();
      if (!cmd) return;
      history.unshift(cmd); histIdx = -1;
      appendLine(`${currentPrompt()} ${cmd}`, 'term-line-cmd');

      const parts = cmd.split(/\s+/);
      const key = parts[0].toLowerCase();
      const args = parts.slice(1);

      const TRACKABLE = ['reactor', 'matrix', 'overdrive', 'decree', 'thunder', 'bifrost', 'storm', 'solar', 'runes', 'prophecy', 'bunk', 'attendance', 'excuse', 'cgpa', 'viva', 'realm', 'sfx'];
      function checkSecretUnlock() {
        if (!TRACKABLE.includes(key)) return;
        const newly = recordTerminalCommand(key === 'attendance' ? 'bunk' : key);
        if (newly) {
          syncTerminalRealm();
          SFX.ok();
          appendLine(
            '══════════════════════════════════════════════════\n' +
            '  [SECRET CLEARANCE UNLOCKED // TOP 1% CONSOLE OPERATOR]\n' +
            '  • Secret command "blackcard" unlocked — forge your 1080×1920 1% Black-Card.\n' +
            '  • [CONSOLE HACKED // 1%] foil badge unlocked on your Rank Poster.\n' +
            '══════════════════════════════════════════════════',
            'term-line-gold'
          );
          if (window.AnanthApp && window.AnanthApp.toast) {
            window.AnanthApp.toast('SECRET CLEARANCE UNLOCKED — Tap "blackcard"!');
          }
        }
      }

      switch (key) {
        case 'blackcard': {
          if (!isEliteUnlocked()) {
            const rem = Math.max(1, 3 - getTrackedCommands().length);
            SFX.err();
            appendLine(`[ACCESS LOCKED] Run ${rem} more unique command${rem === 1 ? '' : 's'} to unlock your SECRET 1% BLACK-CARD.`, 'term-line-err');
            break;
          }
          SFX.ok();
          const argName = args.join(' ').trim();
          appendLine('[FORGING SECRET 1% BLACK-CARD // 1080×1920 FOIL PASS]', 'term-line-gold');
          openBlackCardModal(argName);
          break;
        }
        case 'help':
          if (isOdin()) {
            appendLine('ODIN CONSOLE COMMANDS:\n  thunder | bifrost | storm | solar | runes | prophecy | bunk <att> <tot> | realm\n  cgpa | viva | excuse | sfx [on|off] | clear' + (isEliteUnlocked() ? '\n  blackcard [Name]  — Forge your Secret 1% IG Story Black-Card' : ''), 'term-line-out');
          } else {
            appendLine('DOOM CONSOLE COMMANDS:\n  reactor | matrix | overdrive | decree | bunk <att> <tot> | realm\n  cgpa | viva | excuse | sfx [on|off] | clear' + (isEliteUnlocked() ? '\n  blackcard [Name]  — Forge your Secret 1% IG Story Black-Card' : ''), 'term-line-out');
          }
          break;
        case 'realm': {
          const next = isOdin() ? 'doomsday' : 'odin';
          if (window.AnanthApp && window.AnanthApp.setTheme) window.AnanthApp.setTheme(next);
          SFX.overdrive();
          appendLine(`[REALM SHIFT] Switched to ${next === 'odin' ? 'ODIN MODE (Solar Gold Storm)' : 'DOOM MODE (Gravity & Reality Warp)'}.`, 'term-line-gold');
          break;
        }
        case 'reactor': handleReactor(); break;
        case 'matrix': handleMatrix(); break;
        case 'overdrive': triggerOverdrive(); appendLine('[OVERDRIVE] 5.0-SECOND REALITY RIFT & HUD SURGE ENGAGED.', 'term-line-gold'); break;
        case 'thunder': handleThunder(); break;
        case 'bifrost': handleBifrost(); break;
        case 'storm': handleStorm(); break;
        case 'solar': handleSolar(); break;
        case 'runes': handleRunes(); break;
        case 'prophecy': {
          let idx = (Math.random() * PROPHECIES.length) | 0;
          if (idx === lastProphecy) idx = (idx + 1) % PROPHECIES.length;
          lastProphecy = idx; SFX.click();
          appendLine(`[ALLFATHER DECREE] ${PROPHECIES[idx]}`, 'term-line-gold');
          break;
        }
        case 'decree': {
          let idx = (Math.random() * DECREES.length) | 0;
          if (idx === lastDecree) idx = (idx + 1) % DECREES.length;
          lastDecree = idx; SFX.click();
          appendLine(`[SOVEREIGN DECREE] "${DECREES[idx]}"`, 'term-line-gold');
          break;
        }
        case 'bunk': case 'attendance': handleBunk(args); break;
        case 'excuse': {
          let idx = (Math.random() * EXCUSES.length) | 0;
          if (idx === lastExcuse) idx = (idx + 1) % EXCUSES.length;
          lastExcuse = idx; const exc = EXCUSES[idx]; SFX.ok();
          appendLine(`[EMERGENCY EXCUSE]\n"${exc}"`, 'term-line-out');
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(exc).then(() => appendLine('(Copied to clipboard.)', 'term-line-sys')).catch(() => {});
          break;
        }
        case 'sfx': {
          const arg = (args[0] || '').toLowerCase();
          if (arg === 'on') SFX.setEnabled(true);
          else if (arg === 'off') SFX.setEnabled(false);
          else SFX.setEnabled(!SFX.isEnabled());
          if (SFX.isEnabled()) SFX.ok();
          appendLine(`[AUDIO] Tactical SFX is now ${SFX.isEnabled() ? 'ON' : 'OFF'}.`, 'term-line-accent');
          break;
        }
        case 'cgpa': appendLine('Error 404: 9.0 CGPA not found. Recalculating optimal survival path at 7.5...', 'term-line-out'); break;
        case 'viva': appendLine("Pro Tip: When in doubt, point at a wire and say 'impedance mismatch'.", 'term-line-out'); break;
        case 'clear': clearOverlayFx(); bootBanner(); break;
        default: SFX.err(); appendLine(`bash: ${key}: command not found. Type 'help'.`, 'term-line-err');
      }
      checkSecretUnlock();
    }

    function openTerm() { syncTerminalRealm(); backdrop.classList.remove('hidden'); setTimeout(() => input.focus(), 20); }
    function closeTerm() { clearOverlayFx(); backdrop.classList.add('hidden'); }
    form.addEventListener('submit', (e) => { e.preventDefault(); runCommand(input.value); input.value = ''; });
    input.addEventListener('keydown', (e) => {
      if (e.key.length === 1) SFX.key();
      if (e.key === 'ArrowUp' && history.length) { e.preventDefault(); histIdx = Math.min(history.length - 1, histIdx + 1); input.value = history[histIdx]; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); histIdx = Math.max(-1, histIdx - 1); input.value = histIdx === -1 ? '' : history[histIdx]; }
    });
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeTerm();
      const chip = e.target.closest('[data-term-cmd]');
      if (chip) { runCommand(chip.getAttribute('data-term-cmd')); input.focus(); }
    });
    document.getElementById('termCloseBtn').addEventListener('click', closeTerm);
    document.addEventListener('click', (e) => { if (e.target.closest('#terminalToggleBtn')) openTerm(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) closeTerm(); });
  }

  /* ========================================================================
     9. BRANCH-SPECIFIC + MODE-SPECIFIC HILARIOUS QUIZ & 10 UNIQUE POSTERS
     ======================================================================== */
  const RANK_BRANCHES = [
    { id: 'cse', label: 'CSE / IT', hash: '#cse' },
    { id: 'ece', label: 'ECE', hash: '#ece' },
    { id: 'eee', label: 'EEE', hash: '#eee' },
    { id: 'mech', label: 'Mechanical', hash: '#mech' },
    { id: 'aero', label: 'Aerospace', hash: '#mech' }
  ];

  // Helper to keep question definitions super clean and compact
  const q = (text, opts) => ({
    q: text,
    opts: opts.map(([t, score, trait, radar, react]) => ({ text: t, score, trait, radar, react }))
  });

  const DOOM_BRANCH_Q = {
    cse: [
      q('Code works on your laptop, crashes in front of external. Move?', [
        ['Play a recorded demo video', 16, 't2', [14, 17, 13, 15], 'Master of illusion.'],
        ['Blame college Wi-Fi immediately', 14, 't3', [13, 17, 13, 12], 'Classic deflection.'],
        ['Add sleep(1) and re-run live', 17, 't1', [16, 11, 15, 17], 'Dark systems magic.'],
        ['Call it a "security feature"', 15, 't4', [12, 17, 14, 14], 'CEO mindset.']
      ]),
      q('47 Chrome tabs open, ChatGPT limit hit at 2:30 AM. Move?', [
        ['Read actual docs like a savage', 17, 't1', [16, 10, 12, 17], 'Pure engineering.'],
        ['Switch to 3rd Gmail account', 15, 't4', [14, 15, 15, 14], 'Resourceful.'],
        ['Copy StackOverflow from 2014', 14, 't2', [13, 16, 15, 13], 'Ancient spells.'],
        ['Close laptop and accept fate', 11, 't5', [12, 11, 17, 10], 'Peaceful surrender.']
      ]),
      q('Accidentally ran git push --force before final review.', [
        ['Recover from reflog in 30 seconds', 17, 't1', [17, 10, 12, 17], 'Bare-metal calm.'],
        ['Blame teammate silently in standup', 14, 't3', [13, 17, 14, 12], 'Cold politics.'],
        ['Create brand new repo, act normal', 15, 't2', [14, 16, 14, 14], 'Clean slate.'],
        ['Pretend GitHub servers are down', 12, 't5', [15, 16, 16, 10], 'Audacious bluff.']
      ]),
      q('Friend memorized 500 LeetCode Qs, you just learned pointers.', [
        ['Build a real C++ memory allocator', 17, 't1', [14, 10, 12, 17], 'Sovereign flex.'],
        ['Grind blind 75 in 48 hours', 16, 't4', [16, 12, 13, 16], 'Lock-in mode.'],
        ['Pitch your "AI startup" instead', 14, 't2', [12, 17, 15, 13], 'Founder energy.'],
        ['Ask him for referral already', 12, 't5', [11, 15, 17, 11], 'Zero ego.']
      ])
    ],
    ece: [
      q('Your breadboard looks like Maggi noodles and the LED smoked.', [
        ['Swap LED smoothly, hide burnt one', 16, 't2', [15, 16, 14, 15], 'Sleight of hand.'],
        ['Say "Sir, loose connection"', 15, 't3', [12, 17, 13, 14], 'Timeless bluff.'],
        ['Debug rail-by-rail with multimeter', 17, 't1', [15, 10, 12, 17], 'True silicon mind.'],
        ['Blame lab power supply voltage', 13, 't5', [13, 16, 15, 11], 'Bold accusation.']
      ]),
      q('Multimeter shows random numbers during lab exam. Move?', [
        ['Check common ground wire fast', 17, 't1', [15, 10, 12, 17], 'Sharp instinct.'],
        ['Write theoretical value in record', 15, 't4', [13, 17, 15, 13], 'Reverse engineering.'],
        ['Tap probe dramatically and nod', 14, 't3', [12, 17, 14, 13], 'Oscar acting.'],
        ['Say "Sir, thermal noise"', 16, 't2', [14, 16, 14, 15], 'Physics shield.']
      ]),
      q('External says: "Derive Fourier Transform right now."', [
        ['Write integral, pray it looks right', 16, 't1', [16, 12, 13, 16], 'Respectable fight.'],
        ['Repeat question slowly to buffer', 15, 't4', [15, 16, 13, 13], 'CPU stalling...'],
        ['Talk about frequency domain vibes', 14, 't3', [13, 17, 14, 12], 'Pure bluff.'],
        ['Smile politely and hand pen back', 11, 't5', [11, 11, 17, 10], 'RIP viva.']
      ]),
      q('Verilog testbench has 0 errors but output is flat red XXXX.', [
        ['Check uninitialized reset signal', 17, 't1', [15, 10, 12, 17], 'VLSI instincts.'],
        ['Zoom out waveform until it looks fine', 14, 't2', [13, 17, 14, 13], 'Visual trickery.'],
        ['Restart Vivado and blame license', 15, 't4', [14, 15, 15, 14], 'Classic Vivado.'],
        ['Stare at XXXX until it blinks', 12, 't5', [16, 12, 16, 10], 'Void staring back.']
      ])
    ],
    eee: [
      q('3-phase motor makes a terrifying spark sound in the lab.', [
        ['Hit MCB kill-switch in 0.2s', 17, 't1', [16, 10, 12, 17], 'Zero hesitation.'],
        ['Step back two feet, stay calm', 15, 't4', [14, 14, 14, 15], 'Safe distance.'],
        ['Say "Sir, starting torque surge"', 14, 't3', [13, 17, 14, 13], 'Confident bluff.'],
        ['Look at lab partner accusingly', 12, 't5', [13, 15, 16, 11], 'Instant blame.']
      ]),
      q('Power Systems numerical answer came out negative. Move?', [
        ['Add minus sign: "reverse power flow"', 16, 't2', [14, 17, 14, 15], 'Genius spin.'],
        ['Take mod |x| and box the answer', 15, 't4', [13, 16, 15, 14], 'Survival math.'],
        ['Re-check bus impedance matrix', 17, 't1', [15, 10, 12, 17], 'Pure discipline.'],
        ['Leave it and pray for step marks', 12, 't5', [14, 12, 17, 10], 'Step-mark faith.']
      ]),
      q('Lab partner touched live wire before you turned off MCB.', [
        ['Kill main breaker, roast him later', 17, 't1', [17, 10, 12, 17], 'Crisis leader.'],
        ['Log it as "human resistance test"', 14, 't2', [12, 17, 15, 13], 'Dark humor.'],
        ['Check if lab faculty noticed', 15, 't4', [15, 15, 14, 14], 'Stealth priority.'],
        ['Switch lab partners immediately', 13, 't3', [13, 14, 15, 12], 'Smart exit.']
      ]),
      q('Explaining why you took EEE instead of CSE to relatives.', [
        ['"EVs and power grids need us"', 17, 't1', [12, 13, 12, 17], 'Cold authority.'],
        ['"I can do coding AND hardware"', 16, 't4', [13, 15, 13, 16], 'Dual-threat.'],
        ['"Cutoff missed CSE by 2 marks"', 14, 't3', [14, 14, 15, 13], 'Brutal honesty.'],
        ['Fake a phone call and leave room', 12, 't5', [15, 16, 16, 11], 'Tactical retreat.']
      ])
    ],
    mech: [
      q('AutoCAD crashed after 4 hours without hitting Ctrl+S.', [
        ['Hunt .bak autosave in Temp folder', 17, 't1', [17, 10, 13, 17], 'Forensic clutch.'],
        ['Rebuild faster from pure rage', 16, 't4', [16, 11, 12, 16], 'Fuelled by pain.'],
        ['Submit friend\'s file with new title', 14, 't2', [13, 17, 15, 13], 'Silent heist.'],
        ['Stare at ceiling for 20 minutes', 11, 't5', [17, 10, 16, 10], 'Soul departed.']
      ]),
      q('Lathe machine starts screeching louder than a jet engine.', [
        ['Adjust feed rate & coolant fast', 17, 't1', [16, 10, 12, 17], 'Workshop veteran.'],
        ['Act like it is totally normal', 14, 't3', [13, 17, 14, 13], 'Steel nerves.'],
        ['Call lab technician with puppy eyes', 15, 't4', [14, 15, 15, 14], 'Smart escalation.'],
        ['Turn it off and walk away', 12, 't5', [15, 12, 16, 11], 'Peaceful exit.']
      ]),
      q('Thermodynamics exam: You only know Carnot Efficiency.', [
        ['Derive Carnot in 4 different ways', 16, 't3', [14, 17, 14, 15], 'Page-filling art.'],
        ['Draw huge P-V and T-S diagrams', 15, 't4', [13, 16, 14, 14], 'Visual marks.'],
        ['Recall 1st & 2nd laws from scratch', 17, 't1', [15, 10, 12, 17], 'First principles.'],
        ['Write Q = m c ΔT and pray', 12, 't5', [13, 13, 17, 10], 'School physics.']
      ]),
      q('Workshop submission in 20 mins; metal piece is still a rock.', [
        ['File aggressively until arms burn', 17, 't1', [17, 10, 12, 17], 'Raw grit.'],
        ['Polish it shiny so it looks finished', 15, 't2', [14, 17, 14, 14], 'Surface illusion.'],
        ['Borrow senior\'s piece from locker', 14, 't4', [13, 16, 16, 13], 'Black market.'],
        ['Call it "modern abstract tolerance"', 12, 't5', [12, 17, 16, 11], 'Pure audacity.']
      ])
    ],
    aero: [
      q('ANSYS CFD mesh failed at 99% after 5 hours.', [
        ['Refine boundary layer, re-mesh', 17, 't1', [17, 10, 12, 17], 'True aero grind.'],
        ['Coarsen mesh and call it "fast-sim"', 15, 't2', [14, 16, 14, 15], 'Pragmatic hack.'],
        ['Screenshot 98% colorful contours', 14, 't3', [13, 17, 15, 13], 'PPT illusion.'],
        ['Throw laptop into low Earth orbit', 12, 't5', [17, 12, 16, 10], 'Escape velocity.']
      ]),
      q('Relative asks: "So you will become a pilot?"', [
        ['Explain rocket propulsion calmly', 17, 't1', [11, 12, 12, 17], 'Composed genius.'],
        ['Say "Yes uncle" to end it fast', 15, 't4', [12, 16, 14, 15], 'Zero energy wasted.'],
        ['"I design what pilots fly"', 16, 't3', [12, 15, 13, 16], 'Cold mic-drop.'],
        ['Show them Navier-Stokes equation', 14, 't2', [13, 15, 15, 14], 'Instant silence.']
      ]),
      q('Rocket propulsion exam: Forgot the sign in thrust equation.', [
        ['Check units & control volume balance', 17, 't1', [15, 10, 12, 17], 'Physics never lies.'],
        ['Make arrow point down, hope for best', 14, 't3', [14, 16, 15, 13], 'Directional faith.'],
        ['Write "assuming positive upward"', 16, 't4', [13, 17, 14, 15], 'Legal loophole.'],
        ['Claim it is a retro-thruster', 13, 't2', [13, 17, 16, 12], 'Landing mode.']
      ]),
      q('Your wind-tunnel model flew straight into the lab wall.', [
        ['Log it as "high-lift stall test"', 16, 't2', [14, 17, 14, 15], 'Data salvaged.'],
        ['Superglue wing in 60 seconds flat', 17, 't1', [16, 12, 13, 17], 'Pit-crew speed.'],
        ['Blame unexpected turbulent gusts', 14, 't3', [13, 17, 14, 13], 'Blame Reynolds.'],
        ['Claim it achieved unplanned flight', 12, 't5', [14, 16, 16, 11], 'Technically flew.']
      ])
    ]
  };

  const DOOM_UNIVERSALS = [
    q('2 AM before a 9 AM exam. First move?', [
      ['2x speed YouTube marathon', 17, 't1', [15, 10, 12, 17], 'Classic engineering.'],
      ['Calculate marks needed to just pass', 15, 't4', [13, 12, 14, 15], 'Pure survival math.'],
      ['Memorize diagrams, invent stories', 14, 't3', [14, 17, 13, 12], 'Bold strategy.'],
      ['Sleep and trust God', 11, 't5', [10, 13, 17, 10], 'Fearless. Foolish.']
    ]),
    q('Friend gets 24 LPA. Your CGPA is 6.8. Reaction?', [
      ['"I have a startup idea."', 16, 't2', [13, 15, 15, 15], 'Founder energy.'],
      ['72-hour DSA lock-in starts now', 17, 't1', [16, 11, 12, 17], 'Sovereign mode.'],
      ['"Packages will chase me later."', 15, 't3', [12, 16, 14, 14], 'Cold confidence.'],
      ['Google: "Rich without coding"', 12, 't5', [14, 14, 17, 10], 'Alternate timeline.']
    ])
  ];

  const ODIN_BRANCH_Q = {
    cse: [
      q('College Wi-Fi dies like a broken Bifrost during coding test.', [
        ['Switch to 5G hotspot in 2 seconds', 17, 't1', [16, 10, 12, 17], 'Lightning reflex.'],
        ['Sprint to corridor holding laptop up', 15, 't4', [16, 13, 14, 15], 'Quest for signal.'],
        ['Email proctor dramatic screenshots', 14, 't3', [14, 16, 14, 13], 'Royal scroll sent.'],
        ['Accept Ragnarok and close tab', 11, 't5', [12, 11, 17, 10], 'Valhalla awaits.']
      ]),
      q('Compiler throws 99 errors on 1 missing semicolon.', [
        ['Spot line 14 instantly like Heimdall', 17, 't1', [14, 10, 12, 17], 'All-seeing eyes.'],
        ['Comment out half the file to test', 15, 't2', [15, 15, 14, 15], 'Brutal sacrifice.'],
        ['Paste entire error log into AI', 14, 't4', [13, 15, 15, 14], 'Summon oracle.'],
        ['Question your entire life choices', 12, 't5', [16, 12, 16, 10], 'Dark realm.']
      ]),
      q('Teammate pushes broken code to main on demo morning.', [
        ['Revert commit & strike with thunder', 17, 't1', [16, 10, 12, 17], 'Allfather wrath.'],
        ['Hotfix live 3 minutes before panel', 16, 't2', [17, 13, 14, 16], 'Forged in fire.'],
        ['Hide broken tab during presentation', 14, 't3', [13, 17, 14, 13], 'Loki illusion.'],
        ['Pretend it is a "beta feature"', 13, 't5', [12, 17, 15, 12], 'Bold decree.']
      ]),
      q('3 AM choice: DSA grind or legendary hostel nap?', [
        ['Finish 3 DP problems before dawn', 17, 't1', [15, 10, 12, 17], 'Worthy warrior.'],
        ['Power nap 20 mins (wake up at 11 AM)', 13, 't5', [13, 14, 17, 11], 'Ancient trap.'],
        ['Watch one "motivation" video instead', 14, 't2', [12, 16, 15, 13], 'Loki distraction.'],
        ['Solve 1 easy problem, claim victory', 15, 't4', [13, 15, 14, 15], 'Tactical win.']
      ])
    ],
    ece: [
      q('Soldering iron burns your thumb—true trial of Nidavellir.', [
        ['Finish the joint without flinching', 17, 't1', [14, 10, 12, 17], 'Forged in fire.'],
        ['Drop iron, save PCB first', 16, 't4', [15, 12, 13, 16], 'Hardware honor.'],
        ['Hand iron to teammate immediately', 14, 't3', [13, 16, 14, 13], 'Wise delegation.'],
        ['Switch to pure software career', 12, 't5', [14, 14, 16, 11], 'Realm shift.']
      ]),
      q('Oscilloscope flatlines during final viva.', [
        ['Check trigger & probe attenuation', 17, 't1', [15, 10, 12, 17], 'Master of waves.'],
        ['Twist knobs until a sine appears', 15, 't2', [14, 16, 15, 14], 'Storm summoning.'],
        ['Say "Sir, DC steady-state output"', 14, 't3', [13, 17, 14, 13], 'Loki deflection.'],
        ['Point at probe and whisper "loose"', 13, 't5', [12, 17, 15, 12], 'Ancient spell.']
      ]),
      q('Op-Amp bursts into fragrant Asgardian smoke.', [
        ['Swap IC from pocket backup kit', 17, 't1', [15, 10, 12, 17], 'Prepared god.'],
        ['Wave lab record to clear smoke fast', 15, 't2', [16, 16, 14, 14], 'Stealth 100%.'],
        ['Blame faulty lab IC batch', 14, 't3', [13, 17, 14, 13], 'Classic defense.'],
        ['Salute the fallen silicon soldier', 12, 't5', [12, 13, 16, 11], 'To Valhalla.']
      ]),
      q('Realized you read the IC pinout upside down.', [
        ['Rewire cleanly in 90 seconds flat', 17, 't1', [16, 10, 12, 17], 'Thunder speed.'],
        ['Flip breadboard, act like it\'s fine', 14, 't2', [13, 17, 14, 13], 'Perspective shift.'],
        ['Check if IC survived the betrayal', 15, 't4', [15, 13, 15, 15], 'High-stakes test.'],
        ['Pray to the datasheet gods', 12, 't5', [14, 12, 17, 10], 'Pure faith.']
      ])
    ],
    eee: [
      q('Short-circuited the lab board and summoned real thunder.', [
        ['Isolate fault & reset MCB calmly', 17, 't1', [16, 10, 12, 17], 'Lord of Thunder.'],
        ['Act shocked like everyone else', 14, 't3', [13, 17, 14, 13], 'Loki stealth.'],
        ['Claim you tested protection relay', 16, 't2', [14, 17, 14, 15], 'Brilliant spin.'],
        ['Ask for a fresh fuse quietly', 13, 't4', [14, 14, 15, 13], 'Low profile.']
      ]),
      q('Transformer hums like Thor\'s approaching storm.', [
        ['Check load current & core saturation', 17, 't1', [15, 10, 12, 17], 'True engineer.'],
        ['Take readings faster and step back', 15, 't4', [15, 14, 14, 15], 'Speedrun mode.'],
        ['Call it "healthy 50 Hz resonance"', 14, 't3', [13, 17, 14, 13], 'Bold theory.'],
        ['Let teammate read the ammeter', 12, 't5', [13, 15, 16, 11], 'Wise cowardice.']
      ]),
      q('Forgot units in every single KVL mesh answer.', [
        ['Add mA/V in final 30 seconds', 17, 't1', [17, 10, 12, 17], 'Clutch save.'],
        ['Write "all values in SI" at top', 16, 't4', [13, 16, 14, 16], 'Allfather loophole.'],
        ['Hope examiner respects raw numbers', 13, 't5', [13, 13, 17, 11], 'Pure luck.'],
        ['Invent a new per-unit system', 14, 't2', [13, 17, 15, 13], 'Loki math.']
      ]),
      q('Your circuit tripped the entire department lab breaker.', [
        ['Own it, find dead short, fix it', 17, 't1', [15, 10, 12, 17], 'Worthy honor.'],
        ['Unplug fast before lights return', 15, 't2', [16, 17, 14, 14], 'Ghost protocol.'],
        ['Blame "college wiring overload"', 14, 't3', [13, 17, 14, 13], 'Infra blame.'],
        ['Walk out for chai like nothing happened', 12, 't5', [12, 15, 16, 11], 'Ice cold.']
      ])
    ],
    mech: [
      q('Gear ratio calculation went straight to Ragnarok.', [
        ['Recalculate teeth & pitch from scratch', 17, 't1', [15, 10, 12, 17], 'Nidavellir craft.'],
        ['Call it "high-torque overdrive"', 15, 't2', [13, 17, 14, 14], 'Marketing spin.'],
        ['Round everything to nearest 2:1', 14, 't4', [14, 15, 15, 14], 'Rough tolerance.'],
        ['Hope it spins at least once', 12, 't5', [14, 12, 17, 10], 'Faith in steel.']
      ]),
      q('Vernier caliper reading guessed purely by eye.', [
        ['Measure 3 times, log true mean', 17, 't1', [13, 10, 12, 17], 'Precision honor.'],
        ['Reverse-calc from lab manual value', 15, 't4', [13, 16, 15, 15], 'Allfather wisdom.'],
        ['Squint harder, write 24.02 mm', 14, 't3', [13, 17, 14, 13], 'Heimdall squint.'],
        ['Copy bench neighbor\'s reading', 12, 't5', [12, 15, 16, 11], 'Brotherhood.']
      ]),
      q('Welding rod fused permanently to the workpiece.', [
        ['Snap free, adjust amps & strike clean', 17, 't1', [16, 10, 12, 17], 'Master smith.'],
        ['Call it "reinforced vertical rib"', 15, 't2', [13, 17, 14, 14], 'Artistic pivot.'],
        ['Hide behind sparks, call technician', 14, 't4', [14, 15, 15, 13], 'Tactical help.'],
        ['Leave it as Mjolnir in the stone', 13, 't5', [12, 16, 16, 12], 'Only the worthy.']
      ]),
      q('Stress-strain curve drawn from pure imagination.', [
        ['Mark yield & fracture points accurately', 17, 't1', [14, 10, 12, 17], 'Solid mechanics.'],
        ['Draw smooth curve, label "ductile"', 15, 't3', [13, 16, 14, 14], 'Clean bluff.'],
        ['Copy steel graph for every material', 14, 't4', [13, 15, 15, 14], 'Universal curve.'],
        ['Claim it is an exotic alien alloy', 12, 't2', [13, 17, 16, 11], 'Asgardian metal.']
      ])
    ],
    aero: [
      q('Drone test flight escaped into another realm.', [
        ['Track GPS telemetry & kill throttle', 17, 't1', [17, 10, 12, 17], 'Mission control.'],
        ['Chase it across campus at full sprint', 16, 't4', [16, 12, 13, 16], 'Valhalla sprint.'],
        ['Call it "autonomous range test"', 15, 't2', [13, 17, 14, 14], 'Spin doctor.'],
        ['Wave goodbye as it enters Bifrost', 12, 't5', [12, 14, 17, 10], 'Godspeed drone.']
      ]),
      q('Center of gravity shifted right before launch.', [
        ['Re-balance battery & verify CG mark', 17, 't1', [15, 10, 12, 17], 'Flight worthy.'],
        ['Tape two coins to the nose cone', 16, 't2', [14, 15, 14, 16], 'Field engineering.'],
        ['Launch anyway, trust PID loop', 14, 't3', [15, 16, 15, 13], 'Bold faith.'],
        ['Blame Earth\'s gravity anomaly', 12, 't5', [12, 17, 16, 11], 'Cosmic excuse.']
      ]),
      q('Explaining orbital mechanics to your non-tech cousin.', [
        ['Use crisp sling-and-stone analogy', 17, 't1', [12, 11, 12, 17], 'Allfather wisdom.'],
        ['Just say "like Interstellar bro"', 16, 't4', [12, 15, 14, 16], 'Instant clarity.'],
        ['Draw Hohmann transfer on napkin', 15, 't2', [13, 14, 13, 15], 'Pure flex.'],
        ['Nod and say "rockets go up"', 13, 't5', [11, 16, 15, 12], 'Minimalist.']
      ]),
      q('Glider wing snapped 5 mins before flight test.', [
        ['Carbon-tape spar & fly on time', 17, 't1', [17, 10, 12, 17], 'Nidavellir repair.'],
        ['Claim it is a "swept-wing variant"', 15, 't2', [13, 17, 14, 14], 'Loki design.'],
        ['Present CAD simulation instead', 14, 't4', [14, 16, 14, 14], 'Digital twin.'],
        ['Declare weather unsafe for flight', 13, 't3', [13, 17, 15, 12], 'ATC veto.']
      ])
    ]
  };

  const ODIN_UNIVERSALS = [
    q('Attendance is 74.8%—Will you reach Hall Ticket Valhalla?', [
      ['Run to 8:30 AM class in slippers', 17, 't1', [16, 10, 12, 17], 'Worthy warrior.'],
      ['Deploy the Asgardian proxy squad', 14, 't2', [14, 16, 16, 13], 'Brotherhood oath.'],
      ['Forge an Oscar medical scroll', 15, 't4', [14, 17, 13, 14], 'Trickster mastery.'],
      ['Sleep with eyes open on last bench', 16, 't3', [11, 14, 13, 15], 'Heimdall vision.']
    ]),
    q('Friend who said "I studied nothing" scores 95/100.', [
      ['Lock in for 72 hours, reclaim throne', 17, 't1', [16, 10, 12, 17], 'Storm awakened.'],
      ['Call out the Loki-level betrayal', 15, 't3', [13, 16, 14, 14], 'Exposed instantly.'],
      ['Take his notes for next semester', 16, 't4', [12, 14, 14, 16], 'Tactical loot.'],
      ['Smile and celebrate your 48/100', 12, 't5', [11, 13, 17, 11], 'Inner peace.']
    ])
  ];

  function buildQuizQuestions(branchId, odin) {
    const map = odin ? ODIN_BRANCH_Q : DOOM_BRANCH_Q;
    const branchSet = map[branchId] || map.cse;
    const univ = odin ? ODIN_UNIVERSALS : DOOM_UNIVERSALS;
    return [...branchSet, ...univ];
  }

  const DOOM_RANKS = {
    t1: { title: 'THE 2 AM ARCHITECT', tier: 'S+', isSTier: true, art: 'doom-architect', line: '2x YouTube. Zero sleep. Pure clutch.' },
    t2: { title: 'DEMO-DAY ALCHEMIST', tier: 'S0', isSTier: true, art: 'doom-alchemist', line: 'Turns bugs into features before review.' },
    t3: { title: 'VIVA SURVIVOR', tier: 'A1', isSTier: false, art: 'doom-survivor', line: 'Loose connection. Zero pulse spike.' },
    t4: { title: '75% TACTICIAN', tier: 'A2', isSTier: false, art: 'doom-tactician', line: 'Quant-level attendance survival math.' },
    t5: { title: 'DEADLINE GHOST', tier: 'B+', isSTier: false, art: 'doom-ghost', line: 'Forgets review date. Still passes.' }
  };

  const ODIN_RANKS = {
    t1: { title: 'ALLFATHER OF 2 AM', tier: 'S+', isSTier: true, art: 'odin-allfather', line: 'Commands 5 units before sunrise.' },
    t2: { title: 'GOD OF LAST-MINUTE THUNDER', tier: 'S0', isSTier: true, art: 'odin-thunder', line: 'Compiles on the final strike.' },
    t3: { title: 'BIFROST VIVA GUARDIAN', tier: 'A1', isSTier: false, art: 'odin-bifrost', line: 'No external examiner passes unbluffed.' },
    t4: { title: 'VALHALLA ATTENDANCE WARRIOR', tier: 'A2', isSTier: false, art: 'odin-valhalla', line: 'Holds the 75% line with honor.' },
    t5: { title: 'LOKI OF THE BACKBENCH', tier: 'B+', isSTier: false, art: 'odin-loki', line: 'Pure chaos. Zero prep. Still survives.' }
  };

  /* --- 10 UNIQUE PROCEDURAL HERO ARTWORKS --- */
  function drawUniqueArtwork(ctx, cx, cy, artKey, isSTier, odin, seed) {
    ctx.save();
    ctx.translate(cx, cy);
    const core = ctx.createRadialGradient(0, 0, 14, 0, 0, 340);
    if (odin) {
      core.addColorStop(0, 'rgba(254, 240, 138, 0.36)'); core.addColorStop(0.32, 'rgba(245, 158, 11, 0.24)');
      core.addColorStop(0.68, 'rgba(146, 107, 39, 0.14)'); core.addColorStop(1, 'rgba(6, 5, 3, 0)');
    } else {
      core.addColorStop(0, 'rgba(39, 161, 94, 0.48)'); core.addColorStop(0.35, 'rgba(30, 130, 76, 0.24)');
      core.addColorStop(0.7, 'rgba(15, 61, 36, 0.14)'); core.addColorStop(1, 'rgba(5, 7, 6, 0)');
    }
    ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0, 0, 340, 0, Math.PI * 2); ctx.fill();

    const drawTicks = (r, col1, col2) => {
      for (let i = 0; i < 36; i++) {
        const a = (i * Math.PI * 2) / 36, maj = i % 3 === 0;
        ctx.strokeStyle = maj ? col1 : col2; ctx.lineWidth = maj ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r - 12), Math.sin(a) * (r - 12)); ctx.lineTo(Math.cos(a) * (r + (maj ? 14 : 4)), Math.sin(a) * (r + (maj ? 14 : 4))); ctx.stroke();
      }
    };

    if (artKey === 'doom-architect') {
      for (let i = -3; i <= 3; i++) {
        const off = i * 38;
        ctx.strokeStyle = i === 0 ? 'rgba(197, 160, 89, 0.32)' : 'rgba(39, 161, 94, 0.24)'; ctx.lineWidth = i === 0 ? 3 : 1.5;
        ctx.beginPath(); ctx.moveTo(-290, -160 + off); ctx.lineTo(290, 160 + off); ctx.stroke();
      }
      drawTicks(246, 'rgba(197, 160, 89, 0.65)', 'rgba(138, 153, 168, 0.24)');
      ctx.beginPath();
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 - Math.PI / 6; const x = Math.cos(a) * 198, y = Math.sin(a) * 198; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.closePath(); ctx.strokeStyle = '#27A15E'; ctx.lineWidth = 3; ctx.stroke();
      const mg = ctx.createLinearGradient(-120, -170, 120, 170);
      mg.addColorStop(0, '#1B2620'); mg.addColorStop(0.5, '#0A0F0C'); mg.addColorStop(1, '#25332D');
      ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(104, -124); ctx.lineTo(128, -14); ctx.lineTo(92, 112); ctx.lineTo(0, 170);
      ctx.lineTo(-92, 112); ctx.lineTo(-128, -14); ctx.lineTo(-104, -124); ctx.closePath();
      ctx.fillStyle = mg; ctx.fill(); ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.shadowColor = '#27A15E'; ctx.shadowBlur = 22; ctx.fillStyle = '#27A15E';
      ctx.beginPath(); ctx.moveTo(-80, -20); ctx.lineTo(-18, -6); ctx.lineTo(-28, 12); ctx.lineTo(-74, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(80, -20); ctx.lineTo(18, -6); ctx.lineTo(28, 12); ctx.lineTo(74, -2); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0;
    } else if (artKey === 'doom-alchemist') {
      drawTicks(248, 'rgba(197, 160, 89, 0.58)', 'rgba(138, 153, 168, 0.22)');
      ctx.strokeStyle = 'rgba(138, 153, 168, 0.45)'; ctx.lineWidth = 2.5;
      ctx.save(); ctx.rotate(0.45); ctx.beginPath(); ctx.ellipse(0, 0, 265, 86, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.rotate(-0.45); ctx.strokeStyle = 'rgba(39, 161, 94, 0.55)'; ctx.beginPath(); ctx.ellipse(0, 0, 265, 86, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(0, -172); ctx.lineTo(148, -104); ctx.lineTo(148, 34); ctx.lineTo(0, 178); ctx.lineTo(-148, 34); ctx.lineTo(-148, -104); ctx.closePath();
      ctx.fillStyle = '#0A0F0C'; ctx.fill(); ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = '#27A15E'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-78, -50); ctx.lineTo(0, -50); ctx.lineTo(0, 96); ctx.moveTo(78, -20); ctx.lineTo(0, 16); ctx.moveTo(-64, 34); ctx.lineTo(0, 56); ctx.stroke();
      [[-78, -50, '#C5A059'], [78, -20, '#27A15E'], [-64, 34, '#27A15E'], [0, 96, '#C5A059'], [0, -50, '#27A15E']].forEach(([nx, ny, col]) => { ctx.fillStyle = col; ctx.fillRect(nx - 9, ny - 9, 18, 18); });
    } else if (artKey === 'doom-survivor') {
      ctx.strokeStyle = '#8A99A8'; ctx.lineWidth = 3; ctx.strokeRect(-230, -148, 460, 296);
      ctx.strokeStyle = '#1B2620'; ctx.lineWidth = 1.5;
      for (let gx = -180; gx <= 180; gx += 60) { ctx.beginPath(); ctx.moveTo(gx, -148); ctx.lineTo(gx, 148); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-230, 0); ctx.lineTo(230, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-110, -148); ctx.lineTo(-80, -210); ctx.lineTo(-32, -168); ctx.lineTo(0, -228); ctx.lineTo(32, -168); ctx.lineTo(80, -210); ctx.lineTo(110, -148); ctx.closePath();
      ctx.fillStyle = 'rgba(15, 61, 36, 0.6)'; ctx.fill(); ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 3; ctx.stroke();
      ctx.shadowColor = '#27A15E'; ctx.shadowBlur = 18; ctx.strokeStyle = '#27A15E'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-215, 0); ctx.lineTo(-140, 0); ctx.lineTo(-110, -110); ctx.lineTo(-65, 96); ctx.lineTo(-15, -124); ctx.lineTo(35, 108); ctx.lineTo(85, -86); ctx.lineTo(130, 0); ctx.lineTo(215, 0); ctx.stroke(); ctx.shadowBlur = 0;
    } else if (artKey === 'doom-tactician') {
      drawTicks(242, 'rgba(39, 161, 94, 0.65)', 'rgba(138, 153, 168, 0.25)');
      [196, 134, 68].forEach((r, idx) => { ctx.strokeStyle = idx === 1 ? '#27A15E' : '#8A99A8'; ctx.lineWidth = idx === 1 ? 3.5 : 2; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); });
      ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 3;
      [[-240, 0, -52, 0], [52, 0, 240, 0], [0, -240, 0, -52], [0, 52, 0, 240]].forEach(([x1, y1, x2, y2]) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(46, 0); ctx.lineTo(0, 46); ctx.lineTo(-46, 0); ctx.closePath();
      ctx.fillStyle = 'rgba(39, 161, 94, 0.25)'; ctx.fill(); ctx.strokeStyle = '#27A15E'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#C5A059'; ctx.fillRect(-7, -7, 14, 14);
    } else if (artKey === 'doom-ghost') {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; const x = Math.cos(a) * 188, y = Math.sin(a) * 188; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.closePath(); ctx.fillStyle = 'rgba(10, 15, 12, 0.85)'; ctx.fill(); ctx.strokeStyle = '#8A99A8'; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.strokeStyle = '#27A15E'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-130, -130); ctx.lineTo(-30, -40); ctx.lineTo(45, -75); ctx.lineTo(140, 55); ctx.moveTo(-30, -40); ctx.lineTo(-75, 110); ctx.stroke();
      [[-210, -80, 28], [195, -110, 22], [180, 115, 30], [-195, 95, 24]].forEach(([sx, sy, sz]) => {
        ctx.beginPath(); ctx.moveTo(sx, sy - sz); ctx.lineTo(sx + sz, sy + sz * 0.4); ctx.lineTo(sx - sz * 0.6, sy + sz); ctx.closePath();
        ctx.fillStyle = 'rgba(39, 161, 94, 0.35)'; ctx.fill(); ctx.strokeStyle = '#8A99A8'; ctx.lineWidth = 1.5; ctx.stroke();
      });
      ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -115); ctx.moveTo(0, 0); ctx.lineTo(86, 48); ctx.stroke();
    } else if (artKey === 'odin-allfather') {
      const pillar = ctx.createLinearGradient(-56, 0, 56, 0);
      pillar.addColorStop(0, 'rgba(245, 158, 11, 0)'); pillar.addColorStop(0.5, 'rgba(254, 240, 138, 0.30)'); pillar.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = pillar; ctx.fillRect(-56, -290, 112, 580);
      drawTicks(246, 'rgba(250, 204, 21, 0.72)', 'rgba(146, 107, 39, 0.35)');
      ctx.shadowColor = '#F59E0B'; ctx.shadowBlur = 18; ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.moveTo(0, -238); ctx.lineTo(34, -124); ctx.lineTo(0, -96); ctx.lineTo(-34, -124); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -104); ctx.lineTo(0, 218); ctx.stroke(); ctx.shadowBlur = 0;
      [-1, 1].forEach((dir) => {
        ctx.save(); ctx.scale(dir, 1);
        ctx.beginPath(); ctx.moveTo(46, -20); ctx.lineTo(132, -102); ctx.lineTo(222, -62); ctx.lineTo(154, -18); ctx.lineTo(206, 26); ctx.lineTo(114, 16); ctx.lineTo(66, 62); ctx.closePath();
        ctx.fillStyle = '#0E0B07'; ctx.fill(); ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      });
    } else if (artKey === 'odin-thunder') {
      renderSolarLightning(ctx, buildLightningBolt(-260, -210, 0, -40, 4, 64), 0.92, 1.5);
      renderSolarLightning(ctx, buildLightningBolt(260, -210, 0, -40, 4, 64), 0.92, 1.5);
      renderSolarLightning(ctx, buildLightningBolt(0, 0, 210, 220, 4, 60), 0.85, 1.3);
      const hg = ctx.createLinearGradient(-120, -140, 120, 20);
      hg.addColorStop(0, '#3F3320'); hg.addColorStop(0.5, '#0E0B07'); hg.addColorStop(1, '#57462B');
      ctx.beginPath(); ctx.moveTo(-124, -134); ctx.lineTo(124, -134); ctx.lineTo(148, -104); ctx.lineTo(148, -22); ctx.lineTo(124, 8); ctx.lineTo(-124, 8); ctx.lineTo(-148, -22); ctx.lineTo(-148, -104); ctx.closePath();
      ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#261F14'; ctx.fillRect(-18, 8, 36, 174); ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3; ctx.strokeRect(-18, 8, 36, 174);
      ctx.fillStyle = '#FEF08A'; ctx.fillRect(-26, 182, 52, 20);
    } else if (artKey === 'odin-bifrost') {
      [[244, '#F59E0B', 4], [212, '#FEF08A', 3.5], [180, '#B45309', 3], [148, '#FACC15', 2.5], [114, '#A8A29E', 2]].forEach(([r, col, lw], idx) => {
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(0, 0, r, idx * 0.5, idx * 0.5 + Math.PI * 1.65); ctx.stroke();
      });
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.moveTo(0, -196); ctx.lineTo(26, -120); ctx.lineTo(14, 152); ctx.lineTo(-14, 152); ctx.lineTo(-26, -120); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FEF08A'; ctx.fillRect(-74, 122, 148, 16); ctx.fillRect(-10, 152, 20, 56);
    } else if (artKey === 'odin-valhalla') {
      renderSolarLightning(ctx, buildLightningBolt(-210, -190, 210, 190, 4, 34), 0.85, 1.4);
      renderSolarLightning(ctx, buildLightningBolt(210, -190, -210, 190, 4, 34), 0.85, 1.4);
      ctx.beginPath(); ctx.arc(0, 0, 176, 0, Math.PI * 2); ctx.fillStyle = '#0E0B07'; ctx.fill(); ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 8; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.strokeStyle = '#B45309'; ctx.lineWidth = 3; ctx.stroke();
      drawTicks(152, '#FEF08A', 'rgba(168, 162, 158, 0.45)');
      ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fillStyle = '#F59E0B'; ctx.fill(); ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.5; ctx.stroke();
    } else {
      for (let i = -2; i <= 2; i++) {
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(250, 204, 21, 0.36)' : 'rgba(180, 83, 9, 0.45)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); for (let x = -250; x <= 250; x += 12) { const y = i * 44 + Math.sin(x * 0.03 + i) * 24; if (x === -250) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
      }
      ctx.shadowColor = '#F59E0B'; ctx.shadowBlur = 18; ctx.fillStyle = '#FACC15';
      ctx.beginPath(); ctx.moveTo(-140, 88); ctx.lineTo(-170, -172); ctx.lineTo(-92, -32); ctx.lineTo(-56, 22); ctx.lineTo(0, -18);
      ctx.lineTo(56, 22); ctx.lineTo(92, -32); ctx.lineTo(170, -172); ctx.lineTo(140, 88); ctx.lineTo(84, 118); ctx.lineTo(0, 82); ctx.lineTo(-84, 118); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.5; ctx.stroke();
    }

    let s = seed || 1337;
    for (let i = 0; i < 32; i++) {
      s = (s * 1664525 + 1013904223) >>> 0; const ex = (s % 680) - 340;
      s = (s * 1664525 + 1013904223) >>> 0; const ey = (s % 520) - 260;
      const sz = 1.8 + (s % 3), isHot = i % 3 === 0;
      ctx.fillStyle = odin ? (isHot ? 'rgba(254, 240, 138, 0.72)' : 'rgba(245, 158, 11, 0.68)') : (isHot ? 'rgba(197, 160, 89, 0.65)' : 'rgba(39, 161, 94, 0.68)');
      ctx.fillRect(ex, ey, sz, sz);
    }
    ctx.restore();
  }

  function drawRadarChart(ctx, cx, cy, maxR, values, odin) {
    const labels = ['PANIC', 'BLUFF', 'LUCK', 'CLUTCH'];
    const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    const primary = odin ? '#FACC15' : '#27A15E';
    const fill = odin ? 'rgba(245, 158, 11, 0.25)' : 'rgba(30, 130, 76, 0.32)';
    const nodeCol = odin ? '#FEF08A' : '#C5A059';
    const grid = odin ? '#261F14' : '#1B2620';
    const outerGrid = odin ? '#926B27' : '#8A99A8';

    ctx.save();
    [0.25, 0.5, 0.75, 1.0].forEach((frac, idx) => {
      ctx.beginPath();
      angles.forEach((a, i) => { const x = cx + Math.cos(a) * maxR * frac, y = cy + Math.sin(a) * maxR * frac; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
      ctx.closePath(); ctx.strokeStyle = idx === 3 ? outerGrid : grid; ctx.lineWidth = idx === 3 ? 2 : 1.5; ctx.stroke();
    });
    ctx.strokeStyle = grid; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx - maxR, cy); ctx.lineTo(cx + maxR, cy); ctx.moveTo(cx, cy - maxR); ctx.lineTo(cx, cy + maxR); ctx.stroke();

    const pts = angles.map((a, i) => { const f = Math.max(0.22, Math.min(1, values[i] / 100)); return { x: cx + Math.cos(a) * maxR * f, y: cy + Math.sin(a) * maxR * f }; });
    ctx.beginPath(); pts.forEach((p, i) => { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); ctx.shadowColor = primary; ctx.shadowBlur = 12; ctx.strokeStyle = primary; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.shadowColor = nodeCol; ctx.shadowBlur = 10; ctx.fillStyle = nodeCol; pts.forEach((p) => ctx.fillRect(p.x - 6, p.y - 6, 12, 12)); ctx.shadowBlur = 0;

    ctx.font = '700 20px monospace'; ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFBEB'; ctx.fillText(labels[0], cx, cy - maxR - 28); ctx.fillStyle = primary; ctx.fillText(String(values[0]), cx, cy - maxR - 6);
    ctx.fillStyle = '#FFFBEB'; ctx.fillText(labels[2], cx, cy + maxR + 24); ctx.fillStyle = primary; ctx.fillText(String(values[2]), cx, cy + maxR + 48);
    ctx.textAlign = 'left'; ctx.fillStyle = '#FFFBEB'; ctx.fillText(labels[1], cx + maxR + 14, cy - 4); ctx.fillStyle = primary; ctx.fillText(String(values[1]), cx + maxR + 14, cy + 20);
    ctx.textAlign = 'right'; ctx.fillStyle = '#FFFBEB'; ctx.fillText(labels[3], cx - maxR - 14, cy - 4); ctx.fillStyle = primary; ctx.fillText(String(values[3]), cx - maxR - 14, cy + 20);
    ctx.restore();
  }

  function wrapLines(ctx, text, maxW) {
    const words = text.split(' '), lines = [];
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      const test = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = words[i]; }
      else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawDoomsdayCard(canvas, data) {
    const W = 1080, H = 1920;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const odin = data.odin;
    const bg = odin ? '#060503' : '#050706';
    const surface = odin ? 'rgba(14, 11, 7, 0.90)' : 'rgba(10, 15, 12, 0.86)';
    const primary = odin ? '#FACC15' : '#27A15E';
    const gold = odin ? '#FEF08A' : '#C5A059';
    const muted = odin ? '#A8A29E' : '#8A99A8';
    const divider = odin ? '#261F14' : '#1B2620';

    let seed = data.score * 131;
    for (let i = 0; i < data.name.length; i++) seed = (seed * 31 + data.name.charCodeAt(i)) & 0x7fffffff;

    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.strokeStyle = odin ? 'rgba(146, 107, 39, 0.04)' : 'rgba(138, 153, 168, 0.032)'; ctx.lineWidth = 1;
    for (let d = -H; d < W + H; d += 28) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + H, H); ctx.stroke(); }
    ctx.restore();

    ctx.save(); ctx.font = '900 580px sans-serif'; ctx.lineWidth = 5;
    ctx.strokeStyle = odin ? 'rgba(245, 158, 11, 0.11)' : (data.isSTier ? 'rgba(197, 160, 89, 0.10)' : 'rgba(39, 161, 94, 0.09)');
    ctx.fillStyle = odin ? 'rgba(146, 107, 39, 0.08)' : 'rgba(15, 61, 36, 0.09)';
    ctx.fillText(data.tier, -52, 820); ctx.strokeText(data.tier, -52, 820); ctx.restore();

    const fx = 56, fy = 222, fw = 948, fh = 1452, cut = 48;
    function traceChamfer(x, y, w, h, c) {
      ctx.beginPath();
      ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c); ctx.lineTo(x + w, y + h - c);
      ctx.lineTo(x + w - c, y + h); ctx.lineTo(x + c, y + h); ctx.lineTo(x, y + h - c); ctx.lineTo(x, y + c); ctx.closePath();
    }

    const frameGrad = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh);
    if (odin) { frameGrad.addColorStop(0, '#926B27'); frameGrad.addColorStop(0.32, '#FEF08A'); frameGrad.addColorStop(0.65, '#B45309'); frameGrad.addColorStop(1, '#F59E0B'); }
    else { frameGrad.addColorStop(0, '#54626F'); frameGrad.addColorStop(0.30, '#CBD5E1'); frameGrad.addColorStop(0.55, '#3A4742'); frameGrad.addColorStop(0.82, '#8A99A8'); frameGrad.addColorStop(1, '#24302A'); }
    traceChamfer(fx, fy, fw, fh, cut); ctx.fillStyle = surface; ctx.fill(); ctx.strokeStyle = frameGrad; ctx.lineWidth = 4; ctx.stroke();

    traceChamfer(fx + 12, fy + 12, fw - 24, fh - 24, cut - 6);
    ctx.strokeStyle = (data.isSTier || odin) ? 'rgba(250, 204, 21, 0.58)' : 'rgba(138, 153, 168, 0.38)';
    ctx.lineWidth = (data.isSTier || odin) ? 2 : 1.5; ctx.stroke();

    ctx.fillStyle = primary; ctx.fillRect(fx + cut + 16, fy - 2, 220, 6);
    if (data.isSTier || odin) { ctx.fillStyle = gold; ctx.fillRect(fx + cut + 244, fy - 2, 82, 6); }
    ctx.fillStyle = (data.isSTier || odin) ? gold : primary; ctx.fillRect(fx + fw - cut - 180, fy + fh - 4, 166, 6);

    ctx.save(); ctx.translate(1042, 950); ctx.rotate(-Math.PI / 2); ctx.fillStyle = muted; ctx.font = '700 19px monospace'; ctx.textAlign = 'center';
    ctx.fillText(odin ? 'ASGARD REALM // ANANTH B.TECH HUB // DEC 10–20' : 'CLASSIFIED // ANANTH B.TECH HUB // DEC 10–20', 0, 0); ctx.restore();

    ctx.save(); traceChamfer(fx + 14, fy + 14, fw - 28, fh - 28, cut - 8); ctx.clip();
    drawUniqueArtwork(ctx, 530, 574, data.art, data.isSTier, odin, seed); ctx.restore();

    const lx = 108;
    ctx.fillStyle = bg; ctx.fillRect(lx, 266, 178, 46);
    ctx.strokeStyle = primary; ctx.lineWidth = 2; ctx.strokeRect(lx, 266, 178, 46);
    ctx.fillStyle = (data.isSTier || odin) ? gold : primary; ctx.font = '800 24px monospace';
    ctx.fillText(`TIER ${data.tier}`, lx + 22, 297);

    // Subtle [CONSOLE HACKED // 1%] gold badge on regular quiz poster when Secret Clearance unlocked
    if (isEliteUnlocked()) {
      const ebText = '[CONSOLE HACKED // 1%]';
      ctx.font = '800 17px monospace';
      const ebW = ctx.measureText(ebText).width + 32;
      const ebX = 952 - ebW;
      ctx.fillStyle = bg; ctx.fillRect(ebX, 266, ebW, 46);
      ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 2; ctx.strokeRect(ebX, 266, ebW, 46);
      ctx.fillStyle = odin ? '#FEF08A' : '#C5A059'; ctx.textAlign = 'center';
      ctx.fillText(ebText, ebX + ebW / 2, 295); ctx.textAlign = 'left';
    }

    let titleSize = 68; ctx.font = `900 ${titleSize}px sans-serif`;
    let titleLines = wrapLines(ctx, data.title, 836);
    while (titleLines.length > 2 && titleSize > 46) { titleSize -= 4; ctx.font = `900 ${titleSize}px sans-serif`; titleLines = wrapLines(ctx, data.title, 836); }
    ctx.fillStyle = '#FFFBEB'; ctx.textAlign = 'center';
    titleLines.forEach((ln, idx) => ctx.fillText(ln, 530, 944 + idx * (titleSize + 4)));

    const lineY = 944 + (titleLines.length - 1) * (titleSize + 4) + 36;
    ctx.fillStyle = muted; ctx.font = '600 25px sans-serif'; ctx.fillText(data.line, 530, lineY); ctx.textAlign = 'left';

    const stripY = lineY + 30;
    ctx.fillStyle = bg; ctx.fillRect(lx, stripY, 844, 76);
    ctx.strokeStyle = odin ? '#926B27' : '#8A99A8'; ctx.lineWidth = 1.5; ctx.strokeRect(lx, stripY, 844, 76);
    ctx.fillStyle = primary; ctx.fillRect(lx, stripY, 6, 76);
    ctx.fillStyle = divider; ctx.fillRect(lx + 410, stripY + 14, 2, 48); ctx.fillRect(lx + 610, stripY + 14, 2, 48);

    const safeName = data.name.trim().toUpperCase().slice(0, 16);
    ctx.fillStyle = '#FFFBEB'; ctx.font = safeName.length > 12 ? '800 25px sans-serif' : '800 29px sans-serif';
    ctx.fillText(safeName, lx + 24, stripY + 49);
    ctx.fillStyle = primary; ctx.font = '800 25px monospace'; ctx.textAlign = 'center';
    ctx.fillText(data.branchLabel.toUpperCase(), lx + 510, stripY + 48);
    ctx.fillStyle = (data.isSTier || odin) ? gold : '#FFFBEB'; ctx.font = '800 27px monospace';
    ctx.fillText(`${data.score}/100`, lx + 728, stripY + 49); ctx.textAlign = 'left';

    const radarY = Math.min(1344, stripY + 248);
    drawRadarChart(ctx, 354, radarY, 122, data.radar, odin);

    ctx.save(); ctx.translate(788, radarY); ctx.rotate((-7 * Math.PI) / 180);
    ctx.fillStyle = odin ? 'rgba(180, 83, 9, 0.24)' : 'rgba(15, 61, 36, 0.45)';
    ctx.fillRect(-138, -84, 276, 168); ctx.strokeStyle = primary; ctx.lineWidth = 4; ctx.strokeRect(-138, -84, 276, 168);
    ctx.strokeStyle = odin ? 'rgba(254, 240, 138, 0.45)' : 'rgba(138, 153, 168, 0.5)'; ctx.lineWidth = 1.5; ctx.strokeRect(-128, -74, 256, 148);
    ctx.textAlign = 'center'; ctx.fillStyle = muted; ctx.font = '700 17px monospace'; ctx.fillText('OFFICIAL SEAL', 0, -32);
    ctx.fillStyle = (data.isSTier || odin) ? gold : primary; ctx.font = '900 36px monospace'; ctx.fillText(odin ? "ASGARD '26" : "DOOMSDAY '26", 0, 14);
    ctx.fillStyle = divider; ctx.fillRect(-102, 30, 204, 2);
    ctx.fillStyle = '#FFFBEB'; ctx.font = '700 17px monospace'; ctx.fillText(`VERIFIED · ${data.tier}`, 0, 56); ctx.restore();

    const footY = 1524;
    ctx.fillStyle = divider; ctx.fillRect(lx, footY, 844, 2);
    const mx = lx, my = footY + 22, cell = 11;
    ctx.strokeStyle = (data.isSTier || odin) ? primary : '#8A99A8'; ctx.lineWidth = 1.5; ctx.strokeRect(mx - 5, my - 5, cell * 8 + 10, cell * 8 + 10);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const bit = ((seed >> ((r * 8 + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        const corner = (r < 2 && c < 2) || (r < 2 && c > 5) || (r > 5 && c < 2);
        if (corner || bit) { ctx.fillStyle = corner ? primary : '#FFFBEB'; ctx.fillRect(mx + c * cell, my + r * cell, cell - 2, cell - 2); }
      }
    }
    ctx.fillStyle = '#FFFBEB'; ctx.font = '800 30px monospace'; ctx.fillText('ANANTH B.TECH HUB', lx + 122, footY + 62);
    ctx.fillStyle = gold; ctx.font = '700 18px monospace'; ctx.fillText(odin ? 'ODIN REALM  •  DEC 10–20, 2026' : 'DOOMSDAY EDITION  •  DEC 10–20, 2026', lx + 122, footY + 94);

    let bx = lx + 656;
    for (let i = 0; i < 24; i++) {
      const w = ((seed >> (i % 16)) & 1) ? 5 : 2;
      ctx.fillStyle = i % 5 === 0 ? primary : muted;
      ctx.fillRect(bx, footY + 22, w, 84); bx += w + 4;
    }
  }

  function initRankGenerator() {
    const trigger = document.getElementById('openDoomsdayRankBtn');
    if (!trigger) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'doomsdayRankBackdrop';
    backdrop.className = 'doom-backdrop hidden';
    backdrop.innerHTML = `
      <div class="doom-modal" role="dialog" aria-modal="true" aria-label="30-Second Rank Poster Generator">
        <div class="doom-modal-head">
          <span id="rankModalTitle" class="doom-modal-title">DOOMSDAY RANK // 9:16 COLLECTIBLE POSTER</span>
          <button id="rankCloseBtn" type="button" class="doom-modal-close">CLOSE</button>
        </div>
        <div id="rankBody" class="doom-modal-body"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const body = document.getElementById('rankBody');
    const modalTitle = document.getElementById('rankModalTitle');
    let state = { step: 0, name: getSavedAgentName(), branchId: 'cse', questions: [], answers: [], locked: false };

    function computeResult() {
      const odin = isOdin();
      let score = 0;
      const counts = { t1: 0, t2: 0, t3: 0, t4: 0, t5: 0 };
      const radar = [0, 0, 0, 0];
      state.answers.forEach((opt) => {
        score += opt.score;
        counts[opt.trait] = (counts[opt.trait] || 0) + 1;
        for (let i = 0; i < 4; i++) radar[i] += opt.radar[i];
      });
      const topTrait = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || 't1';
      const branchObj = RANK_BRANCHES.find((b) => b.id === state.branchId) || RANK_BRANCHES[0];
      const meta = (odin ? ODIN_RANKS : DOOM_RANKS)[topTrait];
      return {
        odin, name: state.name, branchId: branchObj.id, branchLabel: branchObj.label, branchHash: branchObj.hash,
        title: meta.title, tier: meta.tier, isSTier: meta.isSTier, art: meta.art, line: meta.line,
        score: Math.min(99, Math.max(62, score)),
        radar: radar.map((v) => Math.min(99, Math.max(45, v)))
      };
    }

    function renderStep() {
      state.locked = false;
      const odin = isOdin();
      if (modalTitle) modalTitle.textContent = odin ? 'ODIN RANK // 9:16 ASGARDIAN POSTER' : 'DOOMSDAY RANK // 9:16 COLLECTIBLE POSTER';

      if (state.step === 0) {
        body.innerHTML = `
          <div class="rank-progress">
            <span>STEP 01 / 03 · IDENTITY</span>
            <div class="rank-bar-track"><div class="rank-bar-fill" style="width:14%"></div></div>
          </div>
          <div>
            <h2 class="rank-step-title">${odin ? 'Claim your 9:16 Asgardian Poster' : 'Forge your 9:16 Doomsday Poster'}</h2>
            <p class="rank-step-sub">6 branch-specific rapid-fire B.Tech questions. Instant 1080×1920 IG Story PNG.</p>
          </div>
          <div>
            <label class="field-label" for="rankNameInput" style="color:#D6D3D1;font-size:14px;">Your Name</label>
            <input id="rankNameInput" class="rank-input" type="text" maxlength="16" placeholder="e.g., Arjun Kumar" value="${state.name.replace(/"/g, '&quot;')}">
          </div>
          <div>
            <span class="field-label" style="color:#D6D3D1;font-size:14px;">Branch (Customizes Your Questions)</span>
            <div class="rank-branch-grid">
              ${RANK_BRANCHES.map((b) => `<button type="button" class="rank-branch-btn ${state.branchId === b.id ? 'selected' : ''}" data-rank-branch="${b.id}">${b.label}</button>`).join('')}
            </div>
          </div>
          <div id="rankError" class="rank-error hidden"></div>
          <div style="display:flex;justify-content:flex-end;">
            <button id="rankStartBtn" type="button" class="doom-btn-primary">Start Quiz →</button>
          </div>
        `;
        const inp = document.getElementById('rankNameInput');
        if (inp) setTimeout(() => inp.focus(), 20);
        return;
      }

      if (state.step >= 1 && state.step <= state.questions.length) {
        const idx = state.step - 1;
        const item = state.questions[idx];
        const pct = Math.round((state.step / (state.questions.length + 1)) * 100);
        const letters = ['A', 'B', 'C', 'D'];
        const brLabel = (RANK_BRANCHES.find((b) => b.id === state.branchId) || RANK_BRANCHES[0]).label.toUpperCase();
        body.innerHTML = `
          <div class="rank-progress">
            <span>Q0${state.step} / 0${state.questions.length} · ${idx < 4 ? brLabel : (odin ? 'ODIN REALM' : 'DOOM MODE')}</span>
            <div class="rank-bar-track"><div class="rank-bar-fill" style="width:${pct}%"></div></div>
          </div>
          <h2 class="rank-step-title">${item.q}</h2>
          <div id="rankSovereignFlash" class="rank-commentary hidden" role="status"></div>
          <div class="rank-opts">
            ${item.opts.map((o, i) => `
              <button type="button" class="rank-opt-btn" data-rank-opt="${i}">
                <span class="rank-opt-key">${letters[i]}</span>
                <span>${o.text}</span>
              </button>
            `).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <button id="rankBackBtn" type="button" class="doom-btn-outline">← Back</button>
            <span style="font-family:var(--mono);font-size:12px;color:#A8A29E;">Tap to lock in</span>
          </div>
        `;
        return;
      }

      const res = computeResult();
      SFX.ok();
      body.innerHTML = `
        <div class="rank-progress">
          <span>POSTER FORGED · 1080×1920 IG STORY PNG</span>
          <div class="rank-bar-track"><div class="rank-bar-fill" style="width:100%"></div></div>
        </div>
        <div class="rank-decrypt-banner">
          <span class="rank-decrypt-kicker">${res.odin ? 'ASGARDIAN RANK' : 'SOVEREIGN CLASSIFICATION'} // TIER ${res.tier}</span>
          <span id="rankDecryptTitle" class="rank-decrypt-title">${res.title}</span>
        </div>
        <div class="rank-result-wrap">
          <div id="rankTiltStage" class="rank-tilt-stage">
            <div id="rankTiltCard" class="rank-tilt-card">
              <canvas id="doomsdayRankCanvas" class="rank-canvas-preview" aria-label="Generated 9:16 Collectible Poster"></canvas>
              <div id="rankTiltGlare" class="rank-tilt-glare" aria-hidden="true"></div>
            </div>
          </div>
          <div class="rank-actions">
            <button id="rankDownloadBtn" type="button" class="doom-btn-primary">Download 9:16 Story PNG</button>
            <a href="./projects.html${res.branchHash}" class="doom-btn-outline">Explore Your Branch Project Blueprints →</a>
          </div>
          <button id="rankRetakeBtn" type="button" class="term-chip">Retake Quiz</button>
        </div>
      `;
      const canvas = document.getElementById('doomsdayRankCanvas');
      drawDoomsdayCard(canvas, res);
      decryptText(document.getElementById('rankDecryptTitle'), res.title, 400);
      bind3DTilt(document.getElementById('rankTiltStage'), document.getElementById('rankTiltCard'), document.getElementById('rankTiltGlare'));
    }

    body.addEventListener('click', (e) => {
      if (state.locked) return;
      const br = e.target.closest('[data-rank-branch]');
      if (br) {
        const inp = document.getElementById('rankNameInput');
        if (inp) state.name = inp.value;
        state.branchId = br.getAttribute('data-rank-branch');
        renderStep();
        return;
      }
      if (e.target.closest('#rankStartBtn')) {
        const inp = document.getElementById('rankNameInput');
        const val = (inp ? inp.value : '').trim();
        if (!val) {
          SFX.err();
          const err = document.getElementById('rankError');
          if (err) { err.textContent = 'Enter your name first.'; err.classList.remove('hidden'); }
          if (inp) inp.focus();
          return;
        }
        SFX.click();
        state.name = val;
        saveAgentName(val);
        state.questions = buildQuizQuestions(state.branchId, isOdin());
        state.answers = [];
        state.step = 1;
        renderStep();
        return;
      }
      const optBtn = e.target.closest('[data-rank-opt]');
      if (optBtn) {
        const qIdx = state.step - 1;
        const optIdx = parseInt(optBtn.getAttribute('data-rank-opt'), 10);
        const chosen = state.questions[qIdx].opts[optIdx];
        state.answers[qIdx] = chosen;
        state.locked = true;
        SFX.click();
        optBtn.classList.add('selected');
        body.querySelectorAll('[data-rank-opt]').forEach((b) => { b.disabled = true; });
        const flash = document.getElementById('rankSovereignFlash');
        if (flash) {
          flash.textContent = `${isOdin() ? 'ALLFATHER' : 'VERDICT'} // ${chosen.react}`;
          flash.classList.remove('hidden');
        }
        setTimeout(() => { state.step += 1; renderStep(); }, 420);
        return;
      }
      if (e.target.closest('#rankBackBtn')) { SFX.click(); state.step = Math.max(0, state.step - 1); renderStep(); return; }
      if (e.target.closest('#rankDownloadBtn')) {
        const canvas = document.getElementById('doomsdayRankCanvas');
        if (!canvas) return;
        SFX.ok();
        const safeName = state.name.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'Agent';
        const prefix = isOdin() ? 'Ananth-Odin-Poster' : 'Ananth-Doomsday-Poster';
        const a = document.createElement('a');
        a.download = `${prefix}-${safeName}.png`;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        if (window.AnanthApp && window.AnanthApp.toast) window.AnanthApp.toast('9:16 Poster PNG downloaded');
        return;
      }
      if (e.target.closest('#rankRetakeBtn')) { SFX.click(); state.step = 0; state.answers = []; renderStep(); }
    });

    function openRank() { state.step = 0; state.answers = []; backdrop.classList.remove('hidden'); renderStep(); }
    function closeRank() { backdrop.classList.add('hidden'); }
    trigger.addEventListener('click', openRank);
    document.getElementById('rankCloseBtn').addEventListener('click', closeRank);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeRank(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) closeRank(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initReactorCanvas();
    initCountdownAndRealmSync();
    initBorderSpotlight();
    initStaggeredReveal();
    initTerminal();
    initRankGenerator();
  });
})();
