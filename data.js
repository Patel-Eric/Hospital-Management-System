/**
 * data.js
 * Shared constants and mutable global state.
 * All other modules read/write these variables.
 */

/* ── Priority metadata ─────────────────────────────────── */
const PRIORITY_COLORS = ['#A32D2D','#854F0B','#633806','#3B6D11','#185FA5'];
const PRIORITY_BGS    = ['#FCEBEB','#FAEEDA','#FFF3E0','#EAF3DE','#E6F1FB'];
const PRIORITY_LABELS = [
  'P1 — Critical',
  'P2 — Urgent',
  'P3 — Semi-urgent',
  'P4 — Non-urgent',
  'P5 — Routine',
];
const PRIORITY_CSS = ['p1','p2','p3','p4','p5'];

/* ── Sample data pools ─────────────────────────────────── */
const SAMPLE_NAMES = [
  'Aarav Shah','Priya Patel','Ravi Kumar','Sneha Joshi',
  'Amit Singh','Kavya Nair','Rohit Mehta','Ananya Iyer',
  'Vikram Rao','Pooja Sharma','Arjun Gupta','Meera Desai',
  'Siddharth Verma','Lakshmi Krishnan','Raj Malhotra',
];
const CONDITIONS = [
  'Cardiac Arrest','Stroke','Severe Trauma','High Fever',
  'Fracture','Abdominal Pain','Minor Wound','Routine Checkup',
];
/* Default priority for each condition (1 = most urgent) */
const CONDITION_PRIORITY = [1, 1, 2, 2, 3, 3, 4, 5];

/* ── Mutable state ─────────────────────────────────────── */
let heap          = [];   // min-heap array (Patient objects)
let treating      = [];   // patients currently being treated
let dischargedList= [];   // discharged patient records
let doctors       = [
  { id: 1, name: 'Dr. Sharma', specialty: 'Emergency',   busy: false, patient: null },
  { id: 2, name: 'Dr. Patel',  specialty: 'Surgery',     busy: false, patient: null },
  { id: 3, name: 'Dr. Iyer',   specialty: 'Cardiology',  busy: false, patient: null },
];

let pidCtr     = 1;   // auto-increment patient id
let logLines   = [];  // activity log entries
let heapLogLines = [];// heap-ops log entries

/* ── Logging helpers ───────────────────────────────────── */
function addLog(msg, cls = '') {
  logLines.unshift(`<span class="${cls}">${msg}</span>`);
  if (logLines.length > 40) logLines.pop();
  const el = document.getElementById('log');
  if (el) el.innerHTML = logLines.join('<br>');
}

function addHeapLog(msg) {
  heapLogLines.unshift(msg);
  if (heapLogLines.length > 30) heapLogLines.pop();
  const el = document.getElementById('heap-log');
  if (el) el.innerHTML = heapLogLines.join('<br>');
}
