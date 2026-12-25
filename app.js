// The Financial Prompt Guide — Interactive 5-Tool Reference Book & Plan Builder
// Educational reference only — NOT financial, investment, tax, or legal advice.

(function () {
  const DATA = window.FINANCE_DATA;
  const CHARTS = window.FINANCE_CHARTS;
  const SANDBOX = window.FINANCE_SANDBOX;
  const TOOLS = DATA.tools;

  const STORAGE_PLANS_KEY = "fpg_saved_plans_v1";
  const STORAGE_STARRED_KEY = "fpg_starred_v1";
  const STORAGE_THEME_KEY = "fpg_theme_v1";

  function safeGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); return true; } catch { return false; }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Safely formats inline `code`, **bold**, and *italic* without touching math multiplication operators!
  function formatProse(str) {
    let s = esc(str);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^\s*](?:[^*]*[^\s*])?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[\s([{"'—–-]|&#39;|&quot;)\*([^\s*=](?:[^*]*[^\s*])?)\*(?=$|[\s.,;:!?)\]}"'—–-]|&#39;|&quot;)/g, "$1<em>$2</em>");
    return s;
  }

  const state = {
    search: "",
    activeChapter: "all",
    onlyStarred: false,
    globalTab: "tool", // 'tool' | 'math' | 'pitfall'
    activeTool: "plain", // 'plain' | 'sheets' | 'python' | 'sql' | 'audit'
    shortlist: ["zero-based-budgeting", "emergency-fund-runway", "index-funds-expense-ratios", "fee-drag-aum"],
    builderMode: "tool", // 'tool' | 'checklist' | 'audit'
    builderTool: "plain",
    builderSubject: "A $65,000/yr household building a 6-month emergency runway, clearing 22% APR debt, and automating low-fee index investing",
    builderNotes: "",
    builderGuardrails: true,
    guideName: "",
    activeGuideId: null,
    savedGuides: [],
    starred: [],
    splitPairs: {
      "comp-01": { left: 0, right: 3 },
      "comp-02": { left: 0, right: 2 },
      "comp-03": { left: 0, right: 2 }
    }
  };

  function getToolObj(id) {
    return TOOLS.find((t) => t.id === id) || TOOLS[0];
  }

  function applyTheme(theme, persist) {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.textContent = mode === "dark" ? "☀" : "☾";
      const lbl = mode === "dark" ? "Switch to Light mode" : "Switch to Dark mode";
      btn.title = lbl;
      btn.setAttribute("aria-label", lbl);
      btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }
    if (persist) safeSet(STORAGE_THEME_KEY, mode);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function copyText(text, btn) {
    const done = () => {
      if (btn) {
        const orig = btn.textContent;
        btn.classList.add("copied");
        btn.textContent = "Copied!";
        setTimeout(() => { btn.classList.remove("copied"); btn.textContent = orig; }, 1300);
      }
      showToast("Copied to clipboard");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch {}
    document.body.removeChild(ta);
    cb();
  }

  function hydrateStorage() {
    const validIds = new Set(DATA.terms.map((t) => t.id));
    const rawStarred = safeGet(STORAGE_STARRED_KEY, []);
    state.starred = Array.isArray(rawStarred) ? rawStarred.filter((id) => validIds.has(id)) : [];
    const rawGuides = safeGet(STORAGE_PLANS_KEY, []);
    state.savedGuides = Array.isArray(rawGuides)
      ? rawGuides.filter((g) => g && typeof g === "object").map((g) => ({
          id: String(g.id || `plan-${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40),
          name: String(g.name || "Untitled Plan").slice(0, 80),
          tool: TOOLS.some((t) => t.id === g.tool) ? g.tool : "plain",
          mode: ["tool", "checklist", "audit"].includes(g.mode) ? g.mode : "tool",
          subject: String(g.subject || "").slice(0, 400),
          notes: String(g.notes || "").slice(0, 1200),
          guardrails: Boolean(g.guardrails),
          terms: Array.isArray(g.terms) ? g.terms.filter((id) => validIds.has(id)).slice(0, 32) : []
        })).slice(0, 30)
      : [];
  }

  // ---------------- RENDER: TOC ----------------
  function renderTOC() {
    const chRoot = document.getElementById("toc-chapters");
    let chHtml = "";
    DATA.acts.forEach((act) => {
      chHtml += `<li class="toc-act-divider"><span class="toc-act-tag">${esc(act.num)} — ${esc(act.title)}</span><span class="toc-act-sub">${esc(act.subtitle.split(":")[0])}</span></li>`;
      DATA.chapters.filter((c) => c.act === act.id).forEach((ch) => {
        chHtml += `<li><a href="#${ch.id}"><span class="toc-num">${esc(ch.num)}</span><span class="toc-name">${esc(ch.title)}<span class="toc-desc">${esc(ch.desc)}</span></span><span class="toc-range">${esc(ch.range)}</span></a></li>`;
      });
    });
    chRoot.innerHTML = chHtml;

    const compRoot = document.getElementById("toc-comparisons");
    compRoot.innerHTML = `
      <li><a href="#playbook"><span class="toc-num">WF</span><span class="toc-name">Financial Workflow Playbook<span class="toc-desc">6 reusable audit &amp; modeling templates synced to your tool</span></span><span class="toc-range">6 templates</span></a></li>
      <li><a href="#diagnose"><span class="toc-num">FX</span><span class="toc-name">Diagnose My Numbers<span class="toc-desc">${DATA.diagnose.length} real-world money traps mapped directly to formulas &amp; fixes</span></span><span class="toc-range">${DATA.diagnose.length} fixes</span></a></li>
      <li><a href="#sandbox"><span class="toc-num">LB</span><span class="toc-name">Live Financial Sandbox<span class="toc-desc">Interactive compounding, inflation &amp; fee-drag sliders</span></span><span class="toc-range">Interactive</span></a></li>
      <li><a href="#rosetta"><span class="toc-num">5T</span><span class="toc-name">5-Tool Financial Rosetta Stone<span class="toc-desc">16 core metrics translated across Math, Sheets, Python &amp; SQL</span></span><span class="toc-range">16 rows</span></a></li>
    ` + DATA.comparisons.map((c, idx) => `
      <li><a href="#${c.id}"><span class="toc-num">C${idx + 1}</span><span class="toc-name">${esc(c.title)}<span class="toc-desc">${esc(c.eyebrow)}</span></span><span class="toc-range">${c.shots.length} charts</span></a></li>
    `).join("");
  }

  // ---------------- RENDER: GLOBAL TOOL BAR ----------------
  function renderGlobalToolBar() {
    const el = document.getElementById("global-tool-bar");
    if (!el) return;
    el.innerHTML = `<span class="engine-bar-label">Target Tool:</span>` + TOOLS.map((t) =>
      `<button type="button" class="engine-pill ${t.id === state.activeTool ? "active" : ""}" data-global-tool="${t.id}">${esc(t.label)}</button>`
    ).join("");
  }

  // ---------------- RENDER: PLAYBOOK ----------------
  function renderPlaybook() {
    const root = document.getElementById("playbook-root");
    const lbl = document.getElementById("playbook-tool-label");
    const tObj = getToolObj(state.activeTool);
    if (lbl) lbl.textContent = `Synced to ${tObj.label}`;
    root.innerHTML = DATA.playbook.map((p) => {
      const text = p.prompts[state.activeTool] || p.prompts.plain;
      return `
        <article class="vibe-card">
          <div class="vibe-card-head">
            <span class="vibe-tag">${esc(p.tag)}</span>
            <button type="button" class="btn-copy" data-copy-raw="${esc(text)}">Copy ${esc(tObj.short)}</button>
          </div>
          <h3 class="vibe-title">${esc(p.title)}</h3>
          <p class="vibe-when">${formatProse(p.when)}</p>
          <div class="vibe-prompt-box"><p class="prompt-code">${esc(text)}</p></div>
        </article>`;
    }).join("");
  }

  // ---------------- RENDER: DIAGNOSE MY NUMBERS ----------------
  function renderDiagnose() {
    const root = document.getElementById("diagnose-root");
    const tObj = getToolObj(state.activeTool);
    const termMap = Object.fromEntries(DATA.terms.map((t) => [t.id, t]));
    root.innerHTML = DATA.diagnose.map((d) => {
      const code = (d.toolFix && d.toolFix[state.activeTool]) || d.toolFix.plain;
      const links = d.relatedTerms.map((id) => {
        const t = termMap[id];
        return t ? `<a href="#term-${t.id}" class="trouble-term-link">${esc(t.num)} ${esc(t.title)}</a>` : "";
      }).join("");
      return `
        <article class="trouble-card">
          <h3 class="trouble-symptom">${esc(d.symptom)}</h3>
          <p class="trouble-cause"><strong>Why it happens:</strong> ${formatProse(d.cause)}</p>
          <p class="trouble-fix"><strong>Core Fix:</strong> ${formatProse(d.fix)}</p>
          <div class="trouble-links">${links}</div>
          <div class="vibe-prompt-box"><p class="prompt-code">${esc(code)}</p></div>
          <div class="trouble-actions">
            <button type="button" class="btn-copy btn-copy-primary" data-copy-raw="${esc(code)}">Copy ${esc(tObj.short)} Fix</button>
            <button type="button" class="btn-copy btn-copy-gold" data-load-fix="${d.id}">+ Load in Builder</button>
          </div>
        </article>`;
    }).join("");
  }

  // ---------------- RENDER: ROSETTA STONE ----------------
  function renderRosetta() {
    const tbl = document.getElementById("rosetta-table");
    const colActive = (k) => (state.activeTool === k ? "rosetta-col-active" : "");
    tbl.innerHTML = `
      <thead><tr>
        <th>Concept</th>
        <th>Plain English</th>
        <th>Core Math</th>
        <th>Excel / Sheets</th>
        <th>Python (pandas/np)</th>
        <th>SQL</th>
      </tr></thead>
      <tbody>
        ${DATA.rosetta.map((r) => `
          <tr>
            <td><a href="#term-${r.id}" class="rosetta-concept-link">${esc(r.name)}</a></td>
            <td class="${colActive("plain")}">${esc(r.plain)}</td>
            <td><code>${esc(r.math)}</code></td>
            <td class="${colActive("sheets")}"><code>${esc(r.sheets)}</code></td>
            <td class="${colActive("python")}"><code>${esc(r.python)}</code></td>
            <td class="${colActive("sql")}"><code>${esc(r.sql)}</code></td>
          </tr>
        `).join("")}
      </tbody>`;
  }

  // ---------------- RENDER: COMPARISONS ----------------
  function renderComparisons() {
    const root = document.getElementById("comparisons-root");
    root.innerHTML = DATA.comparisons.map((c) => {
      const pair = state.splitPairs[c.id] || { left: 0, right: c.shots.length - 1 };
      const leftShot = c.shots[pair.left] || c.shots[0];
      const rightShot = c.shots[pair.right] || c.shots[c.shots.length - 1];
      const opts = (selIdx) => c.shots.map((s, idx) => `<option value="${idx}" ${idx === selIdx ? "selected" : ""}>${esc(s.badge)} — ${esc(s.title)}</option>`).join("");

      return `
        <section class="editorial-sheet" id="${c.id}">
          <div class="section-header">
            <div>
              <p class="eyebrow">${esc(c.eyebrow)}</p>
              <h2 class="section-title">${esc(c.title)}</h2>
            </div>
            <button type="button" class="btn-copy btn-copy-gold" data-open-fs="${c.id}">Full-Screen Compare</button>
          </div>
          <div class="tldr-banner"><span class="tldr-label">TL;DR</span>${formatProse(c.tldr)}</div>

          <div class="split-compare-box">
            <div class="split-compare-head">
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="split-compare-pill">Interactive Split</span>
                <span style="font-size:12px;color:var(--ink-muted);">Drag handle to compare two scenarios directly</span>
              </div>
              <div class="split-selectors">
                <label class="split-select-group">Left: <select class="split-select" data-split-select="${c.id}" data-side="left">${opts(pair.left)}</select></label>
                <label class="split-select-group">Right: <select class="split-select" data-split-select="${c.id}" data-side="right">${opts(pair.right)}</select></label>
              </div>
            </div>
            <div class="split-stage" data-split-stage="${c.id}" style="--split:50%;" tabindex="0" role="slider" aria-label="Before and after split slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
              <div class="split-layer split-layer-after"><canvas data-chart-id="${rightShot.chartId}" width="960" height="540"></canvas></div>
              <div class="split-layer split-layer-before"><canvas data-chart-id="${leftShot.chartId}" width="960" height="540"></canvas></div>
              <div class="split-divider"><div class="split-handle">&harr;</div></div>
              <span class="split-tag split-tag-left">${esc(leftShot.badge)}</span>
              <span class="split-tag split-tag-right">${esc(rightShot.badge)}</span>
            </div>
          </div>

          <div class="comparison-grid cols-${c.cols}">
            ${c.shots.map((s) => `
              <article class="comp-card">
                <div class="comp-media" data-zoom-chart="${s.chartId}" data-zoom-caption="${esc(s.badge + ': ' + s.title + ' — ' + s.note)}">
                  <canvas data-chart-id="${s.chartId}" width="720" height="540"></canvas>
                </div>
                <div class="comp-body">
                  <span class="comp-badge">${esc(s.badge)}</span>
                  <h3 class="comp-title">${esc(s.title)}</h3>
                  <p class="comp-note">${formatProse(s.note)}</p>
                  <div class="vibe-prompt-box"><p class="prompt-code">${esc(s.prompt)}</p></div>
                  <div><button type="button" class="btn-copy" data-copy-raw="${esc(s.prompt)}">Copy Prompt</button></div>
                </div>
              </article>
            `).join("")}
          </div>
        </section>`;
    }).join("");
  }

  // ---------------- RENDER: CHAPTER PILLS & GLOSSARY ----------------
  function renderChapterPills() {
    const root = document.getElementById("chapter-pills");
    root.innerHTML = `<button type="button" class="chapter-pill ${state.activeChapter === "all" ? "active" : ""}" data-chapter="all">All ${DATA.chapters.length} Chapters (${DATA.terms.length})</button>` +
      DATA.chapters.map((ch) =>
        `<button type="button" class="chapter-pill ${state.activeChapter === ch.id ? "active" : ""}" data-chapter="${ch.id}">${esc(ch.num)} ${esc(ch.title)}</button>`
      ).join("");
  }

  function getFilteredTerms() {
    const q = state.search.trim().toLowerCase();
    return DATA.terms.filter((t) => {
      if (state.activeChapter !== "all" && t.chapter !== state.activeChapter) return false;
      if (state.onlyStarred && !state.starred.includes(t.id)) return false;
      if (!q) return true;
      const hay = `${t.num} ${t.title} ${t.tldr} ${t.inDepth} ${t.coreMath} ${t.level} ${t.prompts.plain} ${t.prompts.sheets}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function updateFilterIndicators(shownCount) {
    const total = DATA.terms.length;
    const statusText = `Showing ${shownCount} of ${total} terms`;
    const r1 = document.getElementById("results-count");
    const r2 = document.getElementById("filters-sheet-count");
    if (r1) r1.textContent = statusText;
    if (r2) r2.textContent = statusText;

    const activeCount = (state.search.trim() ? 1 : 0) + (state.activeChapter !== "all" ? 1 : 0) + (state.onlyStarred ? 1 : 0);
    const badge = document.getElementById("footer-filter-badge");
    const fBtn = document.getElementById("footer-filters-btn");
    const clearBtn = document.getElementById("glossary-clear-filters-btn");
    if (badge) { badge.style.display = activeCount ? "inline-block" : "none"; badge.textContent = String(activeCount); }
    if (fBtn) fBtn.classList.toggle("active", activeCount > 0);
    if (clearBtn) clearBtn.style.display = activeCount > 0 ? "inline-block" : "none";

    const starCount = document.getElementById("starred-count");
    const starBtn = document.getElementById("starred-filter-btn");
    if (starCount) starCount.textContent = String(state.starred.length);
    if (starBtn) starBtn.classList.toggle("btn-copy-primary", state.onlyStarred);
  }

  function renderPairsRow(t) {
    const ids = (t.pairsWith || []).filter(Boolean);
    if (!ids.length) return "";
    const pills = ids.map((pid) => {
      const pt = DATA.terms.find((x) => x.id === pid);
      if (!pt) return "";
      const shortName = pt.title.split("(")[0].trim();
      return `<a class="pair-chip" href="#term-${pt.id}" data-jump-term="${pt.id}" title="Jump to #${esc(pt.num)} ${esc(pt.title)}"><span class="pair-chip-num">#${esc(pt.num)}</span>${esc(shortName)}</a>`;
    }).filter(Boolean).join("");
    if (!pills) return "";
    const comboIds = [t.id, ...ids].join(",");
    return `
      <div class="pairs-well-row" aria-label="Pairs well with">
        <span class="pairs-label">Pairs Well With</span>
        <div class="pairs-chips">
          ${pills}
          <button type="button" class="pair-stack-btn" data-stack-combo="${esc(comboIds)}" title="Add this concept and its paired companions to the Plan Builder">+ Stack Combo</button>
        </div>
      </div>`;
  }

  function renderGlossary() {
    const root = document.getElementById("chapters-root");
    const filtered = getFilteredTerms();
    updateFilterIndicators(filtered.length);

    if (filtered.length === 0) {
      root.innerHTML = `<div class="editorial-sheet" style="text-align:center;padding:42px;"><h3 style="font-family:var(--font-serif);margin:0 0 8px;">No matching financial terms</h3><p style="color:var(--ink-muted);margin:0 0 14px;">Try clearing your search or switching back to All ${DATA.chapters.length} Chapters.</p><button type="button" class="btn-copy btn-copy-primary" id="empty-reset-btn">Reset Filters</button></div>`;
      return;
    }

    const byChapter = {};
    filtered.forEach((t) => { (byChapter[t.chapter] = byChapter[t.chapter] || []).push(t); });

    const tObj = getToolObj(state.activeTool);
    let html = "";
    DATA.acts.forEach((act) => {
      const actChs = DATA.chapters.filter((c) => c.act === act.id && byChapter[c.id]);
      if (!actChs.length) return;
      html += `<div class="act-banner"><p class="act-banner-eyebrow">${esc(act.num)}</p><h2>${esc(act.title)}</h2><p>${esc(act.subtitle)}</p></div>`;
      actChs.forEach((ch) => {
        html += `<div class="chapter-banner" id="${ch.id}"><p class="chapter-banner-eyebrow">Chapter ${esc(ch.num)} &middot; ${esc(ch.range)}</p><h3>${esc(ch.title)}</h3><p>${esc(ch.desc)}</p></div>`;
        byChapter[ch.id].forEach((t) => {
          const inBuilder = state.shortlist.includes(t.id);
          const isStarred = state.starred.includes(t.id);
          const toolText = t.prompts[state.activeTool] || t.prompts.plain;
          const paras = t.inDepth.split("\n\n").map((p) => {
            const lines = p.split("\n").map((l) => l.trim()).filter(Boolean);
            if (lines.length > 0 && lines.every((l) => l.startsWith("- "))) {
              return `<ul class="term-bullets">${lines.map((l) => `<li>${formatProse(l.slice(2))}</li>`).join("")}</ul>`;
            }
            return `<p>${formatProse(p)}</p>`;
          }).join("");
          html += `
            <article class="term-card" id="term-${t.id}">
              <div class="term-media-col">
                <div class="term-photo-wrap" data-zoom-chart="${t.chartId}" data-zoom-caption="${esc(t.num + ' · ' + t.title + ' — ' + t.whatToLookFor)}">
                  <canvas data-chart-id="${t.chartId}" width="640" height="640"></canvas>
                </div>
                <div class="term-meta-row">
                  <span class="level-pill">Level: ${esc(t.level)}</span>
                  <span>Computed chart &middot; Click to zoom</span>
                </div>
                <button type="button" class="btn btn-builder-toggle ${inBuilder ? "in-builder" : ""}" data-toggle-term="${t.id}">
                  ${inBuilder ? "&#10003; In Plan Builder" : "+ Add to Plan Builder"}
                </button>
              </div>
              <div>
                <div class="term-head">
                  <div>
                    <p class="term-eyebrow">${esc(t.num)} &nbsp;/&nbsp; ${esc(ch.title)}</p>
                    <h4 class="term-title">${esc(t.title)}</h4>
                  </div>
                  <button type="button" class="btn-star ${isStarred ? "starred" : ""}" data-star-term="${t.id}">${isStarred ? "&#9733; Starred" : "&#9734; Star"}</button>
                </div>
                <div class="term-tldr"><strong>TL;DR</strong> &nbsp;${formatProse(t.tldr)}</div>
                <div class="term-indepth">${paras}</div>
                <div class="term-callouts">
                  <div class="callout-mini"><strong class="callout-mini-head">What to Look For in the Chart</strong>${formatProse(t.whatToLookFor)}</div>
                  <div class="callout-mini"><strong class="callout-mini-head">Best-Results Rule</strong>${formatProse(t.bestRule)}</div>
                </div>
                ${renderPairsRow(t)}
                <div class="prompt-workbench" data-term-workbench="${t.id}">
                  <div class="prompt-tabs">
                    <div class="prompt-tab-group">
                      <button type="button" class="prompt-tab ${state.globalTab === "tool" ? "active" : ""}" data-card-tab="tool">Tool Formula / Prompt</button>
                      <button type="button" class="prompt-tab ${state.globalTab === "math" ? "active" : ""}" data-card-tab="math">Core Math</button>
                      <button type="button" class="prompt-tab ${state.globalTab === "pitfall" ? "active" : ""}" data-card-tab="pitfall">Common Pitfall</button>
                    </div>
                    <button type="button" class="btn-copy" data-copy-card="${t.id}">Copy Active</button>
                  </div>
                  <div class="prompt-panel ${state.globalTab === "tool" ? "active" : ""}" data-panel="tool">
                    <div class="card-engine-strip">
                      ${TOOLS.map((tl) => `<button type="button" class="card-eng-btn ${tl.id === state.activeTool ? "active" : ""}" data-global-tool="${tl.id}">${esc(tl.short)}</button>`).join("")}
                      <span class="engine-lang-tag">${esc(tObj.lang)}</span>
                    </div>
                    <p class="prompt-code" data-copy-source>${esc(toolText)}</p>
                  </div>
                  <div class="prompt-panel ${state.globalTab === "math" ? "active" : ""}" data-panel="math">
                    <p class="prompt-code" data-copy-source>${esc(t.coreMath)}</p>
                  </div>
                  <div class="prompt-panel ${state.globalTab === "pitfall" ? "active" : ""}" data-panel="pitfall">
                    <p class="prompt-code" data-copy-source>${formatProse(t.pitfall)}</p>
                  </div>
                </div>
              </div>
            </article>`;
        });
      });
    });

    root.innerHTML = html;
    CHARTS.renderAll();
  }

  // ---------------- PLAN & PROMPT BUILDER ----------------
  function buildMasterOutput() {
    const terms = state.shortlist.map((id) => DATA.terms.find((t) => t.id === id)).filter(Boolean);
    const tObj = getToolObj(state.builderTool);
    const subj = state.builderSubject.trim() || "my personal or business financial scenario";
    const lines = [];

    lines.push(`# Financial Plan & Prompt Spec — ${tObj.label}`);
    lines.push(`Scenario: ${subj}`);
    if (state.builderNotes.trim()) lines.push(`Constraints & Assumptions: ${state.builderNotes.trim()}`);
    lines.push("");

    if (state.builderMode === "checklist") {
      lines.push("## Step-by-Step Verification Checklist");
      terms.forEach((t, i) => {
        lines.push(`${i + 1}. [ ] ${t.title} (#${t.num}) — ${t.bestRule.replace(/\*\*/g, "")}`);
        lines.push(`    Formula: ${t.coreMath.split("\n")[0]}`);
      });
    } else if (state.builderMode === "audit") {
      lines.push("## Adversarial Stress-Test & Red-Flag Audit");
      lines.push("Review my numbers critically against each check below and flag every optimistic assumption or hidden drag:");
      terms.forEach((t, i) => {
        lines.push(`${i + 1}. ${t.title}: ${t.prompts.audit}`);
      });
    } else {
      lines.push(`## Combined ${tObj.label} Prompts & Formulas`);
      terms.forEach((t, i) => {
        lines.push(`### ${i + 1}. ${t.title} (#${t.num})`);
        lines.push(t.prompts[state.builderTool] || t.prompts.plain);
        lines.push("");
      });
    }

    if (state.builderGuardrails) {
      lines.push("---");
      lines.push("Guardrails: Show every intermediate assumption explicitly, match nominal vs. real rates consistently, verify current-year statutory tax rules independently, and treat all output as educational modeling only—NOT personalized financial, investment, tax, or legal advice.");
    }
    return lines.join("\n");
  }

  function renderSavedGuides() {
    const list = document.getElementById("saved-guides-list");
    const cnt = document.getElementById("saved-guides-count");
    if (cnt) cnt.textContent = `(${state.savedGuides.length})`;
    if (!state.savedGuides.length) {
      list.innerHTML = `<div class="saved-guides-empty">No local plans saved yet. Name your stack above and click <strong>Save Locally</strong> (stays strictly inside your browser).</div>`;
      return;
    }
    list.innerHTML = state.savedGuides.map((g) => `
      <div class="saved-guide-item ${g.id === state.activeGuideId ? "active" : ""}">
        <div class="saved-guide-top">
          <span class="saved-guide-name">${esc(g.name)}</span>
          <span class="saved-guide-eng">${esc(g.tool)}</span>
        </div>
        <div class="saved-guide-meta"><span>${g.terms.length} concepts</span></div>
        <div class="saved-guide-actions">
          <button type="button" class="saved-guide-btn" data-load-plan="${g.id}">Load</button>
          <button type="button" class="saved-guide-btn danger" data-del-plan="${g.id}">Delete</button>
        </div>
      </div>`).join("");
  }

  function renderBuilder() {
    document.getElementById("builder-count").textContent = String(state.shortlist.length);
    document.getElementById("builder-tool").value = state.builderTool;
    document.querySelectorAll("[data-builder-mode]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-builder-mode") === state.builderMode));

    const chips = document.getElementById("builder-selected-chips");
    if (!state.shortlist.length) {
      chips.innerHTML = `<span style="font-size:12px;color:var(--ink-soft);">Click "+ Add to Plan Builder" on any term card to stack concepts here.</span>`;
    } else {
      chips.innerHTML = state.shortlist.map((id) => {
        const t = DATA.terms.find((x) => x.id === id);
        return t ? `<span class="selected-chip">${esc(t.num)} ${esc(t.title)} <button type="button" style="border:none;background:none;cursor:pointer;color:inherit;font-weight:800;" data-remove-term="${id}" aria-label="Remove">&times;</button></span>` : "";
      }).join("");
    }

    // Advisor checks
    const adv = document.getElementById("builder-advisor");
    const alerts = DATA.advisorRules.filter((r) => {
      const hasAll = (r.whenAll || []).every((id) => state.shortlist.includes(id));
      const missingOk = !r.missingAny || r.missingAny.some((id) => !state.shortlist.includes(id));
      return hasAll && missingOk;
    });
    adv.innerHTML = alerts.map((a) => `<div class="advisor-card ${a.type}"><strong>${esc(a.title)}</strong><div>${esc(a.text)}</div></div>`).join("");

    document.getElementById("builder-presets").innerHTML = DATA.builderPresets.map((p, i) =>
      `<button type="button" class="preset-chip" data-preset-idx="${i}">${esc(p.label)}</button>`
    ).join("");
    document.getElementById("builder-starter-kits").innerHTML = DATA.starterKits.map((k) =>
      `<button type="button" class="preset-chip" data-kit-id="${k.id}">${esc(k.label)}</button>`
    ).join("");

    document.getElementById("master-prompt-output").textContent = buildMasterOutput();
    renderSavedGuides();
  }

  function setGlobalTool(toolId) {
    if (!TOOLS.some((t) => t.id === toolId)) return;
    state.activeTool = toolId;
    state.builderTool = toolId;
    const sel = document.getElementById("footer-tool-select");
    if (sel) sel.value = toolId;
    renderGlobalToolBar();
    renderPlaybook();
    renderDiagnose();
    renderRosetta();
    renderGlossary();
    renderBuilder();
    if (SANDBOX) SANDBOX.setTool(toolId, getToolObj(toolId).short);
    showToast(`Synced all prompts to ${getToolObj(toolId).label}`);
  }

  // ---------------- MODALS, FILTERS, SPLIT COMPARE & PALETTE ----------------
  function openFilters(open) {
    document.getElementById("filters-sheet").classList.toggle("open", open);
    document.getElementById("filters-backdrop").classList.toggle("open", open);
    const btn = document.getElementById("footer-filters-btn");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) setTimeout(() => document.getElementById("search-input").focus(), 40);
  }
  function openDrawer(open) {
    document.getElementById("builder-drawer").classList.toggle("open", open);
    document.getElementById("drawer-backdrop").classList.toggle("open", open);
  }
  function openSecurity(open) {
    document.getElementById("security-modal").classList.toggle("open", open);
  }
  function openLightbox(chartId, caption) {
    const stage = document.getElementById("lightbox-stage");
    stage.innerHTML = `<canvas width="960" height="640"></canvas>`;
    CHARTS.renderSingle(stage.querySelector("canvas"), chartId);
    document.getElementById("lightbox-caption").textContent = caption || "";
    document.getElementById("lightbox").classList.add("open");
  }

  // Full-Screen Compare any 2 charts
  function populateFsSelectors(leftKey, rightKey) {
    const items = [];
    DATA.comparisons.forEach((c) => c.shots.forEach((s) => items.push({ key: s.chartId, label: `${c.id.toUpperCase()} · ${s.badge} (${s.title})` })));
    DATA.terms.forEach((t) => items.push({ key: t.chartId, label: `${t.num} · ${t.title}` }));
    const mkOpts = (sel) => items.map((it) => `<option value="${it.key}" ${it.key === sel ? "selected" : ""}>${esc(it.label)}</option>`).join("");
    const lEl = document.getElementById("fs-select-left");
    const rEl = document.getElementById("fs-select-right");
    lEl.innerHTML = mkOpts(leftKey || items[0].key);
    rEl.innerHTML = mkOpts(rightKey || items[3].key);
    renderFsLayers();
  }
  function renderFsLayers() {
    const lEl = document.getElementById("fs-select-left");
    const rEl = document.getElementById("fs-select-right");
    const lStage = document.getElementById("fs-layer-before");
    const rStage = document.getElementById("fs-layer-after");
    lStage.innerHTML = `<canvas width="1120" height="700"></canvas>`;
    rStage.innerHTML = `<canvas width="1120" height="700"></canvas>`;
    CHARTS.renderSingle(lStage.querySelector("canvas"), lEl.value);
    CHARTS.renderSingle(rStage.querySelector("canvas"), rEl.value);
    document.getElementById("fs-tag-left").textContent = lEl.options[lEl.selectedIndex]?.text || "Left";
    document.getElementById("fs-tag-right").textContent = rEl.options[rEl.selectedIndex]?.text || "Right";
  }
  function openFsCompare(compId) {
    if (compId) {
      const c = DATA.comparisons.find((x) => x.id === compId);
      if (c) populateFsSelectors(c.shots[0].chartId, c.shots[c.shots.length - 1].chartId);
    } else {
      populateFsSelectors("term_13_compound", "term_36_fee_drag");
    }
    document.getElementById("fullscreen-split-modal").classList.add("open");
  }

  // Command Palette
  let palItems = [], palSel = 0;
  function buildPaletteItems(q) {
    const s = q.trim().toLowerCase();
    const out = [];
    DATA.terms.forEach((t) => out.push({ kind: "term", id: t.id, title: `${t.num} ${t.title}`, sub: t.tldr, tag: t.level }));
    DATA.diagnose.forEach((d) => out.push({ kind: "diag", id: d.id, title: d.symptom, sub: d.fix, tag: "Diagnose" }));
    DATA.chapters.forEach((c) => out.push({ kind: "ch", id: c.id, title: `Ch ${c.num}: ${c.title}`, sub: c.desc, tag: "Chapter" }));
    DATA.starterKits.forEach((k) => out.push({ kind: "kit", id: k.id, title: k.label, sub: k.subject, tag: "Starter Kit" }));
    return s ? out.filter((x) => `${x.title} ${x.sub} ${x.tag}`.toLowerCase().includes(s)).slice(0, 20) : out.slice(0, 14);
  }
  function renderPalette() {
    const q = document.getElementById("palette-input").value;
    palItems = buildPaletteItems(q);
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    document.getElementById("palette-results").innerHTML = palItems.map((it, i) => `
      <button type="button" class="palette-item ${i === palSel ? "selected" : ""}" data-pal-idx="${i}">
        <span class="palette-item-main"><span class="palette-item-title">${esc(it.title)}</span><span class="palette-item-sub">${esc(it.sub)}</span></span>
        <span class="palette-type-tag">${esc(it.tag)}</span>
      </button>`).join("");
  }
  function openPalette(open) {
    const el = document.getElementById("cmd-palette");
    el.classList.toggle("open", open);
    if (open) {
      const inp = document.getElementById("palette-input");
      inp.value = ""; palSel = 0; renderPalette();
      setTimeout(() => inp.focus(), 30);
    }
  }
  function activatePaletteItem(it) {
    if (!it) return;
    openPalette(false);
    if (it.kind === "term") {
      state.search = ""; state.activeChapter = "all"; state.onlyStarred = false;
      renderChapterPills(); renderGlossary();
      document.getElementById(`term-${it.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (it.kind === "ch") {
      state.search = ""; state.activeChapter = "all"; state.onlyStarred = false;
      renderChapterPills(); renderGlossary();
      document.getElementById(it.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (it.kind === "diag") {
      document.getElementById("diagnose")?.scrollIntoView({ behavior: "smooth" });
    } else if (it.kind === "kit") {
      const k = DATA.starterKits.find((x) => x.id === it.id);
      if (k) loadCustomStack({ name: k.label, subject: k.subject, notes: k.notes, tool: k.tool, terms: k.terms });
    }
  }

  function loadCustomStack(cfg) {
    state.activeGuideId = null;
    state.guideName = cfg.name || "Custom Plan";
    state.builderSubject = cfg.subject || state.builderSubject;
    state.builderNotes = cfg.notes !== undefined ? cfg.notes : state.builderNotes;
    if (cfg.tool && TOOLS.some((t) => t.id === cfg.tool)) state.builderTool = cfg.tool;
    const valid = new Set(DATA.terms.map((t) => t.id));
    state.shortlist = (cfg.terms || []).filter((id) => valid.has(id));
    document.getElementById("builder-guide-name").value = state.guideName;
    document.getElementById("builder-subject").value = state.builderSubject;
    document.getElementById("builder-notes").value = state.builderNotes;
    renderGlossary(); renderBuilder(); openDrawer(true);
    showToast(`Loaded "${state.guideName}"`);
  }

  // ---------------- EVENTS ----------------
  function bindEvents() {
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      const bar = document.getElementById("reading-progress");
      if (bar) bar.style.width = `${pct}%`;
    }, { passive: true });

    // Split slider dragging
    let activeStage = null;
    const setSplit = (stage, clientX) => {
      const r = stage.getBoundingClientRect();
      const pct = Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100));
      stage.style.setProperty("--split", `${pct.toFixed(1)}%`);
      stage.setAttribute("aria-valuenow", String(Math.round(pct)));
    };
    document.addEventListener("pointerdown", (e) => {
      const st = e.target.closest("[data-split-stage]");
      if (!st) return;
      activeStage = st; st.setPointerCapture?.(e.pointerId);
      setSplit(st, e.clientX);
    });
    document.addEventListener("pointermove", (e) => { if (activeStage) setSplit(activeStage, e.clientX); });
    document.addEventListener("pointerup", () => { activeStage = null; });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-toggle-theme]")) {
        const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next, true);
        showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
        return;
      }

      const covBtn = e.target.closest("[data-cover-plate]");
      if (covBtn) {
        const id = covBtn.getAttribute("data-cover-plate");
        document.querySelectorAll("[data-cover-plate]").forEach((b) => b.classList.toggle("active", b === covBtn));
        const cv = document.getElementById("cover-hero-canvas");
        if (cv) { cv.setAttribute("data-chart-id", id); CHARTS.renderSingle(cv, id); }
        return;
      }

      const toolBtn = e.target.closest("[data-global-tool]");
      if (toolBtn) { setGlobalTool(toolBtn.getAttribute("data-global-tool")); return; }

      const copyRaw = e.target.closest("[data-copy-raw]");
      if (copyRaw) { copyText(copyRaw.getAttribute("data-copy-raw"), copyRaw); return; }

      const copyCard = e.target.closest("[data-copy-card]");
      if (copyCard) {
        const wb = copyCard.closest(".prompt-workbench");
        const src = wb && wb.querySelector(".prompt-panel.active [data-copy-source]");
        if (src) copyText(src.textContent, copyCard);
        return;
      }

      const cardTab = e.target.closest("[data-card-tab]");
      if (cardTab) {
        const tab = cardTab.getAttribute("data-card-tab");
        const wb = cardTab.closest(".prompt-workbench");
        wb.querySelectorAll("[data-card-tab]").forEach((b) => b.classList.toggle("active", b === cardTab));
        wb.querySelectorAll(".prompt-panel").forEach((p) => p.classList.toggle("active", p.getAttribute("data-panel") === tab));
        return;
      }

      const pairJump = e.target.closest("[data-jump-term]");
      if (pairJump) {
        e.preventDefault();
        const tid = pairJump.getAttribute("data-jump-term");
        let targetEl = document.getElementById(`term-${tid}`);
        if (!targetEl) {
          state.activeChapter = "all";
          state.search = "";
          state.onlyStarred = false;
          const sIn = document.getElementById("search-input");
          if (sIn) sIn.value = "";
          renderChapterPills();
          renderGlossary();
          targetEl = document.getElementById(`term-${tid}`);
        }
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          targetEl.classList.remove("term-card-flash");
          void targetEl.offsetWidth;
          targetEl.classList.add("term-card-flash");
          setTimeout(() => targetEl.classList.remove("term-card-flash"), 1600);
        }
        return;
      }

      const stackBtn = e.target.closest("[data-stack-combo]");
      if (stackBtn) {
        const comboIds = (stackBtn.getAttribute("data-stack-combo") || "").split(",").filter(Boolean);
        let added = 0;
        comboIds.forEach((cid) => {
          if (!state.shortlist.includes(cid)) { state.shortlist.push(cid); added++; }
        });
        renderGlossary(); renderBuilder();
        showToast(added > 0 ? `Stacked ${added} paired concept${added === 1 ? "" : "s"} into Plan Builder` : "All paired concepts are already in Plan Builder");
        return;
      }

      const toggleTerm = e.target.closest("[data-toggle-term]");
      if (toggleTerm) {
        const id = toggleTerm.getAttribute("data-toggle-term");
        const idx = state.shortlist.indexOf(id);
        if (idx >= 0) state.shortlist.splice(idx, 1); else state.shortlist.push(id);
        renderGlossary(); renderBuilder();
        return;
      }

      const remTerm = e.target.closest("[data-remove-term]");
      if (remTerm) {
        state.shortlist = state.shortlist.filter((id) => id !== remTerm.getAttribute("data-remove-term"));
        renderGlossary(); renderBuilder();
        return;
      }

      const starBtn = e.target.closest("[data-star-term]");
      if (starBtn) {
        const id = starBtn.getAttribute("data-star-term");
        const idx = state.starred.indexOf(id);
        if (idx >= 0) state.starred.splice(idx, 1); else state.starred.push(id);
        safeSet(STORAGE_STARRED_KEY, state.starred);
        renderGlossary();
        return;
      }

      const chBtn = e.target.closest("[data-chapter]");
      if (chBtn) {
        state.activeChapter = chBtn.getAttribute("data-chapter");
        renderChapterPills(); renderGlossary();
        return;
      }

      const gMode = e.target.closest("[data-global-mode]");
      if (gMode) {
        state.globalTab = gMode.getAttribute("data-global-mode");
        document.querySelectorAll("[data-global-mode]").forEach((b) => b.classList.toggle("active", b === gMode));
        renderGlossary();
        return;
      }

      const bMode = e.target.closest("[data-builder-mode]");
      if (bMode) { state.builderMode = bMode.getAttribute("data-builder-mode"); renderBuilder(); return; }

      const loadFix = e.target.closest("[data-load-fix]");
      if (loadFix) {
        const d = DATA.diagnose.find((x) => x.id === loadFix.getAttribute("data-load-fix"));
        if (d) loadCustomStack({ name: d.symptom.replace(/"/g, "").slice(0, 56), subject: d.symptom, notes: d.fix, tool: state.activeTool, terms: d.relatedTerms });
        return;
      }

      const preset = e.target.closest("[data-preset-idx]");
      if (preset) {
        const p = DATA.builderPresets[parseInt(preset.getAttribute("data-preset-idx"), 10)];
        if (p) { state.builderSubject = p.text; document.getElementById("builder-subject").value = p.text; renderBuilder(); }
        return;
      }

      const kit = e.target.closest("[data-kit-id]");
      if (kit) {
        const k = DATA.starterKits.find((x) => x.id === kit.getAttribute("data-kit-id"));
        if (k) loadCustomStack({ name: k.label, subject: k.subject, notes: k.notes, tool: k.tool, terms: k.terms });
        return;
      }

      const loadPlan = e.target.closest("[data-load-plan]");
      if (loadPlan) {
        const g = state.savedGuides.find((x) => x.id === loadPlan.getAttribute("data-load-plan"));
        if (g) {
          state.activeGuideId = g.id; state.guideName = g.name; state.builderTool = g.tool;
          state.builderMode = g.mode; state.builderSubject = g.subject; state.builderNotes = g.notes;
          state.builderGuardrails = g.guardrails; state.shortlist = [...g.terms];
          document.getElementById("builder-guide-name").value = g.name;
          document.getElementById("builder-subject").value = g.subject;
          document.getElementById("builder-notes").value = g.notes;
          document.getElementById("builder-guardrails").checked = g.guardrails;
          renderGlossary(); renderBuilder(); showToast(`Loaded "${g.name}"`);
        }
        return;
      }

      const delPlan = e.target.closest("[data-del-plan]");
      if (delPlan) {
        state.savedGuides = state.savedGuides.filter((x) => x.id !== delPlan.getAttribute("data-del-plan"));
        safeSet(STORAGE_PLANS_KEY, state.savedGuides);
        renderSavedGuides(); showToast("Deleted saved plan");
        return;
      }

      const zoom = e.target.closest("[data-zoom-chart]");
      if (zoom) { openLightbox(zoom.getAttribute("data-zoom-chart"), zoom.getAttribute("data-zoom-caption")); return; }

      const openFs = e.target.closest("[data-open-fs]");
      if (openFs) { openFsCompare(openFs.getAttribute("data-open-fs")); return; }

      if (e.target.closest("[data-toggle-filters]")) {
        openFilters(!document.getElementById("filters-sheet").classList.contains("open"));
        return;
      }
      if (e.target.closest("[data-close-filters]") || e.target.id === "filters-backdrop") { openFilters(false); return; }
      if (e.target.closest("[data-open-builder]")) { openDrawer(true); return; }
      if (e.target.closest("[data-close-builder]") || e.target.id === "drawer-backdrop") { openDrawer(false); return; }
      if (e.target.closest("[data-open-security]")) { openSecurity(true); return; }
      if (e.target.closest("[data-close-security]") || e.target.id === "security-modal") { openSecurity(false); return; }
      if (e.target.closest("[data-open-palette]")) { openPalette(true); return; }
      if (e.target.closest("[data-close-palette]") || e.target.id === "cmd-palette") { openPalette(false); return; }
      if (e.target.closest("[data-close-fs-compare]") || e.target.id === "fullscreen-split-modal") { document.getElementById("fullscreen-split-modal").classList.remove("open"); return; }
      if (e.target.id === "lightbox") { document.getElementById("lightbox").classList.remove("open"); return; }
      if (e.target.id === "empty-reset-btn" || e.target.id === "glossary-clear-filters-btn") {
        state.search = ""; state.activeChapter = "all"; state.onlyStarred = false;
        document.getElementById("search-input").value = "";
        renderChapterPills(); renderGlossary(); return;
      }
      if (e.target.closest("[data-print-pdf]")) {
        if (window.FINANCE_PDF_EXPORTER) window.FINANCE_PDF_EXPORTER.exportBook(state.activeTool, showToast);
        return;
      }
      const palBtn = e.target.closest("[data-pal-idx]");
      if (palBtn) { activatePaletteItem(palItems[parseInt(palBtn.getAttribute("data-pal-idx"), 10)]); return; }
    });

    document.getElementById("footer-tool-select").addEventListener("change", (e) => setGlobalTool(e.target.value));
    document.getElementById("builder-tool").addEventListener("change", (e) => { state.builderTool = e.target.value; renderBuilder(); });
    document.getElementById("search-input").addEventListener("input", (e) => { state.search = e.target.value; renderGlossary(); });
    document.getElementById("starred-filter-btn").addEventListener("click", () => { state.onlyStarred = !state.onlyStarred; renderGlossary(); });
    document.getElementById("open-fs-compare-btn").addEventListener("click", () => { openFilters(false); openFsCompare(); });
    document.getElementById("fs-select-left").addEventListener("change", renderFsLayers);
    document.getElementById("fs-select-right").addEventListener("change", renderFsLayers);

    document.addEventListener("change", (e) => {
      const ss = e.target.closest("[data-split-select]");
      if (!ss) return;
      const cid = ss.getAttribute("data-split-select");
      const side = ss.getAttribute("data-side");
      state.splitPairs[cid][side] = parseInt(ss.value, 10);
      renderComparisons();
      CHARTS.renderAll();
    });

    document.getElementById("builder-subject").addEventListener("input", (e) => { state.builderSubject = e.target.value; renderBuilder(); });
    document.getElementById("builder-notes").addEventListener("input", (e) => { state.builderNotes = e.target.value; renderBuilder(); });
    document.getElementById("builder-guardrails").addEventListener("change", (e) => { state.builderGuardrails = e.target.checked; renderBuilder(); });
    document.getElementById("builder-clear-btn").addEventListener("click", () => { state.shortlist = []; renderGlossary(); renderBuilder(); });
    document.getElementById("builder-copy-btn").addEventListener("click", (e) => copyText(buildMasterOutput(), e.target));
    document.getElementById("builder-copy-md-btn").addEventListener("click", (e) => copyText(buildMasterOutput(), e.target));
    document.getElementById("builder-export-md-btn").addEventListener("click", () => {
      const blob = new Blob([buildMasterOutput()], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "Financial-Prompt-Plan.md"; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("Downloaded Financial-Prompt-Plan.md");
    });

    document.getElementById("guide-new-btn").addEventListener("click", () => {
      state.activeGuideId = null; state.guideName = "";
      document.getElementById("builder-guide-name").value = "";
      renderSavedGuides();
    });
    document.getElementById("guide-save-btn").addEventListener("click", () => {
      const name = document.getElementById("builder-guide-name").value.trim() || `Plan ${state.savedGuides.length + 1}`;
      const id = state.activeGuideId || `plan-${Date.now()}`;
      const entry = {
        id, name, tool: state.builderTool, mode: state.builderMode,
        subject: state.builderSubject, notes: state.builderNotes,
        guardrails: state.builderGuardrails, terms: [...state.shortlist]
      };
      const idx = state.savedGuides.findIndex((x) => x.id === id);
      if (idx >= 0) state.savedGuides[idx] = entry; else state.savedGuides.unshift(entry);
      state.activeGuideId = id;
      safeSet(STORAGE_PLANS_KEY, state.savedGuides);
      renderSavedGuides(); showToast(`Saved "${name}" locally`);
    });

    document.getElementById("palette-input").addEventListener("input", () => { palSel = 0; renderPalette(); });
    document.getElementById("pdf-ready-close").addEventListener("click", () => document.getElementById("pdf-ready-banner").classList.remove("open"));

    document.addEventListener("keydown", (e) => {
      const palOpen = document.getElementById("cmd-palette").classList.contains("open");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); openPalette(!palOpen); return;
      }
      if (e.key === "/" && !palOpen && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault(); openPalette(true); return;
      }
      if (palOpen) {
        if (e.key === "ArrowDown") { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); renderPalette(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); palSel = Math.max(0, palSel - 1); renderPalette(); }
        else if (e.key === "Enter") { e.preventDefault(); activatePaletteItem(palItems[palSel]); }
        else if (e.key === "Escape") { openPalette(false); }
        return;
      }
      const splitStage = document.activeElement && document.activeElement.closest ? document.activeElement.closest("[data-split-stage]") : null;
      const fsOpen = document.getElementById("fullscreen-split-modal").classList.contains("open");
      const keyStage = splitStage || (fsOpen ? document.getElementById("fs-split-stage") : null);
      if (keyStage && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const cur = parseFloat(keyStage.getAttribute("aria-valuenow") || "50");
        const step = e.shiftKey ? 1 : 5;
        const next = e.key === "Home" ? 4 : e.key === "End" ? 96 : Math.min(96, Math.max(4, cur + (e.key === "ArrowRight" ? step : -step)));
        keyStage.style.setProperty("--split", `${next.toFixed(1)}%`);
        keyStage.setAttribute("aria-valuenow", String(Math.round(next)));
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        openFilters(false); openDrawer(false); openSecurity(false);
        document.getElementById("lightbox").classList.remove("open");
        document.getElementById("fullscreen-split-modal").classList.remove("open");
      }
    });
  }

  window.FPG_API = { copyText, loadCustomStack };

  function init() {
    hydrateStorage();
    applyTheme(safeGet(STORAGE_THEME_KEY, "light"), false);
    document.getElementById("builder-subject").value = state.builderSubject;
    document.getElementById("builder-guardrails").checked = state.builderGuardrails;
    renderTOC();
    renderGlobalToolBar();
    renderPlaybook();
    renderDiagnose();
    renderRosetta();
    renderComparisons();
    renderChapterPills();
    renderGlossary();
    renderBuilder();
    if (SANDBOX) SANDBOX.init();
    bindEvents();
    CHARTS.renderAll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
