/* Ananth B.Tech Hub — DUAL-REALM EXPERIENCE / PLAYGROUND HUB & 8 UNIQUE 9:16 STORY CARD GENERATORS
   Zero-dependency Vanilla JS. 60fps GPU-safe, mobile-first touch support, prefers-reduced-motion safe.
   Doom Mode: 4 untouched Doom games + 4 upgraded Doom Story Cards.
   Odin Mode: 4 exclusive Odin high-dopamine games + 4 distinct Odin Art Story Cards.
   Zero PvP / Zero Leaderboards / Positive Synergy Only. */
(function () {
  'use strict';

  const root = document.getElementById('playground-hub');
  if (!root) return;

  const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PB_REFLEX_KEY = 'ananth_pg_reflex_pb_v1';
  const PB_BIFROST_KEY = 'ananth_pg_bifrost_pb_v1';
  const PB_VALHALLA_KEY = 'ananth_pg_valhalla_pb_v1';
  const PB_ODINFORCE_KEY = 'ananth_pg_odinforce_pb_v1';
  const TAB_SLOT_KEY = 'ananth_pg_tab_v1';
  const NAME_KEY = 'ananth_agent_name_v1';

  const isOdin = () => document.documentElement.classList.contains('odin');
  const sfx = () => window.AnanthSFX || null;
  const playClick = () => { try { if (sfx() && sfx().click) sfx().click(); } catch (e) {} };
  const playOk = () => { try { if (sfx() && sfx().ok) sfx().ok(); } catch (e) {} };
  const playErr = () => { try { if (sfx() && sfx().err) sfx().err(); } catch (e) {} };
  const fireOdinSurge = (strong) => {
    try { if (typeof window.AnanthOdinSurge === 'function') window.AnanthOdinSurge(Boolean(strong)); } catch (e) {}
  };
  const toast = (msg) => { try { if (window.AnanthApp && window.AnanthApp.toast) window.AnanthApp.toast(msg); } catch (e) {} };

  // Lightweight client-side profanity filter (campus-safe name/input guard)
  const BLOCKED_RE = /\b(f+u+c+k+|s+h+i+t+|b+i+t+c+h+|a+s+s+h+o+l+e+|b+a+s+t+a+r+d+|c+u+n+t+|d+i+c+k+|p+u+s+s+y+|w+h+o+r+e+|s+l+u+t+|n+i+g+g+|f+a+g+g*|r+e+t+a+r+d+|c+h+u+t+i+y+a+|m+a+d+a+r+c+h+o+d+|b+h+e+n+c+h+o+d+|l+a+u+d+a+|g+a+a+n+d+)\w*\b/i;

  function checkCampusSafe(raw, hintEl) {
    const val = String(raw || '').trim();
    if (val && BLOCKED_RE.test(val)) {
      if (hintEl) hintEl.textContent = 'Keep it clean — enter a campus-safe name.';
      playErr();
      return false;
    }
    if (hintEl) hintEl.textContent = '';
    return true;
  }

  function cleanName(raw, fallback) {
    const t = String(raw || '').replace(/[^a-zA-Z0-9 ._'-]/g, '').trim().slice(0, 24);
    if (!t || BLOCKED_RE.test(t)) return fallback;
    return t;
  }

  function getSavedName() {
    try {
      const raw = localStorage.getItem(NAME_KEY);
      if (!raw) return '';
      const parsed = raw.startsWith('"') ? JSON.parse(raw) : raw;
      return cleanName(parsed, '');
    } catch (e) { return ''; }
  }

  function saveName(name) {
    const clean = cleanName(name, '');
    if (!clean) return;
    try { localStorage.setItem(NAME_KEY, JSON.stringify(clean)); } catch (e) {}
  }

  function getStoreNum(key, min, max) {
    try {
      const v = Number(localStorage.getItem(key));
      return Number.isFinite(v) && v >= min && v <= max ? v : null;
    } catch (e) { return null; }
  }

  function setStoreVal(key, val) {
    try { localStorage.setItem(key, String(val)); } catch (e) {}
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h >>> 0);
  }

  // =========================================================================
  // CANVAS HELPERS FOR ALL 8 1080x1920 IG STORY CARDS
  // STRICT SAFE ZONE: x: 110..970, y: 280..1620
  // =========================================================================
  function fitText(ctx, text, maxW, startSize, minSize, fontTemplate) {
    let size = startSize;
    while (size > minSize) {
      ctx.font = fontTemplate.replace('{S}', String(size));
      if (ctx.measureText(text).width <= maxW) break;
      size -= 2;
    }
    ctx.font = fontTemplate.replace('{S}', String(size));
    return size;
  }

  function drawCenteredName(ctx, text, cx, cy, maxW, startSize, minSize, fontTemplate, color) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    fitText(ctx, text, maxW, startSize, minSize, fontTemplate);
    ctx.fillText(text, cx, cy);
    ctx.restore();
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const test = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width <= maxW) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = words[i];
        if (lines.length === maxLines - 1) break;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    return lines;
  }

  function drawBrandFooter(ctx, color, accentColor, subLabel) {
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(310, 1546);
    ctx.lineTo(770, 1546);
    ctx.stroke();

    ctx.globalAlpha = 0.94;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 22px "Archivo", "Segoe UI", Arial, sans-serif';
    ctx.fillText('ANANTH B.TECH HUB', 540, 1582);

    ctx.globalAlpha = 0.62;
    ctx.font = '500 15px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(subLabel || 'DOOMSDAY EDITION  •  PLAYGROUND', 540, 1608);
    ctx.restore();
  }

  function drawFractalGoldBolt(ctx, x1, y1, x2, y2, depth, jitter, seedRef) {
    function nextRand() {
      seedRef.s = (seedRef.s * 1664525 + 1013904223) >>> 0;
      return (seedRef.s % 1000) / 1000;
    }
    function buildSegs(ax, ay, bx, by, d, j) {
      if (d <= 0) return [[ax, ay, bx, by]];
      const mx = (ax + bx) * 0.5 + (nextRand() - 0.5) * j;
      const my = (ay + by) * 0.5 + (nextRand() - 0.5) * j * 0.45;
      const segs = buildSegs(ax, ay, mx, my, d - 1, j * 0.55).concat(buildSegs(mx, my, bx, by, d - 1, j * 0.55));
      if (d >= 2 && nextRand() < 0.42) {
        const bx2 = mx + (nextRand() - 0.5) * j * 1.5;
        const by2 = my + (by - ay) * 0.28;
        segs.push([mx, my, bx2, by2, true]);
      }
      return segs;
    }
    const segs = buildSegs(x1, y1, x2, y2, depth, jitter);
    ctx.save();
    ctx.lineCap = 'round';
    // Soft golden bloom
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.34)';
    ctx.lineWidth = 7;
    ctx.shadowColor = '#FACC15';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    segs.forEach((s) => { if (!s[4]) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); } });
    ctx.stroke();

    // Crisp golden-white core filament
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#FEF9C3';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    segs.forEach((s) => { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); });
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================================
  // DOOM CARD 1 — REFLEX TELEMETRY POSTER (KINETIC / PRECISION ART)
  // =========================================================================
  function drawReflexCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const ms = Math.max(80, Math.round(data.ms || 184));
    const pb = Math.max(80, Math.round(data.pb || ms));
    const isNewPB = Boolean(data.isNewPB);
    const name = cleanName(data.name, 'ANANTH AGENT').toUpperCase();

    const primary = '#27A15E', deep = '#1E824C', hi = '#DCFCE7', steel = '#8A99A8', gold = '#C5A059';

    ctx.fillStyle = '#040605';
    ctx.fillRect(0, 0, 1080, 1920);

    const rad = ctx.createRadialGradient(540, 680, 40, 540, 680, 500);
    rad.addColorStop(0, 'rgba(39,161,94,0.18)');
    rad.addColorStop(0.55, 'rgba(15,61,36,0.06)');
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1920);

    // Calibrated ruler ticks
    ctx.save();
    ctx.strokeStyle = steel; ctx.globalAlpha = 0.25; ctx.lineWidth = 1.5;
    for (let x = 110; x <= 970; x += 20) {
      const tall = (x - 110) % 100 === 0 ? 14 : 6;
      ctx.beginPath(); ctx.moveTo(x, 286); ctx.lineTo(x, 286 + tall); ctx.stroke();
    }
    ctx.restore();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = primary;
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('OPTICAL REFLEX TELEMETRY // DOOM REALM', 540, 330);

    // Circular telemetry arc
    const cx = 540, cy = 685, R = 266;
    ctx.save();
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2 - Math.PI / 2;
      const major = i % 6 === 0;
      ctx.strokeStyle = major ? primary : steel;
      ctx.globalAlpha = major ? 0.72 : 0.26;
      ctx.lineWidth = major ? 2.5 : 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (R + 10), cy + Math.sin(a) * (R + 10));
      ctx.lineTo(cx + Math.cos(a) * (R + (major ? 28 : 18)), cy + Math.sin(a) * (R + (major ? 28 : 18)));
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(cx, cy, R - 18, 0, Math.PI * 2); ctx.stroke();

    const speedRatio = Math.max(0.24, Math.min(0.95, 1 - (ms - 120) / 420));
    const arcGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    arcGrad.addColorStop(0, hi); arcGrad.addColorStop(0.5, primary); arcGrad.addColorStop(1, gold);
    ctx.strokeStyle = arcGrad; ctx.lineWidth = 14; ctx.shadowColor = primary; ctx.shadowBlur = 22;
    ctx.beginPath(); ctx.arc(cx, cy, R - 18, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * speedRatio); ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = hi;
    ctx.font = '800 126px "Archivo", "Segoe UI", Arial, sans-serif';
    ctx.fillText(String(ms), cx, cy - 18);

    ctx.fillStyle = primary;
    ctx.font = '700 28px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('MILLISECONDS', cx, cy + 64);

    const badgeText = isNewPB ? '★ NEW PERSONAL BEST ★' : `PERSONAL BEST: ${pb} MS`;
    ctx.save();
    ctx.fillStyle = isNewPB ? deep : 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = isNewPB ? hi : gold; ctx.lineWidth = 2;
    ctx.fillRect(cx - 190, cy + 100, 380, 44);
    ctx.strokeRect(cx - 190, cy + 100, 380, 44);
    ctx.fillStyle = isNewPB ? '#FFFFFF' : gold;
    ctx.font = '700 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(badgeText, cx, cy + 123);
    ctx.restore();

    // Oscilloscope waveform
    const waveY = 1104;
    ctx.save();
    ctx.strokeStyle = steel; ctx.globalAlpha = 0.22; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(110, waveY); ctx.lineTo(970, waveY); ctx.stroke();
    const spikeX = 240 + Math.max(0, Math.min(1, (ms - 100) / 350)) * 560;
    ctx.globalAlpha = 1; ctx.strokeStyle = primary; ctx.lineWidth = 4; ctx.shadowColor = primary; ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let x = 110; x <= 970; x += 4) {
      const dist = x - spikeX;
      let y = waveY + Math.sin(x * 0.045) * 5;
      if (Math.abs(dist) < 88) y -= Math.cos(dist * 0.11) * 102 * Math.exp(-(dist * dist) / 700);
      if (x === 110) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Centered Operator Plate (with >= 36px breathing room)
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.5;
    ctx.strokeRect(110, 1244, 860, 236);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = steel;
    ctx.font = '600 17px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('OPERATOR // YOU VS. YOU', 540, 1290);

    drawCenteredName(ctx, name, 540, 1362, 780, 50, 24, '800 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#F8FAFC');

    const tier = ms <= 185 ? 'APEX SYNAPSE' : ms <= 235 ? 'RAZOR INSTINCT' : ms <= 300 ? 'LOCKED SIGNAL' : 'WARMING UP';
    ctx.fillStyle = gold;
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`TIER: ${tier}  •  BEST: ${pb} MS`, 540, 1434);
    ctx.restore();

    drawBrandFooter(ctx, '#E2E8F0', primary);
    return canvas;
  }

  // =========================================================================
  // DOOM CARD 2 — CHAOS PERSONA POSTER (EDITORIAL / MODERN TAROT ART)
  // =========================================================================
  function drawTarotSigil(ctx, key, cx, cy, R, strokeMain, strokeGold) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = strokeGold; ctx.globalAlpha = 0.32; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, R * 0.84, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 0.95; ctx.lineWidth = 3; ctx.strokeStyle = strokeMain;
    ctx.shadowColor = strokeMain; ctx.shadowBlur = 18;

    if (key === 'backbencher') {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72);
        else ctx.lineTo(Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72);
      }
      ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = strokeGold;
      ctx.beginPath();
      ctx.moveTo(-76, 36); ctx.lineTo(-90, -34); ctx.lineTo(-34, 2); ctx.lineTo(0, -76);
      ctx.lineTo(34, 2); ctx.lineTo(90, -34); ctx.lineTo(76, 36); ctx.closePath(); ctx.stroke();
    } else if (key === 'midnight') {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const len = i % 2 === 0 ? R * 0.76 : R * 0.42;
        ctx.strokeStyle = i % 2 === 0 ? strokeGold : strokeMain;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len); ctx.stroke();
      }
      ctx.strokeStyle = strokeMain; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, R * 0.44, 0, Math.PI * 2); ctx.stroke();
    } else if (key === 'architect') {
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.74); ctx.lineTo(R * 0.66, R * 0.5); ctx.lineTo(-R * 0.66, R * 0.5); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = strokeGold;
      ctx.beginPath();
      ctx.moveTo(0, R * 0.7); ctx.lineTo(R * 0.5, -R * 0.26); ctx.lineTo(-R * 0.5, -R * 0.26); ctx.closePath(); ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -R * 0.78); ctx.lineTo(R * 0.56, 0); ctx.lineTo(0, R * 0.78); ctx.lineTo(-R * 0.56, 0); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = strokeGold;
      ctx.beginPath();
      ctx.moveTo(-R * 0.74, -32); ctx.lineTo(R * 0.74, 32);
      ctx.moveTo(-R * 0.74, 32); ctx.lineTo(R * 0.74, -32); ctx.stroke();
    }
    ctx.restore();
  }

  function drawPersonaCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const name = cleanName(data.name, 'ANANTH AGENT').toUpperCase();
    const persona = data.persona;
    const gold = '#C5A059', accent = '#27A15E', cream = '#F4F1EA', muted = '#9AA7B2';

    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
    bgGrad.addColorStop(0, '#050A07'); bgGrad.addColorStop(0.5, '#0A140F'); bgGrad.addColorStop(1, '#030504');
    ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, 1080, 1920);

    // Subtle film grain
    let seed = hashStr(name + persona.key);
    for (let i = 0; i < 2000; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const gx = seed % 1080;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(gx, seed % 1920, 2, 2);
    }

    ctx.strokeStyle = gold; ctx.lineWidth = 2.5;
    ctx.strokeRect(110, 282, 860, 1338);
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.65; ctx.lineWidth = 1.2;
    ctx.strokeRect(128, 300, 824, 1302);
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = gold;
    ctx.font = '600 22px Georgia, "Times New Roman", serif';
    ctx.fillText(`${persona.roman}   •   CAMPUS ARCANA`, 540, 354);

    drawTarotSigil(ctx, persona.key, 540, 695, 220, accent, gold);

    ctx.fillStyle = muted;
    ctx.font = '600 19px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('PERSONA ARCHETYPE FOR', 540, 1000);

    drawCenteredName(ctx, name, 540, 1064, 760, 44, 24, '700 {S}px "Archivo", "Segoe UI", Arial, sans-serif', gold);

    const title = persona.doomTitle.toUpperCase();
    drawCenteredName(ctx, title, 540, 1152, 760, 52, 28, '700 {S}px Georgia, "Times New Roman", serif', cream);

    ctx.fillStyle = '#D6D3D1';
    ctx.font = 'italic 27px Georgia, "Times New Roman", serif';
    const mottoLines = wrapLines(ctx, `"${persona.motto}"`, 720, 3);
    mottoLines.forEach((line, idx) => ctx.fillText(line, 540, 1258 + idx * 42));

    ctx.fillStyle = accent;
    ctx.font = '600 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`SIGNATURE TRAIT: ${persona.trait.toUpperCase()}`, 540, 1456);

    drawBrandFooter(ctx, cream, gold);
    return canvas;
  }

  // =========================================================================
  // DOOM CARD 3 — CLASSIFIED CLEARANCE CARD (TOP-SECRET CYBER-DOSSIER ART)
  // =========================================================================
  function drawBreachCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const name = cleanName(data.name, 'ANANTH AGENT').toUpperCase();
    const taps = Math.max(12, Math.round(data.taps || 34));
    const serial = data.serial || ('AX-' + String((hashStr(name) % 8999) + 1000));
    const primary = '#27A15E', deep = '#1E824C', hi = '#DCFCE7', ink = '#F1F5F9', muted = '#8A99A8';

    ctx.fillStyle = '#030605'; ctx.fillRect(0, 0, 1080, 1920);

    // Top classification bar
    ctx.fillStyle = primary; ctx.fillRect(110, 284, 860, 42);
    ctx.fillStyle = '#040605'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 19px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`TOP SECRET // CLASSIFIED DOSSIER // ${serial}`, 540, 305);

    // Vertical barcode along right edge inside safe zone (x 916..964)
    let bSeed = hashStr(name + serial);
    let by = 356;
    while (by < 1410) {
      bSeed = (bSeed * 1103515245 + 12345) >>> 0;
      const barH = (bSeed % 4) * 3 + 2;
      ctx.fillStyle = primary;
      ctx.globalAlpha = ((bSeed >> 8) % 3 === 0) ? 0.8 : 0.3;
      ctx.fillRect(920, by, 44, barH);
      by += barH + ((bSeed >> 4) % 4) * 3 + 3;
    }
    ctx.globalAlpha = 1;

    // Concentric biometric iris lattice
    const cx = 490, cy = 672;
    let iSeed = hashStr(name);
    for (let ring = 1; ring <= 10; ring++) {
      const r = 34 + ring * 21;
      const segs = 3 + (ring % 4);
      ctx.strokeStyle = ring % 3 === 0 ? hi : primary;
      ctx.globalAlpha = ring % 2 === 0 ? 0.65 : 0.32;
      ctx.lineWidth = ring === 10 ? 3 : 2;
      for (let s = 0; s < segs; s++) {
        iSeed = (iSeed * 1664525 + 1013904223) >>> 0;
        const a1 = ((s / segs) * Math.PI * 2) + ((iSeed % 100) / 100) * 0.4;
        ctx.beginPath(); ctx.arc(cx, cy, r, a1, a1 + ((Math.PI * 2) / segs) * 0.68); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // Centered Dossier Name Plate (x 110..888, centered at 499)
    ctx.strokeStyle = primary; ctx.lineWidth = 2;
    ctx.strokeRect(110, 996, 780, 212);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = primary;
    ctx.font = '700 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('CLEARANCE: SOVEREIGN // LEVEL OMEGA', 500, 1044);

    drawCenteredName(ctx, name, 500, 1114, 720, 52, 26, '700 {S}px Georgia, "Times New Roman", serif', ink);

    ctx.fillStyle = muted;
    ctx.font = '500 17px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`OVERRIDE VELOCITY: ${taps} SIGNALS / 4.0S  •  ACTIVE`, 500, 1178);

    // Redacted field notes + metallic seal
    ctx.textAlign = 'left';
    ctx.fillStyle = muted;
    ctx.font = '600 16px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('FIELD NOTES [REDACTED]:', 110, 1266);
    [1306, 1344, 1382].forEach((y, idx) => {
      ctx.fillStyle = '#CBD5E1';
      ctx.fillText(idx === 0 ? 'SUBJECT BYPASSED' : idx === 1 ? 'ASSIGNED SECTOR:' : 'DIRECTIVE:', 110, y);
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(idx === 2 ? 236 : 310, y - 11, idx === 1 ? 180 : 230, 22);
    });

    ctx.save();
    ctx.translate(744, 1356); ctx.rotate(-0.16);
    ctx.strokeStyle = '#C5A059'; ctx.lineWidth = 3;
    ctx.strokeRect(-124, -42, 248, 84);
    ctx.fillStyle = '#C5A059'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 22px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('CLEARANCE', 0, -12);
    ctx.fillText('GRANTED ✓', 0, 16);
    ctx.restore();

    drawBrandFooter(ctx, ink, deep);
    return canvas;
  }

  // =========================================================================
  // DOOM CARD 4 — SQUAD SYNERGY POSTER (DUAL-REALM ECLIPSE SPLIT ART)
  // =========================================================================
  function drawSquadCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const nameA = cleanName(data.nameA, 'AGENT ONE').toUpperCase();
    const nameB = cleanName(data.nameB, 'AGENT TWO').toUpperCase();
    const realmA = data.realmA === 'odin' ? 'ODIN REALM' : 'DOOM REALM';
    const realmB = data.realmB === 'doom' ? 'DOOM REALM' : 'ODIN REALM';
    const verdict = data.verdict;

    const emGrad = ctx.createLinearGradient(0, 0, 760, 1100);
    emGrad.addColorStop(0, '#1D7344'); emGrad.addColorStop(0.55, '#0D3822'); emGrad.addColorStop(1, '#040906');
    ctx.fillStyle = emGrad;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1080, 0); ctx.lineTo(1080, 620); ctx.lineTo(0, 1280); ctx.closePath(); ctx.fill();

    const gdGrad = ctx.createLinearGradient(1080, 1920, 320, 820);
    gdGrad.addColorStop(0, '#C89B2B'); gdGrad.addColorStop(0.45, '#5C430E'); gdGrad.addColorStop(1, '#080603');
    ctx.fillStyle = gdGrad;
    ctx.beginPath(); ctx.moveTo(0, 1280); ctx.lineTo(1080, 620); ctx.lineTo(1080, 1920); ctx.lineTo(0, 1920); ctx.closePath(); ctx.fill();

    ctx.save();
    const riftGrad = ctx.createLinearGradient(0, 1280, 1080, 620);
    riftGrad.addColorStop(0, '#27A15E'); riftGrad.addColorStop(0.5, '#FFFBEB'); riftGrad.addColorStop(1, '#FACC15');
    ctx.strokeStyle = riftGrad; ctx.lineWidth = 6; ctx.shadowColor = '#FEF08A'; ctx.shadowBlur = 26;
    ctx.beginPath(); ctx.moveTo(-20, 1292); ctx.lineTo(1100, 608); ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#DCFCE7';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('DUAL-REALM SQUAD SYNERGY // POSITIVE ALLIANCE', 540, 316);

    // Centered Friend 1 block (upper emerald plane)
    ctx.fillStyle = '#A7F3D0';
    ctx.font = '700 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`${realmA}  •  ${data.vibeA.toUpperCase()}`, 540, 444);
    drawCenteredName(ctx, nameA, 540, 514, 800, 58, 28, '800 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#FFFFFF');

    // Central Eclipse Focal Band
    ctx.save();
    ctx.fillStyle = 'rgba(6, 7, 6, 0.88)';
    ctx.strokeStyle = '#C89B2B'; ctx.lineWidth = 2;
    ctx.fillRect(110, 770, 860, 250);
    ctx.strokeRect(110, 770, 860, 250);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 19px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('SQUAD COMBO VERDICT', 540, 816);
    drawCenteredName(ctx, verdict.title, 540, 890, 790, 46, 24, '800 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#FFFFFF');
    ctx.fillStyle = '#D6D3D1';
    ctx.font = '500 22px "Archivo", "Segoe UI", Arial, sans-serif';
    wrapLines(ctx, verdict.line, 760, 2).forEach((l, i) => ctx.fillText(l, 540, 954 + i * 32));
    ctx.restore();

    // Centered Friend 2 block (lower gold plane)
    ctx.fillStyle = '#FEF08A';
    ctx.font = '700 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`${realmB}  •  ${data.vibeB.toUpperCase()}`, 540, 1214);
    drawCenteredName(ctx, nameB, 540, 1284, 800, 58, 28, '800 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#FFFFFF');

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('ZERO RIVALRY  •  100% BACKUP  •  UNSTOPPABLE TOGETHER', 540, 1468);

    drawBrandFooter(ctx, '#FFFBEB', '#C89B2B');
    return canvas;
  }

  // =========================================================================
  // ODIN CARD 1 — BIFROST STRIKE (GOLDEN CELESTIAL ASTROLABE ART)
  // =========================================================================
  function drawBifrostCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const name = cleanName(data.name, 'ASGARDIAN').toUpperCase();
    const pct = Number(data.precision || 96.4).toFixed(1);
    const tier = String(data.tier || 'ASGARDIAN').toUpperCase();
    const pb = Number(data.pb || pct).toFixed(1);

    ctx.fillStyle = '#060503'; ctx.fillRect(0, 0, 1080, 1920);
    const glow = ctx.createRadialGradient(540, 740, 30, 540, 740, 480);
    glow.addColorStop(0, 'rgba(250,204,21,0.22)');
    glow.addColorStop(0.55, 'rgba(200,155,43,0.06)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, 1080, 1920);

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('BIFROST STRIKE // CELESTIAL ASTROLABE', 540, 316);

    // Golden Celestial Astrolabe Orbit Rings + Alignment Crosshair
    const cx = 540, cy = 740;
    ctx.save();
    [310, 264, 212, 160].forEach((r, i) => {
      ctx.strokeStyle = i === 1 ? '#FACC15' : '#C89B2B';
      ctx.globalAlpha = i === 1 ? 0.85 : 0.35;
      ctx.lineWidth = i === 1 ? 3 : 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    });
    // Crosshair lines
    ctx.strokeStyle = '#FEF08A'; ctx.globalAlpha = 0.28; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(130, cy); ctx.lineTo(950, cy);
    ctx.moveTo(cx, 385); ctx.lineTo(cx, 1095);
    ctx.stroke();

    // Glowing Golden Gate arc at top
    ctx.globalAlpha = 1; ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 10;
    ctx.shadowColor = '#FACC15'; ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.arc(cx, cy, 264, -Math.PI / 2 - 0.24, -Math.PI / 2 + 0.24); ctx.stroke();

    // 12 Astrolabe Norse ticks
    ctx.shadowBlur = 0;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      ctx.strokeStyle = i % 2 === 0 ? '#FACC15' : '#926B27';
      ctx.lineWidth = i % 2 === 0 ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 296, cy + Math.sin(a) * 296);
      ctx.lineTo(cx + Math.cos(a) * 322, cy + Math.sin(a) * 322);
      ctx.stroke();
    }
    ctx.restore();

    // Precision % Hero Stat inside astrolabe
    ctx.fillStyle = '#FFFBEB';
    ctx.font = '800 116px "Archivo", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`${pct}%`, cx, cy - 12);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 22px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('ORBITAL PRECISION', cx, cy + 62);

    // Tier Badge
    ctx.strokeStyle = '#FACC15'; ctx.fillStyle = 'rgba(250,204,21,0.14)'; ctx.lineWidth = 2;
    ctx.fillRect(cx - 170, 1140, 340, 48); ctx.strokeRect(cx - 170, 1140, 340, 48);
    ctx.fillStyle = '#FEF08A';
    ctx.font = '700 22px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`TIER: ${tier}`, cx, 1165);

    // Centered Name Lockup (breathing room >= 44px)
    ctx.fillStyle = '#A8A29E';
    ctx.font = '600 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('ALIGNED BY', 540, 1272);
    drawCenteredName(ctx, name, 540, 1344, 800, 56, 26, '800 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#FFFBEB');

    ctx.fillStyle = '#C89B2B';
    ctx.font = '600 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`PERSONAL BEST: ${pb}%  •  3-ROUND LOCK`, 540, 1428);

    drawBrandFooter(ctx, '#FFFBEB', '#FACC15', 'ODIN SOLAR REALM  •  BIFROST STRIKE');
    return canvas;
  }

  // =========================================================================
  // ODIN CARD 2 — VALHALLA RUNE ECHO (OBSIDIAN MONOLITH TABLET ART)
  // =========================================================================
  function drawValhallaCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const name = cleanName(data.name, 'ASGARDIAN').toUpperCase();
    const round = Math.max(1, Math.round(data.round || 5));
    const pb = Math.max(round, Math.round(data.pb || round));
    const trail = Array.isArray(data.trail) && data.trail.length ? data.trail : [0, 4, 2, 7, 8];
    const RUNES = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ'];

    ctx.fillStyle = '#050403'; ctx.fillRect(0, 0, 1080, 1920);

    // Sculpted Obsidian Monolith Slab
    const slabGrad = ctx.createLinearGradient(130, 280, 950, 1520);
    slabGrad.addColorStop(0, '#14100A'); slabGrad.addColorStop(0.5, '#0B0906'); slabGrad.addColorStop(1, '#120E08');
    ctx.fillStyle = slabGrad;
    ctx.beginPath();
    ctx.moveTo(170, 286); ctx.lineTo(910, 286); ctx.lineTo(960, 340);
    ctx.lineTo(960, 1490); ctx.lineTo(910, 1528); ctx.lineTo(170, 1528);
    ctx.lineTo(120, 1490); ctx.lineTo(120, 340); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#C89B2B'; ctx.lineWidth = 2.5; ctx.stroke();

    // Metallic Serif Name Header
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#C89B2B';
    ctx.font = '700 19px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('VALHALLA RUNE ECHO // MONOLITH RECORD', 540, 346);

    drawCenteredName(ctx, name, 540, 424, 740, 54, 26, '700 {S}px Georgia, "Times New Roman", serif', '#FFFBEB');

    // Etched 3x3 Golden Rune Grid + Trail Connector
    const gridSize = 510, cell = 152, gap = 27;
    const gx0 = 540 - gridSize / 2, gy0 = 528;
    const centers = [];
    for (let i = 0; i < 9; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = gx0 + col * (cell + gap), y = gy0 + row * (cell + gap);
      centers.push([x + cell / 2, y + cell / 2]);
      const inTrail = trail.includes(i);
      ctx.save();
      ctx.fillStyle = inTrail ? 'rgba(250,204,21,0.16)' : '#070604';
      ctx.strokeStyle = inTrail ? '#FACC15' : '#3F3320';
      ctx.lineWidth = inTrail ? 3 : 1.5;
      if (inTrail) { ctx.shadowColor = '#FACC15'; ctx.shadowBlur = 18; }
      ctx.fillRect(x, y, cell, cell);
      ctx.strokeRect(x, y, cell, cell);
      ctx.shadowBlur = 0;
      ctx.fillStyle = inTrail ? '#FEF08A' : '#57534E';
      ctx.font = '700 62px "Archivo", sans-serif';
      ctx.fillText(RUNES[i], x + cell / 2, y + cell / 2 + 4);
      ctx.restore();
    }

    // Glowing etched trail line connecting sequence
    ctx.save();
    ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3; ctx.globalAlpha = 0.6;
    ctx.beginPath();
    trail.slice(0, 7).forEach((idx, i) => {
      const c = centers[idx % 9];
      if (i === 0) ctx.moveTo(c[0], c[1]); else ctx.lineTo(c[0], c[1]);
    });
    ctx.stroke();
    ctx.restore();

    // Round Hero Badge
    ctx.fillStyle = '#FACC15';
    ctx.font = '800 72px "Archivo", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`ROUND ${round}`, 540, 1214);
    ctx.fillStyle = '#D6D3D1';
    ctx.font = '600 22px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`${round + 2} CONSECUTIVE RUNES RECALLED`, 540, 1288);
    ctx.fillStyle = '#C89B2B';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`PERSONAL BEST: ROUND ${pb}`, 540, 1368);

    drawBrandFooter(ctx, '#FFFBEB', '#C89B2B', 'ODIN SOLAR REALM  •  VALHALLA ECHO');
    return canvas;
  }

  // =========================================================================
  // ODIN CARD 3 — ODINFORCE SURGE (STORM-OBSIDIAN LIGHTNING CREST ART)
  // =========================================================================
  function drawOdinforceCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const name = cleanName(data.name, 'ASGARDIAN').toUpperCase();
    const charge = Math.round(data.charge || 88);
    const tier = String(data.tier || 'GODLIKE').toUpperCase();

    // Storm-obsidian sky gradient
    const sky = ctx.createRadialGradient(540, 690, 20, 540, 690, 720);
    sky.addColorStop(0, '#221807'); sky.addColorStop(0.5, '#0B0804'); sky.addColorStop(1, '#040302');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 1080, 1920);

    // Branched golden-white lightning veins framing the central crest
    const seedRef = { s: hashStr(name + charge) };
    drawFractalGoldBolt(ctx, 180, 260, 420, 680, 4, 90, seedRef);
    drawFractalGoldBolt(ctx, 900, 260, 660, 680, 4, 90, seedRef);
    drawFractalGoldBolt(ctx, 220, 1140, 450, 820, 3, 70, seedRef);
    drawFractalGoldBolt(ctx, 860, 1140, 630, 820, 3, 70, seedRef);

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FEF08A';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('ODINFORCE SURGE // ASGARDIAN SOVEREIGN CREST', 540, 316);

    // Radiant Central Geometric Crest
    const cx = 540, cy = 720;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4; ctx.shadowColor = '#FACC15'; ctx.shadowBlur = 24;
    // Outer octagon
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const x = Math.cos(a) * 230, y = Math.sin(a) * 230;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.stroke();

    // Inner blazing diamond spear
    ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.beginPath(); ctx.moveTo(0, -180); ctx.lineTo(125, 0); ctx.lineTo(0, 180); ctx.lineTo(-125, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#FFFBEB';
    ctx.font = '800 92px "Archivo", "Segoe UI", Arial, sans-serif';
    ctx.fillText(`${charge}%`, 0, -6);
    ctx.fillStyle = '#FEF08A';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('PEAK RESONANCE', 0, 56);
    ctx.restore();

    // Centered Sovereign Name Plate
    ctx.save();
    ctx.fillStyle = 'rgba(6, 5, 3, 0.84)';
    ctx.strokeStyle = '#C89B2B'; ctx.lineWidth = 2.5;
    ctx.fillRect(110, 1086, 860, 250);
    ctx.strokeRect(110, 1086, 860, 250);

    ctx.fillStyle = '#FACC15';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(`CREST TIER: ${tier}`, 540, 1140);

    drawCenteredName(ctx, name, 540, 1216, 780, 56, 26, '800 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#FFFBEB');

    ctx.fillStyle = '#A8A29E';
    ctx.font = '600 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('FORGED IN PURE GOLDEN THUNDER', 540, 1290);
    ctx.restore();

    drawBrandFooter(ctx, '#FFFBEB', '#FACC15', 'ODIN SOLAR REALM  •  ODINFORCE SURGE');
    return canvas;
  }

  // =========================================================================
  // ODIN CARD 4 — ALLFATHER'S VERDICT (ROYAL NORSE DECREE TABLET ART)
  // =========================================================================
  function drawVerdictCard(data) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    const name = cleanName(data.name, 'ASGARDIAN').toUpperCase();
    const dilemma = cleanName(data.dilemma, 'CAMPUS DILEMMA').toUpperCase();
    const decree = String(data.decree || 'RISE EARLY. COMMAND THE DAY.').trim();
    const verdictTag = String(data.tag || 'ROYAL DECREE').toUpperCase();

    const bg = ctx.createLinearGradient(0, 0, 0, 1920);
    bg.addColorStop(0, '#0C0905'); bg.addColorStop(0.5, '#070503'); bg.addColorStop(1, '#0D0A05');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1920);

    // Double gold-leaf hairline border inside safe zone
    ctx.strokeStyle = '#C89B2B'; ctx.lineWidth = 2.5;
    ctx.strokeRect(110, 282, 860, 1338);
    ctx.strokeStyle = '#FACC15'; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.2;
    ctx.strokeRect(126, 298, 828, 1306);
    ctx.globalAlpha = 1;

    // Subtle Norse Compass Watermark behind text
    ctx.save();
    ctx.translate(540, 820);
    ctx.strokeStyle = '#C89B2B'; ctx.globalAlpha = 0.14; ctx.lineWidth = 2;
    [280, 210, 130].forEach((r) => { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); });
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 300, Math.sin(a) * 300); ctx.stroke();
    }
    ctx.restore();

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText("ALLFATHER'S VERDICT // CAMPUS ORACLE", 540, 358);

    ctx.fillStyle = '#A8A29E';
    ctx.font = '600 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('INQUIRY:', 540, 444);
    drawCenteredName(ctx, dilemma, 540, 496, 760, 32, 20, '700 {S}px "Archivo", "Segoe UI", Arial, sans-serif', '#FEF08A');

    // Decree Tag Pill
    ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 1.8;
    ctx.strokeRect(320, 568, 440, 46);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 20px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText(verdictTag, 540, 592);

    // Crisp Royal Decree Quote
    ctx.fillStyle = '#FFFBEB';
    ctx.font = 'italic 44px Georgia, "Times New Roman", serif';
    const qLines = wrapLines(ctx, `"${decree}"`, 740, 5);
    const startY = 760 - ((qLines.length - 1) * 30);
    qLines.forEach((l, i) => ctx.fillText(l, 540, startY + i * 62));

    // Centered User Name Seal (minimum 44px breathing room)
    ctx.strokeStyle = '#C89B2B'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(260, 1216); ctx.lineTo(820, 1216); ctx.stroke();

    ctx.fillStyle = '#A8A29E';
    ctx.font = '600 18px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('SEALED FOR', 540, 1272);

    drawCenteredName(ctx, name, 540, 1344, 760, 52, 26, '700 {S}px Georgia, "Times New Roman", serif', '#FACC15');

    ctx.fillStyle = '#D6D3D1';
    ctx.font = '500 17px "Commit Mono", ui-monospace, Consolas, monospace';
    ctx.fillText('SO SPOKE THE ALLFATHER  •  ZERO REGRETS', 540, 1424);

    drawBrandFooter(ctx, '#FFFBEB', '#C89B2B', "ODIN SOLAR REALM  •  ALLFATHER'S VERDICT");
    return canvas;
  }

  // Expose ALL 8 card renderers for verification & zero-duplication reuse
  window.AnanthPlaygroundCards = {
    drawReflexCard,
    drawPersonaCard,
    drawBreachCard,
    drawSquadCard,
    drawBifrostCard,
    drawValhallaCard,
    drawOdinforceCard,
    drawVerdictCard
  };

  // =========================================================================
  // 9:16 STORY CARD PREVIEW & PNG DOWNLOAD MODAL
  // =========================================================================
  const modal = document.getElementById('pgCardModal');
  const modalTitle = document.getElementById('pgModalTitle');
  const modalImg = document.getElementById('pgModalImg');
  const modalDl = document.getElementById('pgModalDownload');
  const modalClose = document.getElementById('pgModalClose');
  let activeDataUrl = '';
  let activeFilename = 'ananth-story-card.png';

  function openCardModal(title, canvas, filename) {
    activeDataUrl = canvas.toDataURL('image/png');
    activeFilename = filename;
    if (modalTitle) modalTitle.textContent = title;
    if (modalImg) modalImg.src = activeDataUrl;
    if (modal) {
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden', 'false');
    }
    playOk();
  }

  function closeCardModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (modalClose) modalClose.addEventListener('click', closeCardModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeCardModal(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeCardModal();
  });

  if (modalDl) {
    modalDl.addEventListener('click', () => {
      if (!activeDataUrl) return;
      const a = document.createElement('a');
      a.href = activeDataUrl;
      a.download = activeFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      playOk();
      toast('9:16 Story Card PNG downloaded');
    });
  }

  // =========================================================================
  // SFX TOGGLE & DUAL-REALM DYNAMIC TAB SWAPPER (DOOM <-> ODIN)
  // =========================================================================
  const sfxBtn = document.getElementById('pgSfxToggle');
  function syncSfxBtn() {
    if (!sfxBtn) return;
    const on = sfx() && typeof sfx().isEnabled === 'function' ? sfx().isEnabled() : true;
    sfxBtn.textContent = on ? 'SFX: ON' : 'SFX: OFF';
    sfxBtn.setAttribute('aria-pressed', String(on));
  }
  if (sfxBtn) {
    syncSfxBtn();
    sfxBtn.addEventListener('click', () => {
      if (sfx() && typeof sfx().setEnabled === 'function') {
        sfx().setEnabled(!sfx().isEnabled());
        syncSfxBtn();
        if (sfx().isEnabled()) playClick();
      }
    });
  }

  const TAB_META = {
    doom: [
      { num: '01 · REFLEX', title: 'Instinct Reflex Arena', meta: 'F1 optical lights · Personal Best only' },
      { num: '02 · PERSONA', title: 'Campus Chaos Persona', meta: '5 relatable B.Tech choices · Tarot card' },
      { num: '03 · OVERRIDE', title: 'Tap-to-Breach Access', meta: '4s rapid tap · Classified dossier' },
      { num: '04 · ALLIANCE', title: 'Squad Synergy', meta: 'Positive duo hype · Eclipse split art' }
    ],
    odin: [
      { num: '01 · ORBIT', title: 'Bifrost Strike', meta: '3-round precision ring · Astrolabe card' },
      { num: '02 · MEMORY', title: 'Valhalla Rune Echo', meta: '3×3 lightning grid · Monolith card' },
      { num: '03 · CHARGE', title: 'Odinforce Surge', meta: 'Hold-to-charge core · Storm crest card' },
      { num: '04 · ORACLE', title: "Allfather's Verdict", meta: 'Campus oracle wheel · Royal decree card' }
    ]
  };

  const tabs = Array.from(root.querySelectorAll('.pg-tab'));
  const panels = Array.from(root.querySelectorAll('.pg-panel'));
  const realmKicker = document.getElementById('pgRealmKicker');
  const realmSub = document.getElementById('pgRealmSub');

  let activeSlot = 0;
  try {
    const savedSlot = Number(localStorage.getItem(TAB_SLOT_KEY));
    if (Number.isInteger(savedSlot) && savedSlot >= 0 && savedSlot <= 3) activeSlot = savedSlot;
  } catch (e) {}

  function renderRealmPlayground() {
    const realm = isOdin() ? 'odin' : 'doom';
    const metaList = TAB_META[realm];

    if (realmKicker) {
      realmKicker.innerHTML = `<span class="pg-kicker-dot" aria-hidden="true"></span>EXPERIENCE / PLAYGROUND · ${realm === 'odin' ? 'ODIN SOLAR REALM' : 'DOOM SOVEREIGN REALM'}`;
    }
    if (realmSub) {
      realmSub.textContent = realm === 'odin'
        ? 'Odin Mode unlocked 4 exclusive storm games: Bifrost Strike, Valhalla Rune Echo, Odinforce Surge, and Allfather\'s Verdict — each with its own collectible 9:16 gold Story art.'
        : 'Zero coding required. Test your reflexes, unlock your campus tarot persona, tap-to-breach classified access, or forge a dual-realm squad card — each with its own collectible 9:16 Instagram Story art.';
    }

    tabs.forEach((t, idx) => {
      const m = metaList[idx];
      const on = idx === activeSlot;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      const numEl = t.querySelector('[data-tab-num]');
      const titleEl = t.querySelector('[data-tab-title]');
      const metaEl = t.querySelector('[data-tab-meta]');
      if (numEl && m) numEl.textContent = m.num;
      if (titleEl && m) titleEl.textContent = m.title;
      if (metaEl && m) metaEl.textContent = m.meta;
    });

    panels.forEach((p) => {
      const pRealm = p.getAttribute('data-realm-panel');
      const pSlot = Number(p.getAttribute('data-slot-panel'));
      p.classList.toggle('is-active', pRealm === realm && pSlot === activeSlot);
    });
  }

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      activeSlot = Number(t.getAttribute('data-pg-slot')) || 0;
      setStoreVal(TAB_SLOT_KEY, activeSlot);
      renderRealmPlayground();
      playClick();
    });
  });

  renderRealmPlayground();
  window.addEventListener('ananth:themechange', renderRealmPlayground);

  // Pre-fill saved agent name into optional name inputs
  const savedName = getSavedName();
  ['pgReflexName', 'pgChaosName', 'pgBreachName', 'pgSquadNameA', 'pgBifrostName', 'pgValhallaName', 'pgOdinforceName', 'pgVerdictName'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && savedName && !el.value) el.value = savedName;
  });

  // =========================================================================
  // DOOM GAME 1: INSTINCT REFLEX ARENA (PRESERVED)
  // =========================================================================
  (function initReflex() {
    const pad = document.getElementById('pgReflexPad');
    const readout = document.getElementById('pgReflexReadout');
    const hint = document.getElementById('pgReflexHint');
    const pbBadge = document.getElementById('pgReflexPB');
    const lastBadge = document.getElementById('pgReflexLast');
    const lights = Array.from(root.querySelectorAll('.pg-light'));
    const scope = document.getElementById('pgReflexScope');
    const resBox = document.getElementById('pgReflexResult');
    const resTitle = document.getElementById('pgReflexResTitle');
    const resDesc = document.getElementById('pgReflexResDesc');
    const bridgeText = document.getElementById('pgReflexBridgeText');
    const dlBtn = document.getElementById('pgReflexCardBtn');
    const retryBtn = document.getElementById('pgReflexRetryBtn');
    const nameInput = document.getElementById('pgReflexName');
    const nameHint = document.getElementById('pgReflexNameHint');
    if (!pad) return;

    let state = 'idle', timers = [], goTime = 0, lastMs = null, lastIsNewPB = false;
    const clearTimers = () => { timers.forEach((id) => clearTimeout(id)); timers = []; };
    const updatePB = () => { const pb = getStoreNum(PB_REFLEX_KEY, 50, 5000); if (pbBadge) pbBadge.textContent = pb ? `${Math.round(pb)} ms` : '—'; };
    updatePB();

    function drawMiniScope(ms) {
      if (!scope) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = scope.clientWidth || 480, h = 54;
      scope.width = Math.round(w * dpr); scope.height = Math.round(h * dpr);
      const ctx = scope.getContext('2d');
      ctx.scale(dpr, dpr); ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
      ctx.strokeStyle = '#27A15E'; ctx.lineWidth = 2; ctx.beginPath();
      const spikeX = ms ? (w * 0.2 + Math.max(0, Math.min(1, (ms - 100) / 350)) * (w * 0.6)) : -100;
      for (let x = 0; x <= w; x += 3) {
        let y = mid + Math.sin(x * 0.08) * 2;
        if (ms) { const d = x - spikeX; if (Math.abs(d) < 36) y -= Math.cos(d * 0.24) * 21 * Math.exp(-(d * d) / 140); }
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    drawMiniScope(null);

    function setLights(mode, count) {
      lights.forEach((el, idx) => {
        el.classList.remove('is-red', 'is-go');
        if (mode === 'red' && idx < count) el.classList.add('is-red');
        if (mode === 'go') el.classList.add('is-go');
      });
    }

    function startSequence() {
      clearTimers(); state = 'arming'; pad.setAttribute('data-state', 'arming');
      if (resBox) resBox.classList.add('hidden');
      readout.textContent = 'HOLD STEADY...';
      hint.textContent = 'Wait for the optical flash — tap instantly when all 5 pods ignite.';
      setLights('red', 0);
      for (let i = 1; i <= 5; i++) timers.push(setTimeout(() => { setLights('red', i); playClick(); }, i * 320));
      timers.push(setTimeout(() => {
        state = 'go'; goTime = performance.now(); pad.setAttribute('data-state', 'go');
        setLights('go', 5); readout.textContent = 'STRIKE NOW!'; hint.textContent = 'Tap / Click / Press Space immediately!';
      }, 2400 + Math.floor(Math.random() * 1800)));
    }

    function handleTrigger(e) {
      if (e && e.target && e.target.closest('input, button, a')) return;
      if (state === 'idle' || state === 'early' || state === 'done') { startSequence(); return; }
      if (state === 'arming') {
        clearTimers(); state = 'early'; pad.setAttribute('data-state', 'early');
        setLights('none', 0); readout.textContent = 'TOO EARLY'; hint.textContent = 'Hold steady until the pods flash. Tap again to retry.'; playErr(); return;
      }
      if (state === 'go') {
        const ms = Math.max(85, Math.round(performance.now() - goTime));
        state = 'done'; pad.setAttribute('data-state', 'idle'); lastMs = ms;
        const prevPB = getStoreNum(PB_REFLEX_KEY, 50, 5000);
        lastIsNewPB = !prevPB || ms < prevPB;
        if (lastIsNewPB) setStoreVal(PB_REFLEX_KEY, ms);
        updatePB();
        if (lastBadge) lastBadge.textContent = `${ms} ms`;
        readout.textContent = `${ms} ms`;
        const curPB = Math.round(getStoreNum(PB_REFLEX_KEY, 50, 5000) || ms);
        hint.textContent = lastIsNewPB ? 'New Personal Best locked! Tap anytime to run it back.' : `Solid lock. Your Personal Best is ${curPB} ms.`;
        drawMiniScope(ms); playOk();
        if (resBox) {
          resBox.classList.remove('hidden');
          resTitle.textContent = lastIsNewPB ? `${ms}ms — New Personal Best` : `${ms}ms — Reflex Locked`;
          resDesc.textContent = lastIsNewPB ? 'Faster than your own previous mark. Pure personal telemetry — zero leaderboards.' : `Only ${ms - curPB}ms away from your personal record (${curPB}ms).`;
          if (bridgeText) bridgeText.textContent = `Your nervous system took ${ms}ms. Bare-metal C++ systems execute in microseconds —`;
        }
      }
    }

    pad.addEventListener('pointerdown', (e) => { e.preventDefault(); handleTrigger(e); });
    pad.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); handleTrigger(e); } });
    if (retryBtn) retryBtn.addEventListener('click', startSequence);
    if (dlBtn) dlBtn.addEventListener('click', () => {
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ANANTH AGENT');
      if (nameInput && nameInput.value.trim()) saveName(nm);
      const pb = Math.round(getStoreNum(PB_REFLEX_KEY, 50, 5000) || lastMs || 192);
      openCardModal('DOOM CARD 1 // REFLEX TELEMETRY (1080×1920)', drawReflexCard({ ms: lastMs || pb, pb, isNewPB: lastIsNewPB, name: nm }), `Ananth-Reflex-${lastMs || pb}ms.png`);
    });
  })();

  // =========================================================================
  // DOOM GAME 2: CAMPUS CHAOS PERSONA (PRESERVED)
  // =========================================================================
  (function initChaosPersona() {
    const startBtn = document.getElementById('pgChaosStartBtn');
    const nameInput = document.getElementById('pgChaosName');
    const nameHint = document.getElementById('pgChaosNameHint');
    const introEl = document.getElementById('pgChaosIntro');
    const quizEl = document.getElementById('pgChaosQuiz');
    const resBox = document.getElementById('pgChaosResult');
    const progFill = document.getElementById('pgChaosProg');
    const stepLabel = document.getElementById('pgChaosStep');
    const qText = document.getElementById('pgChaosQ');
    const choicesEl = document.getElementById('pgChaosChoices');
    const reactEl = document.getElementById('pgChaosReact');
    const resTitle = document.getElementById('pgChaosResTitle');
    const resDesc = document.getElementById('pgChaosResDesc');
    const dlBtn = document.getElementById('pgChaosCardBtn');
    const retakeBtn = document.getElementById('pgChaosRetakeBtn');
    if (!startBtn) return;

    const QUESTIONS = [
      { q: 'Attendance hits 74.2% the night before finals. Your move?', opts: [
        { t: 'Calculate exact classes needed to 75.01%', p: 'architect', r: 'Precision math under pressure.' },
        { t: 'Walk in early tomorrow like a brand-new person', p: 'backbencher', r: 'Redemption arc activated.' },
        { t: 'Draft a legendary medical-certificate strategy', p: 'chaos', r: 'Tactical improvisation.' },
        { t: 'Stay calm — quietly mail the faculty advisor', p: 'midnight', r: 'Zero-panic diplomacy.' }
      ] },
      { q: 'Six alarms set from 7:00 to 7:45 AM for an 8 AM lab. It is 7:52 AM.', opts: [
        { t: 'Break the hostel-to-lab sprint world record', p: 'chaos', r: 'Aerodynamic velocity achieved.' },
        { t: 'Text the bench partner to hold the apparatus', p: 'backbencher', r: 'Squad logistics first.' },
        { t: 'Wash face, grab record, enter with poker face', p: 'midnight', r: 'Stealth entry protocol.' },
        { t: 'Already awake since 7:15 — sipping chai', p: 'architect', r: 'Suspiciously composed.' }
      ] },
      { q: 'Lab viva starts in 12 minutes and your observation record is unsigned.', opts: [
        { t: 'Speed-write neat headings so it looks immaculate', p: 'architect', r: 'Presentation engineering.' },
        { t: 'Stand 4th in line and absorb the viva questions', p: 'midnight', r: 'Live intelligence gathering.' },
        { t: 'Smile confidently and own the circuit diagram', p: 'backbencher', r: 'Pure aura defense.' },
        { t: 'Borrow two pens and dual-wield diagrams', p: 'chaos', r: 'Maximum chaos output.' }
      ] },
      { q: 'Hostel Wi-Fi drops at 11:58 PM before a 12:00 AM portal upload.', opts: [
        { t: 'Already uploaded at 11:10 PM just in case', p: 'architect', r: 'Built-in fault tolerance.' },
        { t: 'Sprint to the corridor window with mobile hotspot', p: 'chaos', r: 'Signal hunter mode.' },
        { t: 'Hotspot + screenshot timestamp + chill', p: 'midnight', r: 'Backup plan always ready.' },
        { t: 'Send PDF to friend with 5G — team clutch', p: 'backbencher', r: 'Distributed networking.' }
      ] },
      { q: '10-page handwritten assignment due at 9 AM. It is 1:30 AM.', opts: [
        { t: 'Playlist on, coffee poured — peak focus begins', p: 'midnight', r: '2 AM flow state unlocked.' },
        { t: 'Wide handwriting + clean flowcharts = 10 pages', p: 'backbencher', r: 'Layout optimization.' },
        { t: 'Finish 6 pages crisp, rest at 7 AM fresh', p: 'architect', r: 'Structured pacing.' },
        { t: 'Turn it into a hostel corridor group marathon', p: 'chaos', r: 'Morale boost +100%.' }
      ] }
    ];

    const PERSONAS = {
      backbencher: { key: 'backbencher', roman: 'ARCANA I', doomTitle: 'The Sovereign Backbencher', trait: 'Effortless Clutch Aura', motto: 'Looks completely relaxed all semester, somehow clutches every deadline with style.' },
      midnight: { key: 'midnight', roman: 'ARCANA II', doomTitle: 'Midnight Strategist', trait: '2 AM Peak Clarity', motto: 'While the hostel sleeps, your sharpest ideas and cleanest last-hour plans come alive.' },
      architect: { key: 'architect', roman: 'ARCANA III', doomTitle: 'The Quiet Architect', trait: 'Silent Precision', motto: 'No noise, no panic — you quietly map the system while everyone else is still guessing.' },
      chaos: { key: 'chaos', roman: 'ARCANA IV', doomTitle: 'Chaos Tactician', trait: 'High-Voltage Improviser', motto: 'Thrives when plans go sideways and turns every campus crisis into an unforgettable story.' }
    };

    let idx = 0, scores = {}, winningPersona = PERSONAS.midnight, locked = false;

    function renderQ() {
      const item = QUESTIONS[idx];
      if (progFill) progFill.style.width = `${(idx / QUESTIONS.length) * 100}%`;
      if (stepLabel) stepLabel.textContent = `SCENARIO ${idx + 1} OF ${QUESTIONS.length}`;
      if (qText) qText.textContent = item.q;
      if (reactEl) reactEl.textContent = '';
      choicesEl.innerHTML = ''; locked = false;
      item.opts.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'pg-choice-btn';
        btn.innerHTML = `<span>${opt.t}</span><span aria-hidden="true">→</span>`;
        btn.addEventListener('click', () => {
          if (locked) return; locked = true;
          scores[opt.p] = (scores[opt.p] || 0) + 1;
          playClick(); if (reactEl) reactEl.textContent = `// ${opt.r}`;
          setTimeout(() => { idx++; if (idx < QUESTIONS.length) renderQ(); else finishQuiz(); }, REDUCED_MOTION ? 60 : 300);
        });
        choicesEl.appendChild(btn);
      });
    }

    function finishQuiz() {
      if (progFill) progFill.style.width = '100%';
      let bestKey = 'midnight', bestVal = -1;
      ['backbencher', 'midnight', 'architect', 'chaos'].forEach((k) => { if ((scores[k] || 0) > bestVal) { bestVal = scores[k] || 0; bestKey = k; } });
      winningPersona = PERSONAS[bestKey];
      if (quizEl) quizEl.classList.add('hidden');
      if (resBox) resBox.classList.remove('hidden');
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ANANTH AGENT');
      if (resTitle) resTitle.textContent = `${winningPersona.doomTitle} — ${nm}`;
      if (resDesc) resDesc.textContent = `${winningPersona.motto} Signature trait: ${winningPersona.trait}.`;
      playOk();
    }

    function startQuiz() {
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      idx = 0; scores = {};
      if (nameInput && nameInput.value.trim()) saveName(nameInput.value);
      if (introEl) introEl.classList.add('hidden');
      if (resBox) resBox.classList.add('hidden');
      if (quizEl) quizEl.classList.remove('hidden');
      renderQ(); playClick();
    }

    startBtn.addEventListener('click', startQuiz);
    if (retakeBtn) retakeBtn.addEventListener('click', startQuiz);
    if (dlBtn) dlBtn.addEventListener('click', () => {
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ANANTH AGENT');
      openCardModal('DOOM CARD 2 // CAMPUS TAROT PERSONA (1080×1920)', drawPersonaCard({ name: nm, persona: winningPersona }), `Ananth-Persona-${winningPersona.key}.png`);
    });
  })();

  // =========================================================================
  // DOOM GAME 3: TAP-TO-BREACH CLASSIFIED ACCESS (PRESERVED)
  // =========================================================================
  (function initBreach() {
    const nameInput = document.getElementById('pgBreachName');
    const nameHint = document.getElementById('pgBreachNameHint');
    const pad = document.getElementById('pgBreachPad');
    const canvas = document.getElementById('pgBreachCanvas');
    const pctEl = document.getElementById('pgBreachPct');
    const logEl = document.getElementById('pgBreachLog');
    const timerEl = document.getElementById('pgBreachTimer');
    const barFill = document.getElementById('pgBreachBar');
    const resBox = document.getElementById('pgBreachResult');
    const resTitle = document.getElementById('pgBreachResTitle');
    const resDesc = document.getElementById('pgBreachResDesc');
    const dlBtn = document.getElementById('pgBreachCardBtn');
    const againBtn = document.getElementById('pgBreachAgainBtn');
    if (!pad || !canvas) return;

    const LOGS = ['BYPASSING OPTICAL FIREWALL [LAYER 01]...', 'INJECTING VANILLA HEX STREAM // 60FPS LOCK...', 'DECRYPTING SOVEREIGN CLEARANCE TOKEN...', 'MOUNTING BIOMETRIC LATTICE SIGNATURE...', 'VERIFYING ZERO-LATENCY OVERRIDE...', 'CLEARANCE SEAL AUTHENTICATED // ACCESS GRANTED'];
    let active = false, progress = 0, taps = 0, startTs = 0, rafId = 0, pulses = [], lastSerial = 'AX-4096';

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = pad.clientWidth || 500, h = pad.clientHeight || 250;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize(); window.addEventListener('resize', resize, { passive: true });

    function drawFrame(now) {
      const ctx = canvas.getContext('2d'), w = pad.clientWidth || 500, h = pad.clientHeight || 250;
      ctx.clearRect(0, 0, w, h);
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.r += REDUCED_MOTION ? 14 : 9; p.a -= 0.04;
        if (p.a <= 0) { pulses.splice(i, 1); continue; }
        ctx.strokeStyle = i % 2 === 0 ? '#27A15E' : '#C5A059'; ctx.globalAlpha = Math.max(0, p.a); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (active) {
        const elapsed = (now - startTs) / 1000;
        if (timerEl) timerEl.textContent = `${Math.max(0, 4.0 - elapsed).toFixed(1)}s`;
        const minProg = Math.min(100, (elapsed / 4.0) * 100);
        if (progress < minProg) progress = minProg;
        const pct = Math.min(100, Math.round(progress));
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (barFill) barFill.style.width = `${pct}%`;
        if (pct >= 100 || elapsed >= 4.0) { finishBreach(); return; }
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    function startBreach() {
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      cancelAnimationFrame(rafId); active = true; progress = 4; taps = 0; startTs = performance.now(); pulses = [];
      if (resBox) resBox.classList.add('hidden');
      if (logEl) logEl.textContent = LOGS[0];
      resize(); rafId = requestAnimationFrame(drawFrame);
    }

    function registerTap(x, y) {
      if (!active) startBreach();
      if (!active) return;
      taps++; progress = Math.min(100, progress + 5.8);
      if (logEl) logEl.textContent = LOGS[Math.min(LOGS.length - 1, Math.floor((progress / 100) * LOGS.length))];
      const w = pad.clientWidth || 500, h = pad.clientHeight || 250;
      pulses.push({ x: typeof x === 'number' ? x : w * (0.2 + Math.random() * 0.6), y: typeof y === 'number' ? y : h * (0.25 + Math.random() * 0.5), r: 12, a: 0.85 });
      playClick();
    }

    function finishBreach() {
      active = false; cancelAnimationFrame(rafId);
      if (pctEl) pctEl.textContent = '100%'; if (barFill) barFill.style.width = '100%';
      if (timerEl) timerEl.textContent = 'UNLOCKED'; if (logEl) logEl.textContent = LOGS[LOGS.length - 1];
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ANANTH AGENT');
      if (nameInput && nameInput.value.trim()) saveName(nm);
      lastSerial = 'AX-' + String((hashStr(nm + taps) % 8999) + 1000);
      if (resBox) resBox.classList.remove('hidden');
      if (resTitle) resTitle.textContent = `CLEARANCE: SOVEREIGN // ${nm.toUpperCase()}`;
      if (resDesc) resDesc.textContent = `Dossier ${lastSerial} authenticated with ${Math.max(taps, 12)} override signals in 4.0 seconds.`;
      playOk();
    }

    pad.addEventListener('pointerdown', (e) => { e.preventDefault(); const r = pad.getBoundingClientRect(); registerTap(e.clientX - r.left, e.clientY - r.top); });
    window.addEventListener('keydown', (e) => {
      const panel = document.getElementById('pg-panel-breach');
      if (!panel || !panel.classList.contains('is-active')) return;
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (modal && !modal.classList.contains('hidden')) return;
      if (e.key === 'Escape' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!active && e.key !== ' ' && e.key !== 'Enter') return;
      if (e.key === ' ') e.preventDefault();
      registerTap();
    });
    if (againBtn) againBtn.addEventListener('click', startBreach);
    if (dlBtn) dlBtn.addEventListener('click', () => {
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ANANTH AGENT');
      openCardModal('DOOM CARD 3 // CLASSIFIED DOSSIER (1080×1920)', drawBreachCard({ name: nm, taps: Math.max(taps, 16), serial: lastSerial }), `Ananth-Clearance-${nm.replace(/\s+/g, '-')}.png`);
    });
  })();

  // =========================================================================
  // DOOM GAME 4: SQUAD SYNERGY GENERATOR (PRESERVED)
  // =========================================================================
  (function initSquad() {
    const nameAEl = document.getElementById('pgSquadNameA');
    const nameBEl = document.getElementById('pgSquadNameB');
    const hintA = document.getElementById('pgSquadNameAHint');
    const hintB = document.getElementById('pgSquadNameBHint');
    const vibeAEl = document.getElementById('pgSquadVibeA');
    const vibeBEl = document.getElementById('pgSquadVibeB');
    const genBtn = document.getElementById('pgSquadGenBtn');
    const resBox = document.getElementById('pgSquadResult');
    const resTitle = document.getElementById('pgSquadResTitle');
    const resDesc = document.getElementById('pgSquadResDesc');
    const metricsEl = document.getElementById('pgSquadMetrics');
    const dlBtn = document.getElementById('pgSquadCardBtn');
    if (!genBtn) return;

    let realmA = 'doom', realmB = 'odin', lastPayload = null;
    root.querySelectorAll('.pg-realm-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-slot'), val = btn.getAttribute('data-realm');
        if (slot === 'a') realmA = val; if (slot === 'b') realmB = val;
        root.querySelectorAll(`.pg-realm-pill[data-slot="${slot}"]`).forEach((b) => b.classList.toggle('is-selected', b === btn));
        playClick();
      });
    });

    const VERDICTS = [
      { title: 'UNSTOPPABLE DUO: CHAOS + STRATEGY', line: 'One sparks the bold idea, the other locks the execution — zero panic, pure momentum.' },
      { title: 'THE 2 AM ARCHITECTS', line: 'Powered by midnight chai and unstoppable teamwork — every impossible deadline folds.' },
      { title: 'SOVEREIGN ALLIANCE', line: 'Equal energy, total backup, zero ego — the exact duo everyone wants in their corner.' },
      { title: 'DUAL-REALM POWERHOUSE', line: 'Emerald precision meets Solar gold hype — built to survive semesters and build legends.' },
      { title: 'ZERO-PANIC SURVIVAL UNIT', line: 'From surprise lab vivas to last-hour submissions, you two make campus chaos look effortless.' },
      { title: 'THE LAST-BENCH LEGENDS', line: 'Quietly iconic, fiercely loyal, and always ready with the clutch plan when it counts.' }
    ];

    function generateSynergy() {
      if ((nameAEl && !checkCampusSafe(nameAEl.value, hintA)) || (nameBEl && !checkCampusSafe(nameBEl.value, hintB))) return;
      const a = cleanName(nameAEl ? nameAEl.value : '', 'YOU');
      const b = cleanName(nameBEl ? nameBEl.value : '', 'YOUR SQUAD');
      if (nameAEl && nameAEl.value.trim()) saveName(a);
      const vibeA = vibeAEl ? vibeAEl.value : 'Midnight Strategist';
      const vibeB = vibeBEl ? vibeBEl.value : 'Chaos Catalyst';
      const verdict = VERDICTS[hashStr(`${a.toLowerCase()}+${b.toLowerCase()}+${realmA}+${realmB}`) % VERDICTS.length];
      lastPayload = { nameA: a, nameB: b, realmA, realmB, vibeA, vibeB, verdict };
      if (resBox) resBox.classList.remove('hidden');
      if (resTitle) resTitle.textContent = verdict.title;
      if (resDesc) resDesc.textContent = `${a} + ${b}: ${verdict.line}`;
      if (metricsEl) {
        metricsEl.innerHTML = `<div class="pg-synergy-metric">VIVA BACKUP<strong>100% LOCKED</strong></div><div class="pg-synergy-metric">2 AM SURVIVAL<strong>UNBREAKABLE</strong></div><div class="pg-synergy-metric">SQUAD VIBE<strong>ZERO EGO</strong></div>`;
      }
      playOk();
    }

    genBtn.addEventListener('click', generateSynergy);
    if (dlBtn) dlBtn.addEventListener('click', () => {
      if (!lastPayload) generateSynergy();
      if (!lastPayload) return;
      openCardModal('DOOM CARD 4 // DUAL-REALM SQUAD SYNERGY (1080×1920)', drawSquadCard(lastPayload), `Ananth-Squad-${lastPayload.nameA}-${lastPayload.nameB}.png`);
    });
  })();

  // =========================================================================
  // ODIN GAME 1: BIFROST STRIKE (3-ROUND PRECISION ORBIT RING)
  // =========================================================================
  (function initBifrostStrike() {
    const arena = document.getElementById('pgBifrostArena');
    const canvas = document.getElementById('pgBifrostCanvas');
    const statusEl = document.getElementById('pgBifrostStatus');
    const pbEl = document.getElementById('pgBifrostPB');
    const roundEl = document.getElementById('pgBifrostRound');
    const nameInput = document.getElementById('pgBifrostName');
    const nameHint = document.getElementById('pgBifrostNameHint');
    const resBox = document.getElementById('pgBifrostResult');
    const resTitle = document.getElementById('pgBifrostResTitle');
    const resDesc = document.getElementById('pgBifrostResDesc');
    const cardBtn = document.getElementById('pgBifrostCardBtn');
    const retryBtn = document.getElementById('pgBifrostRetryBtn');
    if (!arena || !canvas) return;

    const ctx = canvas.getContext('2d');
    const ROUNDS = [
      { speed: 2.35, gateHalf: 0.34 },
      { speed: 3.15, gateHalf: 0.25 },
      { speed: 4.05, gateHalf: 0.19 }
    ];
    const GATE_CENTER = -Math.PI / 2;

    let running = false, roundIdx = 0, angle = Math.PI * 0.65, lastTs = 0, freezeUntil = 0;
    let roundScores = [], sparks = [], shockwaves = [], rafId = 0, lastSummary = null;

    function updatePB() {
      const pb = getStoreNum(PB_BIFROST_KEY, 1, 100);
      if (pbEl) pbEl.textContent = pb ? `${pb.toFixed(1)}%` : '—';
    }
    updatePB();

    function getTier(pct) {
      if (pct >= 94) return 'GODLIKE';
      if (pct >= 84) return 'ASGARDIAN';
      if (pct >= 70) return 'SURGE';
      return 'CLEAN';
    }

    function drawAstrolabe(now) {
      const W = 340, H = 340, cx = 170, cy = 170, R = 122;
      ctx.clearRect(0, 0, W, H);

      // Subtle concentric rings
      ctx.strokeStyle = 'rgba(200, 155, 43, 0.22)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, R - 24, 0, Math.PI * 2); ctx.stroke();

      const cfg = ROUNDS[Math.min(roundIdx, 2)];
      // Golden sweet-spot gate
      ctx.save();
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 10; ctx.shadowColor = '#FACC15'; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(cx, cy, R, GATE_CENTER - cfg.gateHalf, GATE_CENTER + cfg.gateHalf); ctx.stroke();
      // Exact center bullseye tick
      ctx.strokeStyle = '#FFFBEB'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy - R - 14); ctx.lineTo(cx, cy - R + 14); ctx.stroke();
      ctx.restore();

      // Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.r += 4.5; s.a -= 0.045;
        if (s.a <= 0) { shockwaves.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(254, 240, 138, ${s.a.toFixed(2)})`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
      }

      // Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx; p.y += p.vy; p.a -= 0.04;
        if (p.a <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(250, 204, 21, ${p.a.toFixed(2)})`;
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      }

      // Orbiting lightning orb
      const ox = cx + Math.cos(angle) * R, oy = cy + Math.sin(angle) * R;
      ctx.save();
      ctx.fillStyle = '#FFFBEB'; ctx.shadowColor = '#FACC15'; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(ox, oy, 11, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Center readout
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FEF08A';
      ctx.font = '700 22px "Commit Mono", monospace';
      ctx.fillText(running ? `R${roundIdx + 1} / 3` : (lastSummary ? `${lastSummary.precision.toFixed(1)}%` : 'READY'), cx, cy - 6);
      ctx.fillStyle = '#A8A29E';
      ctx.font = '600 12px "Commit Mono", monospace';
      ctx.fillText(running ? 'HIT GOLDEN GATE' : 'BIFROST RING', cx, cy + 20);

      if (running) {
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        if (now >= freezeUntil) {
          angle += cfg.speed * dt;
        }
        rafId = requestAnimationFrame(drawAstrolabe);
      } else if (sparks.length || shockwaves.length) {
        rafId = requestAnimationFrame(drawAstrolabe);
      }
    }

    function startBifrost() {
      cancelAnimationFrame(rafId);
      running = true; roundIdx = 0; roundScores = []; angle = Math.PI * 0.65;
      freezeUntil = 0; lastTs = performance.now();
      if (resBox) resBox.classList.add('hidden');
      if (roundEl) roundEl.textContent = '1 / 3';
      if (statusEl) statusEl.textContent = 'ROUND 1 — TAP WHEN ORB HITS THE GOLDEN GATE!';
      rafId = requestAnimationFrame(drawAstrolabe);
      playClick();
    }

    function strike() {
      if (!running) { startBifrost(); return; }
      const diff = Math.abs(Math.atan2(Math.sin(angle - GATE_CENTER), Math.cos(angle - GATE_CENTER)));
      const cfg = ROUNDS[roundIdx];
      const rawPct = Math.max(25, Math.min(100, 100 - (diff / (cfg.gateHalf * 2.6)) * 65));
      const pct = diff <= cfg.gateHalf ? Math.max(82, 100 - (diff / cfg.gateHalf) * 18) : rawPct;
      roundScores.push(pct);

      const ox = 170 + Math.cos(angle) * 122, oy = 170 + Math.sin(angle) * 122;
      shockwaves.push({ x: ox, y: oy, r: 10, a: 0.95 });
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, spd = 1.5 + Math.random() * 3.5;
        sparks.push({ x: ox, y: oy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, a: 1 });
      }

      const tier = getTier(pct);
      if (pct >= 92 && !REDUCED_MOTION) freezeUntil = performance.now() + 80; // 80ms slow-mo hit-freeze!
      arena.classList.add('is-pulse');
      setTimeout(() => arena.classList.remove('is-pulse'), 130);
      playOk();

      if (roundIdx < 2) {
        roundIdx++;
        if (roundEl) roundEl.textContent = `${roundIdx + 1} / 3`;
        if (statusEl) statusEl.textContent = `${tier} (${pct.toFixed(1)}%) — ROUND ${roundIdx + 1} FASTER!`;
      } else {
        running = false;
        const avg = roundScores.reduce((a, b) => a + b, 0) / roundScores.length;
        const finalTier = getTier(avg);
        const prevPB = getStoreNum(PB_BIFROST_KEY, 1, 100);
        const isPB = !prevPB || avg > prevPB;
        if (isPB) setStoreVal(PB_BIFROST_KEY, avg.toFixed(1));
        updatePB();
        lastSummary = { precision: avg, tier: finalTier, pb: Math.max(avg, prevPB || avg) };
        if (statusEl) statusEl.textContent = `${finalTier} — ${avg.toFixed(1)}% PRECISION LOCKED!`;
        if (resBox) resBox.classList.remove('hidden');
        if (resTitle) resTitle.textContent = `${avg.toFixed(1)}% Precision — ${finalTier}`;
        if (resDesc) resDesc.textContent = isPB
          ? 'New Personal Best across all 3 escalating Bifrost rings! Golden astrolabe telemetry saved.'
          : `Strong 3-round lock. Your Personal Best stands at ${lastSummary.pb.toFixed(1)}%.`;
        fireOdinSurge(true);
      }
    }

    drawAstrolabe(performance.now());
    arena.addEventListener('pointerdown', (e) => { e.preventDefault(); strike(); });
    arena.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); strike(); } });
    if (retryBtn) retryBtn.addEventListener('click', startBifrost);
    if (cardBtn) cardBtn.addEventListener('click', () => {
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ASGARDIAN');
      if (nameInput && nameInput.value.trim()) saveName(nm);
      const s = lastSummary || { precision: 95.4, tier: 'GODLIKE', pb: 95.4 };
      openCardModal('ODIN CARD 1 // BIFROST ASTROLABE (1080×1920)', drawBifrostCard({ ...s, name: nm }), `Ananth-Bifrost-${s.precision.toFixed(1)}.png`);
    });
  })();

  // =========================================================================
  // ODIN GAME 2: VALHALLA RUNE ECHO (GOLDEN LIGHTNING MEMORY GRID)
  // =========================================================================
  (function initValhallaEcho() {
    const grid = document.getElementById('pgRuneGrid');
    const startBtn = document.getElementById('pgValhallaStartBtn');
    const statusEl = document.getElementById('pgValhallaStatus');
    const pbEl = document.getElementById('pgValhallaPB');
    const roundEl = document.getElementById('pgValhallaRound');
    const nameInput = document.getElementById('pgValhallaName');
    const nameHint = document.getElementById('pgValhallaNameHint');
    const resBox = document.getElementById('pgValhallaResult');
    const resTitle = document.getElementById('pgValhallaResTitle');
    const resDesc = document.getElementById('pgValhallaResDesc');
    const cardBtn = document.getElementById('pgValhallaCardBtn');
    const retryBtn = document.getElementById('pgValhallaRetryBtn');
    if (!grid || !startBtn) return;

    const cells = Array.from(grid.querySelectorAll('.pg-rune-cell'));
    let seq = [], inputIdx = 0, round = 1, playingBack = false, active = false, bestClearedRound = 1, lastTrail = [0, 4, 2];

    function updatePB() {
      const pb = getStoreNum(PB_VALHALLA_KEY, 1, 99);
      if (pbEl) pbEl.textContent = pb ? `ROUND ${Math.round(pb)}` : '—';
    }
    updatePB();

    function flashCell(idx, dur) {
      const el = cells[idx];
      if (!el) return;
      el.classList.add('is-lit');
      playClick();
      setTimeout(() => el.classList.remove('is-lit'), dur || 340);
    }

    function playSequence() {
      playingBack = true;
      if (statusEl) statusEl.textContent = `WATCH ROUND ${round} (${seq.length} RUNES)...`;
      seq.forEach((cellIdx, step) => {
        setTimeout(() => flashCell(cellIdx, 320), 420 + step * 520);
      });
      setTimeout(() => {
        playingBack = false;
        inputIdx = 0;
        if (statusEl) statusEl.textContent = `YOUR TURN — REPEAT ALL ${seq.length} RUNES`;
      }, 460 + seq.length * 520);
    }

    function startGame() {
      active = true; round = 1; bestClearedRound = 1;
      seq = [Math.floor(Math.random() * 9), Math.floor(Math.random() * 9), Math.floor(Math.random() * 9)];
      lastTrail = seq.slice();
      if (resBox) resBox.classList.add('hidden');
      if (roundEl) roundEl.textContent = 'ROUND 1';
      playSequence();
    }

    cells.forEach((cell) => {
      cell.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (!active || playingBack) return;
        const idx = Number(cell.getAttribute('data-rune'));
        if (idx === seq[inputIdx]) {
          flashCell(idx, 200);
          inputIdx++;
          if (inputIdx === seq.length) {
            bestClearedRound = round;
            lastTrail = seq.slice();
            const prevPB = getStoreNum(PB_VALHALLA_KEY, 1, 99) || 0;
            if (round > prevPB) setStoreVal(PB_VALHALLA_KEY, round);
            updatePB();
            if (round >= 5) fireOdinSurge(true);
            else playOk();
            round++;
            if (roundEl) roundEl.textContent = `ROUND ${round}`;
            seq.push(Math.floor(Math.random() * 9));
            if (statusEl) statusEl.textContent = `SURGE! ADVANCING TO ROUND ${round}...`;
            setTimeout(playSequence, 650);
          }
        } else {
          active = false;
          cell.classList.add('is-wrong');
          setTimeout(() => cell.classList.remove('is-wrong'), 420);
          playErr();
          const finalRound = Math.max(1, bestClearedRound);
          const pb = Math.max(finalRound, Math.round(getStoreNum(PB_VALHALLA_KEY, 1, 99) || finalRound));
          if (statusEl) statusEl.textContent = `RUNE ECHO COMPLETE — REACHED ROUND ${round}`;
          if (resBox) resBox.classList.remove('hidden');
          if (resTitle) resTitle.textContent = `Round ${finalRound} Cleared — ${finalRound >= 5 ? 'GODLIKE' : finalRound >= 3 ? 'ASGARDIAN' : 'CLEAN'}`;
          if (resDesc) resDesc.textContent = `You locked ${finalRound + 2} golden runes in sequence. Personal Best: Round ${pb}.`;
          fireOdinSurge(false);
        }
      });
    });

    startBtn.addEventListener('click', startGame);
    if (retryBtn) retryBtn.addEventListener('click', startGame);
    if (cardBtn) cardBtn.addEventListener('click', () => {
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ASGARDIAN');
      if (nameInput && nameInput.value.trim()) saveName(nm);
      const pb = Math.max(bestClearedRound, Math.round(getStoreNum(PB_VALHALLA_KEY, 1, 99) || bestClearedRound));
      openCardModal('ODIN CARD 2 // VALHALLA MONOLITH (1080×1920)', drawValhallaCard({ name: nm, round: bestClearedRound, pb, trail: lastTrail }), `Ananth-Valhalla-R${bestClearedRound}.png`);
    });
  })();

  // =========================================================================
  // ODIN GAME 3: ODINFORCE SURGE (HOLD-TO-CHARGE STORM CORE)
  // =========================================================================
  (function initOdinforceSurge() {
    const arena = document.getElementById('pgOdinforceArena');
    const canvas = document.getElementById('pgOdinforceCanvas');
    const statusEl = document.getElementById('pgOdinforceStatus');
    const pbEl = document.getElementById('pgOdinforcePB');
    const nameInput = document.getElementById('pgOdinforceName');
    const nameHint = document.getElementById('pgOdinforceNameHint');
    const resBox = document.getElementById('pgOdinforceResult');
    const resTitle = document.getElementById('pgOdinforceResTitle');
    const resDesc = document.getElementById('pgOdinforceResDesc');
    const cardBtn = document.getElementById('pgOdinforceCardBtn');
    const retryBtn = document.getElementById('pgOdinforceRetryBtn');
    if (!arena || !canvas) return;

    const ctx = canvas.getContext('2d');
    let holding = false, charge = 0, lastTs = 0, rafId = 0, lastResult = null;

    function updatePB() {
      const pb = getStoreNum(PB_ODINFORCE_KEY, 1, 100);
      if (pbEl) pbEl.textContent = pb ? `${Math.round(pb)}%` : '—';
    }
    updatePB();

    function drawCore(now) {
      const W = 340, H = 340, cx = 170, cy = 170;
      ctx.clearRect(0, 0, W, H);

      if (holding) {
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        charge = Math.min(100, charge + dt * 44);
        if (charge >= 100) { releaseCore(); return; }
      }

      const inPeak = charge >= 78 && charge <= 94;
      const shake = (holding && !REDUCED_MOTION) ? (charge / 100) * 3.5 : 0;
      const sx = (Math.random() - 0.5) * shake, sy = (Math.random() - 0.5) * shake;

      // Outer Peak Resonance Zone Ring (78%..94%)
      ctx.save();
      ctx.translate(cx + sx, cy + sy);
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.arc(0, 0, 122, -Math.PI / 2, Math.PI * 1.5); ctx.stroke();

      // Highlighted Peak Zone Arc
      const pStart = -Math.PI / 2 + Math.PI * 2 * 0.78;
      const pEnd = -Math.PI / 2 + Math.PI * 2 * 0.94;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.arc(0, 0, 122, pStart, pEnd); ctx.stroke();

      // Active charge sweep
      ctx.strokeStyle = inPeak ? '#FEF08A' : '#F59E0B';
      ctx.lineWidth = 12; ctx.shadowColor = '#FACC15'; ctx.shadowBlur = inPeak ? 24 : 12;
      ctx.beginPath(); ctx.arc(0, 0, 122, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (charge / 100)); ctx.stroke();
      ctx.shadowBlur = 0;

      // Core orb
      const rCore = 46 + (charge / 100) * 34;
      const rad = ctx.createRadialGradient(0, 0, 6, 0, 0, rCore);
      rad.addColorStop(0, '#FFFBEB'); rad.addColorStop(0.5, '#FACC15'); rad.addColorStop(1, 'rgba(180,83,9,0.08)');
      ctx.fillStyle = rad;
      ctx.beginPath(); ctx.arc(0, 0, rCore, 0, Math.PI * 2); ctx.fill();

      // Live golden lightning branches while charging
      if (holding && charge > 12) {
        const branches = Math.min(6, Math.floor(charge / 18) + 1);
        for (let b = 0; b < branches; b++) {
          const a = Math.random() * Math.PI * 2;
          const len = rCore + 24 + Math.random() * 44;
          ctx.strokeStyle = '#FEF9C3'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a + 0.15) * (len * 0.5), Math.sin(a + 0.15) * (len * 0.5));
          ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
          ctx.stroke();
        }
      }

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#060503';
      ctx.font = '800 32px "Commit Mono", monospace';
      ctx.fillText(`${Math.round(charge)}%`, 0, 2);
      ctx.restore();

      if (holding) {
        if (statusEl) statusEl.textContent = inPeak ? '★ PEAK ZONE — RELEASE NOW! ★' : 'HOLDING... BUILD TO 78%–94% PEAK ZONE';
        rafId = requestAnimationFrame(drawCore);
      }
    }

    function startHold(e) {
      if (e && e.target && e.target.closest('input, button, a')) return;
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      holding = true; charge = 4; lastTs = performance.now();
      if (resBox) resBox.classList.add('hidden');
      playClick();
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(drawCore);
    }

    function releaseCore() {
      if (!holding) return;
      holding = false;
      cancelAnimationFrame(rafId);
      const pct = Math.round(charge);
      const inPeak = pct >= 78 && pct <= 94;
      const tier = inPeak ? 'GODLIKE' : pct >= 65 && pct < 98 ? 'ASGARDIAN' : pct >= 40 ? 'SURGE' : 'CLEAN';
      const prevPB = getStoreNum(PB_ODINFORCE_KEY, 1, 100);
      // Closest to 86% ideal center wins PB
      if (!prevPB || Math.abs(pct - 86) < Math.abs(prevPB - 86)) setStoreVal(PB_ODINFORCE_KEY, pct);
      updatePB();

      const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ASGARDIAN');
      if (nameInput && nameInput.value.trim()) saveName(nm);
      lastResult = { name: nm, charge: pct, tier };
      drawCore(performance.now());
      fireOdinSurge(inPeak);

      if (statusEl) statusEl.textContent = inPeak ? `GODLIKE RELEASE AT ${pct}% — SOVEREIGN CREST FORGED!` : `RELEASED AT ${pct}% — TIER: ${tier}`;
      if (resBox) resBox.classList.remove('hidden');
      if (resTitle) resTitle.textContent = `${tier} SURGE (${pct}%) — ${nm}`;
      if (resDesc) resDesc.textContent = inPeak
        ? 'Direct hit inside the 78%–94% Peak Resonance Zone! Your Asgardian Sovereign Crest is ready.'
        : 'Thunder discharged! Aim for the glowing 78%–94% Peak Resonance arc to hit GODLIKE tier.';
    }

    drawCore(performance.now());
    arena.addEventListener('contextmenu', (e) => e.preventDefault());
    arena.addEventListener('pointerdown', (e) => { e.preventDefault(); if (arena.setPointerCapture) { try { arena.setPointerCapture(e.pointerId); } catch (_) {} } startHold(e); });
    arena.addEventListener('pointerup', (e) => { e.preventDefault(); releaseCore(); });
    arena.addEventListener('pointercancel', releaseCore);
    arena.addEventListener('keydown', (e) => { if (e.code === 'Space' && !e.repeat) { e.preventDefault(); startHold(e); } });
    arena.addEventListener('keyup', (e) => { if (e.code === 'Space') { e.preventDefault(); releaseCore(); } });

    if (retryBtn) retryBtn.addEventListener('click', () => { charge = 0; drawCore(performance.now()); if (resBox) resBox.classList.add('hidden'); if (statusEl) statusEl.textContent = 'PRESS & HOLD CORE TO BUILD THUNDER'; });
    if (cardBtn) cardBtn.addEventListener('click', () => {
      const r = lastResult || { name: cleanName(nameInput ? nameInput.value : getSavedName(), 'ASGARDIAN'), charge: 88, tier: 'GODLIKE' };
      openCardModal('ODIN CARD 3 // ODINFORCE STORM CREST (1080×1920)', drawOdinforceCard(r), `Ananth-Odinforce-${r.charge}pct.png`);
    });
  })();

  // =========================================================================
  // ODIN GAME 4: ALLFATHER'S VERDICT (INSTANT CAMPUS ORACLE WHEEL)
  // =========================================================================
  (function initAllfatherVerdict() {
    const canvas = document.getElementById('pgVerdictCanvas');
    const spinBtn = document.getElementById('pgVerdictSpinBtn');
    const nameInput = document.getElementById('pgVerdictName');
    const nameHint = document.getElementById('pgVerdictNameHint');
    const dilemmaInput = document.getElementById('pgVerdictDilemma');
    const resBox = document.getElementById('pgVerdictResult');
    const resTitle = document.getElementById('pgVerdictResTitle');
    const resDesc = document.getElementById('pgVerdictResDesc');
    const cardBtn = document.getElementById('pgVerdictCardBtn');
    if (!canvas || !spinBtn) return;

    const ctx = canvas.getContext('2d');
    const DECREES = [
      { tag: 'DECREE OF CONQUEST', text: 'Answer the call now — 45 focused minutes tonight saves 4 hours of panic tomorrow.' },
      { tag: 'DECREE OF RECOVERY', text: 'Guard your sleep tonight, warrior. A sharp mind at sunrise beats tired midnight scrolling.' },
      { tag: 'DECREE OF THE CANTEEN', text: 'Fuel the squad with hot chai and samosas first — legends do not strategize on an empty stomach.' },
      { tag: 'DECREE OF MOMENTUM', text: 'Open the IDE, write just 10 lines, and watch the whole realm bend to your focus.' },
      { tag: 'DECREE OF THE CLUTCH', text: 'Show up to class, lock the attendance buffer, and enjoy the rest of the week stress-free.' },
      { tag: 'DECREE OF PRECISION', text: 'Skip the perfectionism — ship version 1 tonight and polish it like a sovereign tomorrow.' }
    ];

    let rot1 = 0, rot2 = 0, rot3 = 0, spinning = false, lastVerdict = null;

    root.querySelectorAll('.pg-chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('.pg-chip-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (dilemmaInput) dilemmaInput.value = btn.getAttribute('data-dilemma') || '';
        playClick();
      });
    });

    function drawCompass() {
      const W = 320, H = 320, cx = 160, cy = 160;
      ctx.clearRect(0, 0, W, H);

      const rings = [
        { r: 132, a: rot1, col: '#C89B2B', w: 2.5, ticks: 16 },
        { r: 96, a: -rot2, col: '#FACC15', w: 2, ticks: 12 },
        { r: 58, a: rot3, col: '#FEF08A', w: 1.8, ticks: 8 }
      ];
      rings.forEach((rg) => {
        ctx.save();
        ctx.translate(cx, cy); ctx.rotate(rg.a);
        ctx.strokeStyle = rg.col; ctx.lineWidth = rg.w;
        ctx.beginPath(); ctx.arc(0, 0, rg.r, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < rg.ticks; i++) {
          const ang = (i / rg.ticks) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * (rg.r - 8), Math.sin(ang) * (rg.r - 8));
          ctx.lineTo(Math.cos(ang) * (rg.r + 5), Math.sin(ang) * (rg.r + 5));
          ctx.stroke();
        }
        ctx.restore();
      });

      // Top pointer arrow
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath(); ctx.moveTo(cx, 12); ctx.lineTo(cx - 10, 30); ctx.lineTo(cx + 10, 30); ctx.closePath(); ctx.fill();

      // Center sigil
      ctx.fillStyle = '#FACC15';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '700 28px "Archivo", sans-serif';
      ctx.fillText('ᛟ', cx, cy + 2);
    }
    drawCompass();

    spinBtn.addEventListener('click', () => {
      if (spinning) return;
      if (nameInput && !checkCampusSafe(nameInput.value, nameHint)) return;
      if (dilemmaInput && !checkCampusSafe(dilemmaInput.value, nameHint)) return;

      spinning = true;
      if (resBox) resBox.classList.add('hidden');
      const start = performance.now(), dur = REDUCED_MOTION ? 160 : 1250;
      let lastTick = 0;

      function step(now) {
        const p = Math.min(1, (now - start) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        rot1 = ease * Math.PI * 6;
        rot2 = ease * Math.PI * 8;
        rot3 = ease * Math.PI * 10;
        if (now - lastTick > 110 && p < 0.92) { playClick(); lastTick = now; }
        drawCompass();

        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          spinning = false;
          const nm = cleanName(nameInput ? nameInput.value : getSavedName(), 'ASGARDIAN');
          if (nameInput && nameInput.value.trim()) saveName(nm);
          const dil = cleanName(dilemmaInput ? dilemmaInput.value : '', 'CAMPUS DILEMMA');
          const picked = DECREES[(hashStr(nm + dil + String(Date.now() & 7))) % DECREES.length];
          lastVerdict = { name: nm, dilemma: dil, tag: picked.tag, decree: picked.text };
          if (resBox) resBox.classList.remove('hidden');
          if (resTitle) resTitle.textContent = `${picked.tag} — ${nm}`;
          if (resDesc) resDesc.textContent = `"${picked.text}"`;
          fireOdinSurge(true);
        }
      }
      requestAnimationFrame(step);
    });

    if (cardBtn) cardBtn.addEventListener('click', () => {
      if (!lastVerdict) return;
      openCardModal("ODIN CARD 4 // ALLFATHER'S VERDICT (1080×1920)", drawVerdictCard(lastVerdict), `Ananth-Verdict-${lastVerdict.name.replace(/\s+/g, '-')}.png`);
    });
  })();
})();
