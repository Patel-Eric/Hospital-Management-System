/**
 * render.js
 * UI rendering — patient cards, queue list, discharged records, stats.
 */

/* ── Shared patient card builder ───────────────────────── */
function buildPatCard(p, extra = '') {
  const c       = p.priority - 1;
  const initials = p.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return `
    <div class="pat-row"
         style="background:${PRIORITY_BGS[c]}22;
                border-color:${PRIORITY_BGS[c]}">
      <div class="pat-avatar"
           style="background:${PRIORITY_BGS[c]};
                  color:${PRIORITY_COLORS[c]}">
        ${initials}
      </div>
      <div class="pat-info">
        <div class="pat-name">${p.name}</div>
        <div class="pat-detail">
          ${p.age}y ${p.gender} &nbsp;·&nbsp; ${p.condition}
          &nbsp;·&nbsp; admitted ${p.admittedAt}
        </div>
      </div>
      <span class="badge ${PRIORITY_CSS[c]}">${PRIORITY_LABELS[c]}</span>
      ${extra}
    </div>`;
}

/* ── Update header stat counters ───────────────────────── */
function updateStats() {
  document.getElementById('s-waiting').textContent    = heap.length;
  document.getElementById('s-treating').textContent   = treating.length;
  document.getElementById('s-discharged').textContent = dischargedList.length;
  document.getElementById('s-doctors').textContent    = doctors.length;
}

/* ── Triage queue panel ─────────────────────────────────── */
function renderQueue() {
  const queueEl    = document.getElementById('queue-list');
  const treatingEl = document.getElementById('treating-list');
  if (!queueEl || !treatingEl) return;

  /* Sort a shallow copy by priority for display (heap itself stays valid) */
  const sorted = [...heap].sort((a, b) => a.priority - b.priority);

  queueEl.innerHTML = sorted.length
    ? sorted.map((p, i) =>
        buildPatCard(p, `<span style="font-size:11px;color:var(--text2)">#${i + 1}</span>`)
      ).join('')
    : '<p class="empty">No patients waiting.</p>';

  treatingEl.innerHTML = treating.length
    ? treating.map(p =>
        buildPatCard(
          p,
          `<button class="btn green small" onclick="discharge(${p.id})">
             Discharge
           </button>`
        )
      ).join('')
    : '<p class="empty">No patients in treatment.</p>';
}

/* ── Discharged records panel ───────────────────────────── */
function renderDischarged() {
  const el = document.getElementById('discharged-list');
  if (!el) return;

  if (dischargedList.length === 0) {
    el.innerHTML = '<p class="empty">No discharged patients yet.</p>';
    return;
  }

  el.innerHTML = dischargedList.map(p => {
    const initials = p.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `
      <div class="dis-row">
        <div class="pat-avatar"
             style="background:var(--blue-bg);color:var(--blue-txt);
                    width:34px;height:34px;border-radius:50%;
                    display:flex;align-items:center;justify-content:center;
                    font-size:11px;font-weight:500;flex-shrink:0">
          ${initials}
        </div>
        <span style="font-weight:500;flex:1">${p.name}</span>
        <span class="badge ${PRIORITY_CSS[p.priority - 1]}">${PRIORITY_LABELS[p.priority - 1]}</span>
        <span style="font-size:12px;color:var(--text2)">${p.condition}</span>
        <span style="font-size:12px;color:var(--text2)">Dr: ${p.doctor}</span>
        <span class="dis-time">out ${p.dischargedAt}</span>
      </div>`;
  }).join('');
}

/* ── Tab switching ──────────────────────────────────────── */
function showTab(name) {
  const allPanels = ['admit','queue','heap','doctors','discharged'];

  allPanels.forEach(id => {
    const panel = document.getElementById('tab-' + id);
    if (panel) panel.classList.toggle('active', id === name);
  });

  document.querySelectorAll('.tab').forEach((el, i) => {
    el.classList.toggle('active', allPanels[i] === name);
  });

  /* Lazy-render on tab open */
  if (name === 'heap')       drawHeap();
  if (name === 'queue')      renderQueue();
  if (name === 'doctors')    renderDoctors();
  if (name === 'discharged') renderDischarged();
}
