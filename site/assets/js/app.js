(function () {
  const DATA_URL = "./data/whitepaper.json?v=20260531-flow-diagram-fix3";
  const SOURCE_URL = "./data/source_cards.json?v=20260531-flow-diagram-fix3";
  const HIDDEN_READER_SECTIONS = new Set(["本章不回答什么", "本章知识对象", "概念地图说明", "needs_review"]);
  const HEADING_LABELS = new Map([
    ["概念地图说明", "本章主图怎么读"],
    ["对比表 / 矩阵", "关键对照表"],
    ["本章 Reference Shelf", "延伸来源"]
  ]);
  const INLINE_TERM_LABELS = new Map([
    ["whitepaper_toc", "白皮书总目录"],
    ["chapter_page", "章节页"],
    ["visual_page", "图解页"],
    ["reference_shelf", "资料架"],
    ["source_card", "来源卡"],
    ["source_type", "来源类型"],
    ["source_name", "来源名称"],
    ["source_category", "来源类别"],
    ["url_or_path", "链接或路径"],
    ["use_for", "用途"],
    ["read_when", "阅读时机"],
    ["do_not_use_for", "不能用于"],
    ["source_reliability", "来源可靠性"],
    ["claim_credibility", "主张可信度"],
    ["constraint_strength", "约束强度"],
    ["use_allowed_as", "可用作什么证据"],
    ["needs_review", "待复核"],
    ["region_context", "地区语境"],
    ["market_data", "市场交易数据"],
    ["disclosure_data", "披露文件数据"],
    ["price_field", "价格口径"],
    ["adjusted_price", "复权价格"],
    ["holdings_data", "持仓数据"],
    ["nav_data", "基金净值数据"],
    ["edgar", "SEC EDGAR"],
    ["fred", "FRED"],
    ["exchange_data", "交易所数据"],
    ["industry_statistics", "行业统计"],
    ["backtest", "回测"],
    ["survivorship_bias", "幸存者偏差"],
    ["lookahead_bias", "前视偏差"],
    ["slippage", "滑点"],
    ["data_revision", "数据修订"],
    ["region_rule_checklist", "地区规则检查表"],
    ["investor_location", "投资者所在地"],
    ["tax_residency", "税务居民地"],
    ["account_provider", "账户服务商"],
    ["product_domicile", "产品注册地"],
    ["trading_venue", "交易场所"],
    ["settlement_system", "结算系统"],
    ["required_disclosure_documents", "必读披露文件"],
    ["tax_questions", "税务问题"],
    ["suitability_questions", "适当性问题"],
    ["reference_shelf_review_log", "资料架复核记录"]
  ]);

  const state = {
    whitepaper: null,
    sources: [],
    route: { view: "toc", chapterId: null, sectionId: null }
  };

  const app = document.querySelector("#app");

  document.addEventListener("DOMContentLoaded", init);
  window.addEventListener("hashchange", () => {
    state.route = parseRoute();
    render();
  });

  async function init() {
    try {
      const [whitepaper, sourceCards] = await Promise.all([
        fetchJson(DATA_URL),
        fetchJson(SOURCE_URL)
      ]);
      state.whitepaper = whitepaper;
      state.sources = sourceCards.sources || [];
      state.route = parseRoute();
      render();
    } catch (error) {
      app.innerHTML = `
        <section class="error-panel">
          <h1>白皮书数据加载失败</h1>
          <p>${escapeHtml(error.message)}</p>
        </section>
      `;
    }
  }

  async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`无法读取 ${url}`);
    return response.json();
  }

  function parseRoute() {
    const rawHash = window.location.hash.replace(/^#/, "");
    const hash = safeDecodeHash(rawHash);
    if (!hash || hash === "toc" || hash === "atlas") return { view: "toc", chapterId: null, sectionId: null };
    const tocMatch = hash.match(/^toc\/(.+)$/);
    if (tocMatch) return { view: "toc", chapterId: null, sectionId: tocMatch[1] };
    if (hash === "reference" || hash === "references") return { view: "reference", chapterId: null, sectionId: null };
    if (hash === "appendix") return { view: "appendix", chapterId: null, sectionId: null };
    const match = hash.match(/^chapter\/([^/]+)(?:\/(.+))?$/);
    if (match) return { view: "chapter", chapterId: match[1], sectionId: match[2] || null };
    return { view: "toc", chapterId: null, sectionId: null };
  }

  function safeDecodeHash(hash) {
    try {
      return decodeURIComponent(hash);
    } catch {
      return hash;
    }
  }

  function render() {
    if (state.route.view === "chapter") {
      const chapter = findChapter(state.route.chapterId) || state.whitepaper.chapters[0];
      renderChapter(chapter);
      return;
    }
    if (state.route.view === "reference") {
      renderReference();
      return;
    }
    if (state.route.view === "appendix") {
      renderAppendix();
      return;
    }
    renderToc();
  }

  function renderToc() {
    const { title, subtitle, boundary, chapters, purposeGroups = [], glossaryGroups = [] } = state.whitepaper;
    app.innerHTML = `
      <section class="toc-page" aria-labelledby="pageTitle">
        <div class="toc-hero">
          <div>
            <p class="kicker">Whitepaper / Table of Contents</p>
            <h1 id="pageTitle">${escapeHtml(title)}</h1>
            <p class="lede">${escapeHtml(subtitle)}</p>
          </div>
          <div class="boundary-note">
            <span>Boundary</span>
            <p>${escapeHtml(boundary)}</p>
          </div>
        </div>

        <nav class="primary-directory" aria-label="白皮书主目录">
          <div class="figure-head">
            <span>主目录</span>
            <span>一级目的 / 对应章节</span>
          </div>
          <div class="purpose-list">
            ${purposeGroups.map(renderPurposeGroup).join("")}
          </div>
        </nav>

        ${renderGlossaryDirectory(glossaryGroups)}

        <section class="path-section" aria-labelledby="pathsTitle">
          <div class="section-head">
            <p class="kicker">Reading Routes</p>
            <h2 id="pathsTitle">先选读法，再进入章节。</h2>
          </div>
          <div class="route-matrix">
            ${renderRouteCard("全景读法", "完全零基础，先建立市场、资产和风险系统。", ["ch00_guide", "ch01_market_mechanism", "ch02_asset_classes", "ch06_risk_system"])}
            ${renderRouteCard("产品读法", "已经听过基金、ETF、股票，但分不清结构。", ["ch02_asset_classes", "ch03_funds_etfs_index_products", "ch04_stocks_and_companies", "ch10_reference_shelf"])}
            ${renderRouteCard("规则读法", "想判断某个说法是否可靠，先读来源和地区边界。", ["ch00_guide", "ch08_social_narrative_dissection", "ch09_region_rules", "ch10_reference_shelf"])}
            ${renderRouteCard("工具读法", "对数据和量化工具感兴趣，先建立证据闸门。", ["ch01_market_mechanism", "ch06_risk_system", "ch07_data_and_tools", "ch10_reference_shelf"])}
          </div>
        </section>
      </section>
    `;

    scrollToRequestedSection();
  }

  function renderGlossaryDirectory(groups) {
    if (!groups.length) return "";
    const termCount = groups.reduce((count, group) => count + (group.terms?.length || 0), 0);

    return `
      <section class="glossary-directory" id="concept-glossary" aria-labelledby="glossaryTitle">
        <div class="section-head compact">
          <p class="kicker">Glossary</p>
          <h2 id="glossaryTitle">概念词典</h2>
          <p>把章节里反复出现、容易忘、容易混的词放在同一个目录里。</p>
        </div>
        <div class="glossary-count">${groups.length} 个领域 / ${termCount} 个词条</div>
        <div class="glossary-groups">
          ${groups.map(renderGlossaryGroup).join("")}
        </div>
      </section>
    `;
  }

  function renderGlossaryGroup(group, index) {
    return `
      <details class="glossary-group" ${index === 0 ? "open" : ""}>
        <summary>
          <span>${escapeHtml(group.title)}</span>
          <em>${escapeHtml(group.domain)}</em>
        </summary>
        <p class="glossary-group-description">${escapeHtml(group.description)}</p>
        <div class="term-list">
          ${(group.terms || []).map(renderGlossaryTerm).join("")}
        </div>
      </details>
    `;
  }

  function renderGlossaryTerm(term) {
    const chapter = findChapter(term.chapterId);
    return `
      <details class="term-item">
        <summary>
          <strong>${escapeHtml(term.term)}</strong>
          <span>${escapeHtml((term.aliases || []).join(" / "))}</span>
        </summary>
        <div class="term-detail">
          <p><b>解释</b>${escapeHtml(term.plain)}</p>
          <p><b>比喻</b>${escapeHtml(term.analogy)}</p>
          <p><b>记忆点</b>${escapeHtml(term.remember)}</p>
          ${chapter ? `<a href="#chapter/${chapter.id}">对应章节：${escapeHtml(chapter.label)} ${escapeHtml(chapter.title)}</a>` : ""}
        </div>
      </details>
    `;
  }

  function renderPurposeGroup(group, index) {
    const chapters = group.chapterIds
      .map((id) => findChapter(id))
      .filter(Boolean);

    return `
      <section class="purpose-group primary-purpose-group">
        <div class="purpose-group-head">
          <span>${escapeHtml(group.label || `目的${index + 1}`)}</span>
          <div>
            <h2>${escapeHtml(group.title)}</h2>
            <p>${escapeHtml(group.question)}</p>
          </div>
        </div>
        <p class="purpose-description">${escapeHtml(group.description)}</p>
        <div class="purpose-chapters primary-purpose-chapters">
          ${chapters.map((chapter) => `
            <a href="#chapter/${chapter.id}">
              <span>${escapeHtml(chapter.label)}</span>
              <strong>${escapeHtml(chapter.title)}</strong>
              <em>${escapeHtml(chapter.question)}</em>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderDirectoryRow(chapter, index) {
    return `
      <a class="directory-row" href="#chapter/${chapter.id}">
        <span class="chapter-index">${String(index).padStart(2, "0")}</span>
        <span>
          <strong>${escapeHtml(chapter.label)} ${escapeHtml(chapter.title)}</strong>
          <em>${escapeHtml(chapter.question)}</em>
        </span>
        <span class="directory-route">${escapeHtml(chapter.route)}</span>
      </a>
    `;
  }

  function renderRouteCard(title, description, ids) {
    return `
      <article class="route-card">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="route-links">
          ${ids.map((id) => {
            const chapter = findChapter(id);
            return `<a href="#chapter/${id}">${escapeHtml(chapter.shortTitle)}</a>`;
          }).join("")}
        </div>
      </article>
    `;
  }

  function renderChapter(chapter) {
    const chapters = state.whitepaper.chapters;
    const index = chapters.findIndex((item) => item.id === chapter.id);
    const prev = chapters[index - 1] || chapters[chapters.length - 1];
    const next = chapters[index + 1] || chapters[0];
    const sectionLinks = chapter.sections
      .filter(isReaderSection)
      .map((title) => {
        const heading = displayHeading(title);
        return `<a href="#chapter/${chapter.id}/${headingId(heading)}">${escapeHtml(heading)}</a>`;
      })
      .join("");

    app.innerHTML = `
      <section class="chapter-page">
        <aside class="chapter-rail" aria-label="章节导航">
          <a class="back-link" href="#toc">回到目录</a>
          <div class="rail-title">
            <span>${escapeHtml(chapter.label)}</span>
            <strong>${escapeHtml(chapter.title)}</strong>
          </div>
          <nav class="mini-toc">${sectionLinks}</nav>
          <div class="chapter-switch">
            <a href="#chapter/${prev.id}">上一章：${escapeHtml(prev.shortTitle)}</a>
            <a href="#chapter/${next.id}">下一章：${escapeHtml(next.shortTitle)}</a>
          </div>
        </aside>

        <article class="chapter-main">
          <header class="chapter-header">
            <p class="kicker">${escapeHtml(chapter.label)} / ${escapeHtml(chapter.shortTitle)}</p>
            <h1>${escapeHtml(chapter.title)}</h1>
            <p class="lede">${escapeHtml(chapter.question)}</p>
            <p class="chapter-summary">${escapeHtml(chapter.summary)}</p>
          </header>

          <figure class="chapter-figure">
            <div class="figure-head">
              <span>${escapeHtml(chapter.label)} 主图</span>
              <span>阅读路径</span>
            </div>
            <figcaption class="figure-guide">
              <strong>这张图回答：${escapeHtml(chapter.question)}</strong>
              <span>${escapeHtml(chapter.route)}</span>
            </figcaption>
            <img src="${chapter.svgPath}" alt="${escapeHtml(chapter.title)} 图解" />
          </figure>

          <div class="article-body">
            ${markdownToHtml(chapter.markdown, chapter)}
          </div>

          <nav class="bottom-nav" aria-label="章节切换">
            <a href="#chapter/${prev.id}">上一章：${escapeHtml(prev.title)}</a>
            <a href="#toc">回到总目录</a>
            <a href="#chapter/${next.id}">下一章：${escapeHtml(next.title)}</a>
          </nav>
        </article>
      </section>
    `;

    scrollToRequestedSection();
  }

  function scrollToRequestedSection() {
    if (!state.route.sectionId) return;
    const scroll = () => {
      const target = document.getElementById(state.route.sectionId);
      if (!target) return;
      const headerHeight = document.querySelector(".topbar")?.getBoundingClientRect().height || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    };
    window.requestAnimationFrame(scroll);
    window.setTimeout(scroll, 80);
  }

  function renderReference() {
    app.innerHTML = `
      <section class="reference-page">
        <header class="chapter-header compact">
          <p class="kicker">Reference Shelf</p>
          <h1>资料架：去哪里学习，去哪里查证，不能拿它证明什么。</h1>
          <p class="lede">这里不是链接墙。每类来源都有适用问题和证据边界。</p>
        </header>
        <figure class="chapter-figure">
          <div class="figure-head">
            <span>FIG. 10</span>
            <span>Reference Shelf System</span>
          </div>
          <img src="${state.whitepaper.referenceSvgPath}" alt="Reference Shelf 资料架系统图" />
        </figure>
        <div class="source-groups">
          ${groupSources().map(renderSourceGroup).join("")}
        </div>
      </section>
    `;
  }

  function renderSourceGroup(group) {
    return `
      <section class="source-group">
        <h2>${escapeHtml(group.type)}</h2>
        <div class="source-list">
          ${group.items.map((source) => `
            <a class="source-row" href="${escapeAttribute(source.url || "#")}" target="_blank" rel="noreferrer">
              <strong>${escapeHtml(source.name)}</strong>
              <span>${escapeHtml(source.use || "")}</span>
              <em>${escapeHtml(source.rating || "needs_review")}</em>
            </a>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderAppendix() {
    const chapters = state.whitepaper.chapters;
    app.innerHTML = `
      <section class="appendix-page">
        <header class="chapter-header compact">
          <p class="kicker">Appendix</p>
          <h1>图谱清单与构建边界</h1>
          <p class="lede">附录只放结构索引，不把 AI 工作过程塞进用户阅读页。</p>
        </header>
        <div class="appendix-grid">
          ${chapters.map((chapter) => `
            <article class="appendix-row">
              <span>${escapeHtml(chapter.label)}</span>
              <strong>${escapeHtml(chapter.title)}</strong>
              <a href="${chapter.svgPath}" target="_blank" rel="noreferrer">打开图解</a>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function groupSources() {
    const preferredOrder = ["官方投教", "监管/交易所", "行业/协会", "书籍/学派", "社区/社媒", "工具/数据", "其他"];
    const buckets = new Map();
    for (const source of state.sources) {
      const type = normalizeSourceType(source.type);
      if (!buckets.has(type)) buckets.set(type, []);
      buckets.get(type).push(source);
    }
    return preferredOrder
      .filter((type) => buckets.has(type))
      .map((type) => ({ type, items: buckets.get(type) }));
  }

  function normalizeSourceType(type = "") {
    if (/regulator|exchange|监管|交易所/i.test(type)) return "监管/交易所";
    if (/official|investor|education|投教|government/i.test(type)) return "官方投教";
    if (/association|industry|协会|行业/i.test(type)) return "行业/协会";
    if (/book|school|书/i.test(type)) return "书籍/学派";
    if (/reddit|twitter|x|community|social|社区|社媒/i.test(type)) return "社区/社媒";
    if (/tool|data|github|工具|数据/i.test(type)) return "工具/数据";
    return "其他";
  }

  function findChapter(id) {
    return state.whitepaper.chapters.find((chapter) => chapter.id === id);
  }

  function markdownToHtml(markdown, chapter = null) {
    const lines = visibleMarkdownLines(markdown);
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i += 1;
        continue;
      }

      const heading = line.match(/^(#{2,4})\s+(.+)$/);
      if (heading) {
        const level = heading[1].length;
        const rawText = heading[2].trim();
        const text = displayHeading(rawText);
        blocks.push(`<h${level} id="${headingId(text)}">${formatInline(text)}</h${level}>`);
        if (chapter) {
          blocks.push(renderSectionDiagramsForHeading(chapter, rawText));
        }
        i += 1;
        continue;
      }

      if (isTableStart(lines, i)) {
        const tableLines = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) {
          tableLines.push(lines[i]);
          i += 1;
        }
        blocks.push(renderMarkdownTable(tableLines));
        continue;
      }

      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
          i += 1;
        }
        blocks.push(`<ul>${items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`);
        continue;
      }

      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
          i += 1;
        }
        blocks.push(`<ol>${items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ol>`);
        continue;
      }

      if (/^\s*>/.test(line)) {
        const quote = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) {
          quote.push(lines[i].replace(/^\s*>\s?/, ""));
          i += 1;
        }
        blocks.push(`<blockquote>${quote.map(formatInline).join("<br />")}</blockquote>`);
        continue;
      }

      const paragraph = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{2,4})\s+/.test(lines[i]) &&
        !/^\s*\|/.test(lines[i]) &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i])
      ) {
        paragraph.push(lines[i].trim());
        i += 1;
      }
      blocks.push(`<p>${formatInline(paragraph.join(" "))}</p>`);
    }

    return blocks.join("\n");
  }

  function renderSectionDiagramsForHeading(chapter, heading) {
    const diagrams = (chapter.sectionDiagrams || []).filter((diagram) => diagram.insertAfterHeading === heading);
    if (!diagrams.length) return "";
    return diagrams.map(renderSectionDiagram).join("");
  }

  function renderSectionDiagram(diagram) {
    const body = (() => {
      if (diagram.type === "compare") return renderCompareDiagram(diagram);
      if (diagram.type === "flow") return renderFlowDiagram(diagram);
      if (diagram.type === "axis") return renderAxisDiagram(diagram);
      if (diagram.type === "timeline") return renderTimelineDiagram(diagram);
      if (diagram.type === "network") return renderNetworkDiagram(diagram);
      if (diagram.type === "cycle") return renderCycleDiagram(diagram);
      if (diagram.type === "icon-grid") return renderIconGridDiagram(diagram);
      return renderFlowDiagram(diagram);
    })();

    return `
      <figure class="section-diagram section-diagram--${escapeAttribute(diagram.type || "flow")}" id="diagram-${escapeAttribute(diagram.id || "")}">
        <div class="section-diagram-head">
          <span>${escapeHtml(diagram.label || "小节图解")}</span>
          <span>${escapeHtml(diagram.type || "diagram")}</span>
        </div>
        <figcaption class="section-diagram-caption">
          <strong>${escapeHtml(diagram.title || "")}</strong>
          <span>${escapeHtml(diagram.question || "")}</span>
          ${diagram.caption ? `<em>${escapeHtml(diagram.caption)}</em>` : ""}
        </figcaption>
        ${body}
      </figure>
    `;
  }

  function renderCompareDiagram(diagram) {
    return `
      <div class="micro-compare" style="--compare-count: ${(diagram.columns || []).length || 2}">
        ${(diagram.columns || []).map((column) => `
          <div class="micro-compare-column">
            <span>${escapeHtml(column.subtitle || "")}</span>
            <strong>${escapeHtml(column.title || "")}</strong>
            <ul>${(column.items || []).map((item) => `<li><i></i>${escapeHtml(item)}</li>`).join("")}</ul>
          </div>
        `).join("")}
      </div>
      ${diagram.footer ? `<p class="section-diagram-note">${escapeHtml(diagram.footer)}</p>` : ""}
    `;
  }

  function renderFlowDiagram(diagram) {
    const steps = diagram.steps || [];
    return `
      <div class="micro-flow" style="--flow-count: ${steps.length || 1};">
        <ol class="micro-flow-track">
          ${steps.map((step, index) => `
            <li class="micro-flow-point" ${step.detail ? `title="${escapeAttribute(step.detail)}"` : ""}>
              <i class="flow-dot" aria-hidden="true"></i>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <strong>${escapeHtml(step.title || "")}</strong>
            </li>
          `).join("")}
        </ol>
        ${diagram.callout ? `<p class="section-diagram-note">${escapeHtml(diagram.callout)}</p>` : ""}
      </div>
    `;
  }

  function renderAxisDiagram(diagram) {
    const axes = diagram.axes || {};
    return `
      <div class="micro-axis" role="img" aria-label="${escapeAttribute(diagram.title || "坐标图")}">
        <span class="axis-label axis-label--top">${escapeHtml(axes.yTop || "")}</span>
        <span class="axis-label axis-label--bottom">${escapeHtml(axes.yBottom || "")}</span>
        <span class="axis-label axis-label--left">${escapeHtml(axes.xLeft || "")}</span>
        <span class="axis-label axis-label--right">${escapeHtml(axes.xRight || "")}</span>
        <div class="axis-plane">
          ${(diagram.points || []).map((point) => `
            <span class="axis-point axis-point--${escapeAttribute(point.tone || "muted")}" style="left: ${percent(point.x)}%; top: ${percent(point.y)}%;">
              <i></i><b>${escapeHtml(point.label || "")}</b>
            </span>
          `).join("")}
        </div>
      </div>
      ${diagram.callout ? `<p class="section-diagram-note">${escapeHtml(diagram.callout)}</p>` : ""}
    `;
  }

  function renderTimelineDiagram(diagram) {
    return `
      <div class="micro-timeline">
        ${(diagram.steps || []).map((step, index) => `
          <div class="micro-time-item">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <strong>${escapeHtml(step.title || "")}</strong>
            <em>${escapeHtml(step.detail || "")}</em>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderNetworkDiagram(diagram) {
    return `
      <div class="micro-network">
        <div class="micro-network-center">
          <span>Center</span>
          <strong>${escapeHtml(diagram.center || "读者判断")}</strong>
        </div>
        <div class="micro-network-nodes">
          ${(diagram.nodes || []).map((node) => `
            <div class="micro-network-node">
              <strong>${escapeHtml(node.title || "")}</strong>
              <em>${escapeHtml(node.detail || "")}</em>
            </div>
          `).join("")}
        </div>
      </div>
      ${diagram.callout ? `<p class="section-diagram-note">${escapeHtml(diagram.callout)}</p>` : ""}
    `;
  }

  function renderCycleDiagram(diagram) {
    const steps = diagram.steps || diagram.nodes || [];
    return `
      <div class="micro-cycle" style="--cycle-count: ${steps.length || 4}">
        <div class="micro-cycle-core">
          <span>Loop</span>
          <strong>${escapeHtml(diagram.center || "循环")}</strong>
        </div>
        <div class="micro-cycle-ring">
          ${steps.map((step, index) => `
            <div class="micro-cycle-node" style="--i: ${index};">
              <span>${String(index + 1).padStart(2, "0")}</span>
              <strong>${escapeHtml(step.title || step)}</strong>
              ${step.detail ? `<em>${escapeHtml(step.detail)}</em>` : ""}
            </div>
          `).join("")}
        </div>
      </div>
      ${diagram.callout ? `<p class="section-diagram-note">${escapeHtml(diagram.callout)}</p>` : ""}
    `;
  }

  function renderIconGridDiagram(diagram) {
    const items = diagram.items || diagram.nodes || [];
    return `
      <div class="micro-icon-grid">
        ${items.map((item, index) => `
          <div class="micro-icon-cell">
            <i>${renderGlyph(index)}</i>
            <strong>${escapeHtml(item.title || item)}</strong>
            ${item.detail ? `<em>${escapeHtml(item.detail)}</em>` : ""}
          </div>
        `).join("")}
      </div>
      ${diagram.callout ? `<p class="section-diagram-note">${escapeHtml(diagram.callout)}</p>` : ""}
    `;
  }

  function renderGlyph(index) {
    const glyphs = ["○", "◎", "◌", "◇", "△", "□", "⋯", "↺", "⌁"];
    return glyphs[index % glyphs.length];
  }

  function percent(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return 50;
    return Math.min(92, Math.max(8, numeric));
  }

  function visibleMarkdownLines(markdown) {
    const lines = [];
    let hiddenSection = false;

    markdown.split("\n").forEach((line, index) => {
      if (index === 0 && line.startsWith("# ")) return;
      if (/^status:|^source_scope:|^last_checked:/i.test(line)) return;

      const heading = line.match(/^##\s+(.+)$/);
      if (heading) {
        hiddenSection = !isReaderSection(heading[1].trim());
        if (hiddenSection) return;
      }

      if (isMaintenanceLine(line)) return;
      if (!hiddenSection) lines.push(line);
    });

    return lines;
  }

  function isMaintenanceLine(line) {
    return /本章不回答什么|本章知识对象|概念地图说明|needs_review|维护层记录什么|章节 slug|source card|last_checked/i.test(line);
  }

  function isReaderSection(title) {
    return !HIDDEN_READER_SECTIONS.has(title);
  }

  function displayHeading(title) {
    return HEADING_LABELS.get(title) || title;
  }

  function isTableStart(lines, index) {
    return /^\s*\|/.test(lines[index]) && /^\s*\|?\s*:?-{3,}/.test(lines[index + 1] || "");
  }

  function renderMarkdownTable(tableLines) {
    const rows = tableLines
      .map((line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim()))
      .filter((cells) => !cells.every((cell) => /^:?-{3,}:?$/.test(cell)));
    const [head, ...body] = rows;
    return `
      <div class="table-wrap">
        <table>
          <thead><tr>${head.map((cell) => `<th>${formatInline(cell)}</th>`).join("")}</tr></thead>
          <tbody>
            ${body.map((row) => `<tr>${row.map((cell) => `<td>${formatInline(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function headingId(text) {
    return text
      .toLowerCase()
      .replace(/[`*_]/g, "")
      .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
      .replace(/^-|-$/g, "");
  }

  function formatInline(value) {
    return replaceInlineTermLabels(escapeHtml(value)
      .replace(/`([^`]+)`/g, (_match, code) => formatInlineCode(code))
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>'));
  }

  function formatInlineCode(code) {
    const label = INLINE_TERM_LABELS.get(code);
    return label ? `<span class="term-label">${escapeHtml(label)}</span>` : `<code>${code}</code>`;
  }

  function replaceInlineTermLabels(html) {
    let output = html;
    for (const [term, label] of INLINE_TERM_LABELS) {
      const pattern = new RegExp(`(^|[^\\p{Letter}\\p{Number}_-])(${escapeRegExp(term)})(?=$|[^\\p{Letter}\\p{Number}_-])`, "gu");
      output = output.replace(pattern, (_match, prefix) => `${prefix}<span class="term-label">${escapeHtml(label)}</span>`);
    }
    return output;
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function escapeHtml(value = "") {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttribute(value = "") {
    return escapeHtml(value).replace(/`/g, "&#096;");
  }
})();
