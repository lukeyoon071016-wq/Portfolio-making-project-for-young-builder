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
      const items = ev.items
        .map(
          (it) => `
          <div class="sasha-item ${it.keyPass ? "is-key-pass" : ""}">
            <span class="sasha-dot st-${esc(it.state)}" aria-hidden="true"></span>
            <div class="sasha-main">
              <div class="sasha-title">${esc(it.title)}</div>
              <div class="sasha-desc">${esc(it.desc)}</div>
            </div>
            <span class="status-badge" data-state="${esc(it.state)}">${esc(it.badge)}</span>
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
        <div class="clean-table-wrap" tabindex="0" role="region" aria-label="${esc(ev.title)}">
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
        <div class="code-scroller" tabindex="0" role="region" aria-label="${esc(codeObj.title)}">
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
        tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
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
              firstRow.scrollIntoView({ block: "nearest" });
            }
          }
        });
      });
    });
  }

  const $ = selector => document.querySelector(selector);
  const detail = $("#detail");
  const content = $("#content");
  const sections = $("#sections");
  const source = $("#source");
  const globe = $(".globe-mark");
  globe.addEventListener("load", () => { globe.hidden = false; });
  globe.addEventListener("error", () => { globe.hidden = true; });
  const chapters = ["개요", "설계 구조", "검증 결과", "사례·코드"];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const onScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 1);
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("pageshow", onScroll);
  onScroll();
  document.addEventListener("keydown", e => {
    if (e.key === "Tab" || e.key.startsWith("Arrow")) document.body.classList.add("keyboard");
  }, true);
  document.addEventListener("pointerdown", () => document.body.classList.remove("keyboard"), true);
  let project;
  let observer;

  const link = (url, label) =>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;

  $("#project-links").innerHTML = DATA.projects.map(p => {
    const brown = p.id === "project-3";
    const metric = brown ? `반례 ${p.metric.replace(" / ", "건 중 ")}건` : p.metric;
    return `<a href="#${esc(p.id)}" class="project" data-project="${esc(p.id)}" aria-haspopup="dialog">
      <h2><span class="number">${esc(p.num)}</span>${esc(p.name)}
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 12h18m-7-7 7 7-7 7"/></svg>
      </h2>
      <div class="facts" aria-hidden="true"><div>
        <p>${esc(p.summary)}</p>
        <div class="metric"><span>${brown ? "v0.5.1 " : ""}${esc(p.context)}</span><strong>${esc(metric)}</strong></div>
      </div></div>
    </a>`;
  }).join("");

  function team() {
    const roles = DATA.hero.roles.map(role => {
      const profile = DATA.footer.links.find(item => item.label.startsWith(role.label));
      return `<div><dt>${profile ? link(profile.url, role.label) : esc(role.label)}</dt>
        <dd>${esc(role.text)}</dd></div>`;
    });
    return `<p>${esc(DATA.hero.lead)}</p><dl>${roles.join("")}</dl>
      <p class="note">${esc(DATA.footer.copy)}</p>`;
  }

  function chart(p) {
    const abs = p.id === "project-1";
    const graphic = p.chartNote
      ? `<strong>${esc(p.metric)}</strong><span>${esc(p.chartNote)}</span>`
      : abs
      ? `<strong>+22.9<span>%p</span></strong>
         ${p.points[0].evidence[0].items[0].bars.map(bar => `
           <span class="bar-line"><span>${esc(bar.name)}</span>
           <i><b style="width:${Number(bar.pct)}%"></b></i>${esc(bar.val)}</span>`).join("")}`
      : `<span class="tests">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="42"/>
            <circle cx="50" cy="50" r="42" pathLength="1953" stroke-dasharray="1940 13"/>
            <path d="M33 50l12 12 23-24"/>
          </svg>
          <span><strong>1,940<span> 통과</span></strong>13건 건너뜀 · 총 1,953건</span>
        </span>`;
    return `<button class="chart" data-jump="2">
      <span class="chart-label">${esc(p.context)}<span aria-hidden="true">↘</span></span>
      ${graphic}<span class="chart-link">검증 결과 보기 →</span></button>`;
  }

  function overview(p) {
    return `<div class="opening">
      <div class="lead">
        <h3>${esc(p.question)}</h3><p>${esc(p.what)}</p>
        <p class="finding">${esc(p.finding)}</p>
      </div>
      ${chart(p)}
    </div>
    <details class="story"><summary>${esc(p.storyTitle)}</summary>
      <div class="story-grid">${p.storyCards.map(item => `
        <div><h4>${esc(item.badge.split(" · ").pop())}</h4><p>${esc(item.body)}</p></div>`).join("")}
      </div>
    </details>`;
  }

  function steps(items) {
    return `<ol>${items.map(step => `<li class="${step.gate ? "gate" : ""}">
      <strong>${esc(step.title)}</strong><span>${esc(step.desc)}</span></li>`).join("")}</ol>`;
  }

  const icons = {
    eye:"M2 12Q12-4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    nodes:"M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
    layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    branch:"M4 5h3c6 0 4 14 10 14h4m-4-4 4 4-4 3M4 19h3c6 0 4-14 10-14h4m-4-3 4 3-4 4",
    check:"M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6",
    loop:"M20 10A8 8 0 0 0 5 8l-2 2m0-6v6h6m-5 4a8 8 0 0 0 15 2l2-2m0 6v-6h-6",
    play:"M6 3l14 9-14 9z",
    target:"M21 12a9 9 0 1 1-9-9M16 12a4 4 0 1 1-4-4M12 12l9-9M17 3v4h4"
  };

  function structure(p) {
    return `<h3>${esc(p.stepsTitle)}</h3><p class="subline">${esc(p.stepsHint)}</p>
      <div class="flow" role="group" aria-label="단계별 설명">
        ${p.diagram.map(([icon,label],i) => `
          <button data-step="${i}" aria-pressed="${i===0}" aria-controls="explanation" style="--i:${i}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[icon]}"/></svg>
            ${esc(label)}</button>`).join("")}
      </div>
      <div id="explanation" aria-live="polite"></div>
      ${p.stepsCycleNote ? `<p class="note">${esc(p.stepsCycleNote)}</p>` : ""}
      ${p.secondarySteps ? `<details><summary>${esc(p.secondarySteps.title)}</summary>
        ${steps(p.secondarySteps.steps)}</details>` : ""}`;
  }

  function revealStep(index) {
    const box = $("#explanation");
    if (box.dataset.index === String(index)) return;
    const step = project.steps[index];
    box.dataset.index = index;
    content.querySelectorAll("[data-step]").forEach((button,i) =>
      button.setAttribute("aria-pressed", String(i === index)));
    box.innerHTML = `<span class="mono">0${index+1}</span>
      <strong>${esc(step.title)}</strong><span>${esc(step.desc)}</span>`;
  }

  function results(p) {
    const results = p.experimentSummary;
    return `<h3>${esc(results.title)}</h3>
      ${results.note ? `<p class="subline">${esc(results.note)}</p>` : ""}
      <div class="results">${results.rows.map(({cells},i) => `
        <article style="--i:${i}"><h4>${esc(cells[0])}</h4>
        <strong>${esc(cells[1])}</strong><p>${esc(cells[2])}</p></article>`).join("")}</div>
      <details><summary>${p.turningPoints ? "연구의 전환점과 한계" : "검증 범위와 남은 과제"}</summary>
        ${p.turningPoints ? `<div class="milestones">${p.turningPoints.items.map(item =>
          `<div><span>${esc(item.tag)}</span><h4>${esc(item.title)}</h4><p>${esc(item.desc)}</p></div>`
        ).join("")}</div>` : ""}<p>${esc(p.scope)}</p></details>`;
  }

  function cases(p) {
    return `<h3>구현 사례와 소스 코드</h3>
      <div class="case-list">${p.points.map((pt,i) => `
        <div class="case">
          <button class="code" data-code="${i}" aria-haspopup="dialog" aria-label="${esc(pt.cardTitle)} 코드 보기">코드 보기</button>
          <details>
            <summary><span class="mono">0${i+1}</span><span>${esc(pt.cardTitle)}<small>${esc(pt.highlights[0])}</small></span></summary>
            <div class="case-body">
              <p>${esc(pt.problem)}</p>
              ${pt.solutions.map(s => `<h4>${esc(s.title)}</h4><p>${esc(s.body)}</p>`).join("")}
              ${pt.evidence.map(renderEvidence).join("")}
              <p class="note">${esc(pt.scopeNote)}</p>
              <div class="pager">
                <button data-case="${i-1}" ${i === 0 ? "disabled" : ""}>← 이전</button>
                <button class="code" data-code="${i}" aria-haspopup="dialog">코드 보기 · ${pt.codes.length}개 파일</button>
                <button data-case="${i+1}" ${i === p.points.length-1 ? "disabled" : ""}>다음 →</button>
              </div>
            </div>
          </details>
        </div>`).join("")}</div>
      <div class="meta">${p.meta[0].url ? link(p.meta[0].url, "GitHub 저장소") : esc(p.meta[0].text)}
        ${p.meta[1].url ? link(p.meta[1].url, p.meta[1].text) : `<span>${esc(p.meta[1].text)}</span>`}</div>`;
  }

  function showCase(i) {
    const item = content.querySelectorAll(".case details")[i];
    if (!item) return;
    item.open = true;
    scrollToItem(item, item.querySelector("summary"));
  }

  function showCode(i, push = true) {
    const pt = project.points[i];
    $("#source-label").textContent = project.name + " / PYTHON";
    $("#source-title").textContent = pt.cardTitle;
    const files = $("#files");
    files.innerHTML = (pt.codes.length > 1 ? `<div class="file-buttons">
      ${pt.codes.map((file, index) => `<button data-cfile-tab="${index}" aria-pressed="${index === 0}">${esc(file.tabLabel)}</button>`).join("")}
      </div>` : "") +
      pt.codes.map((file,index) => `<div data-cfile-panel="${index}" ${index ? "hidden" : ""}>
        ${renderSingleCodePanel(file)}</div>`).join("");
    bindCodePanelEvents(files);
    if (push) history.pushState({ code:i }, "", location.href);
    source.showModal();
    files.scrollTop = 0;
  }

  function scrollToItem(item, focus) {
    focus?.focus({preventScroll:true});
    const top = item.getBoundingClientRect().top - content.getBoundingClientRect().top + content.scrollTop;
    content.scrollTo({top: top - 16, behavior: reducedMotion.matches || window.CAPTURE ? "instant" : "smooth"});
  }

  function updateChapter() {
    if (!project || !detail.open) return;
    const edge = content.getBoundingClientRect().top + 60;
    let current = 0;
    content.querySelectorAll(".chapter").forEach((chapter,i) => {
      if (chapter.getBoundingClientRect().top <= edge) current = i;
    });
    if (content.scrollTop + content.clientHeight >= content.scrollHeight - 2) current = chapters.length - 1;
    Array.from(sections.children).forEach((button,i) => {
      if (i === current) button.setAttribute("aria-current","location");
      else button.removeAttribute("aria-current");
    });
  }
  content.addEventListener("scroll",updateChapter);
  content.addEventListener("toggle",updateChapter,true);

  function renderReader() {
    sections.innerHTML = chapters.map((label,i) =>
      `<button data-jump="${i}" aria-controls="chapter-${i}">${label}</button>`).join("");
    content.innerHTML = [overview,structure,results,cases].map((render,i) =>
      `<section class="chapter" id="chapter-${i}" tabindex="-1" aria-label="${chapters[i]}">${render(project)}</section>`
    ).join("");
    // Keep the entire summary as the native keyboard and pointer target.
    content.querySelectorAll("summary").forEach(summary => {
      summary.insertAdjacentHTML("beforeend", `<span class="disclosure" aria-hidden="true">
        <i></i><span class="expand">펼치기</span><span class="collapse">접기</span>
      </span>`);
    });
    revealStep(0);
    if ("IntersectionObserver" in window && !reducedMotion.matches) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target,isIntersecting}) => {
          if (isIntersecting) {
            target.classList.add("enter");
            observer.unobserve(target);
          }
        });
      },{root:content,threshold:0.1});
      content.querySelectorAll(".flow,.results").forEach(el => observer.observe(el));
    }
  }

  for (const type of ["pointerover","focusin"]) {
    content.addEventListener(type, event => {
      const step = event.target.closest("[data-step]");
      if (step && event.pointerType !== "touch") revealStep(+step.dataset.step);
    });
  }

  detail.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const {jump, code, step} = button.dataset;
    if (jump !== undefined) {
      const item = $(`#chapter-${jump}`);
      scrollToItem(item, sections.contains(button) ? null : item);
    }
    if (step !== undefined) revealStep(+step);
    if (code !== undefined) showCode(+code);
    if (button.dataset.case !== undefined) showCase(+button.dataset.case);
  });

  detail.addEventListener("keydown", event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const delta = {ArrowRight: 1, ArrowLeft: -1}[event.key];
    if (sections.contains(event.target) || event.target.matches("[data-step]")) {
      const group = Array.from(event.target.parentElement.children);
      let index = group.indexOf(event.target);
      if (delta) index = (index + delta + group.length) % group.length;
      else if (event.key === "Home") index = 0;
      else if (event.key === "End") index = group.length - 1;
      else return;
      event.preventDefault();
      group[index].focus();
      if (sections.contains(event.target)) group[index].click();
    } else if (delta && event.target.closest(".case") && !event.target.closest(".clean-table-wrap")) {
      event.preventDefault();
      const items = Array.from(content.querySelectorAll(".case"));
      showCase(items.indexOf(event.target.closest(".case")) + delta);
    }
  });

  // Keep the original project fragments usable for links and browser navigation.
  function route() {
    observer?.disconnect();
    const id = location.hash.slice(1);
    project = DATA.projects.find(p => p.id === id);
    if (source.open) source.close();
    if (!project && id !== "team") {
      if (detail.open) detail.close();
      return;
    }
    detail.classList.toggle("reader", Boolean(project));
    const poster = $(".hero-poster img");
    if (!globe.hasAttribute("src") && (!poster.complete || poster.naturalWidth)) {
      globe.src = poster.currentSrc || poster.src;
    }
    sections.hidden = !project;
    $("#category").textContent = project ? project.label : "CREDITS";
    $("#detail-heading").textContent = project ? project.name : "만든 사람들";
    if (project) {
      renderReader();
    } else {
      sections.replaceChildren();
      content.innerHTML = team();
    }
    if (!detail.open) detail.showModal();
    content.scrollTop = 0;
    updateChapter();
    if (project && Number.isInteger(history.state?.code)) showCode(history.state.code, false);
  }
  for (const dialog of [detail,source]) {
    dialog.querySelector(".close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => {
      if (e.target === dialog) dialog.close();
    });
  }
  // Native close events run later, sometimes after the next link was activated.
  // Clear only the fragment belonging to the reader that just closed.
  new MutationObserver(() => {
    if (!detail.open && location.hash === `#${project?.id ?? "team"}`) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }).observe(detail, {attributeFilter:["open"]});
  source.addEventListener("close", () => {
    if (!source.open && detail.open && Number.isInteger(history.state?.code)) history.back();
  });
  window.addEventListener("popstate", event => {
    if (!detail.open || !project || location.hash !== `#${project.id}`) return;
    if (Number.isInteger(event.state?.code)) showCode(event.state.code, false);
    else if (source.open) source.close();
  });
  window.addEventListener("hashchange", route);
  route();
})();
