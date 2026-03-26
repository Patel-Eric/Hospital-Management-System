/**
 * heap.js
 * Min-Heap implementation for the patient priority queue.
 *
 * The heap is stored in the global `heap` array (data.js).
 * Each element is a Patient object; comparison is on `priority`
 * (lower number = higher urgency, so P1 sits at the root).
 *
 * Operations:
 *   heapPush(patient)  — insert + heapify-up    O(log n)
 *   heapPop()          — extract-min + heapify-down  O(log n)
 *   heapPeek()         — read root without removing  O(1)
 */

/* ── Internal helpers ──────────────────────────────────── */
function parentIdx(i)      { return Math.floor((i - 1) / 2); }
function leftChildIdx(i)   { return 2 * i + 1; }
function rightChildIdx(i)  { return 2 * i + 2; }

function swap(arr, i, j) {
  const tmp = arr[i];
  arr[i]    = arr[j];
  arr[j]    = tmp;
}

/* ── Heapify-up (bubble-up) ────────────────────────────── */
function heapifyUp(i) {
  while (i > 0) {
    const p = parentIdx(i);
    if (heap[p].priority <= heap[i].priority) break;
    swap(heap, p, i);
    i = p;
  }
}

/* ── Heapify-down (sift-down) ──────────────────────────── */
function heapifyDown(i) {
  const n = heap.length;
  while (true) {
    let smallest = i;
    const l = leftChildIdx(i);
    const r = rightChildIdx(i);

    if (l < n && heap[l].priority < heap[smallest].priority) smallest = l;
    if (r < n && heap[r].priority < heap[smallest].priority) smallest = r;

    if (smallest === i) break;
    swap(heap, i, smallest);
    i = smallest;
  }
}

/* ── Public API ────────────────────────────────────────── */

/**
 * Insert a patient into the heap.
 * Appends to end, then heapifies up to restore the heap property.
 */
function heapPush(patient) {
  heap.push(patient);
  heapifyUp(heap.length - 1);
  addHeapLog(
    `INSERT &nbsp;${patient.name} (P${patient.priority}) ` +
    `→ heapify-up &nbsp;| size: ${heap.length}`
  );
}

/**
 * Remove and return the highest-priority patient (root).
 * Moves last element to root, then heapifies down.
 * Returns null if heap is empty.
 */
function heapPop() {
  if (heap.length === 0) return null;

  const top  = heap[0];
  const last = heap.pop();

  if (heap.length > 0) {
    heap[0] = last;
    heapifyDown(0);
  }

  addHeapLog(
    `EXTRACT-MIN → ${top.name} (P${top.priority}) removed ` +
    `| heapify-down &nbsp;| size: ${heap.length}`
  );
  return top;
}

/**
 * Peek at the root (next to be treated) without removing it.
 */
function heapPeek() {
  return heap.length > 0 ? heap[0] : null;
}

/**
 * Draw the heap as a binary tree on the <canvas id="heap-canvas">.
 * Nodes are coloured by priority; the root is drawn with a thicker border.
 */
function drawHeap() {
  const canvas = document.getElementById('heap-canvas');
  if (!canvas) return;

  const W = canvas.offsetWidth || 680;
  canvas.width  = W;
  canvas.height = 260;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, 260);

  const dark      = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const textColor = dark ? '#c2c0b6' : '#3d3d3a';
  const lineColor = dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.14)';

  /* Update heap array display */
  document.getElementById('heap-arr').textContent =
    heap.length
      ? heap.map(p => `${p.name.split(' ')[0]}(P${p.priority})`).join(', ')
      : '(empty)';

  if (heap.length === 0) {
    ctx.fillStyle    = textColor;
    ctx.font         = '13px ' + getComputedStyle(document.body).fontFamily;
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Heap is empty — admit patients to see the tree', W / 2, 130);
    return;
  }

  const NODE_R  = 24;
  const LEVEL_H = 72;
  const font    = getComputedStyle(document.body).fontFamily;

  /* Compute x position for node at index i */
  function nodeX(i) {
    const lvl       = Math.floor(Math.log2(i + 1));
    const posInLvl  = i - (Math.pow(2, lvl) - 1);
    const nodesInLvl= Math.pow(2, lvl);
    const spacing   = W / (nodesInLvl + 1);
    return spacing * (posInLvl + 1);
  }

  /* Compute y position for node at index i */
  function nodeY(i) {
    const lvl = Math.floor(Math.log2(i + 1));
    return 28 + lvl * LEVEL_H;
  }

  /* Draw edges first (behind nodes) */
  for (let i = 0; i < heap.length; i++) {
    const li = leftChildIdx(i);
    const ri = rightChildIdx(i);

    if (li < heap.length) {
      ctx.beginPath();
      ctx.moveTo(nodeX(i),  nodeY(i)  + NODE_R);
      ctx.lineTo(nodeX(li), nodeY(li) - NODE_R);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
    }
    if (ri < heap.length) {
      ctx.beginPath();
      ctx.moveTo(nodeX(i),  nodeY(i)  + NODE_R);
      ctx.lineTo(nodeX(ri), nodeY(ri) - NODE_R);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
    }
  }

  /* Draw nodes */
  for (let i = 0; i < heap.length; i++) {
    const p  = heap[i];
    const c  = p.priority - 1;
    const x  = nodeX(i);
    const y  = nodeY(i);

    /* Circle fill */
    ctx.beginPath();
    ctx.arc(x, y, NODE_R, 0, Math.PI * 2);
    ctx.fillStyle   = PRIORITY_BGS[c];
    ctx.fill();
    ctx.strokeStyle = PRIORITY_COLORS[c];
    ctx.lineWidth   = i === 0 ? 2.5 : 1.5;
    ctx.stroke();

    /* Name (first 6 chars) */
    ctx.fillStyle    = PRIORITY_COLORS[c];
    ctx.font         = '500 11px ' + font;
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.name.split(' ')[0].slice(0, 6), x, y - 6);

    /* Priority label */
    ctx.font = '10px ' + font;
    ctx.fillText('P' + p.priority, x, y + 7);
  }
}

window.addEventListener('resize', () => {
  const heapTab = document.getElementById('tab-heap');
  if (heapTab && heapTab.classList.contains('active')) drawHeap();
});
