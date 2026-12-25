/* ==========================================================================
   Portfolio Archive Renderer & Interactive Source-Map Modal Controller
   - Classic script (compatible with both file:// and GitHub Pages HTTPS)
   - Safe HTML escaping + lightweight Python tokenizer
   - Interactive Source-Map claim ↔ line highlighting
   - Keyboard accessible modal (ESC, ArrowLeft/ArrowRight, focus restore)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Lightweight safe Python tokenizer (operates on raw text, emits escaped HTML) */
  const PY_KEYWORDS = new Set([
    "def", "return", "if", "elif", "else", "for", "in", "and", "or", "not",
    "raise", "assert", "with", "as", "await", "async", "try", "except",
    "continue", "break", "pass", "import", "from", "class", "lambda", "is",
    "None", "True", "False", "isinstance", "all", "any", "sum", "max", "min",
    "abs", "len", "str", "int", "float", "bool", "dict", "list", "tuple",
    "enumerate", "range"
  ]);

  const PY_TOKEN_RE = /(#[^\n]*|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  function highlightPythonLine(line) {
    let out = "";
    let lastIndex = 0;
    PY_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = PY_TOKEN_RE.exec(line)) !== null) {
      out += esc(line.slice(lastIndex, m.index));
      const tok = m[0];
      if (tok.startsWith("#")) {
        out += `<span class="tk-com">${esc(tok)}</span>`;
      } else if (tok.startsWith('"') || tok.startsWith("'")) {
        out += `<span class="tk-str">${esc(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tk-num">${esc(tok)}</span>`;
      } else if (PY_KEYWORDS.has(tok)) {
        out += `<span class="tk-kw">${esc(tok)}</span>`;
      } else {
        const nextChar = line[PY_TOKEN_RE.lastIndex];
        if (nextChar === "(") {
          out += `<span class="tk-fn">${esc(tok)}</span>`;
        } else {
          out += esc(tok);
        }
      }
      lastIndex = PY_TOKEN_RE.lastIndex;
    }
    out += esc(line.slice(lastIndex));
    return out;
  }

  /* ---------- Render Surface ---------- */
  function renderIntro() {
    const profileEl = document.getElementById("intro-profiles");
    profileEl.innerHTML = DATA.intro.profiles
      .map(
        (p) => `
        <a class="profile-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
          <span>${esc(p.name)}</span>
          <span class="mono">${esc(p.en)} · ${esc(p.handle)} ↗</span>
        </a>`
      )
      .join("");

    document.getElementById("intro-heading").textContent = DATA.intro.headline;
    document.getElementById("intro-lead").textContent = DATA.intro.lead;
    document.getElementById("collab-human").textContent = DATA.intro.collab.human;
    document.getElementById("collab-ai").textContent = DATA.intro.collab.ai;
  }

  function renderBadge(b) {
    const cls = `badge badge-${b.tone || "neutral"}`;
    if (b.url) {
      return `<a class="${cls}" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.label)}</a>`;
    }
    return `<span class="${cls}">${esc(b.label)}</span>`;
  }

  function renderProjects() {
    const root = document.getElementById("projects-root");
    root.innerHTML = DATA.projects
      .map((proj, pIdx) => {
        const badgesHtml = proj.badges.map(renderBadge).join("");
        const stepsHtml = proj.flow.steps
          .map(
            (s, idx) => `
            <div class="flow-node ${s.key ? "is-key" : ""}">
              <div class="flow-node-top">
                <span class="mono flow-step">STEP ${esc(s.num)}</span>
                ${s.key ? `<span class="flow-key-mark">GATE</span>` : ""}
              </div>
              <div class="flow-node-title">${esc(s.title)}</div>
              <div class="flow-node-mod">${esc(s.module)}</div>
              <p class="flow-node-desc">${esc(s.desc)}</p>
              ${idx < proj.flow.steps.length - 1 ? `<span class="flow-arrow" aria-hidden="true">→</span>` : ""}
            </div>`
          )
          .join("");

        const branchesHtml = proj.flow.branches
          .map(
            (br) => `
            <div class="flow-branch-item">
              <span class="branch-tag">${esc(br.tag)}</span>
              <span>${esc(br.text)}</span>
            </div>`
          )
          .join("");

        const cardsHtml = proj.points
          .map(
            (pt, ptIdx) => `
            <button type="button" class="point-card" data-open-modal="true" data-project-idx="${pIdx}" data-point-idx="${ptIdx}">
              <div class="point-card-body">
                <div class="point-card-top">
                  <span class="point-tag">${esc(pt.tag)}</span>
                  <span class="status-pill is-${esc(pt.statusTone)}">
                    <span class="badge-dot" aria-hidden="true"></span>
                    ${esc(pt.statusLabel)}
                  </span>
                </div>
                <h3 class="point-card-title">${esc(pt.cardTitle)}</h3>
                <p class="point-card-summary">${esc(pt.cardSummary)}</p>
                <div class="point-card-badges">
                  ${pt.factBadges.map((f) => `<span class="fact-badge">${esc(f)}</span>`).join("")}
                </div>
              </div>
              <div class="point-card-foot">
                <span>${esc(pt.actionLabel)}</span>
                <span class="card-arrow" aria-hidden="true">↗</span>
              </div>
            </button>`
          )
          .join("");

        return `
        <section id="${esc(proj.id)}" class="section project-section" data-section="${esc(proj.id)}" aria-labelledby="${esc(proj.id)}-title">
          <div class="chapter-rail">
            <span class="mono chapter-idx">${esc(proj.chapter)}</span>
            <span class="mono chapter-sub">${esc(proj.subLabel)}</span>
          </div>

          <div class="project-head">
            <div class="project-title-group">
              <div class="project-title-row">
                <h2 id="${esc(proj.id)}-title" class="project-title">${esc(proj.title)}</h2>
              </div>
              <p class="project-subtitle">${esc(proj.subtitle)}</p>
            </div>
            <div class="project-meta-badges">${badgesHtml}</div>
          </div>

          <div class="why-what-grid">
            <div class="ww-cell">
              <div class="ww-label">
                <span class="mono meta-key">WHY</span>
                <span class="ww-label-ko">무엇을 위해</span>
              </div>
              <p>${esc(proj.why)}</p>
            </div>
            <div class="ww-cell">
              <div class="ww-label">
                <span class="mono meta-key">WHAT</span>
                <span class="ww-label-ko">무엇을 만들었나</span>
              </div>
              <p>${esc(proj.what)}</p>
            </div>
          </div>

          <div class="flow-block">
            <div class="flow-head">
              <span class="flow-title">${esc(proj.flow.title)}</span>
              <div class="flow-legend">
                <span class="legend-item"><span class="legend-dot"></span>핵심 통제·검증 게이트</span>
                <span class="legend-item"><span class="legend-dot legend-dot-muted"></span>일반 단계</span>
              </div>
            </div>
            <div class="flow-grid">${stepsHtml}</div>
            <div class="flow-branches">${branchesHtml}</div>
          </div>

          <div class="cards-section">
            <div class="cards-section-head">
              <span class="cards-section-title">
                <span class="mono meta-key">CORE IDEAS</span>
                <span>핵심 포인트 3가지</span>
              </span>
              <span class="mono cards-hint">카드를 클릭하면 원문 코드와 정량 근거가 열립니다</span>
            </div>
            <div class="cards-grid">${cardsHtml}</div>
          </div>

          <div class="scope-strip">
            <span class="not-in-input-badge mono">VERIFIED SCOPE</span>
            <p>${esc(proj.scope)}</p>
          </div>
        </section>`;
      })
      .join("");
  }

  function renderFooter() {
    document.getElementById("footer-copy").textContent = DATA.footer.copy;
    const linksEl = document.getElementById("footer-links");
    linksEl.innerHTML = DATA.footer.links
      .map((l) => {
        if (l.url) {
          return `
          <a class="footer-link-row" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
            <span class="footer-link-label">${esc(l.label)}</span>
            <span class="mono footer-link-val">${esc(l.value)}</span>
          </a>`;
        }
        return `
        <div class="footer-link-row">
          <span class="footer-link-label">${esc(l.label)}</span>
          <span class="mono footer-link-val">${esc(l.value)}</span>
        </div>`;
      })
      .join("");
    document.getElementById("footer-url").textContent = DATA.siteUrl.replace(/^https?:\/\//, "");
  }

  /* ---------- Render Modal Data Blocks ---------- */
  function renderTableBlock(block) {
    const heads = block.headers.map((h) => `<th>${esc(h)}</th>`).join("");
    const rows = block.rows
      .map(
        (r) =>
          `<tr class="${r.highlight ? "is-highlight" : ""}">${r.cells.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`
      )
      .join("");

    const pivotHtml = block.pivotFrom
      ? `
      <div class="pivot-banner">
        <div class="pivot-side">
          <span class="pivot-k">BEFORE / DEAD-END CLOSED</span>
          <span class="pivot-v">${esc(block.pivotFrom)}</span>
        </div>
        <span class="pivot-arrow" aria-hidden="true">→</span>
        <div class="pivot-side">
          <span class="pivot-k">PIVOT / NEW RESEARCH TRACK</span>
          <span class="pivot-v">${esc(block.pivotTo)}</span>
        </div>
      </div>`
      : "";

    const defectsHtml = block.defects
      ? `
      <div class="defect-row">
        <div class="defect-row-title">
          <span class="badge badge-amber">AUDIT #79</span>
          <span>${esc(block.defects.title)}</span>
        </div>
        <div class="defect-tags">
          ${block.defects.tags.map((t) => `<span class="mod-tag">${esc(t)}</span>`).join("")}
        </div>
      </div>`
      : "";

    const annHtml = block.annotation
      ? `<div class="annotation-box">${esc(block.annotation)}</div>`
      : "";

    return `
    <div class="modal-block">
      <div class="block-head">
        <h3 class="block-title">${esc(block.title)}</h3>
        <span class="block-sub">${esc(block.subtitle || "")}</span>
      </div>
      ${pivotHtml}
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${heads}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      ${defectsHtml}
      ${annHtml}
    </div>`;
  }

  function renderStatsBlock(block) {
    return `
    <div class="modal-block">
      <div class="block-head">
        <h3 class="block-title">${esc(block.title)}</h3>
        <span class="block-sub">${esc(block.subtitle || "")}</span>
      </div>
      <div class="stat-grid">
        ${block.items
          .map(
            (it) => `
          <div class="stat-cell">
            <div class="stat-val">${esc(it.val)}</div>
            <div class="stat-label">${esc(it.label)}</div>
            <p class="stat-desc">${esc(it.desc)}</p>
          </div>`
          )
          .join("")}
      </div>
    </div>`;
  }

  function renderNeumannTimelineSvg() {
    // Crisp inline SVG showing discrete qualitative gate progression:
    // FAIL (v0.0.40/68/98) -> FIX (v0.0.99) -> PASS Family (v0.0.102) -> LIMIT (v0.0.103)
    const pts = [
      { x: 56, y: 82, ver: "v0.0.40", tag: "DELETE", color: "#6c7280" },
      { x: 186, y: 102, ver: "v0.0.68", tag: "~30× 느림", color: "#b91c1c" },
      { x: 316, y: 86, ver: "v0.0.98", tag: "0.66–0.76", color: "#b91c1c" },
      { x: 446, y: 48, ver: "v0.0.99", tag: "1.78e-15", color: "#2563eb" },
      { x: 576, y: 24, ver: "v0.0.102", tag: "0.253× PASS", color: "#047857" },
      { x: 706, y: 60, ver: "v0.0.103", tag: "m256 0.78", color: "#b45309" }
    ];
    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
    const nodes = pts
      .map(
        (p) => `
        <g>
          <line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="112" stroke="#e4e6ea" stroke-dasharray="2 3" />
          <circle cx="${p.x}" cy="${p.y}" r="5" fill="#ffffff" stroke="${p.color}" stroke-width="2.2" />
          <text x="${p.x}" y="${p.y - 11}" text-anchor="middle" font-family="JetBrains Mono, Pretendard, sans-serif" font-size="10" font-weight="600" fill="${p.color}">${esc(p.tag)}</text>
          <text x="${p.x}" y="128" text-anchor="middle" font-family="JetBrains Mono, Pretendard, sans-serif" font-size="10.5" fill="#434854">${esc(p.ver)}</text>
        </g>`
      )
      .join("");

    return `
    <div class="timeline-chart-wrap">
      <div class="timeline-chart-legend">
        <span class="mono">GATE PROGRESSION (개념 궤적 · 상단 = 게이트 통과)</span>
        <span class="mono">● Fail  ● Drift Fix  ● Family Pass  ● Scale Limit</span>
      </div>
      <svg class="timeline-svg" viewBox="0 0 762 138" role="img" aria-label="NEUMANN 버전별 실패 보존 및 v0.0.102 통과 궤적">
        <line x1="24" y1="36" x2="738" y2="36" stroke="#a7f3d0" stroke-width="1" stroke-dasharray="4 4" />
        <text x="24" y="31" font-family="JetBrains Mono, monospace" font-size="9" fill="#047857">PASS THRESHOLD</text>
        <line x1="24" y1="112" x2="738" y2="112" stroke="#e4e6ea" stroke-width="1" />
        <path d="${linePath}" fill="none" stroke="#c9cdd4" stroke-width="1.8" stroke-linejoin="round" />
        ${nodes}
      </svg>
    </div>`;
  }

  function renderTimelineBlock(block) {
    const toneClass = (state) => {
      if (state === "fail") return "badge-red";
      if (state === "fix") return "badge-blue";
      if (state === "pass") return "badge-green";
      if (state === "limit") return "badge-amber";
      return "badge-neutral";
    };

    return `
    <div class="modal-block">
      <div class="block-head">
        <h3 class="block-title">${esc(block.title)}</h3>
        <span class="block-sub">${esc(block.subtitle || "")}</span>
      </div>
      <div class="timeline-card">
        ${renderNeumannTimelineSvg()}
        <div class="timeline-list">
          ${block.items
            .map(
              (it) => `
            <div class="tl-item ${it.highlight ? "is-pass" : ""}">
              <div class="tl-ver-col">
                <span class="tl-dot is-${esc(it.state)}" aria-hidden="true"></span>
                <span class="tl-ver">${esc(it.ver)}</span>
              </div>
              <div>
                <div class="tl-content-title">${esc(it.title)}</div>
                <div class="tl-content-metric">${esc(it.metric)}</div>
              </div>
              <div class="tl-status">
                <span class="badge ${toneClass(it.state)}">${esc(it.badge)}</span>
                <span class="tl-action">${esc(it.action)}</span>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
      ${block.annotation ? `<div class="annotation-box">${esc(block.annotation)}</div>` : ""}
    </div>`;
  }

  function renderMetersBlock(block) {
    const itemsHtml = block.items
      .map((m) => {
        if (m.kind === "segments") {
          const segs = Array.from({ length: m.total }, (_, i) => {
            const on = i < m.filled;
            return `<span class="meter-seg ${on ? `is-filled-${esc(m.tone)}` : ""}"></span>`;
          }).join("");
          return `
          <div class="meter-card ${m.warning ? "is-warning" : ""}">
            <div class="meter-head">
              <span class="meter-title">${esc(m.title)}</span>
              <span class="meter-val">${esc(m.value)}</span>
            </div>
            <div class="meter-segments" aria-hidden="true">${segs}</div>
            <div class="meter-foot">
              <span>${esc(m.footLeft)}</span>
              <span class="mono">${esc(m.footRight)}</span>
            </div>
          </div>`;
        }
        const rows = m.rows
          .map(
            (r) => `
          <div class="meter-compare-line">
            <span class="meter-compare-label">${esc(r.label)}</span>
            <div class="meter-bar"><div class="meter-fill is-${esc(r.tone)}" style="width:${Number(r.pct)}%"></div></div>
            <span class="meter-compare-num">${esc(r.text)}</span>
          </div>`
          )
          .join("");
        return `
        <div class="meter-card">
          <div class="meter-head">
            <span class="meter-title">${esc(m.title)}</span>
            <span class="meter-val">${esc(m.value)}</span>
          </div>
          <div class="meter-compare-row">${rows}</div>
          <div class="meter-foot">
            <span>${esc(m.footLeft)}</span>
            <span class="mono">${esc(m.footRight)}</span>
          </div>
        </div>`;
      })
      .join("");

    return `
    <div class="modal-block">
      <div class="block-head">
        <h3 class="block-title">${esc(block.title)}</h3>
        <span class="block-sub">${esc(block.subtitle || "")}</span>
      </div>
      <div class="meters-grid">${itemsHtml}</div>
    </div>`;
  }

  function renderCodeCard(codeObj) {
    const lineToneMap = new Map();
    const lineClaimsMap = new Map();
    (codeObj.claims || []).forEach((cl) => {
      cl.lines.forEach((ln) => {
        lineToneMap.set(ln, cl.tone);
        const list = lineClaimsMap.get(ln) || [];
        list.push(cl.id);
        lineClaimsMap.set(ln, list);
      });
    });

    const rawLines = codeObj.code.split("\n");
    const rowsHtml = rawLines
      .map((line, i) => {
        const ln = codeObj.startLine + i;
        const tone = lineToneMap.get(ln);
        const claimIds = (lineClaimsMap.get(ln) || []).join(",");
        return `
        <tr class="code-line ${tone ? `hl-${tone}` : ""}" data-line="${ln}" data-claims="${claimIds}">
          <td class="code-ln">${ln}</td>
          <td class="code-src">${highlightPythonLine(line) || " "}</td>
        </tr>`;
      })
      .join("");

    const claimsBar =
      codeObj.claims && codeObj.claims.length
        ? `
      <div class="sm-claims-bar">
        <span class="sm-claims-label">SOURCE MAP</span>
        ${codeObj.claims
          .map(
            (cl) => `
          <button type="button" class="claim-chip" data-claim-id="${esc(cl.id)}" data-tone="${esc(cl.tone)}" aria-pressed="false">
            <span>${esc(cl.label)}</span>
            <span class="mono">L${esc(cl.range)}</span>
          </button>`
          )
          .join("")}
      </div>`
        : "";

    const extLink = codeObj.repoUrl
      ? `<a class="sm-ext-link" href="${esc(codeObj.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub 원문 ↗</a>`
      : `<span class="badge badge-private">Private · 발췌 공개</span>`;

    return `
    <article class="sourcemap-card" data-code-card="${esc(codeObj.id)}">
      <div class="sourcemap-header">
        <div class="sm-path-group">
          <div class="sm-title">${esc(codeObj.title)}</div>
          <div class="sm-path">${esc(codeObj.path)}</div>
        </div>
        ${extLink}
      </div>
      ${claimsBar}
      <div class="code-scroll">
        <table class="code-table"><tbody>${rowsHtml}</tbody></table>
      </div>
      <div class="sm-callout"><strong>해설:</strong> ${esc(codeObj.callout)}</div>
    </article>`;
  }

  function renderCodeSection(codes) {
    if (!codes || !codes.length) return "";
    if (codes.length === 1) {
      return `
      <div class="modal-block">
        <div class="block-head">
          <h3 class="block-title">실제 레포 원문 코드 하이라이트</h3>
          <span class="block-sub">라벨을 클릭하면 해당 라인에 집중합니다</span>
        </div>
        ${renderCodeCard(codes[0])}
      </div>`;
    }

    const tabsHtml = codes
      .map(
        (c, idx) =>
          `<button type="button" class="code-tab ${idx === 0 ? "is-active" : ""}" data-code-tab="${idx}">${esc(c.tabLabel || `Code ${idx + 1}`)}</button>`
      )
      .join("");

    const panelsHtml = codes
      .map(
        (c, idx) =>
          `<div class="code-tab-panel" data-code-panel="${idx}" ${idx === 0 ? "" : "hidden"}>${renderCodeCard(c)}</div>`
      )
      .join("");

    return `
    <div class="modal-block">
      <div class="block-head">
        <h3 class="block-title">실제 레포 원문 코드 하이라이트</h3>
        <div class="code-tabs" role="tablist" aria-label="코드 파일 전환">${tabsHtml}</div>
      </div>
      ${panelsHtml}
    </div>`;
  }

  /* ---------- Interactive Source-Map & Code Tabs inside Modal ---------- */
  function bindModalInteractions(container) {
    // Code tabs
    const tabs = container.querySelectorAll("[data-code-tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = tab.getAttribute("data-code-tab");
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        container.querySelectorAll("[data-code-panel]").forEach((panel) => {
          panel.hidden = panel.getAttribute("data-code-panel") !== idx;
        });
      });
    });

    // Source-map interactive claim ↔ exact line highlight toggle
    container.querySelectorAll(".sourcemap-card").forEach((card) => {
      let activeClaim = null;
      const chips = card.querySelectorAll(".claim-chip");
      const lines = card.querySelectorAll(".code-line");

      const applyState = (claimId) => {
        chips.forEach((ch) => {
          const isMatch = ch.getAttribute("data-claim-id") === claimId;
          ch.classList.toggle("is-focused", isMatch);
          ch.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });
        lines.forEach((tr) => {
          if (!claimId) {
            tr.classList.remove("is-dimmed", "is-active-line");
            return;
          }
          const ids = (tr.getAttribute("data-claims") || "").split(",").filter(Boolean);
          const match = ids.includes(claimId);
          tr.classList.toggle("is-active-line", match);
          tr.classList.toggle("is-dimmed", !match);
        });
      };

      chips.forEach((chip) => {
        const cid = chip.getAttribute("data-claim-id");
        chip.addEventListener("click", () => {
          activeClaim = activeClaim === cid ? null : cid;
          applyState(activeClaim);
          if (activeClaim) {
            const firstMatch = Array.from(lines).find((tr) =>
              (tr.getAttribute("data-claims") || "").split(",").includes(activeClaim)
            );
            if (firstMatch) firstMatch.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
          }
        });
      });
    });
  }

  /* ---------- Modal Manager ---------- */
  const modal = document.getElementById("evidence-modal");
  const modalSheet = document.getElementById("modal-sheet");
  const modalBody = document.getElementById("modal-body");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");
  const closeBtn = document.getElementById("modal-close");

  let state = { pIdx: 0, ptIdx: 0, openerEl: null };

  function openModal(pIdx, ptIdx, openerEl) {
    const proj = DATA.projects[pIdx];
    const pt = proj && proj.points[ptIdx];
    if (!proj || !pt) return;

    state = { pIdx, ptIdx, openerEl: openerEl || state.openerEl };

    document.getElementById("modal-kicker").textContent = `${proj.title.toUpperCase()} · ${pt.tag}`;
    const badgeEl = document.getElementById("modal-point-badge");
    badgeEl.textContent = pt.statusLabel;
    badgeEl.className = `status-pill is-${pt.statusTone}`;

    document.getElementById("modal-title").textContent = pt.cardTitle;
    document.getElementById("modal-modules").innerHTML = pt.modules
      .map((m) => `<span class="mod-tag">${esc(m)}</span>`)
      .join("");
    document.getElementById("modal-scope-note").textContent = pt.scopeNote;

    const decisionsHtml = pt.decisions
      .map(
        (d, i) => `
        <li class="decision-item">
          <span class="decision-num">${i + 1}</span>
          <div><strong>${esc(d.title)}:</strong> ${esc(d.body)}</div>
        </li>`
      )
      .join("");

    const dataHtml = (pt.dataBlocks || [])
      .map((b) => {
        if (b.type === "table" || b.type === "pivot-and-table") return renderTableBlock(b);
        if (b.type === "stats") return renderStatsBlock(b);
        if (b.type === "timeline") return renderTimelineBlock(b);
        if (b.type === "meters") return renderMetersBlock(b);
        return "";
      })
      .join("");

    modalBody.innerHTML = `
      <div class="modal-narrative-grid">
        <div class="modal-panel">
          <div class="panel-eyebrow">
            <span class="mono meta-key">PROBLEM</span>
            <span class="panel-eyebrow-title">부딪힌 질문 / 문제</span>
          </div>
          <p>${esc(pt.problem)}</p>
        </div>
        <div class="modal-panel">
          <div class="panel-eyebrow">
            <span class="mono meta-key">DESIGN</span>
            <span class="panel-eyebrow-title">직접 내린 설계 판단과 구현</span>
          </div>
          <ul class="decision-list">${decisionsHtml}</ul>
        </div>
      </div>
      ${dataHtml}
      ${renderCodeSection(pt.codes)}
    `;

    bindModalInteractions(modalBody);
    modalBody.scrollTop = 0;

    prevBtn.disabled = ptIdx <= 0;
    nextBtn.disabled = ptIdx >= proj.points.length - 1;

    if (modal.hidden) {
      modal.hidden = false;
      document.body.classList.add("modal-open");
      modalSheet.focus();
    }
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.openerEl && typeof state.openerEl.focus === "function") {
      state.openerEl.focus();
    }
  }

  /* Global event bindings */
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-modal='true']");
    if (trigger) {
      const pIdx = Number(trigger.getAttribute("data-project-idx"));
      const ptIdx = Number(trigger.getAttribute("data-point-idx"));
      openModal(pIdx, ptIdx, trigger);
    }
  });

  prevBtn.addEventListener("click", () => {
    if (state.ptIdx > 0) openModal(state.pIdx, state.ptIdx - 1, state.openerEl);
  });

  nextBtn.addEventListener("click", () => {
    const proj = DATA.projects[state.pIdx];
    if (proj && state.ptIdx < proj.points.length - 1) {
      openModal(state.pIdx, state.ptIdx + 1, state.openerEl);
    }
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    } else if (e.key === "ArrowLeft" && state.ptIdx > 0) {
      openModal(state.pIdx, state.ptIdx - 1, state.openerEl);
    } else if (e.key === "ArrowRight") {
      const proj = DATA.projects[state.pIdx];
      if (proj && state.ptIdx < proj.points.length - 1) {
        openModal(state.pIdx, state.ptIdx + 1, state.openerEl);
      }
    }
  });

  /* ---------- Sticky Nav Active Scroll Spy ---------- */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll("[data-section]"));
    const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const id = visible[0].target.getAttribute("data-section");
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("data-nav") === id));
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => obs.observe(s));
  }

  /* ---------- Init ---------- */
  renderIntro();
  renderProjects();
  renderFooter();
  initScrollSpy();
})();
