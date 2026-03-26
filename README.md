# Hospital Management System — Priority Queue

An interactive Data Structures semester project built with
**vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools.

---

## Data structures used

| Structure | Location | Purpose |
|-----------|----------|---------|
| **Min-Heap** | `heap.js` | Core priority queue — P1 patients always at root |
| **Array** | `data.js` | Internal heap storage, treating list, discharge records |
| **Object (hash map)** | `doctors.js` | Doctor → patient assignment |
| **Queue (logical)** | `patients.js` | FIFO within the same priority level |

---

## Algorithms implemented

| Algorithm | Where | Complexity |
|-----------|-------|------------|
| Heapify-up (bubble-up) | `heap.js → heapifyUp()` | O(log n) |
| Heapify-down (sift-down) | `heap.js → heapifyDown()` | O(log n) |
| Extract-min | `heap.js → heapPop()` | O(log n) |
| Insert | `heap.js → heapPush()` | O(log n) |
| Heap tree render | `heap.js → drawHeap()` | O(n) |

---

## File structure

```
hospital_pq/
├── index.html    — markup, 5-tab layout
├── style.css     — full theme, dark mode, all components
├── data.js       — shared state & constants
├── heap.js       — min-heap DS + canvas tree renderer
├── patients.js   — admit, dequeue, discharge logic
├── doctors.js    — doctor roster management
├── render.js     — all UI rendering functions
└── main.js       — DOMContentLoaded bootstrap
```

---

## How to run

Open `index.html` in any modern browser — no install needed.

---

## Demo walkthrough (for presentation)

1. **Admit patient tab** — add patients with different priorities.
   Watch how P1 (Critical) is always served before P5 (Routine).

2. **Heap visualizer tab** — see the binary tree rearrange live after
   every insert (`heapify-up`) and every extract (`heapify-down`).
   The heap array below the tree shows the internal storage.

3. **Triage queue tab** — click **Treat next** to dequeue the
   highest-priority patient. The doctor gets assigned automatically.
   Click **Discharge** when treatment is done.

4. **Doctors tab** — add/remove doctors. Shows busy vs. available state.

5. **Discharged tab** — full history of all treated patients.

---

## Priority levels

| Level | Label | Example conditions |
|-------|-------|--------------------|
| P1 | Critical | Cardiac Arrest, Stroke |
| P2 | Urgent | Severe Trauma, High Fever |
| P3 | Semi-urgent | Fracture, Abdominal Pain |
| P4 | Non-urgent | Minor Wound |
| P5 | Routine | Checkup, Follow-up |
