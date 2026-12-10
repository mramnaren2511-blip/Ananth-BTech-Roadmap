/* Ananth B.Tech Hub — Basic Labs workbench (vanilla JS, no dependencies).
   Lab 1 logic gates, Lab 2 8-bit register, Lab 3 resistor colour code and Ohm's law. */
(function () {
  const NOTES_KEY = 'ananth_lab_notes_v2';
  const STATE_KEY = 'ananth_lab_state_v1';

  function initLabs() {
    const root = document.getElementById('labsWorkbenchRoot');
    if (!root) return;

    let activeLab = 'logic';
    const LAB_NAMES = { logic: 'Lab 1: logic gates', bitwise: 'Lab 2: 8-bit register', hardware: 'Lab 3: resistors and Ohm\'s law' };
    const notes = window.AnanthApp.getStore(NOTES_KEY, { logic: '', bitwise: '', hardware: '' });
    const savedState = window.AnanthApp.getStore(STATE_KEY, null);
    function persistLabState() {
      window.AnanthApp.setStore(STATE_KEY, {
        activeLab: activeLab,
        logic: { gate: logicState.gate, a: logicState.a, b: logicState.b },
        bitwise: { regA: bitState.regA, regB: bitState.regB, showMask: bitState.showMask },
        hardware: { b1: hwState.b1, b2: hwState.b2, b3: hwState.b3, tolIdx: hwState.tolIdx, voltage: hwState.voltage, resistance: hwState.resistance }
      });
    }

    // =========================================================
    // LAB 1: DIGITAL LOGIC & TRUTH TABLE STATE
    // =========================================================
    const GATES = ['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR', 'NOT'];
    const logicState = {
      gate: 'AND',
      a: 1,
      b: 1,
      explain: 'An AND gate outputs high (1) only when input A and input B are both 1.'
    };

    function evalGate(gate, a, b) {
      switch (gate) {
        case 'AND':  return (a & b) ? 1 : 0;
        case 'OR':   return (a | b) ? 1 : 0;
        case 'XOR':  return (a ^ b) ? 1 : 0;
        case 'NAND': return (a & b) ? 0 : 1;
        case 'NOR':  return (a | b) ? 0 : 1;
        case 'XNOR': return (a ^ b) ? 0 : 1;
        case 'NOT':  return a ? 0 : 1;
        default: return 0;
      }
    }

    function explainLogic(gate, a, b, out) {
      if (gate === 'NOT') {
        return `The NOT gate inverted input A (${a}), so the output is ${out ? 'high (1)' : 'low (0)'}.`;
      }
      const map = {
        AND:  out ? 'Both inputs are 1, so AND outputs high (1).' : 'At least one input is 0, so AND stays low (0).',
        OR:   out ? 'At least one input is 1, so OR outputs high (1).' : 'Both inputs are 0, so OR stays low (0).',
        XOR:  out ? 'Inputs differ (A ≠ B), so XOR outputs high (1).' : 'Inputs are identical (A = B), so XOR outputs low (0).',
        NAND: out ? 'Not both inputs are 1, so NAND outputs high (1).' : 'Both inputs are 1, so NAND pulls output low (0).',
        NOR:  out ? 'Both inputs are 0, so NOR outputs high (1).' : 'At least one input is 1, so NOR pulls output low (0).',
        XNOR: out ? 'Inputs match (A = B), so XNOR outputs high (1).' : 'Inputs differ (A ≠ B), so XNOR outputs low (0).'
      };
      return `${gate}(A=${a}, B=${b}) = ${out} — ${map[gate]}`;
    }

    function gateSvg(gate, a, b, out) {
      const HI = '#4fd1a1', LO = '#3d5478';
      const colA = a ? HI : LO;
      const colB = b ? HI : LO;
      const colO = out ? HI : LO;
      const isNot = gate === 'NOT';
      const hasBubble = gate === 'NAND' || gate === 'NOR' || gate === 'XNOR' || gate === 'NOT';

      let bodyShape = '';
      if (gate === 'AND' || gate === 'NAND') {
        bodyShape = '<path d="M120 38 H168 A42 42 0 0 1 168 122 H120 Z" fill="#0f2246" stroke="#6fb6ff" stroke-width="2.2"/>';
      } else if (gate === 'OR' || gate === 'NOR') {
        bodyShape = '<path d="M116 38 Q134 80 116 122 H158 Q200 122 214 80 Q200 38 158 38 Z" fill="#0f2246" stroke="#6fb6ff" stroke-width="2.2"/>';
      } else if (gate === 'XOR' || gate === 'XNOR') {
        bodyShape = '<path d="M106 38 Q124 80 106 122" fill="none" stroke="#6fb6ff" stroke-width="2.2"/><path d="M118 38 Q136 80 118 122 H158 Q200 122 214 80 Q200 38 158 38 Z" fill="#0f2246" stroke="#6fb6ff" stroke-width="2.2"/>';
      } else {
        bodyShape = '<polygon points="122,42 122,118 202,80" fill="#0f2246" stroke="#6fb6ff" stroke-width="2.2"/>';
      }

      const bubble = hasBubble ? '<circle cx="220" cy="80" r="7" fill="#0b1a36" stroke="#6fb6ff" stroke-width="2.2"/>' : '';
      const outStart = hasBubble ? 227 : (gate === 'AND' ? 210 : 214);
      const wireB = isNot ? '' : `
        <line x1="24" y1="104" x2="124" y2="104" stroke="${colB}" stroke-width="3.5"/>
        <text x="12" y="108" fill="${colB}" font-family="Commit Mono, monospace" font-size="13" font-weight="700">B</text>
      `;
      const yA = isNot ? 80 : 56;

      return `
        <svg viewBox="0 0 340 160" width="100%" class="gate-svg" role="img" aria-label="${gate} gate with input A ${a}${isNot ? '' : ', input B ' + b} and output ${out}">
          <line x1="24" y1="${yA}" x2="124" y2="${yA}" stroke="${colA}" stroke-width="3.5"/>
          <text x="12" y="${yA + 4}" fill="${colA}" font-family="Commit Mono, monospace" font-size="13" font-weight="700">A</text>
          ${wireB}
          ${bodyShape}
          ${bubble}
          <text x="160" y="84" text-anchor="middle" fill="#EDF2FA" font-family="Commit Mono, monospace" font-size="13" font-weight="700">${gate}</text>
          <line x1="${outStart}" y1="80" x2="296" y2="80" stroke="${colO}" stroke-width="3.5"/>
          <rect x="296" y="64" width="32" height="32" rx="5" fill="${out ? HI : '#16284a'}" stroke="${out ? '#a7f3d0' : '#5b7096'}" stroke-width="2"/>
          <text x="312" y="85" text-anchor="middle" fill="${out ? '#052e1f' : '#9fb0c8'}" font-family="Commit Mono, monospace" font-size="15" font-weight="800">${out}</text>
        </svg>
      `;
    }

    function renderLogicLab() {
      const out = evalGate(logicState.gate, logicState.a, logicState.b);
      const isNot = logicState.gate === 'NOT';

      // Gate selector buttons
      const gateRow = document.getElementById('logicGateBtns');
      gateRow.innerHTML = GATES.map(g =>
        `<button type="button" data-logic-gate="${g}" class="btn-outline btn-sm gate-btn ${logicState.gate === g ? 'active' : ''}" aria-pressed="${logicState.gate === g}">${g}</button>`
      ).join('');

      // Switches
      const swA = document.getElementById('switchA');
      const swB = document.getElementById('switchB');
      swA.classList.toggle('is-high', logicState.a === 1);
      swA.setAttribute('aria-pressed', String(logicState.a === 1));
      swA.setAttribute('aria-label', `Input A is ${logicState.a}. Press to switch it to ${logicState.a ? 0 : 1}.`);
      document.getElementById('switchAVal').textContent = String(logicState.a);
      swB.disabled = isNot;
      swB.classList.toggle('is-high', !isNot && logicState.b === 1);
      swB.setAttribute('aria-pressed', String(!isNot && logicState.b === 1));
      swB.setAttribute('aria-label', isNot ? 'Input B is not used by the NOT gate' : `Input B is ${logicState.b}. Press to switch it to ${logicState.b ? 0 : 1}.`);
      document.getElementById('switchBVal').textContent = isNot ? '–' : String(logicState.b);

      // Diagram + LED
      document.getElementById('logicSvgWrap').innerHTML = gateSvg(logicState.gate, logicState.a, logicState.b, out);
      const led = document.getElementById('logicLedBox');
      const was = led.classList.contains('is-high');
      led.classList.toggle('is-high', out === 1);
      if (was !== (out === 1)) { led.classList.remove('blink'); void led.offsetWidth; led.classList.add('blink'); }
      document.getElementById('logicLedText').textContent = out === 1 ? 'Output is high (1)' : 'Output is low (0)';

      // Truth Table
      const tbody = document.getElementById('logicTruthBody');
      if (isNot) {
        document.getElementById('ttHeadB').classList.add('hidden');
        tbody.innerHTML = [0, 1].map(va => {
          const vo = evalGate('NOT', va, 0);
          const active = va === logicState.a;
          return `<tr class="${active ? 'active-row' : ''}"><td>${va}</td><td>${vo}</td></tr>`;
        }).join('');
      } else {
        document.getElementById('ttHeadB').classList.remove('hidden');
        const rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
        tbody.innerHTML = rows.map(([va, vb]) => {
          const vo = evalGate(logicState.gate, va, vb);
          const active = va === logicState.a && vb === logicState.b;
          return `<tr class="${active ? 'active-row' : ''}"><td>${va}</td><td>${vb}</td><td>${vo}</td></tr>`;
        }).join('');
      }

      document.getElementById('logicExplainText').textContent = logicState.explain;
      persistLabState();
    }

    // =========================================================
    // LAB 2: BITWISE & MEMORY REGISTER VISUALIZER STATE
    // =========================================================
    const bitState = {
      regA: 0b00101010, // 42 default
      regB: 0b00001111, // 0x0F mask
      showMask: false,
      changedMask: 0,
      explain: 'Register A holds 42 (0x2A). Click any bit, or run a shift or mask, and watch every readout change.'
    };

    function toSigned8(u) {
      return u >= 128 ? u - 256 : u;
    }
    function toBin8(u) {
      return (u & 0xFF).toString(2).padStart(8, '0');
    }
    function toHex8(u) {
      return '0x' + (u & 0xFF).toString(16).toUpperCase().padStart(2, '0');
    }

    function renderBitRow(containerId, value, prefix, highlightMask) {
      const el = document.getElementById(containerId);
      let html = '';
      for (let i = 7; i >= 0; i--) {
        const bit = (value >> i) & 1;
        const weight = 1 << i;
        const changed = highlightMask ? (((highlightMask >> i) & 1) === 1) : false;
        html += `
          <button type="button" data-${prefix}-bit="${i}" class="bit-cell ${bit ? 'is-one' : ''} ${changed ? 'just-changed' : ''}" aria-pressed="${bit === 1}" aria-label="${prefix === 'rega' ? 'Register A' : 'Mask B'} bit ${i}, weight ${weight}, value ${bit}">
            <span class="bit-idx">b${i}</span>
            <span class="bit-digit">${bit}</span>
            <span class="bit-weight">${weight}</span>
          </button>
        `;
      }
      el.innerHTML = html;
    }

    function renderBitwiseLab() {
      const v = bitState.regA & 0xFF;
      renderBitRow('regABits', v, 'rega', bitState.changedMask);
      const maskWrap = document.getElementById('regBMaskPanel');
      maskWrap.classList.toggle('hidden', !bitState.showMask);
      const mb = document.getElementById('toggleMaskBtn');
      mb.classList.toggle('active', bitState.showMask);
      mb.setAttribute('aria-pressed', String(bitState.showMask));
      mb.textContent = bitState.showMask ? 'Hide mask B' : 'Show mask B';
      if (bitState.showMask) {
        renderBitRow('regBBits', bitState.regB & 0xFF, 'regb', 0);
        document.getElementById('regBReadout').textContent = `${toBin8(bitState.regB)} = ${bitState.regB} = ${toHex8(bitState.regB)}`;
      }

      document.getElementById('outBin').textContent = toBin8(v).replace(/(.{4})/, '$1 ');
      document.getElementById('outUnsigned').textContent = String(v);
      document.getElementById('outSigned').textContent = String(toSigned8(v));
      document.getElementById('outHex').textContent = toHex8(v);
      document.getElementById('bitExplainText').textContent = bitState.explain;
      persistLabState();
    }

    // =========================================================
    // LAB 3: HARDWARE QUICK-LAB (RESISTOR COLOR CODE + OHM'S LAW)
    // =========================================================
    const BAND_COLORS = [
      { name: 'Black',  hex: '#111827', digit: 0, mult: 1 },
      { name: 'Brown',  hex: '#78350F', digit: 1, mult: 10, tol: '±1%' },
      { name: 'Red',    hex: '#DC2626', digit: 2, mult: 100, tol: '±2%' },
      { name: 'Orange', hex: '#EA580C', digit: 3, mult: 1000 },
      { name: 'Yellow', hex: '#EAB308', digit: 4, mult: 10000 },
      { name: 'Green',  hex: '#16A34A', digit: 5, mult: 100000, tol: '±0.5%' },
      { name: 'Blue',   hex: '#2563EB', digit: 6, mult: 1000000, tol: '±0.25%' },
      { name: 'Violet', hex: '#7C3AED', digit: 7, mult: 10000000, tol: '±0.1%' },
      { name: 'Grey',   hex: '#64748B', digit: 8, mult: null },
      { name: 'White',  hex: '#F8FAFC', digit: 9, mult: null }
    ];
    const MULT_COLORS = [
      ...BAND_COLORS.slice(0, 8),
      { name: 'Gold',   hex: '#D4AF37', digit: null, mult: 0.1 },
      { name: 'Silver', hex: '#CBD5E1', digit: null, mult: 0.01 }
    ];
    const TOL_COLORS = [
      { name: 'Gold',   hex: '#D4AF37', tol: '±5%' },
      { name: 'Silver', hex: '#CBD5E1', tol: '±10%' },
      { name: 'Brown',  hex: '#78350F', tol: '±1%' },
      { name: 'Red',    hex: '#DC2626', tol: '±2%' }
    ];

    const hwState = {
      b1: 2, // Red (2)
      b2: 2, // Red (2)
      b3: 1, // Brown (x10) => 220 Ohm
      tolIdx: 0, // Gold ±5%
      voltage: 5.0,
      resistance: 220,
      explain: '5 V across a 220 Ω resistor draws 22.7 mA and turns 0.114 W into heat. That is within the rating of a standard ¼ W resistor.'
    };

    function formatOhms(ohms) {
      if (ohms >= 1e6) return (ohms / 1e6).toFixed(ohms % 1e6 === 0 ? 0 : 2) + ' MΩ';
      if (ohms >= 1e3) return (ohms / 1e3).toFixed(ohms % 1e3 === 0 ? 0 : 2) + ' kΩ';
      if (ohms < 1) return ohms.toFixed(2) + ' Ω';
      return (Number.isInteger(ohms) ? ohms : ohms.toFixed(1)) + ' Ω';
    }

    function formatCurrent(amps) {
      if (!isFinite(amps) || amps <= 0) return '0.00 mA';
      if (amps >= 1) return `${amps.toFixed(3)} A`;
      if (amps >= 0.001) return `${(amps * 1000).toFixed(2)} mA`;
      return `${(amps * 1e6).toFixed(1)} µA`;
    }

    function formatPower(watts) {
      if (!isFinite(watts) || watts <= 0) return '0.000 W (0.0 mW)';
      if (watts >= 1) return `${watts.toFixed(3)} W`;
      return `${watts.toFixed(3)} W (${(watts * 1000).toFixed(1)} mW)`;
    }

    function ohmsToBands(ohms) {
      if (!isFinite(ohms) || ohms < 0.1) return null;
      if (ohms < 1) {
        const rounded = Math.max(10, Math.min(99, Math.round(ohms * 100)));
        return { b1: Math.floor(rounded / 10), b2: rounded % 10, b3: 9 }; // Silver x0.01
      }
      if (ohms < 10) {
        const rounded = Math.max(10, Math.min(99, Math.round(ohms * 10)));
        return { b1: Math.floor(rounded / 10), b2: rounded % 10, b3: 8 }; // Gold x0.1
      }
      let val = ohms;
      let exp = 0;
      while (val >= 100 && exp < 7) {
        val /= 10;
        exp++;
      }
      while (val < 10 && exp > 0) {
        val *= 10;
        exp--;
      }
      const rounded = Math.round(val);
      if (rounded >= 100) {
        return { b1: 1, b2: 0, b3: Math.min(7, exp + 1) };
      }
      const d1 = Math.max(1, Math.min(9, Math.floor(rounded / 10)));
      const d2 = Math.max(0, Math.min(9, rounded % 10));
      return { b1: d1, b2: d2, b3: Math.max(0, Math.min(7, exp)) };
    }

    function parseResistanceInput(raw) {
      const s = (raw || '').trim().toLowerCase().replace(/Ω|ohm|ohms|\s+/g, '');
      const m = s.match(/^([0-9]*\.?[0-9]+)(k|m)?$/);
      if (!m) return null;
      let num = parseFloat(m[1]);
      if (m[2] === 'k') num *= 1000;
      if (m[2] === 'm') num *= 1000000;
      if (!isFinite(num) || num < 0.1 || num > 990000000) return null;
      return num;
    }

    function resistorSvg() {
      return `
        <svg viewBox="0 0 380 116" width="100%" role="img" aria-labelledby="resistorReadout resistorBandNames">
          <rect x="0" y="51" width="80" height="8" rx="4" fill="#9fb0c4"/>
          <rect x="300" y="51" width="80" height="8" rx="4" fill="#9fb0c4"/>
          <rect x="72" y="22" width="236" height="66" rx="22" fill="#d9b382" stroke="#9a7b52" stroke-width="2"/>
          <rect id="rb1" class="band" x="108" y="22" width="20" height="66"/>
          <rect id="rb2" class="band" x="148" y="22" width="20" height="66"/>
          <rect id="rb3" class="band" x="188" y="22" width="20" height="66"/>
          <rect id="rb4" class="band" x="252" y="22" width="18" height="66"/>
          <g fill="#9fb0c8" font-family="Archivo, sans-serif" font-size="12" text-anchor="middle">
            <text x="118" y="108">1st</text><text x="158" y="108">2nd</text><text x="198" y="108">×</text><text x="261" y="108">tol</text>
          </g>
        </svg>
      `;
    }

    function renderHardwareLab() {
      // Swatches
      const renderSwatches = (id, list, selectedIdx, attr) => {
        document.getElementById(id).innerHTML = list.map((c, idx) =>
          `<button type="button" role="radio" aria-checked="${selectedIdx === idx}" data-${attr}="${idx}" title="${c.name}" aria-label="${c.name}${attr === 'tol' ? ' ' + c.tol : attr === 'b3' ? ' times ' + c.mult.toLocaleString('en-IN') : ' (' + c.digit + ')'}" class="swatch-btn ${selectedIdx === idx ? 'selected' : ''}" style="--sw:${c.hex};"></button>`
        ).join('');
      };
      renderSwatches('swBand1', BAND_COLORS.slice(1), hwState.b1 - 1, 'b1');
      renderSwatches('swBand2', BAND_COLORS, hwState.b2, 'b2');
      renderSwatches('swBand3', MULT_COLORS, hwState.b3, 'b3');
      renderSwatches('swBand4', TOL_COLORS, hwState.tolIdx, 'tol');

      const bandOhms = (hwState.b1 * 10 + hwState.b2) * MULT_COLORS[hwState.b3].mult;
      const tolText = TOL_COLORS[hwState.tolIdx].tol;

      const wrap = document.getElementById('resistorSvgWrap');
      if (!wrap.firstElementChild) wrap.innerHTML = resistorSvg();
      [BAND_COLORS[hwState.b1].hex, BAND_COLORS[hwState.b2].hex, MULT_COLORS[hwState.b3].hex, TOL_COLORS[hwState.tolIdx].hex]
        .forEach((hex, i) => wrap.querySelector('#rb' + (i + 1)).style.fill = hex);
      document.getElementById('resistorReadout').textContent = `${formatOhms(bandOhms)} ${tolText}`;
      const names = [BAND_COLORS[hwState.b1].name, BAND_COLORS[hwState.b2].name, MULT_COLORS[hwState.b3].name, TOL_COLORS[hwState.tolIdx].name];
      document.getElementById('resistorBandNames').textContent = names.map((n, i) => i ? n.toLowerCase() : n).join(', ');

      // Sync Ohm's Law inputs
      const V = Math.max(0, Number(hwState.voltage) || 0);
      const R = Math.max(0.1, Number(hwState.resistance) || 0.1);
      const I = V / R; // Amps
      const P = V * I; // Watts

      document.getElementById('ohmVSlider').value = Math.min(24, V);
      document.getElementById('ohmVNum').value = V;
      document.getElementById('ohmRSlider').value = Math.min(10000, R);
      document.getElementById('ohmRNum').value = R;

      document.getElementById('ohmCurrentOut').textContent = formatCurrent(I);
      document.getElementById('ohmPowerOut').textContent = formatPower(P);

      const badge = document.getElementById('ohmSafetyBadge');
      badge.className = 'safety-badge';
      if (P <= 0.25) {
        badge.classList.add('safety-safe');
        badge.textContent = 'Safe for a ¼ W resistor';
      } else if (P <= 0.5) {
        badge.classList.add('safety-caut');
        badge.textContent = 'Use a ½ W resistor or larger';
      } else {
        badge.classList.add('safety-danger');
        badge.textContent = 'Too much power: a ¼ W resistor will overheat';
      }

      document.getElementById('hwExplainText').textContent = hwState.explain;
      persistLabState();
    }

    // =========================================================
    // LAB SWITCHING & PER-LAB NOTES
    // =========================================================
    function switchLab(labId) {
      activeLab = labId;
      document.querySelectorAll('[data-lab-tab]').forEach(btn => {
        const on = btn.getAttribute('data-lab-tab') === labId;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-selected', String(on));
        btn.tabIndex = on ? 0 : -1;
      });
      document.querySelectorAll('[data-lab-panel]').forEach(panel => {
        panel.classList.toggle('hidden', panel.getAttribute('data-lab-panel') !== labId);
      });
      const ta = document.getElementById('labNotesArea');
      if (ta) ta.value = notes[labId] || '';
      const lbl = document.getElementById('notesLabName');
      if (lbl) {
        const names = LAB_NAMES;
        lbl.textContent = names[labId] || labId;
      }
      persistLabState();
    }

    // =========================================================
    // EVENT DELEGATION
    // =========================================================
    root.addEventListener('click', (e) => {
      // Lab switcher
      const tab = e.target.closest('[data-lab-tab]');
      if (tab) {
        const id = tab.getAttribute('data-lab-tab');
        switchLab(id);
        if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
        return;
      }

      // Lab 1: Gate select
      const gBtn = e.target.closest('[data-logic-gate]');
      if (gBtn) {
        logicState.gate = gBtn.getAttribute('data-logic-gate');
        const o = evalGate(logicState.gate, logicState.a, logicState.b);
        logicState.explain = explainLogic(logicState.gate, logicState.a, logicState.b, o);
        renderLogicLab();
        return;
      }

      // Lab 1: Presets & Reset
      const lp = e.target.closest('[data-logic-preset]');
      if (lp) {
        const p = lp.getAttribute('data-logic-preset');
        if (p === 'and') { logicState.gate = 'AND'; logicState.a = 1; logicState.b = 1; }
        if (p === 'xor') { logicState.gate = 'XOR'; logicState.a = 1; logicState.b = 0; }
        if (p === 'nand') { logicState.gate = 'NAND'; logicState.a = 1; logicState.b = 1; }
        if (p === 'not') { logicState.gate = 'NOT'; logicState.a = 1; logicState.b = 0; }
        if (p === 'reset') { logicState.gate = 'AND'; logicState.a = 0; logicState.b = 0; }
        const o = evalGate(logicState.gate, logicState.a, logicState.b);
        logicState.explain = explainLogic(logicState.gate, logicState.a, logicState.b, o);
        renderLogicLab();
        return;
      }

      // Lab 2: Bit toggles (Register A & Mask B)
      const bitA = e.target.closest('[data-rega-bit]');
      if (bitA) {
        const idx = Number(bitA.getAttribute('data-rega-bit'));
        const prev = bitState.regA;
        bitState.regA = (prev ^ (1 << idx)) & 0xFF;
        bitState.changedMask = 1 << idx;
        const newBit = (bitState.regA >> idx) & 1;
        bitState.explain = `Toggled bit b${idx} (weight ${1 << idx}) to ${newBit}. Register A is now ${bitState.regA} (signed ${toSigned8(bitState.regA)}, ${toHex8(bitState.regA)}).`;
        renderBitwiseLab();
        return;
      }

      const bitB = e.target.closest('[data-regb-bit]');
      if (bitB) {
        const idx = Number(bitB.getAttribute('data-regb-bit'));
        bitState.regB = (bitState.regB ^ (1 << idx)) & 0xFF;
        bitState.changedMask = 0;
        bitState.explain = `Flipped mask B bit b${idx}. Mask B is now ${toBin8(bitState.regB)} (${toHex8(bitState.regB)}).`;
        renderBitwiseLab();
        return;
      }

      // Lab 2: Operations & Presets
      const bop = e.target.closest('[data-bit-op]');
      if (bop) {
        const op = bop.getAttribute('data-bit-op');
        const prev = bitState.regA;
        let next = prev;
        if (op === 'shl') {
          const msb = (prev >> 7) & 1;
          next = (prev << 1) & 0xFF;
          bitState.explain = `Left shift (<< 1) multiplied value by 2 (${prev} -> ${next}); MSB (${msb}) shifted out${msb ? ' (8-bit overflow)' : ''}.`;
        } else if (op === 'shr') {
          const lsb = prev & 1;
          next = (prev >>> 1) & 0xFF;
          bitState.explain = `Logical right shift (>> 1) divided value by 2 (${prev} -> ${next}); LSB (${lsb}) shifted out.`;
        } else if (op === 'not') {
          next = (~prev) & 0xFF;
          bitState.explain = `Bitwise NOT (~) inverted all 8 bits (${toBin8(prev)} -> ${toBin8(next)}, signed ${toSigned8(next)}).`;
        } else if (op === 'clear') {
          next = 0;
          bitState.explain = 'Cleared all 8 bits to 0 (0x00).';
        } else if (op === 'ones') {
          next = 0xFF;
          bitState.explain = 'Set all 8 bits to 1: unsigned 255, signed Two\'s Complement -1 (0xFF).';
        } else if (op === 'and') {
          next = (prev & bitState.regB) & 0xFF;
          bitState.explain = `Applied A & B (${toHex8(prev)} & ${toHex8(bitState.regB)} = ${toHex8(next)}) — kept only bits set in Mask B.`;
        } else if (op === 'or') {
          next = (prev | bitState.regB) & 0xFF;
          bitState.explain = `Applied A | B (${toHex8(prev)} | ${toHex8(bitState.regB)} = ${toHex8(next)}) — set all flag bits from Mask B.`;
        } else if (op === 'xor') {
          next = (prev ^ bitState.regB) & 0xFF;
          bitState.explain = `Applied A ^ B (${toHex8(prev)} ^ ${toHex8(bitState.regB)} = ${toHex8(next)}) — toggled bits where Mask B is 1.`;
        }
        bitState.regA = next;
        bitState.changedMask = (prev ^ next) & 0xFF;
        renderBitwiseLab();
        return;
      }

      const bp = e.target.closest('[data-bit-preset]');
      if (bp) {
        const p = bp.getAttribute('data-bit-preset');
        const prev = bitState.regA;
        if (p === 'mask') {
          bitState.regA = 0b10101100;
          bitState.regB = 0b00001111;
          bitState.showMask = true;
          bitState.explain = 'Register A is 0xAC and mask B is 0x0F. Apply A & B to keep only the lower 4 bits.';
        } else if (p === 'overflow') {
          bitState.regA = 255;
          bitState.explain = 'Register A is 255 (0xFF), the largest unsigned 8-bit value and -1 when signed. Shift left to see the top bit overflow.';
        } else if (p === 'pow2') {
          bitState.regA = 64;
          bitState.explain = 'Register A is 64 (2⁶), so only bit b6 is 1. Shift left to get 128 or right to get 32.';
        } else if (p === 'reset') {
          bitState.regA = 0;
          bitState.regB = 0x0F;
          bitState.showMask = false;
          bitState.explain = 'Register A is back to 0 (0x00).';
        }
        bitState.changedMask = (prev ^ bitState.regA) & 0xFF;
        renderBitwiseLab();
        return;
      }

      // Lab 3: Swatches & Presets
      const sb1 = e.target.closest('[data-b1]');
      if (sb1) {
        hwState.b1 = Number(sb1.getAttribute('data-b1')) + 1;
        hwState.resistance = (hwState.b1 * 10 + hwState.b2) * MULT_COLORS[hwState.b3].mult;
        hwState.explain = `Band 1 is now ${BAND_COLORS[hwState.b1].name}. Resistance updated to ${formatOhms(hwState.resistance)}.`;
        renderHardwareLab();
        return;
      }
      const sb2 = e.target.closest('[data-b2]');
      if (sb2) {
        hwState.b2 = Number(sb2.getAttribute('data-b2'));
        hwState.resistance = (hwState.b1 * 10 + hwState.b2) * MULT_COLORS[hwState.b3].mult;
        hwState.explain = `Band 2 is now ${BAND_COLORS[hwState.b2].name}. Resistance updated to ${formatOhms(hwState.resistance)}.`;
        renderHardwareLab();
        return;
      }
      const sb3 = e.target.closest('[data-b3]');
      if (sb3) {
        hwState.b3 = Number(sb3.getAttribute('data-b3'));
        hwState.resistance = (hwState.b1 * 10 + hwState.b2) * MULT_COLORS[hwState.b3].mult;
        hwState.explain = `The multiplier is now ${MULT_COLORS[hwState.b3].name} (x${MULT_COLORS[hwState.b3].mult}). Resistance updated to ${formatOhms(hwState.resistance)}.`;
        renderHardwareLab();
        return;
      }
      const stol = e.target.closest('[data-tol]');
      if (stol) {
        hwState.tolIdx = Number(stol.getAttribute('data-tol'));
        hwState.explain = `The tolerance band is now ${TOL_COLORS[hwState.tolIdx].name} (${TOL_COLORS[hwState.tolIdx].tol}).`;
        renderHardwareLab();
        return;
      }

      const hwp = e.target.closest('[data-hw-preset]');
      if (hwp) {
        const p = hwp.getAttribute('data-hw-preset');
        if (p === 'led') {
          hwState.voltage = 5; hwState.resistance = 220;
          const b = ohmsToBands(220); Object.assign(hwState, b); hwState.tolIdx = 0;
          hwState.explain = 'A 220 Ω resistor limits the current through a red LED on 5 V. It draws 22.7 mA at 0.114 W, safe for a ¼ W resistor.';
        } else if (p === 'pullup') {
          hwState.voltage = 5; hwState.resistance = 10000;
          const b = ohmsToBands(10000); Object.assign(hwState, b); hwState.tolIdx = 0;
          hwState.explain = 'A 10 kΩ pull-up resistor on a 5 V microcontroller pin draws only 0.50 mA (0.003 W).';
        } else if (p === 'overload') {
          hwState.voltage = 12; hwState.resistance = 100;
          const b = ohmsToBands(100); Object.assign(hwState, b); hwState.tolIdx = 0;
          hwState.explain = '12 V across 100 Ω pushes 120 mA and 1.44 W. A standard ¼ W resistor would burn out.';
        } else if (p === 'reset') {
          hwState.voltage = 5; hwState.resistance = 1000;
          const b = ohmsToBands(1000); Object.assign(hwState, b); hwState.tolIdx = 0;
          hwState.explain = 'Back to 5 V across 1 kΩ: 5.0 mA and 0.025 W.';
        }
        renderHardwareLab();
      }
    });

    // Lab 1 Switches
    document.getElementById('switchA').addEventListener('click', () => {
      logicState.a = logicState.a ? 0 : 1;
      const o = evalGate(logicState.gate, logicState.a, logicState.b);
      logicState.explain = explainLogic(logicState.gate, logicState.a, logicState.b, o);
      renderLogicLab();
    });
    document.getElementById('switchB').addEventListener('click', () => {
      if (logicState.gate === 'NOT') return;
      logicState.b = logicState.b ? 0 : 1;
      const o = evalGate(logicState.gate, logicState.a, logicState.b);
      logicState.explain = explainLogic(logicState.gate, logicState.a, logicState.b, o);
      renderLogicLab();
    });

    // Lab 2 Mask Toggle
    document.getElementById('toggleMaskBtn').addEventListener('click', () => {
      bitState.showMask = !bitState.showMask;
      bitState.changedMask = 0;
      bitState.explain = bitState.showMask
        ? 'Mask B is showing. Flip its bits, then apply A & B, A | B or A ^ B.'
        : 'Mask B is hidden.';
      renderBitwiseLab();
    });

    // Lab 3 Two-Way Target Value Parser
    function applyTypedResistor() {
      const inp = document.getElementById('resistorTypeInput');
      const parsed = parseResistanceInput(inp.value);
      if (!parsed) {
        window.AnanthApp.toast('Type a value like 220, 1k, 4.7k or 10k');
        return;
      }
      const bands = ohmsToBands(parsed);
      if (bands) {
        hwState.b1 = bands.b1;
        hwState.b2 = bands.b2;
        hwState.b3 = bands.b3;
        hwState.resistance = parsed;
        hwState.explain = `Decoded ${formatOhms(parsed)} -> ${BAND_COLORS[bands.b1].name}, ${BAND_COLORS[bands.b2].name}, ${MULT_COLORS[bands.b3].name} bands and synced Ohm's Law.`;
        renderHardwareLab();
      }
    }
    document.getElementById('applyResistorBtn').addEventListener('click', applyTypedResistor);
    document.getElementById('resistorTypeInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); applyTypedResistor(); }
    });

    // Lab 3 Ohm's Law Sliders & Numeric Inputs
    function updateOhm(v, r) {
      hwState.voltage = Math.max(0, Number(v) || 0);
      hwState.resistance = Math.max(0.1, Number(r) || 0.1);
      const b = ohmsToBands(hwState.resistance);
      if (b) { hwState.b1 = b.b1; hwState.b2 = b.b2; hwState.b3 = b.b3; }
      const I = hwState.voltage / hwState.resistance;
      const P = hwState.voltage * I;
      hwState.explain = `At ${hwState.voltage} V across ${formatOhms(hwState.resistance)}: I = ${formatCurrent(I)}, P = ${formatPower(P)}.`;
      renderHardwareLab();
    }
    document.getElementById('ohmVSlider').addEventListener('input', (e) => updateOhm(e.target.value, hwState.resistance));
    document.getElementById('ohmVNum').addEventListener('input', (e) => updateOhm(e.target.value, hwState.resistance));
    document.getElementById('ohmRSlider').addEventListener('input', (e) => updateOhm(hwState.voltage, e.target.value));
    document.getElementById('ohmRNum').addEventListener('input', (e) => updateOhm(hwState.voltage, e.target.value));

    // Collapsible Lab Notes + Download (.txt)
    const notesToggle = document.getElementById('labNotesToggle');
    const notesBody = document.getElementById('labNotesBody');
    const notesArea = document.getElementById('labNotesArea');
    notesToggle.addEventListener('click', () => {
      const open = notesBody.classList.toggle('hidden');
      notesToggle.setAttribute('aria-expanded', String(!open));
      document.getElementById('notesChevron').textContent = open ? 'Open notes' : 'Close notes';
    });
    notesArea.addEventListener('input', () => {
      notes[activeLab] = notesArea.value;
      window.AnanthApp.setStore(NOTES_KEY, notes);
    });
    document.getElementById('downloadNotesBtn').addEventListener('click', () => {
      const text = notes[activeLab] || '(No notes written yet)';
      const content = `Ananth B.Tech Hub, Basic Labs notes\n${LAB_NAMES[activeLab]}\n==================================================\n\n${text}\n`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ananth-lab-${activeLab}-notes.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.AnanthApp.toast('Notes downloaded');
    });

    // Hash support (#logic, #bitwise, #hardware)
    window.AnanthSelectLab = function (hash) {
      const clean = (hash || '').replace('#', '');
      if (['logic', 'bitwise', 'hardware'].includes(clean)) {
        switchLab(clean);
      }
    };

    // Arrow keys move between lab tabs
    const tabList = document.querySelector('.lab-tabs');
    if (tabList) tabList.addEventListener('keydown', (e) => {
      const tabs = [...tabList.querySelectorAll('[data-lab-tab]')];
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      if (n < 0) return;
      e.preventDefault();
      tabs[n].focus();
      tabs[n].click();
    });
    // Links such as labs.html#bitwise from Quick-Jump or other pages
    window.addEventListener('hashchange', () => window.AnanthSelectLab(window.location.hash));

    if (savedState && typeof savedState === 'object') {
      if (savedState.logic && GATES.includes(savedState.logic.gate)) {
        logicState.gate = savedState.logic.gate;
        logicState.a = savedState.logic.a ? 1 : 0;
        logicState.b = savedState.logic.b ? 1 : 0;
        logicState.explain = explainLogic(logicState.gate, logicState.a, logicState.b, evalGate(logicState.gate, logicState.a, logicState.b));
      }
      if (savedState.bitwise && Number.isFinite(savedState.bitwise.regA)) {
        bitState.regA = savedState.bitwise.regA & 0xFF;
        if (Number.isFinite(savedState.bitwise.regB)) bitState.regB = savedState.bitwise.regB & 0xFF;
        bitState.showMask = Boolean(savedState.bitwise.showMask);
        bitState.explain = `Restored Register A = ${bitState.regA} (${toHex8(bitState.regA)}, signed ${toSigned8(bitState.regA)}).`;
      }
      if (savedState.hardware && Number.isFinite(savedState.hardware.resistance)) {
        const h = savedState.hardware;
        if (Number.isInteger(h.b1) && h.b1 >= 1 && h.b1 <= 9) hwState.b1 = h.b1;
        if (Number.isInteger(h.b2) && h.b2 >= 0 && h.b2 <= 9) hwState.b2 = h.b2;
        if (Number.isInteger(h.b3) && h.b3 >= 0 && h.b3 < MULT_COLORS.length) hwState.b3 = h.b3;
        if (Number.isInteger(h.tolIdx) && h.tolIdx >= 0 && h.tolIdx < TOL_COLORS.length) hwState.tolIdx = h.tolIdx;
        hwState.voltage = Math.max(0, Number(h.voltage) || 0);
        hwState.resistance = Math.max(0.1, Number(h.resistance) || 0.1);
        const I = hwState.voltage / hwState.resistance;
        const P = hwState.voltage * I;
        hwState.explain = `Restored ${hwState.voltage} V across ${formatOhms(hwState.resistance)}: I = ${formatCurrent(I)}, P = ${formatPower(P)}.`;
      }
    }

    const hashLab = window.location.hash.replace('#', '');
    const restoredLab = ['logic', 'bitwise', 'hardware'].includes(hashLab)
      ? hashLab
      : (savedState && ['logic', 'bitwise', 'hardware'].includes(savedState.activeLab) ? savedState.activeLab : 'logic');
    activeLab = restoredLab;
    renderLogicLab();
    renderBitwiseLab();
    renderHardwareLab();
    switchLab(restoredLab);
  }

  document.addEventListener('DOMContentLoaded', initLabs);
})();
