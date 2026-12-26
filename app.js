/* ==========================================================================
   Portfolio UI Renderer & 2-Stage Modal Controller
   - Stage 1 Modal (#point-modal): Plain-Korean problem/solution + visual metrics
     + Big Green "코드 펼치기" button + Red X close button
   - Stage 2 Modal (#code-modal) : Opens when clicking "코드 펼치기", displays
     real Python source code with interactive Source-Map highlights + Red X close
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Python Syntax Highlighter ---------- */
  const PY_KEYWORDS = new Set([
    "def", "return", "if", "elif", "else", "for", "in", "and", "or", "not",
    "raise", "assert", "with", "as", "await", "async", "try", "except",
    "continue", "break", "pass", "import", "from", "class", "lambda", "is",
    "None", "True", "False", "isinstance", "all", "any", "sum", "max", "min",
    "abs", "len", "str", "int", "float", "bool", "dict", "list", "tuple",
    "enumerate", "range"
  ]);

  const PY_RE = /(#[^\n]*|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  function colorizePython(line) {
    let out = "";
    let last = 0;
    PY_RE.lastIndex = 0;
    let m;
    while ((m = PY_RE.exec(line)) !== null) {
      out += esc(line.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("#")) {
        out += `<span class="tk-com">${esc(tok)}</span>`;
      } else if (tok.startsWith('"') || tok.startsWith("'")) {
        out += `<span class="tk-str">${esc(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tk-num">${esc(tok)}</span>`;
      } else if (PY_KEYWORDS.has(tok)) {
        out += `<span class="tk-kw">${esc(tok)}</span>`;
      } else if (line[PY_RE.lastIndex] === "(") {
        out += `<span class="tk-fn">${esc(tok)}</span>`;
      } else {
        out += esc(tok);
      }
      last = PY_RE.lastIndex;
    }
    out += esc(line.slice(last));
    return out;
  }

  /* ---------- Render Zone 0: Hero ---------- */
  function renderHero() {
    const titleEl = document.getElementById("hero-title");
    const safeTitle = esc(DATA.hero.title);
    const accent = DATA.hero.accentPhrase ? esc(DATA.hero.accentPhrase) : "";
    titleEl.innerHTML =
      accent && safeTitle.includes(accent)
        ? safeTitle.replace(accent, `<span class="hero-title-accent">${accent}</span>`)
        : safeTitle;
    document.getElementById("hero-lead").textContent = DATA.hero.lead;

    const jumpsEl = document.getElementById("hero-jumps");
    jumpsEl.innerHTML = DATA.hero.jumps
      .map(
        (j) => `
        <a class="hero-jump-card" href="${esc(j.target)}">
          <div class="jump-left">
            <div class="jump-num">${esc(j.num)}</div>
            <div>
              <div class="jump-kicker">${esc(j.kicker)}</div>
              <div class="jump-name">${esc(j.name)}</div>
              <div class="jump-desc">${esc(j.desc)}</div>
            </div>
          </div>
          <span class="jump-arrow" aria-hidden="true">↓</span>
        </a>`
      )
      .join("");

    const rolesEl = document.getElementById("hero-roles");
    if (rolesEl && Array.isArray(DATA.hero.roles) && DATA.hero.roles.length) {
      rolesEl.innerHTML = DATA.hero.roles
        .map(
          (r) => `<div class="hero-role-item"><strong>${esc(r.label)}</strong> · ${esc(r.text)}</div>`
        )
        .join("");
      rolesEl.hidden = false;
    } else if (rolesEl) {
      rolesEl.hidden = true;
    }
  }

  /* ---------- Render Zones 1 & 2: Distinct Project Boxes ---------- */
  function renderProjects() {
    const container = document.getElementById("projects-container");
    container.innerHTML = DATA.projects
      .map((proj, pIdx) => {
        const metaHtml = proj.meta
          .map((m) =>
            m.url
              ? `<a class="meta-pill meta-pill-link" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.text)}</a>`
              : `<span class="meta-pill">${esc(m.text)}</span>`
          )
          .join("");

        const buildStepRows = (steps) =>
          steps
            .map(
              (st, idx) => `
              <li class="step-row ${st.gate ? "is-gate" : ""}">
                <div class="step-marker" aria-hidden="true">${idx + 1}</div>
                <div class="step-content">
                  <div class="step-head">
                    <span class="step-title">${esc(st.title)}</span>
                    ${st.gate ? `<span class="gate-chip">${esc(st.gateLabel || "핵심 관문")}</span>` : ""}
                  </div>
                  <p class="step-desc">${esc(st.desc)}</p>
                </div>
              </li>`
            )
            .join("");

        const stepsHtml = buildStepRows(proj.steps);

        const storyCardsList = Array.isArray(proj.storyCards) && proj.storyCards.length
          ? proj.storyCards
          : [
              { badge: "왜 만들었나", body: proj.why, variant: "" },
              { badge: "무엇을 만들었나", body: proj.what, variant: "" }
            ];

        const storyGridClass = storyCardsList.length > 2 ? "story-grid cols-4" : "story-grid";
        const storyHtml = storyCardsList
          .map((sc) => {
            const cardCls = sc.variant ? ` is-${esc(sc.variant)}` : "";
            const badgeCls = sc.badgeTone ? ` tone-${esc(sc.badgeTone)}` : "";
            const chipHtml = sc.statusChip
              ? `<span class="status-chip-inline ${sc.statusKind === "proven" ? "is-proven" : "is-target"}">${esc(sc.statusChip)}</span>`
              : "";
            return `
              <div class="story-card${cardCls}">
                <span class="story-badge${badgeCls}">${esc(sc.badge)}</span>${chipHtml}
                <p>${esc(sc.body)}</p>
              </div>`;
          })
          .join("");

        const loopNoteHtml = proj.stepsCycleNote
          ? `<div class="loop-cycle-note">${esc(proj.stepsCycleNote)}</div>`
          : "";

        const secondaryStepsHtml = proj.secondarySteps
          ? `
            <details class="secondary-steps-details">
              <summary>${esc(proj.secondarySteps.title)}</summary>
              <div class="secondary-steps-inner">
                ${proj.secondarySteps.note ? `<p class="exp-table-note" style="margin:0 0 12px;">${esc(proj.secondarySteps.note)}</p>` : ""}
                <ol class="steps-flow">${buildStepRows(proj.secondarySteps.steps)}</ol>
              </div>
            </details>`
          : "";

        const turningHtml = proj.turningPoints
          ? `
            <div>
              <div class="sub-heading-row">
                <h3 class="sub-heading">${esc(proj.turningPoints.title)}</h3>
                ${proj.turningPoints.hint ? `<span class="sub-hint">${esc(proj.turningPoints.hint)}</span>` : ""}
              </div>
              <div class="turning-grid">
                ${proj.turningPoints.items
                  .map(
                    (it) => `
                    <article class="turning-card tone-${esc(it.tone || "open")}">
                      <span class="turning-tag">${esc(it.tag)}</span>
                      <h4 class="turning-title">${esc(it.title)}</h4>
                      <p class="turning-desc">${esc(it.desc)}</p>
                    </article>`
                  )
                  .join("")}
              </div>
            </div>`
          : "";

        const expSummaryHtml = proj.experimentSummary
          ? `
            <div>
              <div class="sub-heading-row">
                <h3 class="sub-heading">${esc(proj.experimentSummary.title)}</h3>
                ${proj.experimentSummary.hint ? `<span class="sub-hint">${esc(proj.experimentSummary.hint)}</span>` : ""}
              </div>
              <div class="clean-table-wrap">
                <table class="clean-table">
                  <thead><tr>${proj.experimentSummary.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${proj.experimentSummary.rows
                      .map(
                        (r) =>
                          `<tr class="${r.highlight ? "row-hi" : ""}">${r.cells.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
              ${proj.experimentSummary.note ? `<p class="exp-table-note">${esc(proj.experimentSummary.note)}</p>` : ""}
            </div>`
          : "";

        const cardsHtml = proj.points
          .map(
            (pt, ptIdx) => `
            <button type="button" class="flo-point-card" data-open-point="true" data-p="${pIdx}" data-pt="${ptIdx}">
              <div class="flo-card-main">
                <div class="flo-card-header">
                  <span class="flo-ring-num">${esc(pt.num)}</span>
                  <span class="status-badge tone-${esc(pt.badgeTone)}">${esc(pt.badge)}</span>
                </div>
                <h3 class="flo-card-title">${esc(pt.cardTitle)}</h3>
                <p class="flo-card-desc">${esc(pt.cardDesc)}</p>
                <div class="flo-highlights">
                  ${pt.highlights
                    .map(
                      (h) => `
                    <div class="flo-hl-row">
                      <span class="flo-check" aria-hidden="true">✓</span>
                      <span>${esc(h)}</span>
                    </div>`
                    )
                    .join("")}
                </div>
              </div>
              <div class="flo-card-footer">
                <span>설명과 근거 보기</span>
                <span aria-hidden="true">→</span>
              </div>
            </button>`
          )
          .join("");

        return `
        <section id="${esc(proj.id)}" class="project-box" data-section="${esc(proj.id)}" aria-labelledby="${esc(proj.id)}-heading">
          <div class="project-banner">
            <div class="project-identity">
              <div class="project-big-num">${esc(proj.num)}</div>
              <div>
                <span class="project-label-pill">${esc(proj.label)}</span>
                <h2 id="${esc(proj.id)}-heading" class="project-name">${esc(proj.name)}</h2>
                <p class="project-tagline">${esc(proj.tagline)}</p>
              </div>
            </div>
            <div class="project-meta-stack">${metaHtml}</div>
          </div>

          <div class="project-body">
            <div>
              <div class="sub-heading-row">
                <h3 class="sub-heading">${esc(proj.storyHeading || "왜 시작했고, 무엇을 지향하며, 어디까지 만들었나")}</h3>
                ${proj.storyHint ? `<span class="sub-hint">${esc(proj.storyHint)}</span>` : ""}
              </div>
              <div class="${storyGridClass}">${storyHtml}</div>
            </div>

            ${turningHtml}

            <div>
              <div class="sub-heading-row">
                <h3 class="sub-heading">${esc(proj.stepsTitle)}</h3>
                <span class="sub-hint">${esc(proj.stepsHint || "파란색 칸은 잘못된 실행이나 오답을 걸러내는 핵심 관문입니다")}</span>
              </div>
              <ol class="steps-flow">${stepsHtml}</ol>
              ${loopNoteHtml}
              ${secondaryStepsHtml}
            </div>

            ${expSummaryHtml}

            <div>
              <div class="sub-heading-row">
                <h3 class="sub-heading">${esc(proj.cardsTitle || "핵심 아이디어 3가지")}</h3>
                <span class="sub-hint">${esc(proj.cardsHint || "카드를 누르면 상세 설명·비교 데이터가 열리고, 안에서 실제 코드를 펼칠 수 있습니다")}</span>
              </div>
              <div class="point-cards-grid">${cardsHtml}</div>
            </div>

            <div class="scope-note-box">
              <span class="scope-tag">검증 범위</span>
              <p>${esc(proj.scope)}</p>
            </div>
          </div>
        </section>`;
      })
      .join("");
  }

  /* ---------- Render Footer ---------- */
  function renderFooter() {
    document.getElementById("footer-copy").textContent = DATA.footer.copy;
    document.getElementById("footer-links").innerHTML = DATA.footer.links
      .map((l) =>
        l.url
          ? `<a class="footer-link-item" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
               <span>${esc(l.label)}</span>
               <span class="footer-link-val">${esc(l.value)}</span>
             </a>`
          : `<div class="footer-link-item">
               <span>${esc(l.label)}</span>
               <span class="footer-link-val">${esc(l.value)}</span>
             </div>`
      )
      .join("");
    document.getElementById("footer-url").textContent = DATA.siteUrl.replace(/^https?:\/\//, "");
  }

  /* ---------- Render Evidence Blocks inside 1st Modal ---------- */
  function renderEvidence(ev) {
    if (ev.type === "meters") {
      const cards = ev.items
        .map((m) => {
          if (m.kind === "segments") {
            const segs = Array.from({ length: 20 }, (_, i) =>
              `<span class="flo-seg ${i < m.filled ? `on-${esc(m.tone)}` : ""}"></span>`
            ).join("");
            return `
            <div class="flo-meter-card ${m.warn ? "is-warn" : ""}">
              <div class="flo-meter-label">${esc(m.label)}</div>
              <div class="flo-meter-hero">
                <span class="flo-meter-big">${esc(m.big)}</span>
                <span class="flo-meter-sub">${esc(m.sub)}</span>
              </div>
              <div class="flo-seg-bar" aria-hidden="true">${segs}</div>
              <div class="flo-meter-foot">${esc(m.foot)}</div>
            </div>`;
          }
          const bars = m.bars
            .map(
              (b) => `
              <div class="flo-bar-row">
                <span class="flo-bar-name">${esc(b.name)}</span>
                <div class="flo-bar-track"><div class="flo-bar-fill fill-${esc(b.tone)}" style="width:${Number(b.pct)}%"></div></div>
                <span class="flo-bar-val">${esc(b.val)}</span>
              </div>`
            )
            .join("");
          return `
          <div class="flo-meter-card">
            <div class="flo-meter-label">${esc(m.label)}</div>
            <div class="flo-meter-hero">
              <span class="flo-meter-big">${esc(m.big)}</span>
              <span class="flo-meter-sub">${esc(m.sub)}</span>
            </div>
            <div class="flo-compare-bars">${bars}</div>
            <div class="flo-meter-foot">${esc(m.foot)}</div>
          </div>`;
        })
        .join("");

      return `
      <div class="evidence-box">
        <h3 class="evidence-title">${esc(ev.title)}</h3>
        <div class="usage-meters-grid">${cards}</div>
      </div>`;
    }

    if (ev.type === "timeline") {
      const badgeTone = (s) => {
        if (s === "fail") return "background:#fee2e2;color:#b91c1c;";
        if (s === "fix") return "background:#dbeafe;color:#1d4ed8;";
        if (s === "pass") return "background:#dcfce7;color:#15803d;";
        return "background:#fef3c7;color:#b45309;";
      };
      const items = ev.items
        .map(
          (it) => `
          <div class="sasha-item ${it.keyPass ? "is-key-pass" : ""}">
            <span class="sasha-dot st-${esc(it.state)}" aria-hidden="true"></span>
            <div class="sasha-main">
              <div class="sasha-title">${esc(it.title)}</div>
              <div class="sasha-desc">${esc(it.desc)}</div>
            </div>
            <span class="status-badge" style="${badgeTone(it.state)}">${esc(it.badge)}</span>
          </div>`
        )
        .join("");
      return `
      <div class="evidence-box">
        <h3 class="evidence-title">${esc(ev.title)}</h3>
        <div class="sasha-timeline">${items}</div>
      </div>`;
    }

    if (ev.type === "stats") {
      const stats = ev.items
        .map(
          (it) => `
          <div class="big-stat-card">
            <div class="big-stat-num">${esc(it.num)}</div>
            <div class="big-stat-title">${esc(it.title)}</div>
            <p class="big-stat-desc">${esc(it.desc)}</p>
          </div>`
        )
        .join("");
      return `
      <div class="evidence-box">
        <h3 class="evidence-title">${esc(ev.title)}</h3>
        <div class="big-stats-grid">${stats}</div>
      </div>`;
    }

    if (ev.type === "table") {
      const ths = ev.headers.map((h) => `<th>${esc(h)}</th>`).join("");
      const trs = ev.rows
        .map(
          (r) =>
            `<tr class="${r.highlight ? "row-hi" : ""}">${r.cells.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`
        )
        .join("");
      const tagsHtml = ev.tags
        ? `
          <div style="margin-top:16px;">
            <div style="font-size:13.5px;font-weight:800;margin-bottom:6px;color:var(--ink);">${esc(ev.tagsTitle || "")}</div>
            <div class="tag-cloud">${ev.tags.map((t) => `<span class="tag-item">${esc(t)}</span>`).join("")}</div>
          </div>`
        : "";

      return `
      <div class="evidence-box">
        <h3 class="evidence-title">${esc(ev.title)}</h3>
        <div class="clean-table-wrap">
          <table class="clean-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
        ${tagsHtml}
      </div>`;
    }

    return "";
  }

  /* ---------- 1st Modal & 2nd Code Modal Logic ---------- */
  const pointModal = document.getElementById("point-modal");
  const pmWindow = document.getElementById("pm-window");
  const pmBody = document.getElementById("pm-body");
  const pmPrev = document.getElementById("pm-prev");
  const pmNext = document.getElementById("pm-next");
  const pmClose = document.getElementById("pm-close");
  const pmOpenCode = document.getElementById("pm-open-code");

  const codeModal = document.getElementById("code-modal");
  const cmWindow = document.getElementById("cm-window");
  const cmBody = document.getElementById("cm-body");
  const cmClose = document.getElementById("cm-close");

  let active = { p: 0, pt: 0, opener: null };

  function openPointModal(pIdx, ptIdx, openerEl) {
    const proj = DATA.projects[pIdx];
    const pt = proj && proj.points[ptIdx];
    if (!proj || !pt) return;

    active = { p: pIdx, pt: ptIdx, opener: openerEl || active.opener };

    document.getElementById("pm-project-pill").textContent = `PROJECT ${proj.num} · ${proj.name} · 아이디어 ${pt.num}`;
    const badgeEl = document.getElementById("pm-status-badge");
    badgeEl.textContent = pt.badge;
    badgeEl.className = `status-badge tone-${pt.badgeTone}`;

    document.getElementById("pm-title").textContent = pt.cardTitle;
    document.getElementById("pm-scope").textContent = pt.scopeNote;

    const codeCount = (pt.codes || []).length;
    document.getElementById("pm-code-count").textContent = `${codeCount}개 파일`;

    const solutionsHtml = pt.solutions
      .map(
        (s, i) => `
        <li class="solution-item">
          <span class="solution-num">${i + 1}</span>
          <div><strong>${esc(s.title)}:</strong> ${esc(s.body)}</div>
        </li>`
      )
      .join("");

    const evidenceHtml = (pt.evidence || []).map(renderEvidence).join("");

    pmBody.innerHTML = `
      <div class="modal-story-grid">
        <div class="modal-story-card">
          <h3>어떤 문제가 있었나</h3>
          <p>${esc(pt.problem)}</p>
        </div>
        <div class="modal-story-card">
          <h3>우리가 해결한 방법</h3>
          <ul class="solution-list">${solutionsHtml}</ul>
        </div>
      </div>

      ${evidenceHtml}
    `;

    pmBody.scrollTop = 0;
    pmPrev.disabled = ptIdx <= 0;
    pmNext.disabled = ptIdx >= proj.points.length - 1;

    if (pointModal.hidden) {
      pointModal.hidden = false;
      document.body.classList.add("modal-locked");
      pmWindow.focus();
    }
  }

  function closePointModal() {
    if (!codeModal.hidden) {
      closeCodeModal();
    }
    pointModal.hidden = true;
    document.body.classList.remove("modal-locked");
    if (active.opener && typeof active.opener.focus === "function") {
      active.opener.focus();
    }
  }

  /* ---------- Render & Open 2nd Modal: Raw Source Code ---------- */
  function renderSingleCodePanel(codeObj) {
    const toneMap = new Map();
    const claimsMap = new Map();
    (codeObj.claims || []).forEach((cl) => {
      cl.lines.forEach((ln) => {
        toneMap.set(ln, cl.tone);
        const arr = claimsMap.get(ln) || [];
        arr.push(cl.id);
        claimsMap.set(ln, arr);
      });
    });

    const lines = codeObj.code.split("\n");
    const rowsHtml = lines
      .map((line, idx) => {
        const ln = codeObj.startLine + idx;
        const tone = toneMap.get(ln);
        const cids = (claimsMap.get(ln) || []).join(",");
        return `
        <tr class="code-row ${tone ? `hl-${tone}` : ""}" data-ln="${ln}" data-cids="${cids}">
          <td class="code-num">${ln}</td>
          <td class="code-text">${colorizePython(line) || " "}</td>
        </tr>`;
      })
      .join("");

    const pillsHtml =
      codeObj.claims && codeObj.claims.length
        ? `
        <div class="sourcemap-pills">
          <span class="sourcemap-hint">핵심 부분 눌러서 보기:</span>
          ${codeObj.claims
            .map(
              (cl) => `
            <button type="button" class="sm-chip" data-cid="${esc(cl.id)}" data-tone="${esc(cl.tone)}" aria-pressed="false">
              <span>${esc(cl.label)}</span>
              <span class="mono">(${esc(cl.range)}줄)</span>
            </button>`
            )
            .join("")}
        </div>`
        : "";

    const linkHtml = codeObj.repoUrl
      ? `<a class="github-src-link" href="${esc(codeObj.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub 원문 열기 ↗</a>`
      : `<span class="project-pill">비공개 저장소 · 핵심 구간 발췌</span>`;

    return `
      <div class="code-explain-box">
        <strong>쉬운 코드 설명:</strong> ${esc(codeObj.explain)}
      </div>
      <div class="sourcemap-box">
        <div class="sourcemap-top">
          <span class="sourcemap-file">${esc(codeObj.path)}</span>
          ${linkHtml}
        </div>
        ${pillsHtml}
        <div class="code-scroller">
          <table class="code-grid"><tbody>${rowsHtml}</tbody></table>
        </div>
      </div>
    `;
  }

  function bindCodePanelEvents(rootEl) {
    // File tabs if multiple files
    const tabs = rootEl.querySelectorAll("[data-cfile-tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-cfile-tab");
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        rootEl.querySelectorAll("[data-cfile-panel]").forEach((p) => {
          p.hidden = p.getAttribute("data-cfile-panel") !== target;
        });
      });
    });

    // Source-map highlight pills
    rootEl.querySelectorAll(".sourcemap-box").forEach((box) => {
      let selected = null;
      const chips = box.querySelectorAll(".sm-chip");
      const rows = box.querySelectorAll(".code-row");

      chips.forEach((chip) => {
        chip.addEventListener("click", () => {
          const cid = chip.getAttribute("data-cid");
          selected = selected === cid ? null : cid;

          chips.forEach((c) => {
            const on = c.getAttribute("data-cid") === selected;
            c.classList.toggle("is-selected", on);
            c.setAttribute("aria-pressed", on ? "true" : "false");
          });

          rows.forEach((r) => {
            if (!selected) {
              r.classList.remove("is-dim");
              return;
            }
            const cids = (r.getAttribute("data-cids") || "").split(",").filter(Boolean);
            r.classList.toggle("is-dim", !cids.includes(selected));
          });

          if (selected) {
            const firstRow = Array.from(rows).find((r) =>
              (r.getAttribute("data-cids") || "").split(",").includes(selected)
            );
            if (firstRow) {
              firstRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
          }
        });
      });
    });
  }

  function openCodeModal() {
    const proj = DATA.projects[active.p];
    const pt = proj && proj.points[active.pt];
    if (!proj || !pt || !pt.codes || !pt.codes.length) return;

    document.getElementById("cm-project-pill").textContent = `${proj.name} · 핵심 아이디어 ${pt.num}`;
    document.getElementById("cm-title").textContent =
      pt.codes.length === 1 ? pt.codes[0].title : `${pt.cardTitle} — 실제 코드 (${pt.codes.length}개 파일)`;

    let html = "";
    if (pt.codes.length > 1) {
      html += `<div class="code-file-tabs" role="tablist">
        ${pt.codes
          .map(
            (c, idx) =>
              `<button type="button" class="code-file-tab ${idx === 0 ? "is-active" : ""}" data-cfile-tab="${idx}">${esc(c.tabLabel)}</button>`
          )
          .join("")}
      </div>`;
    }

    html += pt.codes
      .map(
        (c, idx) =>
          `<div data-cfile-panel="${idx}" ${idx === 0 ? "" : "hidden"} style="display:${idx === 0 ? "flex" : ""};flex-direction:column;gap:16px;">
             ${renderSingleCodePanel(c)}
           </div>`
      )
      .join("");

    cmBody.innerHTML = html;

    // Fix hidden toggle with flex layout
    const tabs = cmBody.querySelectorAll("[data-cfile-tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-cfile-tab");
        cmBody.querySelectorAll("[data-cfile-panel]").forEach((p) => {
          const match = p.getAttribute("data-cfile-panel") === target;
          p.hidden = !match;
          p.style.display = match ? "flex" : "none";
        });
      });
    });

    bindCodePanelEvents(cmBody);
    cmBody.scrollTop = 0;

    codeModal.hidden = false;
    cmWindow.focus();
  }

  function closeCodeModal() {
    if (codeModal.hidden) return;
    codeModal.hidden = true;
    pmOpenCode.focus();
  }

  /* ---------- Event Listeners ---------- */
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-point='true']");
    if (card) {
      openPointModal(Number(card.getAttribute("data-p")), Number(card.getAttribute("data-pt")), card);
    }
  });

  pmOpenCode.addEventListener("click", openCodeModal);
  pmClose.addEventListener("click", closePointModal);
  cmClose.addEventListener("click", closeCodeModal);

  pmPrev.addEventListener("click", () => {
    if (active.pt > 0) openPointModal(active.p, active.pt - 1, active.opener);
  });

  pmNext.addEventListener("click", () => {
    const proj = DATA.projects[active.p];
    if (proj && active.pt < proj.points.length - 1) {
      openPointModal(active.p, active.pt + 1, active.opener);
    }
  });

  pointModal.addEventListener("click", (e) => {
    if (e.target === pointModal) closePointModal();
  });

  codeModal.addEventListener("click", (e) => {
    if (e.target === codeModal) closeCodeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!codeModal.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCodeModal();
      }
      return;
    }
    if (!pointModal.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closePointModal();
      } else if (e.key === "ArrowLeft" && active.pt > 0) {
        openPointModal(active.p, active.pt - 1, active.opener);
      } else if (e.key === "ArrowRight") {
        const proj = DATA.projects[active.p];
        if (proj && active.pt < proj.points.length - 1) {
          openPointModal(active.p, active.pt + 1, active.opener);
        }
      }
    }
  });

  /* ---------- Topnav Scroll Spy ---------- */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll("[data-section]"));
    const links = Array.from(document.querySelectorAll("[data-nav]"));
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!vis.length) return;
        const id = vis[0].target.getAttribute("data-section");
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("data-nav") === id));
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35] }
    );
    sections.forEach((s) => obs.observe(s));
  }

  /* ---------- Boot ---------- */
  renderHero();
  renderProjects();
  renderFooter();
  initScrollSpy();
})();
