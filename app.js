(function () {
  "use strict";

  const STORAGE_KEY = "ceramicos_unal_study_v1";
  const DATA = window.STUDY_DATA || {
    blocks: [],
    flashcards: [],
    questions: [],
    traps: [],
    formulas: []
  };

  const defaultState = {
    theme: "light",
    lastView: "inicio",
    activeBlockId: "b1",
    masteredModules: [],
    knownCards: [],
    missedQuestionIds: [],
    bestScoresByBlock: {}
  };

  let state = loadState();

  // Ephemeral UI state
  let fcState = {
    block: "all",
    status: "all",
    order: [],
    index: 0,
    flipped: false
  };

  let trapsFilterBlock = "all";

  let quizState = {
    active: false,
    mode: "practice",
    scope: "all40",
    questions: [],
    answers: {},
    index: 0,
    seconds: 0,
    timerId: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        masteredModules: Array.isArray(parsed.masteredModules) ? parsed.masteredModules : [],
        knownCards: Array.isArray(parsed.knownCards) ? parsed.knownCards : [],
        missedQuestionIds: Array.isArray(parsed.missedQuestionIds) ? parsed.missedQuestionIds : [],
        bestScoresByBlock: parsed.bestScoresByBlock && typeof parsed.bestScoresByBlock === "object" ? parsed.bestScoresByBlock : {}
      };
    } catch (_err) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage quota/private mode errors
    }
  }

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getBlockMeta(blockId) {
    return DATA.blocks.find((b) => b.id === blockId) || {
      id: blockId,
      shortTitle: blockId,
      title: blockId,
      chipClass: "chip-b1"
    };
  }

  function getTotalSubmodules() {
    return DATA.blocks.reduce((sum, b) => sum + b.submodules.length, 0);
  }

  // Theme handling
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = $("themeIcon");
    const label = $("themeLabel");
    if (icon) icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    if (label) label.textContent = state.theme === "dark" ? "Claro" : "Oscuro";
    saveState();
  }

  // Navigation
  function switchView(viewName) {
    const validViews = ["inicio", "bloques", "flashcards", "simulacro", "calculadoras", "trampas"];
    const target = validViews.includes(viewName) ? viewName : "inicio";
    state.lastView = target;
    saveState();

    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === "view-" + target);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === target);
    });

    closeMobileSidebar();

    if (target === "inicio") renderHome();
    if (target === "bloques") renderBlocksView();
    if (target === "flashcards") renderFlashcardsView();
    if (target === "simulacro") renderQuizSetupInfo();
    if (target === "trampas") renderTrapsView();
    if (target === "calculadoras") {
      renderFormulasReference();
      updateAllCalculators();
    }
  }

  function openMobileSidebar() {
    $("sidebar").classList.add("open");
    $("sidebarBackdrop").classList.add("open");
  }

  function closeMobileSidebar() {
    $("sidebar").classList.remove("open");
    $("sidebarBackdrop").classList.remove("open");
  }

  function updateGlobalMastery() {
    const total = getTotalSubmodules();
    const done = state.masteredModules.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    $("globalMasteryText").textContent = done + " / " + total;
    $("globalMasteryBar").style.width = pct + "%";
  }

  // Inline Educational SVG Diagrams
  function renderDiagramSvg(diagramId) {
    if (diagramId === "clay-layers") {
      return `
        <div class="diagram-box">
          <div class="diagram-box-title">Esquema comparado: Caolinita (1:1 con enlaces de H) vs. Montmorillonita (2:1 sin enlaces de H)</div>
          <svg viewBox="0 0 760 220" role="img" aria-label="Comparación estructural caolinita 1:1 y montmorillonita 2:1">
            <rect x="10" y="10" width="355" height="200" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <text x="187" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Grupo Caolín (1:1)</text>
            <rect x="45" y="48" width="285" height="26" rx="4" fill="var(--b1-soft)" stroke="var(--b1)"/>
            <text x="187" y="66" text-anchor="middle" font-size="12" fill="var(--text)">Capa Gibsita Al(OH)₃ (expone OH)</text>
            <rect x="45" y="74" width="285" height="26" rx="4" fill="var(--b2-soft)" stroke="var(--b2)"/>
            <text x="187" y="92" text-anchor="middle" font-size="12" fill="var(--text)">Capa Sílice Si–O (expone O)</text>
            <line x1="80" y1="104" x2="80" y2="128" stroke="var(--success)" stroke-width="2" stroke-dasharray="3,3"/>
            <line x1="187" y1="104" x2="187" y2="128" stroke="var(--success)" stroke-width="2" stroke-dasharray="3,3"/>
            <line x1="295" y1="104" x2="295" y2="128" stroke="var(--success)" stroke-width="2" stroke-dasharray="3,3"/>
            <text x="187" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="var(--success)">Enlaces de H + Van der Waals (unión fuerte)</text>
            <rect x="45" y="132" width="285" height="26" rx="4" fill="var(--b1-soft)" stroke="var(--b1)"/>
            <text x="187" y="150" text-anchor="middle" font-size="12" fill="var(--text)">Capa Gibsita Al(OH)₃</text>
            <rect x="45" y="158" width="285" height="26" rx="4" fill="var(--b2-soft)" stroke="var(--b2)"/>
            <text x="187" y="176" text-anchor="middle" font-size="12" fill="var(--text)">Capa Sílice Si–O</text>

            <rect x="395" y="10" width="355" height="200" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <text x="572" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text)">Montmorillonita (2:1)</text>
            <rect x="430" y="45" width="285" height="19" rx="3" fill="var(--b2-soft)" stroke="var(--b2)"/>
            <text x="572" y="59" text-anchor="middle" font-size="12" fill="var(--text)">Sílice (externa)</text>
            <rect x="430" y="64" width="285" height="19" rx="3" fill="var(--b1-soft)" stroke="var(--b1)"/>
            <text x="572" y="78" text-anchor="middle" font-size="12" fill="var(--text)">Gibsita (OH internos)</text>
            <rect x="430" y="83" width="285" height="19" rx="3" fill="var(--b2-soft)" stroke="var(--b2)"/>
            <text x="572" y="97" text-anchor="middle" font-size="12" fill="var(--text)">Sílice (externa)</text>
            <text x="572" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warning)">Solo Van der Waals + H₂O / Cationes (hinchamiento)</text>
            <rect x="430" y="134" width="285" height="19" rx="3" fill="var(--b2-soft)" stroke="var(--b2)"/>
            <text x="572" y="148" text-anchor="middle" font-size="12" fill="var(--text)">Sílice (externa)</text>
            <rect x="430" y="153" width="285" height="19" rx="3" fill="var(--b1-soft)" stroke="var(--b1)"/>
            <text x="572" y="167" text-anchor="middle" font-size="12" fill="var(--text)">Gibsita (OH internos)</text>
            <rect x="430" y="172" width="285" height="19" rx="3" fill="var(--b2-soft)" stroke="var(--b2)"/>
            <text x="572" y="186" text-anchor="middle" font-size="12" fill="var(--text)">Sílice (externa)</text>
          </svg>
        </div>
      `;
    }

    if (diagramId === "zeta-overdoping") {
      return `
        <div class="diagram-box">
          <div class="diagram-box-title">Curva típica de Potencial Zeta vs. Electrolito añadido (NaOH vs. NaCl) y zona de Overdoping</div>
          <svg viewBox="0 0 740 210" role="img" aria-label="Efecto de NaOH y NaCl sobre el potencial zeta">
            <rect x="10" y="10" width="720" height="190" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <line x1="80" y1="170" x2="680" y2="170" stroke="var(--text-muted)" stroke-width="2"/>
            <line x1="80" y1="28" x2="80" y2="170" stroke="var(--text-muted)" stroke-width="2"/>
            <line x1="80" y1="130" x2="680" y2="130" stroke="var(--success)" stroke-width="1.5" stroke-dasharray="5,4"/>
            <text x="675" y="124" text-anchor="end" font-size="12" fill="var(--success)" font-weight="700">Umbral estabilidad |ζ| ≈ 0.02 V</text>
            <path d="M 80 120 Q 230 40 360 44 T 630 88" fill="none" stroke="var(--primary)" stroke-width="3"/>
            <text x="355" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary)">NaOH: pico óptimo de defloculación</text>
            <line x1="360" y1="44" x2="360" y2="170" stroke="var(--primary)" stroke-width="1.2" stroke-dasharray="3,3"/>
            <text x="545" y="66" font-size="12" font-weight="700" fill="var(--warning)">Overdoping (exceso NaOH)</text>
            <path d="M 80 124 Q 320 148 630 164" fill="none" stroke="var(--danger)" stroke-width="2.5" stroke-dasharray="6,3"/>
            <text x="530" y="152" font-size="12" font-weight="700" fill="var(--danger)">NaCl: cae desde el inicio</text>
            <text x="380" y="192" text-anchor="middle" font-size="12" fill="var(--text-muted)">Electrolito añadido (m.e. Na / 100 g arcilla)</text>
            <text x="32" y="100" text-anchor="middle" font-size="12" fill="var(--text-muted)" transform="rotate(-90 32 100)">|Potencial ζ| (V)</text>
          </svg>
        </div>
      `;
    }

    if (diagramId === "rheology-curves") {
      return `
        <div class="diagram-box">
          <div class="diagram-box-title">Relación Viscosidad / Tixotropía vs. % Desfloculante y Densidad de barbotina</div>
          <svg viewBox="0 0 740 205" role="img" aria-label="Curvas reológicas de desfloculación y tixotropía">
            <rect x="10" y="10" width="350" height="185" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <line x1="55" y1="162" x2="335" y2="162" stroke="var(--text-muted)" stroke-width="1.8"/>
            <line x1="55" y1="35" x2="55" y2="162" stroke="var(--text-muted)" stroke-width="1.8"/>
            <path d="M 70 50 Q 130 140 220 142 T 320 124" fill="none" stroke="var(--primary)" stroke-width="3"/>
            <path d="M 70 38 Q 130 122 220 124 T 320 106" fill="none" stroke="var(--warning)" stroke-width="2.5" stroke-dasharray="5,3"/>
            <text x="195" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Viscosidad vs. % Desfloculante</text>
            <text x="235" y="114" font-size="12" fill="var(--warning)">Mayor densidad</text>
            <text x="215" y="156" font-size="12" fill="var(--primary)">Mínimo óptimo → sobredesfloculación</text>

            <rect x="380" y="10" width="350" height="185" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <line x1="425" y1="162" x2="705" y2="162" stroke="var(--text-muted)" stroke-width="1.8"/>
            <line x1="425" y1="35" x2="425" y2="162" stroke="var(--text-muted)" stroke-width="1.8"/>
            <line x1="435" y1="108" x2="690" y2="52" stroke="var(--danger)" stroke-width="2.8"/>
            <line x1="435" y1="138" x2="690" y2="122" stroke="var(--success)" stroke-width="2.8"/>
            <text x="555" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Tixotropía (Viscosidad vs. Tiempo en reposo)</text>
            <text x="575" y="64" font-size="12" fill="var(--danger)">Poco desfloculante (alta pendiente)</text>
            <text x="575" y="146" font-size="12" fill="var(--success)">Bien desfloculada (baja pendiente)</text>
          </svg>
        </div>
      `;
    }

    if (diagramId === "sintering-paths") {
      return `
        <div class="diagram-box">
          <div class="diagram-box-title">Rutas de transporte de masa: No densificantes (engrosamiento) vs. Densificantes (contracción)</div>
          <svg viewBox="0 0 740 205" role="img" aria-label="Mecanismos densificantes y no densificantes en sinterización">
            <rect x="10" y="10" width="350" height="185" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <text x="185" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warning)">NO densificantes (centros NO se acercan)</text>
            <circle cx="130" cy="110" r="46" fill="var(--surface-alt)" stroke="var(--text-muted)" stroke-width="2"/>
            <circle cx="240" cy="110" r="46" fill="var(--surface-alt)" stroke="var(--text-muted)" stroke-width="2"/>
            <path d="M 155 68 Q 185 88 185 95" fill="none" stroke="var(--warning)" stroke-width="2.5"/>
            <path d="M 162 56 Q 185 45 208 56" fill="none" stroke="var(--warning)" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="185" y="178" text-anchor="middle" font-size="12" fill="var(--text)">1. Dif. superficial · 2. Vol. desde superficie · 3. Vapor</text>

            <rect x="380" y="10" width="350" height="185" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <text x="555" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--success)">DENSIFICANTES (acercan centros → contracción)</text>
            <circle cx="512" cy="110" r="46" fill="var(--surface-alt)" stroke="var(--success)" stroke-width="2"/>
            <circle cx="598" cy="110" r="46" fill="var(--surface-alt)" stroke="var(--success)" stroke-width="2"/>
            <line x1="555" y1="68" x2="555" y2="152" stroke="var(--primary)" stroke-width="3"/>
            <path d="M 555 110 L 555 76" fill="none" stroke="var(--success)" stroke-width="2.5"/>
            <text x="480" y="114" font-size="12" font-weight="700" fill="var(--success)">→</text>
            <text x="622" y="114" font-size="12" font-weight="700" fill="var(--success)">←</text>
            <text x="555" y="178" text-anchor="middle" font-size="12" fill="var(--text)">4. Borde de grano · 5. Vol. desde borde · 6. Flujo plástico</text>
          </svg>
        </div>
      `;
    }

    if (diagramId === "cement-calorimetry") {
      return `
        <div class="diagram-box">
          <div class="diagram-box-title">Curva calorimétrica de hidratación del cemento Portland (5 períodos, p. 14)</div>
          <svg viewBox="0 0 740 210" role="img" aria-label="Curva calorimétrica con 5 períodos de hidratación del cemento">
            <rect x="10" y="10" width="720" height="190" rx="10" fill="var(--surface)" stroke="var(--border)"/>
            <line x1="65" y1="168" x2="700" y2="168" stroke="var(--text-muted)" stroke-width="2"/>
            <line x1="65" y1="30" x2="65" y2="168" stroke="var(--text-muted)" stroke-width="2"/>
            <path d="M 70 42 L 88 148 L 195 148 L 320 56 L 470 132 L 680 152" fill="none" stroke="var(--b4)" stroke-width="3"/>
            <text x="92" y="42" font-size="12" font-weight="700" fill="var(--text)">1. Inicial</text>
            <text x="145" y="138" text-anchor="middle" font-size="12" fill="var(--text-muted)">2. Latente</text>
            <text x="270" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary)">3. Aceleración</text>
            <circle cx="240" cy="116" r="4" fill="var(--warning)"/>
            <text x="225" y="112" text-anchor="end" font-size="12" fill="var(--warning)">Fraguado inicial</text>
            <circle cx="320" cy="56" r="4" fill="var(--danger)"/>
            <text x="328" y="48" font-size="12" font-weight="700" fill="var(--danger)">Fraguado final (pico)</text>
            <text x="415" y="88" font-size="12" fill="var(--text-muted)">4. Desaceleración</text>
            <text x="585" y="136" font-size="12" fill="var(--text-muted)">5. Difusivo</text>
            <text x="380" y="190" text-anchor="middle" font-size="12" fill="var(--text-muted)">Tiempo de hidratación</text>
            <text x="28" y="100" text-anchor="middle" font-size="12" fill="var(--text-muted)" transform="rotate(-90 28 100)">Tasa de calor (dQ/dt)</text>
          </svg>
        </div>
      `;
    }

    return "";
  }

  // Home View
  function renderHome() {
    updateGlobalMastery();
    const totalMods = getTotalSubmodules();
    const masteredCount = state.masteredModules.length;
    const knownFc = state.knownCards.length;
    const totalFc = DATA.flashcards.length;
    const bestOverall = state.bestScoresByBlock.all40 != null ? state.bestScoresByBlock.all40 + "%" : "—";

    $("homeStatsGrid").innerHTML = `
      <div class="stat-tile">
        <strong>${masteredCount} / ${totalMods}</strong>
        <span>Submódulos dominados</span>
      </div>
      <div class="stat-tile">
        <strong>${knownFc} / ${totalFc}</strong>
        <span>Flashcards sabidas</span>
      </div>
      <div class="stat-tile">
        <strong>${state.missedQuestionIds.length}</strong>
        <span>Preguntas para repasar</span>
      </div>
      <div class="stat-tile">
        <strong>${bestOverall}</strong>
        <span>Mejor simulacro completo</span>
      </div>
    `;

    $("homeBlocksGrid").innerHTML = DATA.blocks
      .map((b) => {
        const done = b.submodules.filter((m) => state.masteredModules.includes(m.id)).length;
        const best = state.bestScoresByBlock[b.id] != null ? "Mejor quiz: " + state.bestScoresByBlock[b.id] + "%" : "Sin quiz aún";
        return `
          <article class="block-overview-card" data-open-block="${b.id}">
            <span class="block-chip ${b.chipClass}">Bloque ${b.number}</span>
            <h3>${escapeHtml(b.shortTitle)}</h3>
            <p>${escapeHtml(b.description)}</p>
            <div class="block-card-footer">
              <span>${done} / ${b.submodules.length} submódulos</span>
              <span>${best}</span>
            </div>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll("[data-open-block]").forEach((card) => {
      card.addEventListener("click", () => {
        state.activeBlockId = card.dataset.openBlock;
        switchView("bloques");
      });
    });
  }

  // Blocks View
  function renderBlocksView(scrollToModuleId) {
    updateGlobalMastery();
    const pillsHtml = DATA.blocks
      .map(
        (b) => `
        <button class="pill-btn ${b.id === state.activeBlockId ? "active" : ""}" type="button" data-select-block="${b.id}">
          Bloque ${b.number}: ${escapeHtml(b.shortTitle)}
        </button>
      `
      )
      .join("");
    $("blockFilterBar").innerHTML = pillsHtml;

    $("blockFilterBar").querySelectorAll("[data-select-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBlockId = btn.dataset.selectBlock;
        saveState();
        renderBlocksView();
      });
    });

    const block = DATA.blocks.find((b) => b.id === state.activeBlockId) || DATA.blocks[0];
    if (!block) return;

    const doneCount = block.submodules.filter((m) => state.masteredModules.includes(m.id)).length;
    $("blockHeaderBanner").innerHTML = `
      <div>
        <span class="block-chip ${block.chipClass}">${escapeHtml(block.sources)}</span>
        <h2>${escapeHtml(block.title)}</h2>
        <p>${escapeHtml(block.description)}</p>
      </div>
      <div class="hero-actions">
        <span class="status-tag ${doneCount === block.submodules.length ? "known" : ""}">
          ${doneCount} / ${block.submodules.length} dominados
        </span>
        <button class="btn-primary btn-sm" type="button" id="bannerQuizBlockBtn">Evaluar este bloque</button>
      </div>
    `;

    $("bannerQuizBlockBtn").addEventListener("click", () => {
      $("quizScopeSelect").value = block.id;
      switchView("simulacro");
    });

    $("submodulesContainer").innerHTML = block.submodules
      .map((mod) => {
        const isMastered = state.masteredModules.includes(mod.id);
        const boxesHtml = (mod.boxes || [])
          .map(
            (box) => `
            <div class="concept-box">
              <h4>${escapeHtml(box.title)}</h4>
              <ul>${box.bullets.map((li) => `<li>${li}</li>`).join("")}</ul>
            </div>
          `
          )
          .join("");

        const tableHtml = mod.table
          ? `
            <div class="table-scroll">
              <table class="study-table">
                <thead>
                  <tr>${mod.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${mod.table.rows
                    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                    .join("")}
                </tbody>
              </table>
            </div>
          `
          : "";

        const diagramHtml = mod.diagramId ? renderDiagramSvg(mod.diagramId) : "";
        const trapHtml = mod.trap
          ? `<div class="trap-callout"><strong>⚠️ Trampa de parcial</strong>${escapeHtml(mod.trap)}</div>`
          : "";

        return `
          <article id="${mod.id}" class="submodule-card ${isMastered ? "mastered" : ""}">
            <div class="submodule-header">
              <div class="submodule-title-wrap">
                <h3>${escapeHtml(mod.title)}</h3>
              </div>
              <button class="master-toggle-btn ${isMastered ? "is-mastered" : ""}" type="button" data-toggle-master="${mod.id}">
                ${isMastered ? "✓ Dominado" : "Marcar como dominado"}
              </button>
            </div>
            <div class="submodule-body">
              <p class="submodule-lead">${escapeHtml(mod.lead)}</p>
              <div class="concept-grid">${boxesHtml}</div>
              ${tableHtml}
              ${diagramHtml}
              ${trapHtml}
            </div>
          </article>
        `;
      })
      .join("");

    $("submodulesContainer").querySelectorAll("[data-toggle-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleMaster;
        const idx = state.masteredModules.indexOf(id);
        if (idx >= 0) state.masteredModules.splice(idx, 1);
        else state.masteredModules.push(id);
        saveState();
        renderBlocksView();
      });
    });

    if (scrollToModuleId) {
      const targetEl = $(scrollToModuleId);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
    }
  }

  // Flashcards Engine
  function rebuildFlashcardOrder(shuffleList) {
    let filtered = DATA.flashcards.filter((c) => {
      if (fcState.block !== "all" && c.block !== fcState.block) return false;
      const isKnown = state.knownCards.includes(c.id);
      if (fcState.status === "known" && !isKnown) return false;
      if (fcState.status === "review" && isKnown) return false;
      return true;
    });

    if (shuffleList) {
      filtered = [...filtered];
      for (let i = filtered.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
      }
    }

    fcState.order = filtered;
    if (fcState.index >= fcState.order.length) fcState.index = 0;
    fcState.flipped = false;
  }

  function renderFlashcardsView(skipRebuild) {
    const filterOpts = [
      { id: "all", label: "Todos" },
      ...DATA.blocks.map((b) => ({ id: b.id, label: "Bloque " + b.number }))
    ];
    $("fcBlockFilter").innerHTML = filterOpts
      .map(
        (o) => `<button class="pill-btn ${fcState.block === o.id ? "active" : ""}" type="button" data-fc-block="${o.id}">${o.label}</button>`
      )
      .join("");

    $("fcBlockFilter").querySelectorAll("[data-fc-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        fcState.block = btn.dataset.fcBlock;
        fcState.index = 0;
        rebuildFlashcardOrder(false);
        renderFlashcardCardOnly();
        renderFlashcardsView(true);
      });
    });

    if (!skipRebuild) rebuildFlashcardOrder(false);
    renderFlashcardCardOnly();
  }

  function renderFlashcardCardOnly() {
    const cardBox = $("flashcardBox");
    cardBox.classList.toggle("flipped", fcState.flipped);

    if (fcState.order.length === 0) {
      $("fcCounterText").textContent = "0 tarjetas en este filtro";
      $("fcKnownBadge").textContent = "Sin tarjetas";
      $("fcKnownBadge").className = "status-tag";
      $("fcFrontBlock").textContent = "—";
      $("fcBackBlock").textContent = "—";
      $("fcFrontQuestion").textContent = "No hay tarjetas con el filtro actual. Cambia el estado o el bloque arriba.";
      $("fcBackAnswer").textContent = "—";
      $("fcBackNote").textContent = "";
      return;
    }

    const card = fcState.order[fcState.index];
    const meta = getBlockMeta(card.block);
    const isKnown = state.knownCards.includes(card.id);

    $("fcCounterText").textContent = `Tarjeta ${fcState.index + 1} de ${fcState.order.length}`;
    $("fcKnownBadge").textContent = isKnown ? "✓ Ya dominada" : "Pendiente de repaso";
    $("fcKnownBadge").className = "status-tag " + (isKnown ? "known" : "");

    $("fcFrontBlock").textContent = "Bloque " + meta.number + " · " + meta.shortTitle;
    $("fcFrontBlock").className = "block-chip " + meta.chipClass;
    $("fcBackBlock").textContent = "Bloque " + meta.number + " · " + meta.shortTitle;
    $("fcBackBlock").className = "block-chip " + meta.chipClass;

    $("fcFrontQuestion").textContent = card.front;
    $("fcBackAnswer").textContent = card.back;
    $("fcBackNote").textContent = card.note || "";
  }

  function flipFlashcard() {
    if (fcState.order.length === 0) return;
    fcState.flipped = !fcState.flipped;
    $("flashcardBox").classList.toggle("flipped", fcState.flipped);
  }

  function stepFlashcard(delta) {
    if (fcState.order.length === 0) return;
    fcState.index = (fcState.index + delta + fcState.order.length) % fcState.order.length;
    fcState.flipped = false;
    renderFlashcardCardOnly();
  }

  function markCurrentFlashcard(known) {
    if (fcState.order.length === 0) return;
    const card = fcState.order[fcState.index];
    const idx = state.knownCards.indexOf(card.id);
    if (known && idx < 0) state.knownCards.push(card.id);
    if (!known && idx >= 0) state.knownCards.splice(idx, 1);
    saveState();
    stepFlashcard(1);
  }

  // Quiz / Exam Simulator
  function renderQuizSetupInfo() {
    const missedCount = state.missedQuestionIds.length;
    $("quizMissedInfo").textContent =
      missedCount > 0
        ? `Tienes ${missedCount} pregunta(s) fallada(s) guardada(s) para repetir.`
        : "Aún no tienes preguntas falladas acumuladas.";
  }

  function buildQuizQuestions(scope) {
    let pool = [];
    if (scope === "all40") {
      pool = [...DATA.questions];
    } else if (scope === "mix20") {
      DATA.blocks.forEach((b) => {
        const bQs = DATA.questions.filter((q) => q.block === b.id);
        pool = pool.concat(bQs.slice(0, 5));
      });
    } else if (scope === "missed") {
      pool = DATA.questions.filter((q) => state.missedQuestionIds.includes(q.id));
    } else {
      pool = DATA.questions.filter((q) => q.block === scope);
    }

    // Shuffle copy
    const arr = [...pool];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function startQuiz() {
    const scope = $("quizScopeSelect").value;
    const modeRadio = document.querySelector('input[name="quizMode"]:checked');
    const mode = modeRadio ? modeRadio.value : "practice";
    const questions = buildQuizQuestions(scope);

    if (questions.length === 0) {
      alert("No hay preguntas disponibles para ese filtro (por ejemplo, aún no tienes preguntas falladas).");
      return;
    }

    stopQuizTimer();
    quizState = {
      active: true,
      mode,
      scope,
      questions,
      answers: {},
      index: 0,
      seconds: 0,
      timerId: null
    };

    $("quizSetupPanel").classList.add("hidden");
    $("quizResultsPanel").classList.add("hidden");
    $("quizRunnerPanel").classList.remove("hidden");

    quizState.timerId = setInterval(() => {
      quizState.seconds += 1;
      const mins = String(Math.floor(quizState.seconds / 60)).padStart(2, "0");
      const secs = String(quizState.seconds % 60).padStart(2, "0");
      $("quizTimerDisplay").textContent = `⏱ ${mins}:${secs}`;
    }, 1000);
    $("quizTimerDisplay").textContent = "⏱ 00:00";

    renderCurrentQuizQuestion();
  }

  function stopQuizTimer() {
    if (quizState.timerId) {
      clearInterval(quizState.timerId);
      quizState.timerId = null;
    }
  }

  function renderCurrentQuizQuestion() {
    const q = quizState.questions[quizState.index];
    const total = quizState.questions.length;
    const meta = getBlockMeta(q.block);
    const chosen = quizState.answers[q.id];
    const showImmediate = quizState.mode === "practice" && chosen !== undefined;

    $("quizProgressLabel").textContent = `Pregunta ${quizState.index + 1} de ${total}`;
    $("quizBlockTag").textContent = "Bloque " + meta.number + ": " + meta.shortTitle;
    $("quizBlockTag").className = "block-chip " + meta.chipClass;
    $("quizProgressBar").style.width = Math.round(((quizState.index + 1) / total) * 100) + "%";
    $("quizQuestionText").textContent = q.question;

    const letters = ["A", "B", "C", "D"];
    $("quizOptionsList").innerHTML = q.options
      .map((opt, idx) => {
        let cls = "option-btn";
        if (chosen === idx) cls += " selected";
        if (showImmediate) {
          if (idx === q.correctIndex) cls += " correct";
          else if (chosen === idx) cls += " wrong";
        }
        return `
          <button class="${cls}" type="button" data-opt-idx="${idx}" ${showImmediate ? "disabled" : ""}>
            <span class="option-letter">${letters[idx]}.</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");

    $("quizOptionsList").querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizState.answers[q.id] = Number(btn.dataset.optIdx);
        renderCurrentQuizQuestion();
      });
    });

    const expBox = $("quizExplanationBox");
    if (showImmediate) {
      const ok = chosen === q.correctIndex;
      expBox.innerHTML = `<strong>${ok ? "✓ Correcto" : "✕ Incorrecto"}:</strong> ${escapeHtml(q.explanation)}`;
      expBox.classList.remove("hidden");
    } else {
      expBox.classList.add("hidden");
    }

    $("quizPrevBtn").disabled = quizState.index === 0;
    const isLast = quizState.index === total - 1;
    $("quizNextBtn").classList.toggle("hidden", isLast);
    $("quizFinishBtn").classList.toggle("hidden", !isLast);
  }

  function finishQuiz() {
    stopQuizTimer();
    quizState.active = false;

    let correctCount = 0;
    const byBlock = {};
    DATA.blocks.forEach((b) => {
      byBlock[b.id] = { total: 0, correct: 0, meta: b };
    });

    quizState.questions.forEach((q) => {
      const chosen = quizState.answers[q.id];
      const ok = chosen === q.correctIndex;
      if (byBlock[q.block]) {
        byBlock[q.block].total += 1;
        if (ok) byBlock[q.block].correct += 1;
      }
      if (ok) {
        correctCount += 1;
        state.missedQuestionIds = state.missedQuestionIds.filter((id) => id !== q.id);
      } else if (!state.missedQuestionIds.includes(q.id)) {
        state.missedQuestionIds.push(q.id);
      }
    });

    const pct = Math.round((correctCount / quizState.questions.length) * 100);
    const prevBest = state.bestScoresByBlock[quizState.scope] || 0;
    if (pct > prevBest) state.bestScoresByBlock[quizState.scope] = pct;
    saveState();

    $("quizRunnerPanel").classList.add("hidden");
    $("quizResultsPanel").classList.remove("hidden");

    $("resultPercentText").textContent = pct + "%";
    $("resultFractionText").textContent = `${correctCount} / ${quizState.questions.length}`;
    $("resultHeadline").textContent =
      pct >= 80 ? "¡Excelente nivel para el parcial!" : pct >= 60 ? "Buen avance — refuerza tus fallos" : "Necesitas repasar los bloques con menor puntaje";

    const mins = Math.floor(quizState.seconds / 60);
    const secs = quizState.seconds % 60;
    $("resultSubtext").textContent = `Tiempo empleado: ${mins}m ${secs}s · Preguntas pendientes acumuladas: ${state.missedQuestionIds.length}.`;

    $("retryMissedBtn").classList.toggle("hidden", state.missedQuestionIds.length === 0);

    $("resultBreakdownGrid").innerHTML = Object.values(byBlock)
      .filter((item) => item.total > 0)
      .map((item) => {
        const bPct = Math.round((item.correct / item.total) * 100);
        return `
          <div class="breakdown-card">
            <span class="block-chip ${item.meta.chipClass}">Bloque ${item.meta.number}</span>
            <h4>${escapeHtml(item.meta.shortTitle)}</h4>
            <p><strong>${item.correct} / ${item.total}</strong> (${bPct}%)</p>
          </div>
        `;
      })
      .join("");

    const letters = ["A", "B", "C", "D"];
    $("resultReviewList").innerHTML = quizState.questions
      .map((q, idx) => {
        const chosen = quizState.answers[q.id];
        const ok = chosen === q.correctIndex;
        const chosenText = chosen != null ? `${letters[chosen]}. ${q.options[chosen]}` : "Sin responder";
        const rightText = `${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`;
        return `
          <div class="review-item ${ok ? "ok" : "bad"}">
            <div><strong>${idx + 1}. ${escapeHtml(q.question)}</strong></div>
            <div class="muted-text" style="margin-top:0.35rem;">
              Tu respuesta: <strong>${escapeHtml(chosenText)}</strong> · Correcta: <strong>${escapeHtml(rightText)}</strong>
            </div>
            <div style="margin-top:0.35rem; font-size:0.89rem;">${escapeHtml(q.explanation)}</div>
          </div>
        `;
      })
      .join("");
  }

  // Interactive Calculators
  function updateBogueCalc() {
    const cao = parseFloat($("bogueCaO").value) || 0;
    const sio2 = parseFloat($("bogueSiO2").value) || 0;
    const al2o3 = parseFloat($("bogueAl2O3").value) || 0;
    const fe2o3 = parseFloat($("bogueFe2O3").value) || 0;
    const so3 = parseFloat($("bogueSO3").value) || 0;
    const caoLibre = parseFloat($("bogueCaOLibre").value) || 0;

    if (al2o3 <= 0) {
      $("bogueOutput").innerHTML = `<span class="calc-badge badge-bad">Ingresa %Al₂O₃ &gt; 0</span>`;
      return;
    }

    const ratio = fe2o3 / al2o3;
    let c3s, c2s, c3a, c4af, ssVal = 0;

    if (ratio >= 0.64) {
      c3s = 4.071 * cao - 7.6 * sio2 - 6.718 * al2o3 - 1.43 * fe2o3 - 2.852 * so3;
      c2s = 2.867 * sio2 - 0.7544 * c3s;
      c3a = 2.65 * al2o3 - 1.692 * fe2o3;
      c4af = 3.043 * fe2o3;
    } else {
      c3s = 4.071 * cao - 7.6 * sio2 - 4.479 * al2o3 - 2.859 * fe2o3 - 2.852 * so3;
      c2s = 2.867 * sio2 - 0.7544 * c3s;
      c3a = 0;
      c4af = 0;
      ssVal = 2.1 * al2o3 + 1.702 * fe2o3;
    }

    const c3sNeto = c3s - 4.07 * caoLibre;
    const caoAlert =
      caoLibre > 2
        ? `<span class="calc-badge badge-bad">CaO libre &gt; 2 % (expansión/desintegración)</span>`
        : `<span class="calc-badge badge-ok">CaO libre ≤ 2 % (OK)</span>`;

    $("bogueOutput").innerHTML = `
      <div><strong>Relación %Fe₂O₃ / %Al₂O₃ = ${ratio.toFixed(3)}</strong>
        <span class="calc-badge ${ratio >= 0.64 ? "badge-ok" : "badge-warn"}">
          ${ratio >= 0.64 ? "≥ 0.64 (4 fases)" : "< 0.64 (C₃A = 0, solución sólida)"}
        </span>
      </div>
      <div style="margin-top:0.45rem;">
        C₃S bruto: <strong>${c3s.toFixed(2)} %</strong> · C₃S neto: <strong>${c3sNeto.toFixed(2)} %</strong><br>
        C₂S (Belita): <strong>${c2s.toFixed(2)} %</strong><br>
        ${
          ratio >= 0.64
            ? `C₃A (Celita): <strong>${c3a.toFixed(2)} %</strong> · C₄AF: <strong>${c4af.toFixed(2)} %</strong>`
            : `C₃A: <strong>0.00 %</strong> · ss(C₄AF + C₂F): <strong>${ssVal.toFixed(2)} %</strong>`
        }
      </div>
      <div style="margin-top:0.45rem;">${caoAlert}</div>
    `;
  }

  function updateMendelsonCalc() {
    const L0 = parseFloat($("mendL0").value) || 0;
    const M0 = parseFloat($("mendM0").value) || 0;
    const n = parseFloat($("mendN").value) || 0;
    if (L0 <= 0 || M0 <= 0 || n <= 0) {
      $("mendelsonOutput").innerHTML = `<span class="calc-badge badge-bad">Ingresa valores positivos</span>`;
      return;
    }
    const LrealMm = L0 / M0;
    const LrealUm = LrealMm * 1000;
    const NL0 = n / LrealUm;
    const LbarUm = 1 / NL0;
    const DbarUm = 1.57 * LbarUm;

    $("mendelsonOutput").innerHTML = `
      Longitud real (L₀/M₀): <strong>${LrealMm.toFixed(4)} mm (${LrealUm.toFixed(1)} μm)</strong><br>
      Densidad intersecciones N_L⁰: <strong>${NL0.toFixed(4)} μm⁻¹</strong><br>
      Longitud media L̄: <strong>${LbarUm.toFixed(2)} μm</strong><br>
      Tamaño de grano medio D̄ = 1.570·L̄: <strong>${DbarUm.toFixed(2)} μm</strong>
    `;
  }

  function updatePorosityAndEinstein() {
    const rhob = parseFloat($("poroRhob").value) || 0;
    const rhot = parseFloat($("poroRhot").value) || 0;
    if (rhot <= 0 || rhob <= 0 || rhob > rhot) {
      $("poroOutput").innerHTML = `<span class="calc-badge badge-warn">Verifica que 0 &lt; ρ_b ≤ ρ_t</span>`;
    } else {
      const fp = 1 - rhob / rhot;
      $("poroOutput").innerHTML = `Fracción de poros fₚ = <strong>${fp.toFixed(4)} (${(fp * 100).toFixed(2)} %)</strong> · Densidad relativa = <strong>${((rhob / rhot) * 100).toFixed(2)} %</strong>`;
    }

    const c = parseFloat($("einC").value);
    const eta0 = parseFloat($("einEta0").value) || 0;
    if (isNaN(c) || c < 0 || eta0 <= 0) {
      $("einOutput").innerHTML = `<span class="calc-badge badge-bad">Valores inválidos</span>`;
    } else {
      const etar = 1 + 2.5 * c;
      const eta = etar * eta0;
      const warn =
        c > 0.1
          ? `<span class="calc-badge badge-warn">Ojo: c &gt; 0.10 (Einstein pierde precisión fuera de régimen muy diluido)</span>`
          : `<span class="calc-badge badge-ok">Régimen diluido válido</span>`;
      $("einOutput").innerHTML = `ηᵣ = <strong>${etar.toFixed(3)}</strong> · η = <strong>${eta.toFixed(3)} cP</strong><div style="margin-top:0.35rem;">${warn}</div>`;
    }
  }

  function updateAlkalisAndGA() {
    const na = parseFloat($("alkNa").value) || 0;
    const k = parseFloat($("alkK").value) || 0;
    const totalAlk = na + 0.658 * k;
    const pass = totalAlk <= 0.6;
    $("alkOutput").innerHTML = `
      Álcalis totales = <strong>${totalAlk.toFixed(3)} %</strong>
      <span class="calc-badge ${pass ? "badge-ok" : "badge-bad"}">
        ${pass ? "≤ 0.6 % (Cumple)" : "> 0.6 % (Riesgo álcali–sílice)"}
      </span>
    `;

    const rel = parseFloat($("gaRel").value) || 0;
    if (rel <= 0 || rel > 1) {
      $("gaOutput").innerHTML = `<span class="calc-badge badge-bad">Ingresa 0 &lt; ρ*/ρₛ ≤ 1</span>`;
    } else {
      const eRel = Math.pow(rel, 2);
      const sRel = Math.pow(rel, 1.5);
      $("gaOutput").innerHTML = `E*/Eₛ ≈ <strong>${(eRel * 100).toFixed(2)} %</strong> · σ*/σₛ y K_IC* ≈ <strong>${(sRel * 100).toFixed(2)} %</strong>`;
    }
  }

  function updateAllCalculators() {
    updateBogueCalc();
    updateMendelsonCalc();
    updatePorosityAndEinstein();
    updateAlkalisAndGA();
  }

  function renderFormulasReference() {
    $("formulasReferenceGrid").innerHTML = DATA.formulas
      .map((f) => {
        const meta = getBlockMeta(f.block);
        return `
          <div class="formula-card">
            <span class="block-chip ${meta.chipClass}">Bloque ${meta.number}</span>
            <h4>${escapeHtml(f.title)}</h4>
            <div class="formula-eq">${escapeHtml(f.eq).replace(/\n/g, "<br>")}</div>
            <p class="muted-text" style="margin:0;">${escapeHtml(f.notes)}</p>
          </div>
        `;
      })
      .join("");
  }

  // Traps View
  function renderTrapsView() {
    const filterOpts = [
      { id: "all", label: "Todas (" + DATA.traps.length + ")" },
      ...DATA.blocks.map((b) => ({ id: b.id, label: "Bloque " + b.number }))
    ];
    $("trapsBlockFilter").innerHTML = filterOpts
      .map(
        (o) => `<button class="pill-btn ${trapsFilterBlock === o.id ? "active" : ""}" type="button" data-trap-block="${o.id}">${o.label}</button>`
      )
      .join("");

    $("trapsBlockFilter").querySelectorAll("[data-trap-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        trapsFilterBlock = btn.dataset.trapBlock;
        renderTrapsView();
      });
    });

    const list = DATA.traps.filter((t) => trapsFilterBlock === "all" || t.block === trapsFilterBlock);
    $("trapsGrid").innerHTML = list
      .map((t) => {
        const meta = getBlockMeta(t.block);
        return `
          <article class="trap-card">
            <span class="block-chip ${meta.chipClass}">Bloque ${meta.number} · ${escapeHtml(meta.shortTitle)}</span>
            <h3>${escapeHtml(t.title)}</h3>
            <div class="trap-myth"><strong>Error típico:</strong> ${escapeHtml(t.myth)}</div>
            <div class="trap-truth"><strong>Realidad de parcial:</strong> ${escapeHtml(t.truth)}</div>
          </article>
        `;
      })
      .join("");
  }

  // Global Search
  function performGlobalSearch(query) {
    const q = query.trim().toLowerCase();
    const dropdown = $("searchResultsDropdown");
    $("clearSearchBtn").classList.toggle("hidden", q.length === 0);

    if (q.length < 2) {
      dropdown.classList.add("hidden");
      dropdown.innerHTML = "";
      return;
    }

    const matches = [];

    DATA.blocks.forEach((b) => {
      b.submodules.forEach((m) => {
        const text = (m.title + " " + m.lead + " " + (m.trap || "") + " " + JSON.stringify(m.boxes || []) + " " + JSON.stringify(m.table || {})).toLowerCase();
        if (text.includes(q)) {
          matches.push({
            kind: "Submódulo · Bloque " + b.number,
            title: m.title,
            action: () => {
              state.activeBlockId = b.id;
              switchView("bloques");
              renderBlocksView(m.id);
            }
          });
        }
      });
    });

    DATA.traps.forEach((t) => {
      if ((t.title + " " + t.myth + " " + t.truth).toLowerCase().includes(q)) {
        matches.push({
          kind: "Trampa de Parcial",
          title: t.title,
          action: () => {
            trapsFilterBlock = t.block;
            switchView("trampas");
          }
        });
      }
    });

    DATA.formulas.forEach((f) => {
      if ((f.title + " " + f.eq + " " + f.notes).toLowerCase().includes(q)) {
        matches.push({
          kind: "Fórmula / Calculadora",
          title: f.title,
          action: () => switchView("calculadoras")
        });
      }
    });

    DATA.flashcards.forEach((c, idx) => {
      if ((c.front + " " + c.back + " " + (c.note || "")).toLowerCase().includes(q)) {
        matches.push({
          kind: "Flashcard",
          title: c.front,
          action: () => {
            fcState.block = "all";
            fcState.status = "all";
            rebuildFlashcardOrder(false);
            const foundIdx = fcState.order.findIndex((item) => item.id === c.id);
            fcState.index = foundIdx >= 0 ? foundIdx : idx % Math.max(1, fcState.order.length);
            switchView("flashcards");
          }
        });
      }
    });

    const limited = matches.slice(0, 12);
    if (limited.length === 0) {
      dropdown.innerHTML = `<div class="search-result-item"><span class="search-result-meta">Sin coincidencias para "${escapeHtml(query)}"</span></div>`;
    } else {
      dropdown.innerHTML = limited
        .map(
          (item, i) => `
          <button class="search-result-item" type="button" data-search-idx="${i}">
            <span class="search-result-meta">${escapeHtml(item.kind)}</span>
            <span>${escapeHtml(item.title)}</span>
          </button>
        `
        )
        .join("");

      dropdown.querySelectorAll("[data-search-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.searchIdx);
          dropdown.classList.add("hidden");
          limited[idx].action();
        });
      });
    }

    dropdown.classList.remove("hidden");
  }

  // Initialization & Event Wiring
  function init() {
    applyTheme(state.theme);
    updateGlobalMastery();

    // Sidebar & view buttons
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll("[data-go-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goView));
    });
    document.querySelectorAll("[data-quick-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBlockId = btn.dataset.quickBlock;
        switchView("bloques");
      });
    });

    $("openSidebarBtn").addEventListener("click", openMobileSidebar);
    $("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
    $("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

    $("themeToggleBtn").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    $("resetProgressBtn").addEventListener("click", () => {
      if (confirm("¿Reiniciar todo tu progreso guardado (submódulos dominados, flashcards y puntajes)?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = { ...defaultState, theme: state.theme };
        saveState();
        updateGlobalMastery();
        switchView(state.lastView);
      }
    });

    // Global Search
    $("globalSearchInput").addEventListener("input", (e) => performGlobalSearch(e.target.value));
    $("clearSearchBtn").addEventListener("click", () => {
      $("globalSearchInput").value = "";
      performGlobalSearch("");
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        $("searchResultsDropdown").classList.add("hidden");
      }
    });

    // Flashcards controls
    $("flashcardBox").addEventListener("click", flipFlashcard);
    $("fcPrevBtn").addEventListener("click", () => stepFlashcard(-1));
    $("fcNextBtn").addEventListener("click", () => stepFlashcard(1));
    $("fcMarkKnownBtn").addEventListener("click", () => markCurrentFlashcard(true));
    $("fcMarkReviewBtn").addEventListener("click", () => markCurrentFlashcard(false));
    $("fcStatusFilter").addEventListener("change", (e) => {
      fcState.status = e.target.value;
      fcState.index = 0;
      rebuildFlashcardOrder(false);
      renderFlashcardCardOnly();
    });
    $("fcShuffleBtn").addEventListener("click", () => {
      fcState.index = 0;
      rebuildFlashcardOrder(true);
      renderFlashcardCardOnly();
    });

    document.addEventListener("keydown", (e) => {
      if (state.lastView !== "flashcards") return;
      if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        flipFlashcard();
      } else if (e.code === "ArrowRight") {
        stepFlashcard(1);
      } else if (e.code === "ArrowLeft") {
        stepFlashcard(-1);
      }
    });

    // Quiz controls
    $("startQuizBtn").addEventListener("click", startQuiz);
    $("quitQuizBtn").addEventListener("click", () => {
      stopQuizTimer();
      quizState.active = false;
      $("quizRunnerPanel").classList.add("hidden");
      $("quizResultsPanel").classList.add("hidden");
      $("quizSetupPanel").classList.remove("hidden");
      renderQuizSetupInfo();
    });
    $("quizPrevBtn").addEventListener("click", () => {
      if (quizState.index > 0) {
        quizState.index -= 1;
        renderCurrentQuizQuestion();
      }
    });
    $("quizNextBtn").addEventListener("click", () => {
      if (quizState.index < quizState.questions.length - 1) {
        quizState.index += 1;
        renderCurrentQuizQuestion();
      }
    });
    $("quizFinishBtn").addEventListener("click", finishQuiz);
    $("retryAllBtn").addEventListener("click", () => {
      $("quizResultsPanel").classList.add("hidden");
      $("quizSetupPanel").classList.remove("hidden");
      renderQuizSetupInfo();
    });
    $("retryMissedBtn").addEventListener("click", () => {
      $("quizScopeSelect").value = "missed";
      startQuiz();
    });

    // Calculators listeners
    ["bogueCaO", "bogueSiO2", "bogueAl2O3", "bogueFe2O3", "bogueSO3", "bogueCaOLibre"].forEach((id) => {
      $(id).addEventListener("input", updateBogueCalc);
    });
    $("boguePresetBtn").addEventListener("click", () => {
      $("bogueCaO").value = "63.8";
      $("bogueSiO2").value = "21.5";
      $("bogueAl2O3").value = "6.2";
      $("bogueFe2O3").value = "2.9";
      $("bogueSO3").value = "2.0";
      $("bogueCaOLibre").value = "1.1";
      updateBogueCalc();
    });

    ["mendL0", "mendM0", "mendN"].forEach((id) => {
      $(id).addEventListener("input", updateMendelsonCalc);
    });
    $("mendelsonPresetBtn").addEventListener("click", () => {
      $("mendL0").value = "200";
      $("mendM0").value = "400";
      $("mendN").value = "50";
      updateMendelsonCalc();
    });

    ["poroRhob", "poroRhot", "einC", "einEta0"].forEach((id) => {
      $(id).addEventListener("input", updatePorosityAndEinstein);
    });

    ["alkNa", "alkK", "gaRel"].forEach((id) => {
      $(id).addEventListener("input", updateAlkalisAndGA);
    });

    switchView(state.lastView);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
