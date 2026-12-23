/* Ananth B.Tech Hub — 1-Click JSON Progress Backup & Restore (Zero-Login Safety).
   Covers every persistent localStorage key across Roadmap, Interview Prep, GATE Prep, Basic Labs, and Theme. */
(function () {
  const APP_ID = 'ananth-btech-hub';
  const SCHEMA_VERSION = 1;
  const MAX_BYTES = 2 * 1024 * 1024; // 2 MB hard cap
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

  const isPlainObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const isStrArr = (v) => Array.isArray(v) && v.every((x) => typeof x === 'string' && x.length <= 120);

  // Explicit allowlist of every real repository localStorage key + strict validator
  const KEY_VALIDATORS = {
    ananth_tech_builder_roadmap_v2: (v) =>
      isPlainObj(v) &&
      (!('completedIds' in v) || isStrArr(v.completedIds)) &&
      (!('savedIds' in v) || isStrArr(v.savedIds)),
    ananth_placement_v2: (v) => isStrArr(v),
    ananth_placement_track_v1: (v) => v === 'software' || v === 'ece',
    ananth_gate_checks_v2: (v) => isStrArr(v),
    ananth_gate_branch_v1: (v) => ['ece', 'cse', 'me', 'ee'].includes(v),
    ananth_lab_notes_v2: (v) =>
      isPlainObj(v) &&
      ['logic', 'bitwise', 'hardware'].every((k) => !(k in v) || (typeof v[k] === 'string' && v[k].length <= 50000)),
    ananth_lab_state_v1: (v) => v === null || isPlainObj(v),
    ananth_btech_theme_v4: (v) => v === 'light' || v === 'dark',
  };

  const ALLOWED_KEYS = Object.keys(KEY_VALIDATORS);

  function hasForbiddenKeyDeep(val, depth) {
    if (depth > 8 || val === null || typeof val !== 'object') return false;
    if (Array.isArray(val)) return val.some((item) => hasForbiddenKeyDeep(item, depth + 1));
    const keys = Object.keys(val);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (FORBIDDEN_KEYS.has(k)) return true;
      if (hasForbiddenKeyDeep(val[k], depth + 1)) return true;
    }
    return false;
  }

  function containsForbiddenJsonKey(rawText) {
    return /"(__proto__|constructor|prototype)"\s*:/.test(rawText);
  }

  function collectBackupData() {
    const data = Object.create(null);
    ALLOWED_KEYS.forEach((key) => {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) return;
        const parsed = JSON.parse(raw);
        if (KEY_VALIDATORS[key](parsed)) {
          data[key] = parsed;
        }
      } catch (e) {}
    });
    return data;
  }

  function buildPayload() {
    return {
      app: APP_ID,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data: collectBackupData(),
    };
  }

  function validateBackupText(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'The selected file is empty.' };
    }
    if (containsForbiddenJsonKey(rawText)) {
      return { ok: false, error: 'Backup rejected: unsafe property names detected.' };
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      return { ok: false, error: 'Invalid JSON file. Existing progress was not changed.' };
    }
    if (!isPlainObj(parsed) || hasForbiddenKeyDeep(parsed, 0)) {
      return { ok: false, error: 'Invalid backup structure. Existing progress was not changed.' };
    }
    if (parsed.app !== APP_ID) {
      return { ok: false, error: 'This file is not an Ananth B.Tech Hub backup.' };
    }
    if (typeof parsed.schemaVersion !== 'number' || parsed.schemaVersion !== SCHEMA_VERSION) {
      return { ok: false, error: 'Unsupported backup schema version.' };
    }
    if (!isPlainObj(parsed.data)) {
      return { ok: false, error: 'Backup is missing its data section.' };
    }

    const keys = Object.keys(parsed.data);
    if (!keys.length) {
      return { ok: false, error: 'Backup file contains no saved progress.' };
    }

    const cleanData = Object.create(null);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!Object.prototype.hasOwnProperty.call(KEY_VALIDATORS, k)) {
        return { ok: false, error: `Backup rejected: unrecognized key "${k}".` };
      }
      const val = parsed.data[k];
      if (!KEY_VALIDATORS[k](val)) {
        return { ok: false, error: `Backup rejected: invalid value for "${k}".` };
      }
      cleanData[k] = val;
    }

    return {
      ok: true,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      data: cleanData,
      keys,
    };
  }

  function summarizeBackup(validated) {
    const d = validated.data;
    const parts = [];
    if (d.ananth_tech_builder_roadmap_v2) {
      const done = (d.ananth_tech_builder_roadmap_v2.completedIds || []).length;
      const saved = (d.ananth_tech_builder_roadmap_v2.savedIds || []).length;
      parts.push(`${done} roadmap course${done === 1 ? '' : 's'} done` + (saved ? `, ${saved} saved` : ''));
    }
    if (d.ananth_placement_v2) {
      const n = d.ananth_placement_v2.length;
      parts.push(`${n} interview topic${n === 1 ? '' : 's'}`);
    }
    if (d.ananth_gate_checks_v2) {
      const n = d.ananth_gate_checks_v2.length;
      parts.push(`${n} GATE tick${n === 1 ? '' : 's'}`);
    }
    if (d.ananth_lab_notes_v2) {
      const n = ['logic', 'bitwise', 'hardware'].filter((k) => (d.ananth_lab_notes_v2[k] || '').trim()).length;
      if (n) parts.push(`${n} lab note${n === 1 ? '' : 's'}`);
    }
    if (d.ananth_btech_theme_v4) {
      parts.push(`${d.ananth_btech_theme_v4} theme`);
    }
    const dateLabel = validated.exportedAt ? validated.exportedAt.slice(0, 10) : 'backup file';
    const detail = parts.length ? parts.join(' · ') : `${validated.keys.length} saved setting(s)`;
    return `Restore from ${dateLabel}: ${detail}?`;
  }

  function applyBackupAtomic(cleanData, keys) {
    const entries = keys.map((k) => [k, JSON.stringify(cleanData[k])]);
    entries.forEach(([k, v]) => localStorage.setItem(k, v));

    if (cleanData.ananth_btech_theme_v4 && window.AnanthApp && typeof window.AnanthApp.setTheme === 'function') {
      window.AnanthApp.setTheme(cleanData.ananth_btech_theme_v4);
    }
    if (window.AnanthRoadmap && typeof window.AnanthRoadmap.syncFromStorage === 'function') {
      window.AnanthRoadmap.syncFromStorage();
    }
  }

  function initBackupControls() {
    const exportBtn = document.getElementById('exportProgressBtn');
    const importBtn = document.getElementById('importProgressBtn');
    const fileInput = document.getElementById('importProgressInput');
    const statusBar = document.getElementById('backupStatusBar');
    if (!exportBtn || !importBtn || !fileInput || !statusBar) return;

    let pendingRestore = null;

    function showNotice(text, withConfirm) {
      statusBar.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = text;
      statusBar.appendChild(span);

      const actions = document.createElement('div');
      actions.className = 'filter-row';

      if (withConfirm) {
        const yesBtn = document.createElement('button');
        yesBtn.id = 'confirmImportYes';
        yesBtn.type = 'button';
        yesBtn.className = 'btn-primary btn-sm';
        yesBtn.textContent = 'Restore backup';
        yesBtn.addEventListener('click', () => {
          if (!pendingRestore) return;
          applyBackupAtomic(pendingRestore.data, pendingRestore.keys);
          pendingRestore = null;
          statusBar.classList.add('hidden');
          if (window.AnanthApp && window.AnanthApp.toast) {
            window.AnanthApp.toast('Progress backup restored');
          }
        });
        const noBtn = document.createElement('button');
        noBtn.id = 'confirmImportNo';
        noBtn.type = 'button';
        noBtn.className = 'btn-outline btn-sm';
        noBtn.textContent = 'Cancel';
        noBtn.addEventListener('click', () => {
          pendingRestore = null;
          statusBar.classList.add('hidden');
        });
        actions.appendChild(yesBtn);
        actions.appendChild(noBtn);
      } else {
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'btn-outline btn-sm';
        closeBtn.textContent = 'Dismiss';
        closeBtn.addEventListener('click', () => statusBar.classList.add('hidden'));
        actions.appendChild(closeBtn);
      }

      statusBar.appendChild(actions);
      statusBar.classList.remove('hidden');
    }

    exportBtn.addEventListener('click', () => {
      const payload = buildPayload();
      const dateStr = new Date().toISOString().slice(0, 10);
      const filename = `ananth-btech-hub-backup-${dateStr}.json`;
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const keyCount = Object.keys(payload.data).length;
      showNotice(`Backup downloaded (${filename} · ${keyCount} section${keyCount === 1 ? '' : 's'}).`, false);
      if (window.AnanthApp && window.AnanthApp.toast) {
        window.AnanthApp.toast('Progress backup downloaded');
      }
    });

    importBtn.addEventListener('click', () => {
      fileInput.value = '';
      fileInput.click();
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (file.size > MAX_BYTES) {
        pendingRestore = null;
        showNotice('Backup rejected: file exceeds the 2 MB limit. Existing progress was not changed.', false);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const res = validateBackupText(String(reader.result || ''));
        if (!res.ok) {
          pendingRestore = null;
          showNotice(res.error, false);
          return;
        }
        pendingRestore = res;
        showNotice(summarizeBackup(res), true);
      };
      reader.onerror = () => {
        pendingRestore = null;
        showNotice('Could not read the selected file. Existing progress was not changed.', false);
      };
      reader.readAsText(file);
    });

    // Expose pure helpers for automated verification
    window.AnanthBackup = {
      ALLOWED_KEYS: ALLOWED_KEYS.slice(),
      buildPayload,
      validateBackupText,
      applyBackupAtomic,
    };
  }

  document.addEventListener('DOMContentLoaded', initBackupControls);
})();
