/**
 * patients.js
 * Patient creation, admission (enqueue), and queue management.
 */

/**
 * Factory — create a patient object.
 */
function makePatient(name, age, gender, condition, priority) {
  return {
    id:        pidCtr++,
    name,
    age,
    gender,
    condition,
    priority,              // 1 (critical) … 5 (routine)
    admittedAt: new Date().toLocaleTimeString(),
  };
}

/**
 * Build a random patient using the sample data pools.
 */
function randomPatient() {
  const ci = Math.floor(Math.random() * CONDITIONS.length);
  return makePatient(
    SAMPLE_NAMES[Math.floor(Math.random() * SAMPLE_NAMES.length)],
    Math.floor(Math.random() * 65) + 5,
    Math.random() > 0.5 ? 'M' : 'F',
    CONDITIONS[ci],
    CONDITION_PRIORITY[ci]
  );
}

/**
 * Read the admission form, create a patient, push onto heap.
 */
function admitPatient() {
  const name   = document.getElementById('p-name').value.trim() || 'Patient ' + pidCtr;
  const age    = parseInt(document.getElementById('p-age').value)  || 30;
  const gender = document.getElementById('p-gender').value;
  const cond   = document.getElementById('p-cond').value;
  const pri    = parseInt(document.getElementById('p-pri').value);

  const p = makePatient(name, age, gender, cond, pri);
  heapPush(p);
  addLog(`Admitted ${p.name} — ${PRIORITY_LABELS[pri - 1]}`, 'ok');
  updateStats();
  renderQueue();
  drawHeap();
}

/**
 * Admit a randomly generated patient.
 */
function admitRandom() {
  const p = randomPatient();
  heapPush(p);
  addLog(`Admitted ${p.name} — ${PRIORITY_LABELS[p.priority - 1]}`, 'ok');
  updateStats();
  renderQueue();
  drawHeap();
}

/**
 * Dequeue the highest-priority patient and assign to a free doctor.
 */
function treatNext() {
  const freeDoc = doctors.find(d => !d.busy);
  if (!freeDoc) {
    addLog('No free doctors available — add a doctor first', 'warn');
    return;
  }
  const p = heapPop();
  if (!p) {
    addLog('Queue is empty — admit a patient first', 'warn');
    return;
  }

  freeDoc.busy    = true;
  freeDoc.patient = p;
  treating.push({ ...p, doctor: freeDoc.name, treatedAt: new Date().toLocaleTimeString() });

  addLog(
    `${freeDoc.name} is now treating ${p.name} (${PRIORITY_LABELS[p.priority - 1]})`,
    'info'
  );

  updateStats();
  renderQueue();
  renderDoctors();
  drawHeap();
}

/**
 * Discharge a patient from the treating list by patient id.
 */
function discharge(patId) {
  const idx = treating.findIndex(p => p.id === patId);
  if (idx < 0) return;

  const p = treating.splice(idx, 1)[0];

  /* Free the doctor who was treating this patient */
  const doc = doctors.find(d => d.patient && d.patient.id === patId);
  if (doc) { doc.busy = false; doc.patient = null; }

  dischargedList.unshift({ ...p, dischargedAt: new Date().toLocaleTimeString() });
  addLog(`Discharged ${p.name} — treated by ${p.doctor}`, 'ok');

  updateStats();
  renderQueue();
  renderDoctors();
  renderDischarged();
}

/**
 * Remove all patients from the waiting queue.
 */
function clearQueue() {
  heap = [];
  addLog('Waiting queue cleared', 'warn');
  renderQueue();
  drawHeap();
  updateStats();
}
