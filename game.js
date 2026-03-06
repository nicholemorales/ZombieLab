/* Zombie Lab Escape Room - Vanilla JS, offline-friendly */
const state = {
  data: null,
  roomIndex: 0,
  started: false,
  endAt: null,
  hintsUsed: 0,
  // responses: { [qid]: { correctBest: boolean, lastCorrect: boolean, attempts: number, usedHint: boolean } }
  responses: {},
};


// Embedded question bank so the game works when opened via file:// (double-click)
const EMBEDDED_DATA = {
  "config": {
    "title": "Zombie Lab Escape: Comic Survival Edition",
    "time_limit_minutes": 30,
    "max_hints": 5,
    "pass_threshold": 0.8,
    "rooms": [
      {
        "id": 1,
        "name": "Issue #1: Sector 1",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 2,
        "name": "Issue #2: Sector 2",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 3,
        "name": "Issue #3: Sector 3",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 4,
        "name": "Issue #4: Sector 4",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 5,
        "name": "Issue #5: Sector 5",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 6,
        "name": "Issue #6: Sector 6",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 7,
        "name": "Issue #7: Sector 7",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 8,
        "name": "Issue #8: Sector 8",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 9,
        "name": "Issue #9: Sector 9",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 10,
        "name": "Issue #10: Sector 10",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 11,
        "name": "Issue #11: Sector 11",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 12,
        "name": "Issue #12: Sector 12",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 13,
        "name": "Issue #13: Sector 13",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 14,
        "name": "Issue #14: Sector 14",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 15,
        "name": "Issue #15: Sector 15",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 16,
        "name": "Issue #16: Sector 16",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 17,
        "name": "Issue #17: Sector 17",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 18,
        "name": "Issue #18: Sector 18",
        "goal": "Solve the console lock to push back the infected."
      },
      {
        "id": 19,
        "name": "FINAL BOSS: Cure Vault",
        "goal": "Defeat the last mutation.",
        "hidden": true
      }
    ],
    "schemes": [
      {
        "name": "blood_moon",
        "label": "Blood Moon",
        "accent": "#ff6278",
        "bg": "assets/halftone_red.svg"
      },
      {
        "name": "toxic_green",
        "label": "Toxic Green",
        "accent": "#6bffaa",
        "bg": "assets/halftone_green.svg"
      },
      {
        "name": "neon_ice",
        "label": "Neon Ice",
        "accent": "#78a4ff",
        "bg": "assets/halftone_blue.svg"
      },
      {
        "name": "warning_yellow",
        "label": "Warning Yellow",
        "accent": "#ffd24a",
        "bg": "assets/halftone_yellow.svg"
      },
      {
        "name": "violet_fog",
        "label": "Violet Fog",
        "accent": "#b48cff",
        "bg": "assets/halftone_violet.svg"
      },
      {
        "name": "graveyard",
        "label": "Graveyard",
        "accent": "#cbd5e1",
        "bg": "assets/halftone_gray.svg"
      },
      {
        "name": "splatter",
        "label": "Ink Splatter",
        "accent": "#e9eefc",
        "bg": "assets/ink_splatter.svg"
      },
      {
        "name": "pulse",
        "label": "Pulse",
        "accent": "#ff9f4a",
        "bg": "assets/halftone_orange.svg"
      }
    ],
    "bonus_room_id": 19,
    "max_attempts_per_question": 3,
    "penalty_per_question": 0.02,
    "bonus_per_minigame": 0.02,
    "max_minigame_bonus": 0.06,
    "max_hints_total": 5
  },
  "questions": [
    {
      "id": "R1-Q1",
      "room": 1,
      "type": "mcq",
      "prompt": "Which best describes a prokaryotic cell?",
      "choices": [
        "Has a nucleus and many membrane-bound organelles",
        "Simple cell with no nucleus and no membrane-bound organelles",
        "Only found in plants",
        "Always multicellular"
      ],
      "answer": "Simple cell with no nucleus and no membrane-bound organelles",
      "explain": "Prokaryotes lack a nucleus and membrane-bound organelles.",
      "hint": "Use your notes’ definition: this cell type is described as simpler/smaller, and its DNA isn’t inside a nucleus.",
      "hints": [
        "Use your notes’ definition: this cell type is described as simpler/smaller, and its DNA isn’t inside a nucleus.",
        "Pick the choice that explicitly says **no nucleus** (and no membrane‑bound organelles)."
      ]
    },
    {
      "id": "R1-Q2",
      "room": 2,
      "type": "mcq",
      "prompt": "Which best describes a eukaryotic cell?",
      "choices": [
        "Complex cell with a nucleus and membrane-bound organelles",
        "No DNA",
        "Only bacteria",
        "Always smaller than prokaryotes"
      ],
      "answer": "Complex cell with a nucleus and membrane-bound organelles",
      "explain": "Eukaryotes have a nucleus and membrane-bound organelles.",
      "hint": "Use the notes’ definition: this cell type is more complex/larger and includes internal parts (organelles) with specific jobs.",
      "hints": [
        "Use the notes’ definition: this cell type is more complex/larger and includes internal parts (organelles) with specific jobs.",
        "Pick the choice that explicitly says **has a nucleus** and **membrane‑bound organelles**."
      ]
    },
    {
      "id": "R1-Q3",
      "room": 3,
      "type": "mcq",
      "prompt": "Where is DNA located in a prokaryotic cell?",
      "choices": [
        "Inside a nucleus",
        "In chloroplasts",
        "Floating freely in the cell (cytoplasm)",
        "Inside mitochondria"
      ],
      "answer": "Floating freely in the cell (cytoplasm)",
      "explain": "Prokaryotes do not have a nucleus, so DNA is not enclosed.",
      "hint": "Your notes call this the cell’s **control center**—it holds the genetic material in complex cells.",
      "hints": [
        "Your notes call this the cell’s **control center**—it holds the genetic material in complex cells.",
        "Pick the option that directly says it **stores DNA** / is the **control center**."
      ]
    },
    {
      "id": "R1-Q4",
      "room": 4,
      "type": "mcq",
      "prompt": "Which organisms are prokaryotes?",
      "choices": [
        "Animals and plants",
        "Bacteria and archaea",
        "Fungi and protists",
        "Only protists"
      ],
      "answer": "Bacteria and archaea",
      "explain": "Bacteria and archaea are the two main prokaryote groups.",
      "hint": "In your notes, these are the ‘small parts’ inside a cell that do different jobs (think of the examples listed).",
      "hints": [
        "In your notes, these are the ‘small parts’ inside a cell that do different jobs (think of the examples listed).",
        "Pick the definition that says **small structures that perform specific functions** in the cell."
      ]
    },
    {
      "id": "R1-Q5",
      "room": 5,
      "type": "mcq",
      "prompt": "What is the main job of the cell membrane?",
      "explain": "The cell membrane regulates movement in/out of the cell.",
      "hint": "Your notes say this part **controls what enters and leaves**—a protective boundary like ‘skin/orange peel.’",
      "hints": [
        "Your notes say this part **controls what enters and leaves**—a protective boundary like ‘skin/orange peel.’",
        "Pick the choice that directly says it **regulates what enters/leaves** the cell (the gatekeeper boundary)."
      ],
      "choices": [
        "Make DNA",
        "Control what enters and leaves the cell",
        "Give the cell a nucleus",
        "Make chlorophyll"
      ],
      "answer": "Control what enters and leaves the cell"
    },
    {
      "id": "R2-Q1",
      "room": 6,
      "type": "mcq",
      "prompt": "Typical size range of prokaryotes is about…",
      "choices": [
        "0.1–0.5 micrometers",
        "10–100 micrometers",
        "1–10 centimeters",
        "0.1–0.5 meters"
      ],
      "answer": "0.1–0.5 micrometers",
      "explain": "Prokaryotes are very small (around 0.1–0.5 µm).",
      "hint": "Check the notes: the ‘simple’ cell type does **not** have the structure that houses DNA.",
      "hints": [
        "Check the notes: the ‘simple’ cell type does **not** have the structure that houses DNA.",
        "Answer from the exact sentence: **prokaryotes do not have a nucleus**."
      ]
    },
    {
      "id": "R2-Q2",
      "room": 7,
      "type": "mcq",
      "prompt": "Typical size range of eukaryotes is about…",
      "choices": [
        "0.1–0.5 micrometers",
        "10–100 micrometers",
        "0.01–0.05 micrometers",
        "1000–5000 micrometers"
      ],
      "answer": "10–100 micrometers",
      "explain": "Eukaryotic cells are larger (about 10–100 µm).",
      "hint": "Use the size ranges in the notes: one type is usually larger (10–100 µm) and more complex than the other (0.1–0.5 µm).",
      "hints": [
        "Use the size ranges in the notes: one type is usually larger (10–100 µm) and more complex than the other (0.1–0.5 µm).",
        "Choose True if it matches: **eukaryotes are generally bigger/more complex**."
      ]
    },
    {
      "id": "R2-Q3",
      "room": 8,
      "type": "match",
      "prompt": "Match each group to its cell type.",
      "pairs": [
        [
          "Animals",
          "Eukaryote"
        ],
        [
          "Plants",
          "Eukaryote"
        ],
        [
          "Fungi",
          "Eukaryote"
        ],
        [
          "Protists",
          "Eukaryote"
        ],
        [
          "Bacteria",
          "Prokaryote"
        ],
        [
          "Archaea",
          "Prokaryote"
        ]
      ],
      "hint": "Match by keywords: ‘control center’ → nucleus; ‘controls what enters/leaves’ → membrane; ‘simple/no nucleus’ → prokaryote; ‘complex/organelles’ → eukaryote.",
      "explain": "Animals/plants/fungi/protists are eukaryotic; bacteria and archaea are prokaryotic.",
      "hints": [
        "Match by keywords: ‘control center’ → nucleus; ‘controls what enters/leaves’ → membrane; ‘simple/no nucleus’ → prokaryote; ‘complex/organelles’ → eukaryote.",
        "Finish with the exact phrases: nucleus = **control center (DNA)**; membrane = **controls enters/leaves**; prokaryote = **simple/no nucleus**; eukaryote = **complex/has nucleus + organelles**."
      ]
    },
    {
      "id": "R2-Q4",
      "room": 9,
      "type": "mcq",
      "prompt": "Archaea are…",
      "choices": [
        "Eukaryotes with chloroplasts",
        "Prokaryotes similar to bacteria; some live in extreme environments",
        "Only found in human blood",
        "Always multicellular"
      ],
      "answer": "Prokaryotes similar to bacteria; some live in extreme environments",
      "explain": "Archaea are prokaryotes and can be extremophiles (hot, salty, etc.).",
      "hint": "Think: extreme environments.",
      "hints": [
        "Think: extreme environments.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R2-Q5",
      "room": 10,
      "type": "short",
      "prompt": "Convert 1 micrometer into meters (write it using powers of ten).",
      "answer_regex": "1\s*(x|×)\s*10\s*\-?6|10\^\-6|1e\-6",
      "answer_example": "1 × 10⁻⁶ meters",
      "explain": "1 µm equals 1 × 10⁻⁶ meters (0.000001 m).",
      "hint": "Micro = one-millionth.",
      "hints": [
        "Micro = one-millionth.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q1",
      "room": 11,
      "type": "mcq",
      "prompt": "Both prokaryotic and eukaryotic cells have…",
      "choices": [
        "A nucleus",
        "Ribosomes and a cell membrane",
        "Chloroplasts",
        "Only a cell wall"
      ],
      "answer": "Ribosomes and a cell membrane",
      "explain": "Both have cell membrane, cytoplasm, and ribosomes.",
      "hint": "Think of the parts ALL cells share.",
      "hints": [
        "Think of the parts ALL cells share.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q2",
      "room": 12,
      "type": "mcq",
      "prompt": "Which organelle produces energy (ATP) for the cell?",
      "choices": [
        "Nucleus",
        "Cell membrane",
        "Mitochondria",
        "Cytoplasm"
      ],
      "answer": "Mitochondria",
      "explain": "Mitochondria are known as the 'powerhouse of the cell' because they produce ATP (energy).",
      "hint": "Think about the organelle that makes energy.",
      "hints": [
        "Think: Which organelle is nicknamed the 'powerhouse of the cell'?",
        "Choose the structure that produces ATP (cell energy)."
      ]
    },
    {
      "id": "R3-Q3",
      "room": 13,
      "type": "mcq",
      "prompt": "Which structure gives many prokaryotic cells extra support?",
      "choices": [
        "Cell wall",
        "Mitochondria",
        "Nucleolus",
        "Chloroplast"
      ],
      "answer": "Cell wall",
      "explain": "Many prokaryotes have a cell wall for shape/support.",
      "hint": "Extra layer outside the membrane.",
      "hints": [
        "Extra layer outside the membrane.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q4",
      "room": 14,
      "type": "mcq",
      "prompt": "What do mitochondria do?",
      "choices": [
        "Make proteins",
        "Make energy for the cell",
        "Store DNA in plants",
        "Help bacteria swim"
      ],
      "answer": "Make energy for the cell",
      "explain": "Mitochondria are involved in energy production.",
      "hint": "Think: 'powerhouse'.",
      "hints": [
        "Think: 'powerhouse'.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q5",
      "room": 15,
      "type": "mcq",
      "prompt": "Chloroplasts are found in…",
      "choices": [
        "Animal cells",
        "Plant cells",
        "All bacteria",
        "All cells"
      ],
      "answer": "Plant cells",
      "explain": "Chloroplasts help plants make food via photosynthesis.",
      "hint": "Photosynthesis = plants.",
      "hints": [
        "Photosynthesis = plants.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q6",
      "room": 16,
      "type": "short",
      "prompt": "Name TWO things prokaryotic and eukaryotic cells have in common.",
      "answer_regex": "(cell\s*membrane|membrane).*(cytoplasm|cytoplasma|cytosol|ribosome|ribosomes)|(cytoplasm|cytoplasma|cytosol).*(cell\s*membrane|membrane|ribosome|ribosomes)|(ribosome|ribosomes).*(cell\s*membrane|membrane|cytoplasm|cytoplasma|cytosol)",
      "answer_example": "They both have a cell membrane and ribosomes (and cytoplasm).",
      "explain": "Both types share a cell membrane, cytoplasm, and ribosomes.",
      "hint": "Use 2 of these: cell membrane, cytoplasm, ribosomes.",
      "hints": [
        "Use 2 of these: cell membrane, cytoplasm, ribosomes.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q7",
      "room": 17,
      "type": "short",
      "prompt": "Why are organelles important in eukaryotic cells?",
      "answer_regex": "(different|specific).*(job|function|tasks)|help.*(cell).*(work|survive)|organelles.*(do|perform).*(jobs|functions)",
      "answer_example": "Organelles do specific jobs that help the cell work efficiently.",
      "explain": "Organelles are specialized structures that carry out specific functions for the cell.",
      "hint": "Say: they do different jobs.",
      "hints": [
        "Say: they do different jobs.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "R3-Q8",
      "room": 18,
      "type": "short",
      "prompt": "Give ONE example of an organism with prokaryotic cells.",
      "answer_regex": "(bacteria|archaea|bacterium)",
      "answer_example": "Bacteria (or archaea).",
      "explain": "Bacteria and archaea are prokaryotes.",
      "hint": "Two options: bacteria or archaea.",
      "hints": [
        "Two options: bacteria or archaea.",
        "Use the definition wording from your notes to choose the exact match."
      ]
    },
    {
      "id": "BONUS-1",
      "room": 19,
      "type": "mcq",
      "prompt": "FINAL BOSS: The Cure Vault is locked. Which structure is found in plant cells but NOT animal cells?",
      "choices": [
        "Mitochondria",
        "Ribosomes",
        "Chloroplast",
        "Cell membrane"
      ],
      "answer": "Chloroplast",
      "explain": "Chloroplasts are found in plant cells and do photosynthesis.",
      "hint": "Think plant-only structures: the one tied to capturing light energy/food-making is the key.",
      "hints": [
        "Think plant-only structures: the one tied to capturing light energy/food-making is the key.",
        "Pick the organelle explicitly linked to **photosynthesis** (plant cells, not animal cells)."
      ]
    }
  ]
};


function applyScheme(){
  const schemes = state.data?.config?.schemes || [];
  const idx = state.roomIndex % Math.max(1, schemes.length);
  const s = schemes[idx] || {};
  document.body.dataset.scheme = s.name || "";
  document.documentElement.style.setProperty("--scheme-accent", s.accent || "#78a4ff");
  const bg = s.bg ? `url("${s.bg}")` : "none";
  document.documentElement.style.setProperty("--scheme-bg", bg);
}

const el = (id) => document.getElementById(id);

function pad2(n){ return String(n).padStart(2,"0"); }

function load(){
  try{
    state.data = EMBEDDED_DATA;
    initUI();
    hydrate();
    renderSidebar();
    renderRoom();
    tick();
    setInterval(tick, 250);
  }catch(err){
    console.error(err);
    el("missionText").textContent = "Could not load embedded questions.";
  }
}

function initUI(){
  el("gameTitle").textContent = state.data.config.title;
  el("missionText").textContent = "You are the last scientist on Station Z-12. Solve puzzles to activate containment.";
  el("startBtn").addEventListener("click", startGameWithName);
  el("howBtn").addEventListener("click", () => el("howBox").classList.toggle("hidden"));

  el("hintBtn").addEventListener("click", useHint);
  el("resetBtn").addEventListener("click", resetAll);

  el("prevRoomBtn").addEventListener("click", () => gotoRoom(state.roomIndex - 1));
  el("nextRoomBtn").addEventListener("click", () => gotoRoom(state.roomIndex + 1));
  el("finalSubmitBtn").addEventListener("click", finalSubmit);
}

function startGame(){
  if(state.started) return;
  state.started = true;
  const minutes = state.data.config.time_limit_minutes || 30;
  state.endAt = Date.now() + minutes * 60 * 1000;
  save();
  el("screenIntro").classList.add("hidden");
  el("screenGame").classList.remove("hidden");
  renderRoom();
}

function gotoRoom(idx){
  const rooms = state.data.config.rooms;
  state.roomIndex = Math.max(0, Math.min(rooms.length - 1, idx));
  save();
  renderSidebar();
  renderRoom();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSidebar(){
  const rooms = state.data.config.rooms;
  const list = el("roomList");
  list.innerHTML = "";
  rooms.forEach((r, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = `${r.name}`;
    btn.className = (i === state.roomIndex) ? "active" : "";
    btn.addEventListener("click", () => gotoRoom(i));
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function questionsForRoom(roomId){
  return state.data.questions.filter(q => q.room === roomId);
}

function renderRoom(){
  applyScheme();
  setRoomArt();
  const art = document.getElementById('roomArt');
  if(art){
    const roomNum = state.roomIndex + 1;
    const idx = ((roomNum - 1) % 8) + 1;
    art.src = `assets/issue_${idx}.png`;
  }
  const rooms = state.data.config.rooms;
  const room = rooms[state.roomIndex];
  el("roomTitle").textContent = `${room.name}`;
  el("roomGoal").textContent = room.goal;

  const puzzles = el("puzzleArea");
  puzzles.innerHTML = "";

  const qs = questionsForRoom(room.id);
  qs.forEach((q, idx) => puzzles.appendChild(renderPuzzle(q, idx)));

  updateScoreAndBadges();
  updateButtons();
}

function renderPuzzle(q, idx){
  const wrap = document.createElement("div");
  wrap.className = "puzzle";
  wrap.dataset.qid = q.id;

  const meta = document.createElement("div");
  meta.className = "meta";

  const h = document.createElement("h3");
  h.textContent = `Puzzle ${idx + 1}: ${q.type.toUpperCase()}`;
  const tag = document.createElement("div");
  tag.className = "tag";
  tag.textContent = q.id;

  meta.appendChild(h);
  meta.appendChild(tag);

  const p = document.createElement("p");
  p.textContent = q.prompt;

  wrap.appendChild(meta);
  wrap.appendChild(p);

  const resp = state.responses[q.id] || { correctBest:false, lastCorrect:false, attempts:0, matchChecks:0, wrongCount:0, usedHint:false };

  if(q.type === "mcq"){
    const box = document.createElement("div");
    box.className = "choices";
    q.choices.forEach(choice => {
      const label = document.createElement("label");
      label.className = "choice";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = q.id;
      radio.value = choice;
      radio.checked = (resp.lastChoice === choice);
      radio.addEventListener("change", () => {
        resp.lastChoice = choice;
        gradeMCQ(q, resp, wrap);
      });
      const span = document.createElement("span");
      span.textContent = choice;
      label.appendChild(radio);
      label.appendChild(span);
      box.appendChild(label);
    });
    wrap.appendChild(box);
  } else if(q.type === "short"){
    const input = document.createElement("input");
    input.className = "short";
    input.placeholder = "Type your answer…";
    input.value = resp.lastText || "";
    input.addEventListener("keydown", (e) => {
      if(e.key === "Enter") gradeShort(q, resp, wrap, input.value);
    });

    const row = document.createElement("div");
    row.className = "helpRow";
    const check = document.createElement("button");
    check.className = "btn primary";
    check.textContent = "Check";
    check.addEventListener("click", () => gradeShort(q, resp, wrap, input.value));
    const note = document.createElement("span");
    note.className = "smallNote";
    note.textContent = "Press Enter or click Check";
    row.appendChild(check);
    row.appendChild(note);

    wrap.appendChild(input);
    wrap.appendChild(row);
  } else if(q.type === "match"){
    // Build unique options from right-hand answers
    const rights = Array.from(new Set(q.pairs.map(p => p[1]))).sort();
    const grid = document.createElement("div");
    grid.className = "matchgrid";

    // Store selections in resp.match = { left: chosenRight }
    resp.match = resp.match || {};

    q.pairs.forEach(([left, correctRight]) => {
      const row = document.createElement("div");
      row.className = "matchrow";

      const leftBox = document.createElement("div");
      leftBox.textContent = left;

      const sel = document.createElement("select");
      const opt0 = document.createElement("option");
      opt0.value = "";
      opt0.textContent = "Choose…";
      sel.appendChild(opt0);

      rights.forEach(r => {
        const opt = document.createElement("option");
        opt.value = r;
        opt.textContent = r;
        sel.appendChild(opt);
      });

      sel.value = resp.match[left] || "";
      sel.addEventListener("change", () => {
        resp.match[left] = sel.value;
        gradeMatch(q, resp, wrap);
      });

      row.appendChild(leftBox);
      row.appendChild(sel);
      grid.appendChild(row);
    });

    wrap.appendChild(grid);

    const row = document.createElement("div");
    row.className = "helpRow";
    const check = document.createElement("button");
    check.className = "btn primary";
    check.textContent = "Check Matches";
    check.addEventListener("click", () => gradeMatch(q, resp, wrap, true));
    const note = document.createElement("span");
    note.className = "smallNote";
    note.textContent = "You can adjust and re-check";
    row.appendChild(check);
    row.appendChild(note);
    wrap.appendChild(row);
  }

  // feedback region
  const fb = document.createElement("div");
  fb.className = "feedback";
  fb.id = `fb-${q.id}`;
  fb.textContent = "Not answered yet.";
  wrap.appendChild(fb);

  // If already answered, show state
  if(resp.attempts > 0){
    showFeedback(q, resp, wrap, false);
  }

  // Persist back to state
  state.responses[q.id] = resp;
  save();

  return wrap;
}

function normalize(s){
  return (s || "").toLowerCase().trim().replace(/\s+/g," ");
}

function gradeMCQ(q, resp, wrap){
  const MAX = state.data?.config?.max_attempts_per_question ?? 3;
  resp.attempts = resp.attempts || 0;
  if(resp.attempts >= MAX && !resp.correctBest){
    // already locked
    try{ const els = wrap.querySelectorAll('input,select,button'); els.forEach(e=>e.disabled=true); }catch(e){}
    return;
  }
  resp.attempts += 1;
  resp.wrongCount = resp.wrongCount || 0;
  const correct = (resp.lastChoice === q.answer);
  resp.lastCorrect = correct;
  resp.correctBest = resp.correctBest || correct;
  if(!correct) resp.wrongCount += 1;
  save();
  showFeedback(q, resp, wrap, true);
}

function gradeShort(q, resp, wrap, text){
  const MAX = state.data?.config?.max_attempts_per_question ?? 3;
  resp.attempts = resp.attempts || 0;
  if(resp.attempts >= MAX && !resp.correctBest){
    // already locked
    try{ const els = wrap.querySelectorAll('input,select,button'); els.forEach(e=>e.disabled=true); }catch(e){}
    return;
  }
  resp.attempts += 1;
  resp.wrongCount = resp.wrongCount || 0;
  resp.lastText = text;
  const re = new RegExp(q.answer_regex, "i");
  const correct = re.test(text || "");
  resp.lastCorrect = correct;
  resp.correctBest = resp.correctBest || correct;
  if(!correct) resp.wrongCount += 1;
  save();
  showFeedback(q, resp, wrap, true);
}

function gradeMatch(q, resp, wrap, forceExplain=false){
  resp.attempts += 1;
  resp.wrongCount = resp.wrongCount || 0;
  let correctCount = 0;
  q.pairs.forEach(([left, right]) => {
    if((resp.match && resp.match[left]) === right) correctCount += 1;
  });
  const correct = (correctCount === q.pairs.length);
  resp.lastCorrect = correct;
  resp.correctBest = resp.correctBest || correct;
  if(!correct && forceExplain) resp.wrongCount += 1;
  save();
  showFeedback(q, resp, wrap, forceExplain);
}

function showFeedback(q, resp, wrap, showExplain){
  const fb = wrap.querySelector(".feedback");
  // Matching progress counter (no wrong feedback until final check)
  if(q && q.type === "match" && !showExplain){
    try{
      let correctCount = 0;
      (q.pairs || []).forEach(([left, right]) => {
        if((resp.match && resp.match[left]) === right) correctCount += 1;
      });
      const total = (q.pairs || []).length;
      if(fb){
        fb.classList.remove("bad","good");
        fb.textContent = `🧩 Progress: ${correctCount}/${total} correct`;
      }
    }catch(e){ if(fb){ fb.textContent = ""; } }
    return;
  }


  if(q.type === "match" && !showExplain && !resp.lastCorrect){
    let correctCount = 0;
    (q.pairs || []).forEach(([left, right]) => { if((resp.match && resp.match[left]) === right) correctCount += 1; });
    fb.classList.remove("good","bad");
    fb.textContent = `🧩 In progress: ${correctCount}/${(q.pairs||[]).length} correct`;
    updateScoreAndBadges();
    return;
  }
  if(resp.lastCorrect){
    fb.classList.remove("bad");
    fb.classList.add("good");
    fb.textContent = `✅ Correct. ${showExplain ? q.explain : ""}`.trim();
  } else {
    fb.classList.remove("good");
    fb.classList.add("bad");
    const extra = showExplain ? ` Hint: ${q.hint}` : "";
    fb.textContent = `❌ Not yet. Try again.`;
  }
  updateScoreAndBadges();
}

function computeScore(){
  const qs = state.data.questions;
  const answered = qs.map(q => state.responses[q.id]).filter(Boolean);
  const bestCorrect = answered.filter(r => r.correctBest).length;
  const total = qs.length;

  const base = total ? (bestCorrect / total) : 0;

  // Penalty (once per question): if a question has ANY wrong submission, subtract once.
  const penaltyPerQuestion = (state.data?.config?.penalty_per_question ?? 0.02);
  const penalizedQuestions = answered.filter(r => (r.wrongCount || 0) > 0).length;
  const penalty = penalizedQuestions * penaltyPerQuestion;

  // Bonus (mini-games): +2% each win (max +4%).
  const bonusPer = (state.data?.config?.bonus_per_minigame ?? 0.02);
  const bonusMax = (state.data?.config?.max_minigame_bonus ?? 0.04);
  const wins = (state.minigames?.wins) ? Object.values(state.minigames.wins).filter(Boolean).length : 0;
  const bonus = Math.min(bonusMax, wins * bonusPer);

  const score = Math.max(0, Math.min(1, base - penalty + bonus));

  return {score, bestCorrect, total, penalizedQuestions, bonus};
}




function updateScoreAndBadges(){
  if(!state.data) return;
  const {score, bestCorrect, total, bonus} = computeScore();
  state.lastScore = score;
  try{ save(); }catch(e){}
  el("studentNameDisplay").textContent = state.studentName || "—";
  el("score").textContent = `${Math.round(score * 100)}%`;
  const remaining = Math.max(0, state.data.config.max_hints - state.hintsUsed);
  el("hintsLeft").textContent = `${remaining}`;

  // Update room list completion dots
  const rooms = state.data.config.rooms;
  const listButtons = el("roomList").querySelectorAll("button");
  rooms.forEach((r, idx) => {
    const qs = questionsForRoom(r.id);
    const done = qs.filter(q => (state.responses[q.id]?.correctBest)).length;
    const schemes = state.data.config.schemes || [];
    const s = schemes[idx % Math.max(1, schemes.length)] || {};
    const label = `${r.name} — ${s.label || "Scheme"} (${done}/${qs.length})`;
    if(listButtons[idx]) listButtons[idx].textContent = label;
  });
}

function updateButtons(){
  const rooms = state.data.config.rooms;
  el("prevRoomBtn").disabled = (state.roomIndex === 0);
  el("nextRoomBtn").disabled = (state.roomIndex === rooms.length - 1);
}

function useHint(){
  if(!state.started) return;
  const max = state.data.config.max_hints;
  if(state.hintsUsed >= max){
    alert("No hints left!");
    return;
  }

  const room = state.data.config.rooms[state.roomIndex];
  const qs = questionsForRoom(room.id);
  // Find first puzzle that is not correctBest
  const target = qs.find(q => !(state.responses[q.id]?.correctBest));
  if(!target){
    alert("All puzzles in this room are already correct. Try another room!");
    return;
  }

  state.hintsUsed += 1;
  state.responses[target.id].usedHint = true;
  save();
  updateScoreAndBadges();

  const card = document.querySelector(`[data-qid="${target.id}"]`);
  if(card){
    const fb = card.querySelector(".feedback");
    fb.classList.remove("good");
    fb.classList.remove("bad");
    fb.textContent = `💡 Hint used: ${target.hint}`;
    card.scrollIntoView({ behavior:"smooth", block:"center" });
  }
}

function finalSubmit(){
  if(!state.started) return;
  const {score, bestCorrect, total} = computeScore();
  const pass = score >= (state.data.config.pass_threshold || 0.8);
  const timeLeft = Math.max(0, state.endAt ? (state.endAt - Date.now()) : 0);
  const timedOut = state.endAt && (Date.now() > state.endAt);

  const box = el("resultBox");
  box.classList.remove("hidden");

  let msg = "";
  if(timedOut){
    msg += `⏰ Time’s up. `;
  }
  msg += `You solved ${bestCorrect} of ${total} puzzles (score: ${Math.round(score*100)}%). `;
  msg += `Hints used: ${state.hintsUsed}/${state.data.config.max_hints}.`;

  if(pass && !timedOut){
    msg += "\n\n✅ CONTAINMENT ACTIVATED. The doors seal and the antidote disperses. You escaped the zombie lab!";
  } else {
    msg += "\n\n❌ LOCKDOWN FAILED. You need 80%+ and must finish before the timer ends. Re-check wrong puzzles and try again.";
  }
  const student = state.studentName || "Agent";
  const safeMsg = msg.replace(/\n/g, "<br>");
  if(pass && !timedOut){
    box.innerHTML = `
      <div class="result-card">
        <h2>🎉 Congratulations ${student}!</h2>
        <img src="assets/miss_nichole_comic.png" style="max-width:320px; border-radius:20px; margin:10px 0;">
        <div style="margin-top:8px;">${safeMsg}</div>
        <div style="margin-top:14px;">
          <button class="btn primary" onclick="alert('Certificate feature removed.')">Print Certificate</button>
        </div>
      </div>
    `;
  } else {
    box.innerHTML = `<div class="result-card"><div>${safeMsg}</div></div>`;
  }
  box.scrollIntoView({ behavior:"smooth", block:"start" });
}

function tick(){
  if(!state.started || !state.endAt){
    el("timer").textContent = `${pad2(state.data?.config?.time_limit_minutes || 30)}:00`;
    return;
  }
  const ms = state.endAt - Date.now();
  const clamped = Math.max(0, ms);
  const s = Math.floor(clamped / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  el("timer").textContent = `${pad2(m)}:${pad2(r)}`;

  if(ms <= 0){
    // auto show result once
    if(!state._timeoutShown){
      state._timeoutShown = true;
      finalSubmit();
    }
  }
}

function resetAll(){
  if(!confirm("Reset all progress and restart the timer?")) return;
  state.responses = {};
  state.hintsUsed = 0;
  state.started = false;
  state.endAt = null;
  state.roomIndex = 0;

  // Clear name + mini-game wins and remove saved state so a fresh start asks for name again.
  state.studentName = "";
  state.minigames = null;
  state.lastScore = 0;

  try{ localStorage.removeItem("zombieLabEscapeState_v1"); }catch(e){}
  location.reload();
}


function save(){
  try{
    const payload = {
      started: state.started,
      endAt: state.endAt,
      roomIndex: state.roomIndex,
      hintsUsed: state.hintsUsed,
      responses: state.responses,
      studentName: state.studentName || "",
      minigames: state.minigames || null,
      lastScore: (computeScore ? computeScore().score : 0),
    };
    localStorage.setItem("zombieLabEscapeState_v1", JSON.stringify(payload));
  }catch(e){}
}

function hydrate(){
  try{
    const raw = localStorage.getItem("zombieLabEscapeState_v1");
    if(!raw) return;
    const payload = JSON.parse(raw);
    state.started = !!payload.started;
    state.endAt = payload.endAt || null;
    state.roomIndex = payload.roomIndex || 0;
    state.hintsUsed = payload.hintsUsed || 0;
    state.responses = payload.responses || {};
    state.studentName = payload.studentName || "";
    try{ const inp=document.getElementById("studentNameInput"); if(inp && !state.started){ inp.value = state.studentName || ""; } }catch(e){}
    state.minigames = payload.minigames || state.minigames;
    state.lastScore = payload.lastScore || 0;
    try{ el("studentNameDisplay").textContent = state.studentName || "—"; }catch(e){}
    if(state.started){
      el("screenIntro").classList.add("hidden");
      el("screenGame").classList.remove("hidden");
    }
  }catch(e){}
}

document.addEventListener("DOMContentLoaded", load);


// ===== Stable Cinematic Add-ons (Final Boss) =====
(function(){
  if(window.__zombieLabCinematicV1) return;
  window.__zombieLabCinematicV1 = true;

  function comicBurst(text){
    const div = document.createElement("div");
    div.className = "comic-text-burst";
    div.textContent = text;
    document.body.appendChild(div);
    setTimeout(()=>div.remove(), 1000);
  }

  function zombieSurge(){
    document.body.classList.add("zombie-surge");
    setTimeout(()=>document.body.classList.remove("zombie-surge"), 600);
  }

  let lastScareAt = 0;
  function jumpScare(){
    const now = Date.now();
    if(now - lastScareAt < 45000) return;
    lastScareAt = now;

    const scare = document.createElement("div");
    scare.className = "jump-scare";
    scare.innerHTML = `
      <div class="jump-scare-inner">
        <div class="jump-scare-emoji">🧟</div>
        <div class="jump-scare-text">BRAAAINS!</div>
      </div>`;
    document.body.appendChild(scare);

    try{
      const ctx = heartbeatCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(180, ctx.currentTime);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.2);
    }catch(e){}

    setTimeout(()=>scare.remove(), 1400);
  }

  let heartbeatTimer = null;
  let heartbeatCtx = null;

  function beatOnce(){
    if(!heartbeatCtx) return;
    const t = heartbeatCtx.currentTime;
    const o = heartbeatCtx.createOscillator();
    const g = heartbeatCtx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(55, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.10);
    o.connect(g); g.connect(heartbeatCtx.destination);
    o.start(t);
    o.stop(t + 0.12);
  }

  function startHeartbeat(){
    if(heartbeatTimer) return;
    try{
      heartbeatCtx = heartbeatCtx || new (window.AudioContext || window.webkitAudioContext)();
      if(heartbeatCtx.state === "suspended") heartbeatCtx.resume();
    }catch(e){ return; }
    beatOnce();
    heartbeatTimer = setInterval(beatOnce, 1200);
    const timerPill = document.getElementById("timer")?.parentElement;
    if(timerPill) timerPill.classList.add("heartbeat");
  }

  function stopHeartbeat(){
    if(heartbeatTimer){
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
    const timerPill = document.getElementById("timer")?.parentElement;
    if(timerPill) timerPill.classList.remove("heartbeat");
  }

  let bonusUnlocked = false;
  function isBonusRoom(r){ return !!r.hidden; }

  const _renderSidebar = renderSidebar;
  renderSidebar = function(){
    const rooms = state.data.config.rooms;
    const list = document.getElementById("roomList");
    if(!list) return _renderSidebar();

    list.innerHTML = "";
    rooms.forEach((r, i) => {
      if(isBonusRoom(r) && !bonusUnlocked) return;

      const li = document.createElement("li");
      const btn = document.createElement("button");

      const schemes = state.data.config.schemes || [];
      const s = schemes[i % Math.max(1, schemes.length)] || {};
      const qs = questionsForRoom(r.id);
      const done = qs.filter(q => (state.responses[q.id]?.correctBest)).length;

      btn.textContent = `${r.name} — ${s.label || "Scheme"} (${done}/${qs.length})`;
      btn.className = (i === state.roomIndex) ? "active" : "";
      btn.addEventListener("click", () => gotoRoom(i));
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  const _showFeedback = showFeedback;
  showFeedback = function(q, resp, wrap, showExplain){
    _showFeedback(q, resp, wrap, showExplain);
    if(!resp.lastCorrect){
      zombieSurge();
      comicBurst(Math.random() < 0.5 ? "BRAAAINS!" : "NOOO!");
      if(Math.random() < 0.22) jumpScare();
    }
  }

  const _gotoRoom = gotoRoom;
  gotoRoom = function(idx){
    
    _gotoRoom(idx);
  }

  const _startGame = startGame;
  startGame = function(){
    _startGame();
    startHeartbeat();
  }

  // less-direct hint text
  const _useHint = useHint;
  useHint = function(){
    const before = state.hintsUsed;
    _useHint();
    if(state.hintsUsed > before){
      const room = state.data.config.rooms[state.roomIndex];
      const qs = questionsForRoom(room.id);
      const target = qs.find(q => !(state.responses[q.id]?.correctBest));
      if(target){
        const card = document.querySelector(`[data-qid="${target.id}"]`);
        const fb = card?.querySelector(".feedback");
        if(fb){
          fb.classList.remove("good","bad");
          fb.textContent = "💡 Hint: Compare the key words in your notes (nucleus, organelles, size).";
        }
      }
    }
  }

  const _finalSubmit = finalSubmit;
  finalSubmit = function(){
    const {score} = computeScore();
    const isPerfect = Math.round(score * 100) === 100;

    if(isPerfect && !bonusUnlocked){
      bonusUnlocked = true;
      const brId = state.data.config.bonus_room_id;
      const br = state.data.config.rooms.find(r => r.id === brId);
      if(br) br.hidden = false;

      comicBurst("FINAL BOSS UNLOCKED!");
      renderSidebar();
      state.roomIndex = state.data.config.rooms.length - 1;
      save();
      renderRoom();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    stopHeartbeat();
    _finalSubmit();

    const box = document.getElementById("resultBox");
    if(!box) return;
    const text = box.textContent || "";
    if(text.includes("You escaped")){
      const msg = text;
      box.innerHTML = "";
      const p = document.createElement("pre");
      p.style.whiteSpace = "pre-wrap";
      p.style.margin = "0";
      p.textContent = msg.replace("You escaped the zombie lab!", "YOU HELPED SAVE MISS NICHOLE!");
      box.appendChild(p);

      const img = document.createElement("img");
      img.src = "assets/miss_nichole_congrats.png";
      img.alt = "Congratulations — You helped save Miss Nichole";
      img.className = "final-animate";
      img.style.width = "100%";
      img.style.maxWidth = "720px";
      img.style.display = "block";
      img.style.margin = "16px auto 0";
      img.style.borderRadius = "18px";
      img.style.border = "2px solid rgba(255,255,255,.14)";
      box.appendChild(img);
      comicBurst("KAPOW!");
    }
  }

})();


function setRoomArt(){
  const img = document.getElementById("roomArtStrip");
  if(!img) return;
  const roomNum = state.roomIndex + 1;
  const idx = ((roomNum - 1) % 8) + 1;
  img.src = `assets/issue_${idx}.png`;
}

// ===== Progressive per-question hints (5 max) =====
(function(){
  if(window.__progressiveHintsV1) return;
  window.__progressiveHintsV1 = true;

  // Track per-question hint index
  state.hintIndexByQid = state.hintIndexByQid || {};

  // Replace hint button handler
  useHint = function(){
    const maxHints = (state.data?.config?.max_hints ?? 5);
    if(state.hintsUsed >= maxHints){
      alert("No hints left.");
      return;
    }

    const room = state.data.config.rooms[state.roomIndex];
    const qs = questionsForRoom(room.id);
    const target = qs.find(q => !(state.responses[q.id]?.correctBest)) || qs[0];
    if(!target){
      alert("No question found for this room.");
      return;
    }

    const list = target.hints || (target.hint ? [target.hint] : []);
    const idx = (state.hintIndexByQid[target.id] ?? 0);
    const hintText = list[Math.min(idx, list.length - 1)] || "Re-read the definition and compare keywords.";

    state.hintsUsed += 1;
    state.hintIndexByQid[target.id] = idx + 1;

    const card = document.querySelector(`[data-qid="${target.id}"]`);
    const fb = card?.querySelector(".feedback");
    if(fb){
      fb.classList.remove("good","bad");
      fb.textContent = "💡 " + hintText;
    }

    save();
    updateScoreAndBadges();
    renderSidebar();
  };
})();

// ===== Fix Pack v3 (correct bursts, longer brains, match dropdown, bonus unlock) =====
(function(){
  if(window.__fixPackV3) return;
  window.__fixPackV3 = true;

  function burst(text){
    // prefer existing comicBurst if defined
    if(typeof comicBurst === "function") { comicBurst(text); return; }
    const div = document.createElement("div");
    div.className = "comic-text-burst";
    div.textContent = text;
    document.body.appendChild(div);
    setTimeout(()=>div.remove(), 1200);
  }

  // Remove THUD-on-room-change wrappers if any by overriding gotoRoom without extra effects.
  if(typeof gotoRoom === "function"){
    const _goto = gotoRoom;
    gotoRoom = function(idx){ _goto(idx); };
  }

  // Add NICE/AWESOME on correct; suppress wrong bursts for match while in progress
  if(typeof showFeedback === "function"){
    const _sf = showFeedback;
    showFeedback = function(q, resp, wrap, showExplain){
      _sf(q, resp, wrap, showExplain);

      // During matching dropdown changes, do nothing else
      if(q && q.type === "match" && !showExplain) return;

      if(resp && resp.lastCorrect){
        burst(Math.random() < 0.5 ? "NICE!" : "AWESOME!");
      }
    };
  }

  // Ensure match feedback doesn't show "No." mid-way (extra safety)
  document.addEventListener("change", (e)=>{
    const wrap = e.target?.closest?.("[data-qid]");
    if(!wrap) return;
    const qid = wrap.getAttribute("data-qid");
    const q = (state?.data?.questions || []).find(x => String(x.id) === String(qid));
    if(q && q.type === "match"){
      const fb = wrap.querySelector(".feedback");
      if(fb && (fb.textContent || "").trim().toLowerCase() === "no."){
        fb.textContent = "";
      }
    }
  }, true);

  // Bonus room: unlock at 100% and send them to it immediately
  if(typeof finalSubmit === "function"){
    const _final = finalSubmit;
    finalSubmit = function(){
      try{
        const res = computeScore();
        const perfect = Math.round((res.score||0)*100) === 100;
        const brId = state.data?.config?.bonus_room_id;
        const rooms = state.data?.config?.rooms || [];
        const br = rooms.find(r => r.id === brId);
        if(perfect && br && br.hidden){
          br.hidden = false;
          burst("BONUS ROOM!");
          renderSidebar();
          const idx = rooms.findIndex(r => r.id === brId);
          if(idx >= 0){
            state.roomIndex = idx;
            save();
            renderRoom();
            window.scrollTo({top:0, behavior:"smooth"});
            return;
          }
        }
      }catch(e){}
      _final();
    };
  }
})();

// ===== Hard Guard: never show "wrong/no" during match selection (only on Check Matches) =====
(function(){
  if(window.__matchHardGuardV1) return;
  window.__matchHardGuardV1 = true;

  const _sf = showFeedback;
  showFeedback = function(q, resp, wrap, showExplain){
    if(q && q.type === "match" && !showExplain){
      const fb = wrap?.querySelector?.(".feedback");
      try{
        let correctCount = 0;
        (q.pairs || []).forEach(([left, right]) => {
          if((resp.match && resp.match[left]) === right) correctCount += 1;
        });
        const total = (q.pairs || []).length;
        if(fb){
          fb.classList.remove("bad","good");
          fb.textContent = `🧩 Progress: ${correctCount}/${total} correct`;
        }
      }catch(e){
        if(fb){ fb.textContent = ""; fb.classList.remove("bad","good"); }
      }
      return;
    }
    return _sf(q, resp, wrap, showExplain);
  };
})();

// ===== Max Attempts Lock (3 tries per question) =====
(function(){
  if(window.__maxAttemptsLockV1) return;
  window.__maxAttemptsLockV1 = true;

  const MAX = state.data?.config?.max_attempts_per_question ?? 3;

  function lockQuestion(wrap){
    const inputs = wrap.querySelectorAll("input, select, button");
    inputs.forEach(el => el.disabled = true);
    const fb = wrap.querySelector(".feedback");
    if(fb){
      fb.classList.remove("good");
      fb.classList.add("bad");
      fb.textContent = "🔒 Locked after 3 attempts.";
    }
  }

  const _showFeedback = showFeedback;
  showFeedback = function(q, resp, wrap, showExplain){
    const MAX_LOCAL = state.data?.config?.max_attempts_per_question ?? 3;
    if(resp && resp.attempts >= MAX_LOCAL && !resp.correctBest){
      lockQuestion(wrap);
      return;
    }
    _showFeedback(q, resp, wrap, showExplain);
    if(resp && resp.attempts >= MAX_LOCAL && !resp.correctBest){
      lockQuestion(wrap);
    }
  };
})();

// ===== Attempt Warning (remaining tries) =====
(function(){
  if(window.__attemptWarningV1) return;
  window.__attemptWarningV1 = true;

  function showAttemptWarning(wrap, remaining){
    const fb = wrap.querySelector(".feedback");
    if(!fb) return;
    // Don't override correct feedback
    if(fb.classList.contains("good")) return;

    const existing = wrap.querySelector(".attempt-warning");
    if(existing) existing.remove();

    const box = document.createElement("div");
    box.className = "attempt-warning";
    const img = document.createElement("img");
    img.src = "assets/warning_comic.png";
    img.alt = "Warning";
    const txt = document.createElement("div");
    txt.className = "attempt-warning-text";
    txt.textContent = remaining === 1 ? "⚠️ 1 attempt remaining…" : `⚠️ ${remaining} attempts remaining…`;
    box.appendChild(img);
    box.appendChild(txt);
    fb.appendChild(box);
  }

  const _sf = showFeedback;
  showFeedback = function(q, resp, wrap, showExplain){
    _sf(q, resp, wrap, showExplain);

    const MAX = state.data?.config?.max_attempts_per_question ?? 3;
    if(!resp || resp.correctBest) return;
    const remaining = MAX - (resp.attempts || 0);

    // Show only when 2 or 1 attempts remaining (i.e., attempts == 1 or 2 for MAX=3)
    if(remaining === 2 || remaining === 1){
      showAttemptWarning(wrap, remaining);
    }
  };
})();

// ===== Sector 8 (Match) Attempts Fix: 3 CHECKS total, no locking on dropdown changes =====
(function(){
  if(window.__matchChecksFixV1) return;
  window.__matchChecksFixV1 = true;

  function getMax(){
    return (state?.data?.config?.max_attempts_per_question ?? 3);
  }

  function ensureMatchChecks(resp){
    if(!resp) return;
    if(typeof resp.matchChecks !== "number") resp.matchChecks = 0;
  }

  function lockWrap(wrap){
    const inputs = wrap.querySelectorAll("input, select, button");
    inputs.forEach(el => el.disabled = true);
    const fb = wrap.querySelector(".feedback");
    if(fb){
      fb.classList.remove("good");
      fb.classList.add("bad");
      fb.textContent = "🔒 Locked after 3 attempts.";
    }
  }

  function addWarn(wrap, remaining, final=false){
    const fb = wrap.querySelector(".feedback");
    if(!fb) return;
    const existing = wrap.querySelector(".attempt-warning");
    if(existing) existing.remove();

    const box = document.createElement("div");
    box.className = "attempt-warning";
    const img = document.createElement("img");
    img.src = "assets/warning_comic.png";
    img.alt = "Warning";
    const txt = document.createElement("div");
    txt.className = "attempt-warning-text";
    if(final){
      txt.textContent = "🚨 FINAL WARNING — next check locks this room!";
    } else {
      txt.textContent = remaining === 1 ? "⚠️ 1 attempt remaining…" : `⚠️ ${remaining} attempts remaining…`;
    }
    box.appendChild(img);
    box.appendChild(txt);
    fb.appendChild(box);
  }

  // Wrap gradeMatch: only increment checks on forceExplain (Check Matches button)
  if(typeof gradeMatch === "function"){
    const _gm = gradeMatch;
    gradeMatch = function(q, resp, wrap, forceExplain){
      ensureMatchChecks(resp);

      // Stop the generic attempt counter from being used to lock matches:
      // keep resp.attempts aligned to matchChecks only (prevents premature lock from older wrappers)
      if(q && q.type === "match"){
        resp.attempts = resp.matchChecks; 
      }

      // Run original grading
      _gm(q, resp, wrap, forceExplain);

      if(!(q && q.type === "match")) return;

      // Only count on explicit check
      if(forceExplain){
        resp.matchChecks += 1;
        resp.attempts = resp.matchChecks;

        const MAX = getMax();
        const remaining = MAX - resp.matchChecks;

        // Show checked results count after check
        const fb = wrap.querySelector(".feedback");
        try{
          let correctCount = 0;
          (q.pairs || []).forEach(([left, right]) => {
            if((resp.match && resp.match[left]) === right) correctCount += 1;
          });
          const total = (q.pairs || []).length;
          if(fb){
            fb.textContent = `🧩 Checked: ${correctCount}/${total} correct`;
            fb.classList.remove("bad","good");
            fb.classList.add(resp.lastCorrect ? "good" : "bad");
          }
        }catch(e){}

        // If correct, no warnings/lock
        if(resp.lastCorrect || resp.correctBest) return;

        // Warnings: after 1st wrong -> 2 remaining; after 2nd wrong -> 1 remaining; after 2nd also show final warning
        if(remaining === 2 || remaining === 1){
          addWarn(wrap, remaining, false);
          if(remaining === 1){
            // final warning (because next check locks)
            addWarn(wrap, remaining, true);
          }
        }

        // Lock after 3rd wrong check
        if(resp.matchChecks >= MAX){
          lockWrap(wrap);
        }
      }
    };
  }

  // Override showFeedback for match so dropdown changes never show "No"/locked
  if(typeof showFeedback === "function"){
    const _sf = showFeedback;
    showFeedback = function(q, resp, wrap, showExplain){
      if(q && q.type === "match" && !showExplain){
        const fb = wrap?.querySelector?.(".feedback");
        if(fb){
          fb.textContent = "";
          fb.classList.remove("bad","good");
        }
        return;
      }
      return _sf(q, resp, wrap, showExplain);
    };
  }
})();

// ===== Mini Games (Random Popups) =====
(function(){
  if(window.__miniGamesV1) return;
  window.__miniGamesV1 = true;

  function ensureMiniState(){
    if(!state.minigames){
      state.minigames = { wins:{ reflex:false, tap:false, memory:false }, shownRooms:{} };
    }
    if(!state.minigames.wins) state.minigames.wins = { reflex:false, tap:false, memory:false };
    if(!state.minigames.shownRooms) state.minigames.shownRooms = {};
  }

  function makeOverlay(){
    let ov = document.getElementById("mgOverlay");
    if(ov) return ov;
    ov = document.createElement("div");
    ov.id = "mgOverlay";
    ov.className = "mg-overlay hidden";
    ov.innerHTML = `
      <div class="mg-modal">
        <div class="mg-header">
          <img src="assets/minigames_logo.png" alt="Mini Games"/>
          <div class="mg-title">
            <h2 id="mgTitle">Mini Game</h2>
            <p id="mgSubtitle">Win to earn +2% bonus!</p>
          </div>
        </div>
        <div class="mg-body">
          <div id="mgDesc"></div>
          <div class="mg-gamebox" id="mgGameBox"></div>
          <div class="mg-note" id="mgNote"></div>
          <div class="mg-status" id="mgStatus"></div>
        </div>
        <div class="mg-footer">
          <button class="mg-btn ghost" id="mgSkipBtn">Skip</button>
          <button class="mg-btn primary" id="mgActionBtn">Start</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);
    ov.querySelector("#mgSkipBtn").addEventListener("click", closeMiniGame);
    return ov;
  }

  function openMiniGame(){
    const ov = makeOverlay();
    ov.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  try{ const a=document.getElementById('mgActionBtn'); if(a){a.disabled=false;} }catch(e){}
  }

  function closeMiniGame(){
    const ov = document.getElementById("mgOverlay");
    if(ov) ov.classList.add("hidden");
    document.body.style.overflow = "";
    updateScoreAndBadges();
    save();
  }

  function setText(id, txt){
    const elx = document.getElementById(id);
    if(elx) elx.textContent = txt;
  }
  function setHTML(id, html){
    const elx = document.getElementById(id);
    if(elx) elx.innerHTML = html;
  }

  function awardWin(key){
    ensureMiniState();
    if(state.minigames.wins[key]) return;
    state.minigames.wins[key] = true;
    setText("mgStatus", "✅ You won! Bonus earned: +2%");
    setText("mgNote", "Nice! Your score will include this bonus automatically.");
    updateScoreAndBadges();
    save();
    setTimeout(closeMiniGame, 1200);
  }

  function failMini(){
    setText("mgStatus", "❌ Not quite! No bonus this time.");
    setText("mgNote", "Back to the lab—keep moving!");
    setTimeout(closeMiniGame, 900);
  }

  // Mini Game 1: Reflex Stop
  function playReflex(){
    openMiniGame();
    setText("mgTitle", "Mini Game: Reflex Lockpick");
    setText("mgSubtitle", "Stop the scanner in the green zone to earn +2%!");
    setHTML("mgDesc", "<b>How to play:</b> Click <b>STOP</b> when the moving line is inside the green zone.");
    setText("mgNote", "One shot. Timing matters.");
    setText("mgStatus", "");
    const box = document.getElementById("mgGameBox");
    box.innerHTML = `
      <div class="mg-bar" id="mgBar">
        <div class="mg-target"></div>
        <div class="mg-cursor" id="mgCursor"></div>
      </div>
    `;
    const btn = document.getElementById("mgActionBtn");
    btn.disabled = false;
    btn.textContent = "Start";
    let anim=null, pos=0, dir=1, running=false;

    btn.onclick = () => {
      if(!running){
        running=true;
        btn.textContent = "STOP";
        anim = setInterval(()=>{
          pos += dir * 1.8;
          if(pos>=96){ pos=96; dir=-1;}
          if(pos<=0){ pos=0; dir=1;}
          const cur = document.getElementById("mgCursor");
          if(cur) cur.style.left = pos + "%";
        }, 16);
      }else{
        clearInterval(anim);
        btn.disabled = true;
        // target: left 62% width 18% => range 62..80
        if(pos >= 62 && pos <= 80) awardWin("reflex");
        else failMini();
      }
    };
  }

  // Mini Game 2: Zombie Tap Sprint
  function playTap(){
    openMiniGame();
    setText("mgTitle", "Mini Game: Zombie Tap Sprint");
    setText("mgSubtitle", "Tap fast to barricade the door (+2%)!");
    setHTML("mgDesc", "<b>How to play:</b> Click the zombie button <b>12 times</b> before the timer hits 0.");
    setText("mgStatus", "");
    const box = document.getElementById("mgGameBox");
    box.innerHTML = `
      <div class="mg-tap">
        <button class="mg-zbtn" id="mgZBtn">🧟 TAP</button>
        <div>
          <div><b>Clicks:</b> <span id="mgClicks">0</span>/12</div>
          <div><b>Time:</b> <span id="mgTime">5.0</span>s</div>
        </div>
      </div>
    `;
    setText("mgNote", "Go go go!");
    const action = document.getElementById("mgActionBtn");
    action.disabled = false;
    action.textContent = "Start";
    let started=false, clicks=0, t=5.0, timer=null;

    function end(win){
      clearInterval(timer);
      document.getElementById("mgZBtn").disabled = true;
      action.disabled = true;
      if(win) awardWin("tap"); else failMini();
    }

    action.onclick = () => {
      if(started) return;
      started=true;
      action.disabled = true;
      const zbtn = document.getElementById("mgZBtn");
      zbtn.onclick = () => {
        clicks += 1;
        document.getElementById("mgClicks").textContent = clicks;
        if(clicks >= 12) end(true);
      };
      timer = setInterval(()=>{
        t = Math.max(0, t - 0.1);
        document.getElementById("mgTime").textContent = t.toFixed(1);
        if(t <= 0) end(false);
      }, 100);
    };
  }

  
  // Mini Game 3: Memory Pair (2 pairs)
  function playMemory(){
    openMiniGame();
    setText("mgTitle", "Mini Game: Memory Serum Match");
    setText("mgSubtitle", "Match both pairs to earn +2%!");
    setHTML("mgDesc", "<b>How to play:</b> Click two cards to find a matching pair. Match <b>4 pairs</b> within <b>12 flips</b>.");
    setText("mgStatus", "");
    setText("mgNote", "Remember what you saw… the zombies are listening.");

    const box = document.getElementById("mgGameBox");
    const cards = ["🧪","🧪","🧟","🧟","🧬","🧬","💉","💉"].sort(()=>Math.random()-0.5);
    let revealed = Array(cards.length).fill(false);
    let firstIdx = null;
    let matches = 0;
    let flips = 0;
    let locked = false;

    function renderCards(){
      box.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px;">
          ${cards.map((c,i)=>{
            const face = revealed[i] ? c : "❓";
            return `<button class="mg-zbtn" style="width:100%; height:88px;" data-i="${i}">${face}</button>`;
          }).join("")}
        </div>
        <div style="margin-top:10px;"><b>Pairs:</b> <span id="mgPairs">${matches}</span>/4 &nbsp; | &nbsp; <b>Flips:</b> <span id="mgFlips">${flips}</span>/12</div>
      `;
      box.querySelectorAll("button[data-i]").forEach(btn=>{
        btn.addEventListener("click", ()=>onPick(parseInt(btn.getAttribute("data-i"),10)));
      });
    }

    function onPick(i){
      if(locked) return;
      if(revealed[i]) return;

      revealed[i] = true;
      renderCards();

      if(firstIdx === null){
        firstIdx = i;
        return;
      }

      flips += 1;
      document.getElementById("mgFlips").textContent = flips;

      if(cards[i] === cards[firstIdx]){
        matches += 1;
        document.getElementById("mgPairs").textContent = matches;
        firstIdx = null;
        if(matches >= 4){
          awardWin("memory");
          return;
        }
      } else {
        locked = true;
        const a = firstIdx;
        const b = i;
        setTimeout(()=>{
          revealed[a] = false;
          revealed[b] = false;
          firstIdx = null;
          locked = false;
          renderCards();
          if(flips >= 12){
            failMini();
          }
        }, 700);
        return;
      }

      if(flips >= 12 && matches < 4){
        failMini();
      }
    }

    const action = document.getElementById("mgActionBtn");
    action.disabled = true;
    action.textContent = "Play";
    renderCards();
  }

function pickGame(){
    ensureMiniState();
    const remaining = [];
    if(!state.minigames.wins.reflex) remaining.push("reflex");
    if(!state.minigames.wins.tap) remaining.push("tap");
    if(!state.minigames.wins.memory) remaining.push("memory");
    if(!remaining.length) return null;
    return remaining[Math.floor(Math.random()*remaining.length)];
  }

  function maybeTriggerMiniGame(roomId){
    ensureMiniState();
    if(!state.started) return;
    if(state.roomIndex < 1) return; // don't pop on first room
    if(state.minigames.shownRooms[String(roomId)]) return;
    if(Object.values(state.minigames.wins).filter(Boolean).length >= 3) return;

    // 18% chance per new room
    if(Math.random() > 0.18) return;

    state.minigames.shownRooms[String(roomId)] = true;
    save();

    const g = pickGame();
    if(!g) return;
    if(g === "reflex") playReflex();
    if(g === "tap") playTap();
    if(g === "memory") playMemory();
  }

  // Hook into renderRoom
  if(typeof renderRoom === "function"){
    const _rr = renderRoom;
    renderRoom = function(){
      _rr();
      try{
        const room = state.data.config.rooms[state.roomIndex];
        maybeTriggerMiniGame(room.id);
      }catch(e){}
    };
  }
})();

// ===== Unified Attempt Warnings + Lock for MCQ/Short (3 tries) =====
(function(){
  if(window.__attemptWarnLockV2) return;
  window.__attemptWarnLockV2 = true;

  function lockQuestion(wrap){
    const inputs = wrap.querySelectorAll("input, select, button");
    inputs.forEach(el => el.disabled = true);
    const fb = wrap.querySelector(".feedback");
    if(fb){
      fb.classList.remove("good");
      fb.classList.add("bad");
      fb.textContent = "🔒 Locked after 3 attempts.";
    }
  }

  function addWarn(wrap, text){
    const fb = wrap.querySelector(".feedback");
    if(!fb) return;
    const existing = wrap.querySelector(".attempt-warning");
    if(existing) existing.remove();

    const box = document.createElement("div");
    box.className = "attempt-warning";
    const img = document.createElement("img");
    img.src = "assets/warning_comic.png";
    img.alt = "Warning";
    const txt = document.createElement("div");
    txt.className = "attempt-warning-text";
    txt.textContent = text;
    box.appendChild(img);
    box.appendChild(txt);
    fb.appendChild(box);
  }

  const _sf = showFeedback;
  showFeedback = function(q, resp, wrap, showExplain){
    _sf(q, resp, wrap, showExplain);

    // Match has its own logic (separate counter)
    if(q && q.type === "match") return;

    const MAX = state.data?.config?.max_attempts_per_question ?? 3;
    if(!resp || resp.correctBest) return;

    const remaining = MAX - (resp.attempts || 0);

    // Only show warnings after an actual graded submission (showExplain true)
    if(showExplain){
      if(remaining === 2){
        addWarn(wrap, "⚠️ 2 attempts remaining…");
      } else if(remaining === 1){
        addWarn(wrap, "⚠️ 1 attempt remaining…");
        // Third warning: final warning before lock (because next attempt locks)
        setTimeout(() => {
          // ensure still on same question and not corrected
          if(resp.correctBest) return;
          addWarn(wrap, "🚨 FINAL WARNING — next attempt locks this room!");
        }, 150);
      } else if(remaining <= 0){
        lockQuestion(wrap);
      }
    }
  };
})();


// ===== Student Name Feature =====
function startGameWithName(){
  const input = document.getElementById("studentNameInput");
  const name = (input ? input.value : "").trim();
  if(!name){
    alert("Please enter your name before starting!");
    if(input) input.focus();
    return;
  }
  state.studentName = name;

  // Hide the name entry UI (different builds may or may not have a wrapper)
  const wrap = document.getElementById("nameEntry");
  if(wrap) wrap.style.display = "none";
  if(input) input.disabled = true;

  try{ el("studentNameDisplay").textContent = state.studentName; }catch(e){}
  save();

  // Start normally (handles screen switch + timer)
  startGame();
}

// Personalize ending screen
const __originalRenderRoom = renderRoom;
renderRoom = function(){
    __originalRenderRoom();
    try{
        if(state.roomIndex === state.data.config.rooms.length - 1){
            const gameDiv = document.getElementById("game");
            const student = state.studentName || "Hero";
            gameDiv.innerHTML = `
                <h2>🎉 Congratulations ${student}!</h2>
                <img src="assets/miss_nichole_comic.png" style="max-width:300px; border-radius:20px;">
                <p>You helped save Miss Nichole from the zombie lab invasion!</p>
                <p><button class="btn primary" onclick="alert('Certificate feature removed.')">Print Certificate</button></p>
            `;
        }
    }catch(e){}
};
