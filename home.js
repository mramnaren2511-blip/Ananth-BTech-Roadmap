/* Ananth B.Tech Hub — Home: four-year progress map and feedback delivery. No dependencies. */
(function () {
  const EMAIL = 'ananthetech@gmail.com';
  // To send feedback silently in the background, create a free Formspree form that
  // forwards to ananthetech@gmail.com and paste its endpoint here, for example
  // 'https://formspree.io/f/abcdwxyz'. While it is empty, the form opens an email draft.
  const FORMSPREE_ENDPOINT = '';

  const YEARS = [
    { id: '1st Year', name: '1st year', text: 'Maths, programming and Linux habits' },
    { id: '2nd Year', name: '2nd year', text: 'Your branch core, plus C++ and AI basics' },
    { id: '3rd–4th Year', name: '3rd and 4th year', text: 'Go deep: CPUs, security, deep learning, rockets' },
  ];

  // Brighter versions of the track colours, readable on the navy board.
  const RAIL_COLORS = { core: '#8fb8ff', mech: '#c3d0da', systems: '#3aa0ff', cyber: '#ff8a5c', ai: '#4fd1a1', space: '#ffc163' };

  function initRail() {
    const R = window.AnanthRoadmap;
    const box = document.getElementById('railYears');
    if (!R || !box) return;
    const order = (r) => r.step;
    let i = 0;
    box.innerHTML = YEARS.map((y) => {
      const list = R.RESOURCES.filter((r) => r.year === y.id).sort((a, b) => order(a) - order(b));
      return `<div class="rail-year" data-year-id="${y.id}">
        <h3>${y.name}</h3><p>${y.text}</p>
        <div class="rail-line"><i></i></div>
        <div class="stops">${list.map((r) => `<button type="button" class="stop" data-stop="${r.id}" style="--c:${RAIL_COLORS[r.track]};--i:${i++}" aria-label="${r.title.replace(/"/g, '&quot;')}"></button>`).join('')}</div>
      </div>`;
    }).join('');
    document.getElementById('railLegend').innerHTML = R.TRACKS.filter((t) => t.id !== 'all')
      .map((t) => `<span style="--c:${RAIL_COLORS[t.id]}">${t.label}</span>`).join('') +
      '<span style="--c:var(--mark);margin-left:auto">Saved for later</span>';

    const tip = document.createElement('div');
    tip.className = 'stop-tip hidden';
    tip.setAttribute('aria-hidden', 'true');
    document.getElementById('rail').appendChild(tip);
    document.getElementById('rail').style.position = 'relative';
    const show = (b) => {
      const r = R.RESOURCES.find((x) => x.id === b.dataset.stop);
      const done = R.state.completedIds.includes(r.id);
      tip.textContent = `${r.title}${done ? ' · done' : ''}`;
      const rail = document.getElementById('rail').getBoundingClientRect(), s = b.getBoundingClientRect();
      tip.style.left = Math.min(Math.max(s.left + s.width / 2 - rail.left, 130), rail.width - 130) + 'px';
      tip.style.top = s.top - rail.top + 'px';
      tip.classList.remove('hidden');
    };
    box.addEventListener('pointerover', (e) => { const b = e.target.closest('.stop'); if (b) show(b); });
    box.addEventListener('pointerout', (e) => { if (e.target.closest('.stop')) tip.classList.add('hidden'); });
    box.addEventListener('focusin', (e) => { const b = e.target.closest('.stop'); if (b) show(b); });
    box.addEventListener('focusout', () => tip.classList.add('hidden'));
    box.addEventListener('click', (e) => { const b = e.target.closest('.stop'); if (b) { tip.classList.add('hidden'); R.focusCourse(b.dataset.stop); } });

    let before = new Set(R.state.completedIds);
    R.onRender = (state) => {
      const done = new Set(state.completedIds), saved = new Set(state.savedIds);
      box.querySelectorAll('.stop').forEach((b) => {
        const id = b.dataset.stop, d = done.has(id);
        b.classList.toggle('done', d);
        b.classList.toggle('saved', saved.has(id));
        if (d !== before.has(id)) { b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); }
        const r = R.RESOURCES.find((x) => x.id === id);
        b.setAttribute('aria-label', `${r.title}${d ? ', done' : ''}${saved.has(id) ? ', saved' : ''}`);
      });
      box.querySelectorAll('.rail-year').forEach((y) => {
        const ids = [...y.querySelectorAll('.stop')].map((b) => b.dataset.stop);
        y.querySelector('.rail-line i').style.setProperty('--p', ids.length ? ids.filter((id) => done.has(id)).length / ids.length : 0);
      });
      before = done;
    };
    R.onRender(R.state);
  }

  function message() {
    const name = (document.getElementById('fbName').value || '').trim() || 'B.Tech student';
    const branch = document.getElementById('fbBranch').value;
    const msg = (document.getElementById('fbMessage').value || '').trim();
    return { name, branch, msg, subject: `[Ananth B.Tech Hub Feedback] — ${branch}`, body: `Name: ${name}\nBranch: ${branch}\n\nMessage:\n${msg}` };
  }

  function status(html) {
    const s = document.getElementById('fbStatus');
    s.innerHTML = html;
    s.classList.remove('hidden');
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (err) {}
      ta.remove(); return ok;
    }
  }

  function initFeedback() {
    const form = document.getElementById('feedbackForm');
    if (!form) return;
    const area = document.getElementById('fbMessage');
    const need = () => { area.focus(); status('<strong>Write a message first.</strong> It can be feedback or a link to a free course.'); };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const m = message();
      if (!m.msg) return need();
      if (FORMSPREE_ENDPOINT) {
        const btn = form.querySelector('[type=submit]');
        btn.disabled = true; btn.textContent = 'Sending';
        try {
          const r = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ name: m.name, branch: m.branch, message: m.msg, _subject: m.subject }) });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          status('<strong>Feedback sent.</strong> Thank you. The Ananth E Tech team reads every message.');
        } catch (err) {
          status(`<strong>Feedback not sent.</strong> Your message is still in the box. Use “Copy formatted message” and email it to <a href="mailto:${EMAIL}">${EMAIL}</a>.`);
        }
        btn.disabled = false; btn.textContent = 'Send feedback';
        return;
      }
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
      status(`<strong>Your email app should open with the message filled in.</strong> If nothing opened, use “Copy formatted message” and paste it into an email to <a href="mailto:${EMAIL}">${EMAIL}</a>.`);
    });

    document.getElementById('fbCopyBtn').addEventListener('click', async () => {
      const m = message();
      if (!m.msg) return need();
      const ok = await copy(`To: ${EMAIL}\nSubject: ${m.subject}\n\n${m.body}`);
      status(ok ? `<strong>Message copied.</strong> Paste it into an email to <a href="mailto:${EMAIL}">${EMAIL}</a>.` : '<strong>Copy did not work in this browser.</strong> Select the message and copy it by hand.');
    });
  }

  document.addEventListener('DOMContentLoaded', () => { initRail(); initFeedback(); });
})();
