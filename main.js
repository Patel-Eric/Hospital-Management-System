/**
 * main.js
 * Bootstrap — seed initial patients and initialise all UI panels.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* Seed 5 patients so the UI is non-empty on first load */
  const seed = [
    makePatient('Arjun Patel',   45, 'M', 'Cardiac Arrest',  1),
    makePatient('Priya Nair',    32, 'F', 'High Fever',       2),
    makePatient('Ravi Kumar',    28, 'M', 'Fracture',         3),
    makePatient('Sneha Iyer',    60, 'F', 'Abdominal Pain',   3),
    makePatient('Amit Shah',     19, 'M', 'Minor Wound',      4),
  ];
  seed.forEach(p => heapPush(p));

  addLog('System initialised — 5 patients pre-loaded', 'info');

  updateStats();
  renderQueue();
  renderDoctors();
});
