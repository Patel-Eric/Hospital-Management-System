/**
 * doctors.js
 * Doctor roster management — add, remove, render.
 */

const DOCTOR_NAMES       = ['Dr. Gupta','Dr. Nair','Dr. Mehta','Dr. Rao','Dr. Khan','Dr. Joshi'];
const DOCTOR_SPECIALTIES = ['General','Cardiology','Neurology','Orthopedics','Pediatrics','Surgery'];

/**
 * Add a new doctor to the roster (max 6).
 */
function addDoctor() {
  if (doctors.length >= 6) {
    addLog('Maximum 6 doctors in roster', 'warn');
    return;
  }
  const idx = doctors.length % DOCTOR_NAMES.length;
  const doc = {
    id:        Date.now(),
    name:      DOCTOR_NAMES[idx],
    specialty: DOCTOR_SPECIALTIES[idx],
    busy:      false,
    patient:   null,
  };
  doctors.push(doc);
  addLog(`${doc.name} (${doc.specialty}) joined the team`, 'ok');
  updateStats();
  renderDoctors();
}

/**
 * Remove the first free doctor from the roster.
 */
function removeDoctor() {
  const freeIdx = doctors.findIndex(d => !d.busy);
  if (freeIdx < 0) {
    addLog('All doctors are currently busy', 'warn');
    return;
  }
  const removed = doctors.splice(freeIdx, 1)[0];
  addLog(`${removed.name} has left the team`, 'warn');
  updateStats();
  renderDoctors();
}

/**
 * Render the doctor list into #doctor-list.
 */
function renderDoctors() {
  const el = document.getElementById('doctor-list');
  if (!el) return;

  if (doctors.length === 0) {
    el.innerHTML = '<p class="empty">No doctors on roster.</p>';
    return;
  }

  el.innerHTML = doctors.map(d => {
    const initials = d.name.replace('Dr. ', '')[0];
    const statusCls = d.busy ? 'busy' : 'free';
    const statusTxt = d.busy
      ? `Treating: ${d.patient.name}`
      : 'Available';
    const dischargeBtn = d.busy
      ? `<button class="btn green small" onclick="discharge(${d.patient.id})">Discharge</button>`
      : '';

    return `
      <div class="doc-row">
        <div class="pat-avatar"
             style="background:var(--blue-bg);color:var(--blue-txt);
                    width:34px;height:34px;border-radius:50%;
                    display:flex;align-items:center;justify-content:center;
                    font-size:13px;font-weight:500;flex-shrink:0">
          ${initials}
        </div>
        <span class="doc-name">${d.name}</span>
        <span class="doc-spec">${d.specialty}</span>
        <span class="doc-status ${statusCls}">${statusTxt}</span>
        ${dischargeBtn}
      </div>`;
  }).join('');
}
