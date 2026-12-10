/* Ananth B.Tech Hub — Debug the Trap BOSS ARENA (12 Placement & GATE Traps)
   Combo Streak & Multiplier, Sovereign Verdict Feedback, Screen-Shake, and Final Arena Clearance Banner. */
(function () {
  const QUESTIONS = [
    {
      id: 'q1',
      cat: 'pointers',
      catLabel: 'C/C++ Pointers',
      title: 'Array-to-Pointer Decay Inside a Function',
      code:
`void inspect(int arr[10]) {
    printf("%zu\\n", sizeof(arr));
}
int main() {
    int a[10] = {0};
    inspect(a); // 64-bit system
}`,
      opts: ['40 bytes', '8 bytes', '4 bytes', 'Compile-time error'],
      ans: 1,
      praise: 'Impressive. You saw straight through the pointer decay trap.',
      roast: 'Eliminated. That exact bug just cost you a 15 LPA OA.',
      explain: 'In C/C++, an array parameter int arr[10] silently decays to int* at compile time, so sizeof(arr) returns pointer size (8 bytes on 64-bit). 80% of students calculate 10 × 4 = 40 because the [10] syntax looks like a real array.'
    },
    {
      id: 'q2',
      cat: 'pointers',
      catLabel: 'C/C++ Pointers',
      title: 'Pointer Subtraction Scaling Trap',
      code:
`int arr[5] = {10, 20, 30, 40, 50};
int *p1 = &arr[1];
int *p2 = &arr[4];
printf("%td\\n", p2 - p1); // sizeof(int) == 4`,
      opts: ['12', '3', '4', 'Undefined behavior'],
      ans: 1,
      praise: 'Clean. You know typed pointer arithmetic scales by element count.',
      roast: 'Eliminated. The compiler already divided by sizeof(int) while you multiplied.',
      explain: 'Subtracting two typed pointers yields the number of elements between them (3), NOT the raw byte difference (12). Most students multiply by sizeof(int) and answer 12, forgetting that the compiler already divides the address delta by sizeof(int).'
    },
    {
      id: 'q3',
      cat: 'pointers',
      catLabel: 'C/C++ Pointers',
      title: 'Dereferencing &arr + 1',
      code:
`int arr[4] = {10, 20, 30, 40};
int *p = (int *)(&arr + 1);
printf("%d\\n", *(p - 1));`,
      opts: ['10', '20', '40', 'Garbage value'],
      ans: 2,
      praise: 'Sharp. You respected the difference between arr and &arr.',
      roast: 'Eliminated. &arr jumped the entire array and left you in the dust.',
      explain: '&arr has type int (*)[4], so &arr + 1 jumps past the entire 4-element array (16 bytes), not just one int. Stepping back by one int via *(p - 1) lands squarely on arr[3] = 40, whereas students confuse &arr with arr.'
    },
    {
      id: 'q4',
      cat: 'pointers',
      catLabel: 'C/C++ Pointers',
      title: 'Returning Address of a Local Stack Variable',
      code:
`int* makeVal() {
    int x = 42;
    return &x;
}
int main() {
    int *p = makeVal();
    printf("%d\\n", *p);
}`,
      opts: ['Always prints 42 safely', 'Prints 0', 'Undefined behavior (dangling pointer)', 'Compile-time error'],
      ans: 2,
      praise: 'Sovereign discipline. Never trust a reclaimed stack frame.',
      roast: 'Eliminated. Returning a local stack address is an instant technical-round rejection.',
      explain: 'Local variable x lives in makeVal()\'s stack frame, which is reclaimed the instant the function returns. Students get tricked because it sometimes prints 42 on a quick test before the next function call silently overwrites that stack slot.'
    },
    {
      id: 'q5',
      cat: 'bitwise',
      catLabel: 'Bitwise & Memory',
      title: 'Signed vs. Unsigned Integer Promotion Trap',
      code:
`int a = -1;
unsigned int b = 1;
if (a < b) printf("LESS");
else       printf("GREATER");`,
      opts: ['LESS', 'GREATER', 'Compile-time error', 'Implementation-defined'],
      ans: 1,
      praise: 'Cold precision. Unsigned promotion cannot fool you.',
      roast: 'Eliminated. -1 just became 4,294,967,295 and crushed your output.',
      explain: 'Under C/C++ usual arithmetic conversions, signed int a (-1) is converted to unsigned int (0xFFFFFFFF = 4294967295) before comparison. Because 4294967295 < 1 is false, it prints GREATER — a classic placement OA killer.'
    },
    {
      id: 'q6',
      cat: 'bitwise',
      catLabel: 'Bitwise & Memory',
      title: 'Struct Alignment & Padding on 64-Bit Systems',
      code:
`struct Packet {
    char  flag;   // 1 byte
    int   id;     // 4 bytes
    char  tag;    // 1 byte
};
// What is sizeof(struct Packet)?`,
      opts: ['6 bytes', '8 bytes', '12 bytes', '16 bytes'],
      ans: 2,
      praise: 'Bare-metal awareness verified. Padding bytes accounted for.',
      roast: 'Eliminated. You summed 1 + 4 + 1 like CPU alignment does not exist.',
      explain: 'The compiler inserts 3 padding bytes after flag (so id aligns to a 4-byte boundary) and 3 trailing padding bytes after tag (so an array of Packet stays 4-byte aligned), totaling 12 bytes. Students blindly sum 1 + 4 + 1 = 6.'
    },
    {
      id: 'q7',
      cat: 'bitwise',
      catLabel: 'Bitwise & Memory',
      title: 'Little-Endian Byte Extraction',
      code:
`uint32_t x = 0x12345678;
uint8_t *p = (uint8_t *)&x;
printf("0x%02X\\n", *p); // x86-64 CPU`,
      opts: ['0x12', '0x78', '0x34', '0x56'],
      ans: 1,
      praise: 'Exact. LSB sits at the lowest address on little-endian silicon.',
      roast: 'Eliminated. Reading hex left-to-right just broke your hardware driver.',
      explain: 'On little-endian CPUs (x86-64, most ARM), the least-significant byte (0x78) is stored at the lowest memory address. Students read hex left-to-right and instinctively pick 0x12.'
    },
    {
      id: 'q8',
      cat: 'bitwise',
      catLabel: 'Bitwise & Memory',
      title: 'Bitwise Operator Precedence vs. Equality',
      code:
`unsigned int flags = 0x04;
if (flags & 0x04 == 0x04)
    printf("SET");
else
    printf("CLEAR");`,
      opts: ['SET', 'CLEAR', 'Compile-time error', 'Undefined behavior'],
      ans: 1,
      praise: 'Flawless. Operator precedence is where amateurs fall.',
      roast: 'Eliminated. Missing parentheses around a bitmask just broke production.',
      explain: '== has higher precedence than &, so the compiler parses it as flags & (0x04 == 0x04) → 0x04 & 1 → 0 (CLEAR). Always wrap bitwise masks in parentheses: (flags & 0x04) == 0x04.'
    },
    {
      id: 'q9',
      cat: 'ece',
      catLabel: 'Core ECE & Digital',
      title: 'Op-Amp Virtual Short in Positive Feedback',
      code:
`Circuit: Ideal Op-Amp powered by ±12V rails.
Non-inverting (+) input gets feedback from Vout via R2.
Inverting (-) input is tied to ground. Vin = +1V.`,
      opts: ['Vout = -R2/R1 × 1V', 'Vout = (1 + R2/R1) × 1V', 'Vout saturates at +12V or -12V', 'Vout = 0V'],
      ans: 2,
      praise: 'Impressive. You checked feedback polarity before touching a formula.',
      roast: 'Eliminated. Blindly applying virtual short on positive feedback cost you 2 GATE marks.',
      explain: 'The virtual-short assumption (V+ ≈ V-) ONLY holds under negative feedback! With positive feedback, any tiny differential voltage drives the op-amp straight into rail saturation (±12V), catching 80% of GATE students who blindly apply gain formulas.'
    },
    {
      id: 'q10',
      cat: 'ece',
      catLabel: 'Core ECE & Digital',
      title: 'Hold-Time Violation vs. Clock Frequency',
      code:
`Flip-Flop Path: FF1 → Comb Logic (t_cd) → FF2
A chip fails a HOLD-TIME check at 500 MHz.
Will slowing the clock down to 100 MHz fix it?`,
      opts: ['Yes — slower clock gives more margin', 'No — hold time is independent of clock period', 'Only if setup time is also reduced', 'Yes — halves propagation delay'],
      ans: 1,
      praise: 'VLSI-ready. Hold violations kill chips regardless of clock speed.',
      roast: 'Eliminated. You just taped out a dead silicon wafer at 100 MHz.',
      explain: 'Hold time depends on the same clock edge racing through the short combinational path (t_cq + t_cd >= t_hold + t_skew), so clock period T never even appears in the hold inequality. Slowing the clock fixes setup violations, NEVER hold violations.'
    },
    {
      id: 'q11',
      cat: 'ece',
      catLabel: 'Core ECE & Digital',
      title: 'CMOS Dynamic Power Scaling with Supply Voltage',
      code:
`A CMOS processor reduces VDD by 50% (VDD/2)
while keeping switching frequency f and load C constant.
What happens to dynamic switching power?`,
      opts: ['Drops by 50% (1/2)', 'Drops by 75% (to 1/4)', 'Stays constant', 'Drops by 87.5% (to 1/8)'],
      ans: 1,
      praise: 'Exact. Quadratic VDD² scaling is silicon fundamentals.',
      roast: 'Eliminated. You forgot the exponent on VDD² in P = α C VDD² f.',
      explain: 'Dynamic CMOS power scales quadratically with voltage: P_dyn = α · C · VDD² · f. Halving VDD cuts power to (1/2)² = 1/4 (a 75% reduction), yet most students rush and pick 50%.'
    },
    {
      id: 'q12',
      cat: 'ece',
      catLabel: 'Core ECE & Digital',
      title: 'Steady-State DC Behavior of an RC High-Pass Filter',
      code:
`Series capacitor C followed by shunt resistor R to ground.
A constant +5V DC step is applied at t = 0.
What is Vout across R as t → ∞?`,
      opts: ['+5V', '+2.5V', '0V', 'Oscillates between 0V and 5V'],
      ans: 2,
      praise: 'Clean. Series capacitor blocks DC steady state completely.',
      roast: 'Eliminated. A charged capacitor is an open circuit at DC, not a wire.',
      explain: 'At DC steady state (f = 0), capacitor reactance X_C = 1/(2πfC) → ∞, acting as an open circuit that blocks DC current completely so Vout = 0V. Many students confuse series-C (high-pass) with shunt-C (low-pass, where Vout = 5V).'
    }
  ];

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function initDebugArena() {
    const listEl = document.getElementById('debugList');
    const tabsEl = document.getElementById('debugCatTabs');
    const statsEl = document.querySelector('.debug-stats');
    if (!listEl || !tabsEl) return;

    // Dynamically inject glowing Combo Streak badge into .debug-stats (no HTML edit)
    let streakBadge = document.getElementById('debugStreakBadge');
    if (!streakBadge && statsEl) {
      streakBadge = document.createElement('span');
      streakBadge.id = 'debugStreakBadge';
      streakBadge.className = 'debug-streak-badge hidden';
      statsEl.appendChild(streakBadge);
    }

    // Dynamically inject Final Arena Clearance Banner container right above #debugList
    let bannerWrap = document.getElementById('arenaClearanceBanner');
    if (!bannerWrap) {
      bannerWrap = document.createElement('div');
      bannerWrap.id = 'arenaClearanceBanner';
      bannerWrap.className = 'hidden';
      listEl.parentNode.insertBefore(bannerWrap, listEl);
    }

    let activeCat = 'all';
    const picked = {}; // id -> selected option index
    let streak = 0;
    let maxStreak = 0;
    let totalScore = 0;
    let lastAnsweredId = null;

    function getArenaRank(correct) {
      if (correct >= 10) return { title: 'Bare-Metal Sovereign', tierCls: 'tier-gold', kicker: 'S-TIER ARENA CLEARANCE' };
      if (correct >= 7) return { title: 'Systems Tactician', tierCls: '', kicker: 'A-TIER ARENA CLEARANCE' };
      return { title: 'Segmentation Fault Victim', tierCls: 'tier-red', kicker: 'CRITICAL FAILURE // RETRAIN' };
    }

    function updateStatsAndBanner() {
      const ids = Object.keys(picked);
      const correct = ids.filter((id) => {
        const q = QUESTIONS.find((x) => x.id === id);
        return q && picked[id] === q.ans;
      }).length;
      const pct = ids.length ? Math.round((correct / ids.length) * 100) : 0;

      document.getElementById('debugSolved').textContent = `${ids.length} / ${QUESTIONS.length}`;
      document.getElementById('debugAccuracy').textContent = `${pct}%`;
      document.getElementById('debugScore').textContent = `${totalScore}`;

      if (streakBadge) {
        if (streak >= 5) {
          streakBadge.textContent = `${streak}x UNSTOPPABLE`;
          streakBadge.className = 'debug-streak-badge is-gold';
        } else if (streak >= 3) {
          streakBadge.textContent = `${streak}x ON FIRE`;
          streakBadge.className = 'debug-streak-badge';
        } else if (streak >= 2) {
          streakBadge.textContent = `${streak}x STREAK`;
          streakBadge.className = 'debug-streak-badge';
        } else {
          streakBadge.className = 'debug-streak-badge hidden';
        }
      }

      if (ids.length === QUESTIONS.length) {
        const rank = getArenaRank(correct);
        bannerWrap.className = `arena-clearance ${rank.tierCls}`;
        bannerWrap.innerHTML = `
          <div>
            <div class="arena-kicker">${rank.kicker}</div>
            <h2 class="arena-title">${rank.title}</h2>
            <p class="arena-meta">${correct}/${QUESTIONS.length} TRAPS DODGED · ${pct}% ACCURACY · MAX STREAK: ${maxStreak}x · SCORE: ${totalScore}</p>
          </div>
          <button id="copyArenaScoreBtn" type="button" class="doom-btn-primary">Copy Score for WhatsApp / IG</button>
        `;
        const copyBtn = document.getElementById('copyArenaScoreBtn');
        if (copyBtn) {
          copyBtn.addEventListener('click', () => {
            const shareText = `Ananth B.Tech Hub — Debug the Trap Arena (Doomsday Edition)\nRank: ${rank.title}\nScore: ${totalScore} (${correct}/${QUESTIONS.length} traps dodged · Max Streak: ${maxStreak}x)\nCan you beat my score?`;
            if (window.AnanthSFX) window.AnanthSFX.ok();
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(shareText).then(() => {
                if (window.AnanthApp && window.AnanthApp.toast) window.AnanthApp.toast('Arena score copied for WhatsApp / IG!');
              }).catch(() => {
                if (window.AnanthApp && window.AnanthApp.toast) window.AnanthApp.toast('Score ready to share!');
              });
            } else if (window.AnanthApp && window.AnanthApp.toast) {
              window.AnanthApp.toast('Score ready to share!');
            }
          });
        }
      } else {
        bannerWrap.className = 'hidden';
        bannerWrap.innerHTML = '';
      }
    }

    function render() {
      const items = activeCat === 'all' ? QUESTIONS : QUESTIONS.filter((q) => q.cat === activeCat);
      const letters = ['A', 'B', 'C', 'D'];

      listEl.innerHTML = items.map((q) => {
        const chosen = picked[q.id];
        const answered = typeof chosen === 'number';
        const isRight = answered && chosen === q.ans;
        const fxCls = (q.id === lastAnsweredId) ? (isRight ? ' trap-pulse-ok' : ' trap-shake-err') : '';

        return `
          <article class="trap-card${fxCls}" data-trap-id="${q.id}">
            <div class="trap-meta">
              <span class="trap-cat">${q.catLabel}</span>
              <span class="trap-num">TRAP #${String(QUESTIONS.indexOf(q) + 1).padStart(2, '0')}</span>
            </div>
            <h3 class="trap-q">${q.title}</h3>
            <pre class="trap-code"><code>${escapeHtml(q.code)}</code></pre>
            <div class="trap-opts">
              ${q.opts.map((opt, i) => {
                let cls = 'trap-opt';
                if (answered) {
                  if (i === q.ans) cls += ' is-correct';
                  else if (i === chosen) cls += ' is-wrong';
                }
                return `
                  <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${i}" ${answered ? 'disabled' : ''}>
                    <span class="trap-opt-letter">${letters[i]}.</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${answered ? `
              <div class="trap-explain ${isRight ? '' : 'was-wrong'}" role="status">
                <span class="trap-verdict-line">${isRight ? q.praise : q.roast}</span>
                <span>${q.explain}</span>
              </div>
            ` : ''}
          </article>
        `;
      }).join('');

      lastAnsweredId = null;
      updateStatsAndBanner();
    }

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-debug-cat]');
      if (!btn) return;
      if (window.AnanthSFX) window.AnanthSFX.click();
      activeCat = btn.getAttribute('data-debug-cat');
      tabsEl.querySelectorAll('[data-debug-cat]').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      render();
    });

    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qid]');
      if (!btn || btn.disabled) return;
      const qid = btn.getAttribute('data-qid');
      const opt = parseInt(btn.getAttribute('data-opt'), 10);
      const q = QUESTIONS.find((x) => x.id === qid);
      if (!q) return;

      picked[qid] = opt;
      lastAnsweredId = qid;

      if (opt === q.ans) {
        streak += 1;
        if (streak > maxStreak) maxStreak = streak;
        const pts = streak >= 5 ? 20 : (streak >= 3 ? 15 : 10);
        totalScore += pts;
        if (window.AnanthSFX) window.AnanthSFX.ok();
      } else {
        streak = 0;
        if (window.AnanthSFX) window.AnanthSFX.err();
      }

      render();
    });

    document.getElementById('debugResetBtn').addEventListener('click', () => {
      Object.keys(picked).forEach((k) => delete picked[k]);
      streak = 0;
      maxStreak = 0;
      totalScore = 0;
      lastAnsweredId = null;
      if (window.AnanthSFX) window.AnanthSFX.click();
      render();
      if (window.AnanthApp && window.AnanthApp.toast) window.AnanthApp.toast('Boss Arena reset');
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', initDebugArena);
})();
