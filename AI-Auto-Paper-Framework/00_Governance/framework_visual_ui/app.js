const DATA = window.FRAMEWORK_DATA || {};
const summary = DATA.summary || {};

const counts = {
  inventoryRange: summary.inventoryRange || "2018-2026",
  inventoryFiles: Number(summary.inventoryFiles || 225),
  expandedQueue: Number(summary.expandedQueue || 206),
  a1ManifestCount: Number(summary.a1ManifestCount || 60),
  a1HtmlCount: Number(summary.a1HtmlCount || 60),
  a1PdfCount: Number(summary.a1PdfCount || 15),
  goldRefined: Number(summary.goldRefined || 15),
  remainingPackets: Number(summary.remainingPackets || 45),
  formalDataCards: Number(summary.formalDataCards || 15),
  modulesWithSubpages: Number(summary.modulesWithSubpages || 8),
};

const navItems = ["Overview", "Flow", "Trace", "Roadmap"];

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "flow", label: "Paper Flow" },
  { id: "trace", label: "Traceability" },
  { id: "roadmap", label: "Roadmap" },
];

const dossierTabs = [
  { id: "summary", label: "Summary" },
  { id: "assets", label: "Assets" },
  { id: "trace", label: "Trace" },
  { id: "next", label: "Next" },
  { id: "files", label: "Files" },
];

const metrics = [
  { value: counts.inventoryRange, label: "论文 inventory 年份范围" },
  { value: String(counts.inventoryFiles), label: "已落地 inventory 文件" },
  { value: String(counts.expandedQueue), label: "正式获取队列" },
  { value: String(counts.a1ManifestCount), label: "A1 已真实获取论文" },
  { value: String(counts.goldRefined), label: "Gold refined" },
  { value: String(counts.formalDataCards), label: "正式 paper-derived 数据卡" },
];

const subdomains = [
  "城市与气候交叉",
  "土地利用变化",
  "城市热环境",
  "环境治理",
  "资源环境耦合",
  "城市韧性与适应",
  "蓝绿基础设施",
  "遥感与空间分析",
];

const modules = [
  {
    code: "00_Governance",
    title: "治理层",
    stage: "已稳定",
    summary: "负责状态、决策、日志和阶段判断，是整个系统的长期记忆层。",
    detail:
      "治理层当前已经承担框架阶段定义、路线保持、长期续写和阶段结论固化的职责，不再只是附属说明层。",
    bullets: ["CURRENT_STATE", "DECISIONS", "WORKLOG", "阶段定义"],
    outputs: ["阶段结论", "规则固化", "长期接续"],
    assets: [
      "项目状态文件已形成固定入口",
      "第一轮闭环测试结论已写入治理层",
      "可视化总控台也挂在治理层下",
    ],
    trace: [
      "所有重大阶段变化都要回写 CURRENT_STATE / WORKLOG / DECISIONS",
      "治理层负责判断当前是种子轮、闭环轮还是回填轮",
    ],
    next: [
      "继续承接第二阶段：主模块系统回填",
      "后续为更多模块补统一回填标记规则",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\CURRENT_STATE.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\DECISIONS.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\WORKLOG.md",
    ],
    page: "",
  },
  {
    code: "01_Data",
    title: "数据层",
    stage: "已进入回填轮",
    summary: "负责平台、数据库、paper-derived 数据卡与候选数据链索引。",
    detail:
      "数据层已经从普通数据源清单，升级成平台层 + 论文反推层的双层结构。当前最突出的能力，是把论文中的数据来源、变量构造和拼接逻辑正式写回。",
    bullets: ["数据源总表", "正式数据卡", "Gold 正式索引", "Remaining 候选索引"],
    outputs: [
      `${counts.formalDataCards} 张正式数据卡`,
      "2 个索引层",
      "可追溯回填",
    ],
    assets: [
      "paper_derived_source_cards 已形成正式数据卡目录",
      "Gold 与 Remaining 的数据链索引已分层",
      "所有正式数据卡均已带 Backfill 标记",
    ],
    trace: [
      "能追溯到具体论文、期刊、年份、资产深度和拆解层级",
      "当前正式卡与候选索引已经区分 formal_backfilled / candidate",
    ],
    next: [
      "继续从 Remaining 中挑高频数据链升级成正式卡",
      "后续把数据层经验继续反推回采集与筛选阶段",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\01_Data\\paper_derived_source_cards\\README.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\01_Data\\paper_derived_gold_backfill_index.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\01_Data\\paper_derived_remaining_candidate_backfill_index.md",
    ],
    page: "./data_module.html",
  },
  {
    code: "02_Story",
    title: "故事层",
    stage: "模板已建，待系统回填",
    summary: "负责问题提出、缺口类型、贡献骨架和结果推进方式。",
    detail:
      "故事层当前有模板库，但还没有完整吃到 Gold refined 与 Remaining 的结构化回填，因此仍处于框架已好、回填待开始的状态。",
    bullets: ["问题提出", "缺口骨架", "贡献表述", "讨论收束"],
    outputs: ["故事模板", "后续回填入口"],
    assets: [
      "已有起草级故事模板",
      "已有 story_patterns_matrix 作为回填上游",
    ],
    trace: [
      "后续写回 Story 的条目必须标清来源论文与拆解层级",
    ],
    next: [
      "优先回填问题提出模式",
      "优先回填缺口组织方式与贡献压缩结构",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\02_Story",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\08_Case_Deconstruction\\high_quality_paper_flow\\matrices\\story_patterns_matrix.md",
    ],
    page: "./story_module.html",
  },
  {
    code: "03_Methods",
    title: "方法层",
    stage: "方法库已建，待回填升级",
    summary: "负责计量、空间、预处理以及论文反推方法链。",
    detail:
      "方法层已经有静态方法库，但下一步重点不是继续列方法名，而是把论文中真正可复用的方法链、变量构造和稳健性组合沉淀为带标记的回填条目。",
    bullets: ["计量方法", "空间方法", "预处理", "变量构造"],
    outputs: ["方法卡", "变量链", "后续标记回填"],
    assets: [
      "已有 FE / DID / 空间分析 / 预处理等骨架",
      "Gold 与 Remaining 已经提供方法回填上游素材",
    ],
    trace: [
      "后续方法回填应区分 data_first_packet 与 gold_refined 的证据强度",
    ],
    next: [
      "优先把变量构造与识别逻辑回填成结构化条目",
      "建立第一批带 Backfill 标记的方法卡",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\03_Methods",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\08_Case_Deconstruction\\high_quality_paper_flow\\matrices\\method_patterns_matrix.md",
    ],
    page: "./methods_module.html",
  },
  {
    code: "04_Visualization",
    title: "可视化层",
    stage: "执行层已建立",
    summary: "负责图表类型、模板体系、结果图与地图的组织方式。",
    detail:
      "可视化层当前已经有本地工具与模板地图，但还没有系统吃进当前论文拆解得到的图组顺序、机制图组织和图表叙事结构。",
    bullets: ["图表类型", "模板体系", "地图与结果图", "图表顺序"],
    outputs: ["图表模板", "后续图组回填"],
    assets: [
      "已能承接 R / Python / QGIS / DrawIO 等执行链",
      "具备后续接收论文反推图组模式的基础",
    ],
    trace: [
      "后续回填要标记图表经验来自哪类论文与哪种资产深度",
    ],
    next: [
      "优先沉淀结果图顺序和机制图套路",
      "继续把图组经验写回 Visualization 模块",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\04_Visualization",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\08_Case_Deconstruction\\high_quality_paper_flow\\matrices\\figure_patterns_matrix.md",
    ],
    page: "./visualization_module.html",
  },
  {
    code: "05_Writing",
    title: "写作层",
    stage: "成稿适配层已成形",
    summary: "负责标题、摘要、结果段、讨论段和期刊文风适配。",
    detail:
      "写作层在静态模板方面最成熟之一，但下一步的价值在于把 Gold / Remaining 的表达模式真正回写进来，并纳入可追溯回填体系。",
    bullets: ["标题摘要", "段落模板", "文风适配", "修回材料"],
    outputs: ["写作模板库", "后续表达回填"],
    assets: [
      "已有四批写作积累",
      "后续可承接论文拆解中的结果段、讨论段和期刊表达模式",
    ],
    trace: [
      "后续写作条目也应标清来自哪篇论文和哪种拆解层级",
    ],
    next: [
      "优先吸收 Gold refined 的表达骨架",
      "继续增强期刊适配和修回表达变体",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\05_Writing",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\08_Case_Deconstruction\\high_quality_paper_flow\\matrices\\journal_expression_matrix.md",
    ],
    page: "./writing_module.html",
  },
  {
    code: "06_Standards",
    title: "规范层",
    stage: "期刊池已建",
    summary: "负责期刊主池、规范卡和单篇层面的可达性判断。",
    detail:
      "规范层已经承担期刊池、可达性与样本级 access 判断，但还可以继续通过论文拆解与资产获取结果增强期刊 -> 获取 -> 写作适配联动。",
    bullets: ["期刊主池", "规范卡", "样本可达性", "投稿差异"],
    outputs: ["主池约 25 本", "可达性经验"],
    assets: [
      `${counts.inventoryRange} 期刊 inventory 已完成`,
      "样本层 HTML / PDF 可达性已有一批真实经验",
    ],
    trace: [
      "后续规范回填应标明是期刊级判断，还是来自具体文章样本",
    ],
    next: [
      "继续把样本 access 经验写回规范层",
      "增强规范与写作层之间的联动",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\06_Standards\\journal_master_table.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\06_Standards\\journal_sample_access_checks.md",
    ],
    page: "./standards_module.html",
  },
  {
    code: "07_Scouting",
    title: "侦察层",
    stage: "已扩到外部能力",
    summary: "负责新论文、新 skill、社媒与公开平台侦察。",
    detail:
      "侦察层已经从静态信息收集层升级成外部能力 intake 层，既承接 GitHub skill，也承接 MediaCrawler 这类平台侦察执行分支。",
    bullets: ["外部 skill", "社媒侦察", "公开平台采集", "候选回流"],
    outputs: ["外部能力入口", "社媒观察分支"],
    assets: [
      "skill 来源登记与吸收路径已建立",
      "social_public_platforms 分支已接上小红书方向",
    ],
    trace: [
      "所有外部 skill 默认保留来源、发现方式、吸收路径和验证状态",
    ],
    next: [
      "后续可把更多外部能力继续归档并回填",
      "社媒线索可继续为论文流提供外部方法与工作流素材",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\07_Scouting\\skill_source_and_integration_registry.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\07_Scouting\\social_public_platforms",
    ],
    page: "./scouting_module.html",
  },
  {
    code: "08_Case_Deconstruction",
    title: "拆解层",
    stage: "当前核心发动机",
    summary: "负责 A1 首轮拆解、Gold refined、Remaining 标准包和高质量论文流。",
    detail:
      "拆解层是当前最成熟的核心引擎。它已经把论文资产转成可分层、可追溯、可回填的知识流，并通过第一轮闭环测试。",
    bullets: ["A1 首轮拆解", "Gold refined", "Remaining 标准包", "矩阵与回填"],
    outputs: [
      `${counts.goldRefined} Gold refined`,
      `${counts.remainingPackets} Remaining packets`,
      "闭环已通过",
    ],
    assets: [
      `A1_fulltext_round1 已完成 ${counts.a1ManifestCount} 篇基础层`,
      "high_quality_paper_flow 已形成精修层与标准层",
      "paper-deconstruction-flow skill 已实战化",
    ],
    trace: [
      "Gold 与 Remaining 已清晰分层",
      "所有回填已接到统一的 Backfill 标记规则",
    ],
    next: [
      "继续把 Gold / Remaining 结果系统写回主模块",
      "后续再把更多 Remaining 升级成下一批 Gold",
    ],
    files: [
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\08_Case_Deconstruction\\A1_fulltext_round1\\INDEX.md",
      "<PROJECT_ROOT>\\AI-Auto-Paper-Framework\\08_Case_Deconstruction\\high_quality_paper_flow\\README.md",
      "<PROJECT_ROOT>\\integrated_skills\\paper-deconstruction-flow\\SKILL.md",
    ],
    page: "./deconstruction_module.html",
  },
];

const flow = [
  {
    no: "01",
    title: "期刊与年份 inventory",
    text: `已完成 ${counts.inventoryRange} 的期刊级 metadata inventory，形成正式起点。`,
    bullets: [
      "先收简单信息，而不是先抓全文",
      "保证按期刊 / 年份可回溯",
    ],
  },
  {
    no: "02",
    title: "正式获取队列",
    text: `扩容正式获取队列当前为 ${counts.expandedQueue} 篇。`,
    bullets: [
      "A1 / A2 / A3 分层",
      "不是散抓，而是按队列推进",
    ],
  },
  {
    no: "03",
    title: "真实资产获取",
    text: `A1 当前 ${counts.a1ManifestCount} 篇已真实入库，HTML ${counts.a1HtmlCount} / PDF ${counts.a1PdfCount}。`,
    bullets: [
      "能下 PDF 就下 PDF",
      "下不了也保 HTML 与图片线索",
    ],
  },
  {
    no: "04",
    title: "分层拆解",
    text: `A1 已分成 ${counts.goldRefined} 篇 Gold refined 与 ${counts.remainingPackets} 篇 Remaining 标准包。`,
    bullets: [
      "Gold 做高质量精修",
      "Remaining 保持标准覆盖",
    ],
  },
  {
    no: "05",
    title: "回填与追溯",
    text: `正式 paper-derived 数据卡当前 ${counts.formalDataCards} 张，已带统一 Backfill 标记。`,
    bullets: [
      "候选与正式分层",
      "来源、深度、状态都能追溯",
    ],
  },
];

const trace = [
  {
    title: "资产层",
    body: `<PAPER_LIBRARY> 已承接 A1 的 ${counts.a1ManifestCount} 篇真实论文资产。`,
  },
  {
    title: "拆解层",
    body: `A1 已按 Gold ${counts.goldRefined} / Remaining ${counts.remainingPackets} 分层，不再混作一堆笔记。`,
  },
  {
    title: "回填层",
    body: `01_Data 的 ${counts.formalDataCards} 张正式数据卡与索引层都已带统一 Backfill 标记。`,
  },
];

const hqFlow = [
  {
    title: "Gold Set",
    body: `当前 Gold refined 共 ${counts.goldRefined} 篇，是高质量论文流的训练样本。`,
  },
  {
    title: "Data-First Pass",
    body: "数据来源、变量构造、拼接方式已提升为一级拆解对象。",
  },
  {
    title: "Matrices",
    body: "story / method / figure / expression / data 五类矩阵正在承接跨论文沉淀。",
  },
];

const backfills = [
  {
    title: "Formal Backfilled",
    body: `正式数据卡 ${counts.formalDataCards} 张，适合直接作为 01_Data 的已沉淀知识。`,
  },
  {
    title: "Candidate",
    body: `Remaining ${counts.remainingPackets} 篇对应的数据链仍保留为候选回填层，等待进一步升级。`,
  },
  {
    title: "Trace Marker",
    body: "每条正式回填都要求写明来源论文、资产深度、拆解层级、目标文件与状态。",
  },
];

const completion = [
  {
    title: "种子轮",
    body: "已完成",
  },
  {
    title: "第一轮闭环测试",
    body: "已通过",
  },
  {
    title: "核心模块二级页",
    body: `${counts.modulesWithSubpages} 个模块已接入`,
  },
];

const roadmap = [
  {
    title: "主模块系统回填轮",
    body: "从 01_Data 继续推进到 Story / Methods / Visualization / Writing / Standards。",
    bullets: [
      "优先做带标记回填",
      "避免知识增长失控",
    ],
    highlight: true,
  },
  {
    title: "Gold 持续扩厚",
    body: "从 Remaining 中继续升级下一批高价值 Gold 样本。",
    bullets: [
      "保持高质量样本池",
      "增强矩阵代表性",
    ],
  },
  {
    title: "站点持续做活",
    body: "让总控台和模块页持续读取真实数据，不再依赖手写数字。",
    bullets: [
      "真实数量自动更新",
      "后续可继续扩到更多详情页",
    ],
  },
];

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function renderNav() {
  const nav = document.getElementById("hero-nav");
  if (!nav) return;
  navItems.forEach((item, index) => {
    const tabId = tabs[index]?.id;
    const btn = el("button", `hero-nav-item ${index === 0 ? "active" : ""}`, item);
    btn.type = "button";
    btn.dataset.tab = tabId;
    btn.addEventListener("click", () => activateTab(tabId));
    nav.appendChild(btn);
  });
}

function renderSubdomains() {
  const box = document.getElementById("subdomain-cloud");
  if (!box) return;
  subdomains.forEach((name) => {
    box.appendChild(el("div", "subdomain-chip", name));
  });
}

function renderMetrics() {
  const box = document.getElementById("metric-grid");
  if (!box) return;
  metrics.forEach((item) => {
    box.appendChild(el("div", "metric-card", `<strong>${item.value}</strong><span>${item.label}</span>`));
  });
}

function renderTabs() {
  const box = document.getElementById("tab-strip");
  if (!box) return;
  tabs.forEach((tab, index) => {
    const btn = el("button", `tab-btn ${index === 0 ? "active" : ""}`, tab.label);
    btn.type = "button";
    btn.dataset.tab = tab.id;
    btn.addEventListener("click", () => activateTab(tab.id));
    box.appendChild(btn);
  });
}

function activateTab(id) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === id);
  });
  document.querySelectorAll(".hero-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === id);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === id);
  });
}

function renderDossierSection(module, sectionId) {
  switch (sectionId) {
    case "summary":
      return `
        <div class="detail-block">
          <h4>模块摘要</h4>
          <p>${module.summary}</p>
        </div>
        <div class="detail-block">
          <h4>当前角色</h4>
          <p>${module.detail}</p>
        </div>
        <div class="detail-block">
          <h4>关键项</h4>
          <ul class="detail-list">${module.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      `;
    case "assets":
      return `
        <div class="detail-block">
          <h4>当前产出</h4>
          <ul class="detail-list">${module.outputs.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="detail-block">
          <h4>当前资产面</h4>
          <ul class="detail-list">${module.assets.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      `;
    case "trace":
      return `
        <div class="detail-block">
          <h4>追溯要点</h4>
          <ul class="detail-list">${module.trace.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      `;
    case "next":
      return `
        <div class="detail-block">
          <h4>下一步</h4>
          <ul class="detail-list">${module.next.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      `;
    case "files":
      return `
        <div class="detail-block">
          <h4>关键文件</h4>
          <ul class="detail-paths">${module.files.map((x) => `<li><code>${x}</code></li>`).join("")}</ul>
        </div>
      `;
    default:
      return "";
  }
}

function renderModuleDetail(module) {
  const box = document.getElementById("module-detail");
  if (!box) return;
  box.innerHTML = "";

  const header = el(
    "div",
    "detail-header",
    `<span class="detail-code">${module.code}</span>
     <h3 class="detail-title">${module.title}</h3>
     <span class="detail-pill">${module.stage}</span>`
  );

  const intro = el(
    "div",
    "detail-intro",
    `<p>这里不是单一说明卡，而是该模块的二级 dossier。可切换查看摘要、资产、追溯、下一步和关键文件。${module.page ? "该模块还已经接上独立二级页入口。" : ""}</p>`
  );

  const tabBar = el("div", "detail-tabs");
  const content = el("div", "detail-dossier");

  function activateDossierTab(tabId) {
    tabBar.querySelectorAll(".detail-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.detailTab === tabId);
    });
    content.innerHTML = renderDossierSection(module, tabId);
  }

  dossierTabs.forEach((tab, index) => {
    const btn = el(
      "button",
      `detail-tab-btn ${index === 0 ? "active" : ""}`,
      tab.label
    );
    btn.type = "button";
    btn.dataset.detailTab = tab.id;
    btn.addEventListener("click", () => activateDossierTab(tab.id));
    tabBar.appendChild(btn);
  });

  activateDossierTab("summary");
  box.append(header, intro, tabBar, content);

  if (module.page) {
    const quickLink = el(
      "div",
      "detail-intro",
      `<p><strong>二级页入口：</strong> <a href="${module.page}">${module.page}</a></p>`
    );
    box.appendChild(quickLink);
  }
}

function renderModules() {
  const box = document.getElementById("module-grid");
  if (!box) return;
  modules.forEach((module, index) => {
    const card = el(
      "article",
      `module-card ${index === 0 ? "active" : ""}`,
      `<div class="module-code">${module.code}</div>
       <h3>${module.title}</h3>
       <p>${module.summary}</p>
       <ul>${module.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>`
    );
    card.addEventListener("click", () => {
      document.querySelectorAll(".module-card").forEach((node) => node.classList.remove("active"));
      card.classList.add("active");
      renderModuleDetail(module);
    });
    box.appendChild(card);
  });
  renderModuleDetail(modules[0]);
}

function renderFlow() {
  const box = document.getElementById("flow-lane");
  if (!box) return;
  flow.forEach((item) => {
    box.appendChild(
      el(
        "div",
        "flow-step",
        `<div class="flow-no">${item.no}</div>
         <div>
           <h4>${item.title}</h4>
           <p>${item.text}</p>
           <ul>${item.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>
         </div>`
      )
    );
  });
}

function renderSimpleList(targetId, items, cls) {
  const box = document.getElementById(targetId);
  if (!box) return;
  items.forEach((item) => {
    box.appendChild(el("div", cls, `<h4>${item.title}</h4><p>${item.body}</p>`));
  });
}

function renderRoadmap() {
  const box = document.getElementById("roadmap-list");
  if (!box) return;
  roadmap.forEach((item) => {
    box.appendChild(
      el(
        "div",
        `roadmap-item ${item.highlight ? "highlight" : ""}`,
        `<h4>${item.title}</h4>
         <p>${item.body}</p>
         <ul>${item.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>`
      )
    );
  });
}

renderNav();
renderSubdomains();
renderMetrics();
renderTabs();
renderModules();
renderFlow();
renderSimpleList("trace-grid", trace, "trace-card");
renderSimpleList("hq-flow-list", hqFlow, "stack-item");
renderSimpleList("backfill-list", backfills, "stack-item");
renderSimpleList("completion-grid", completion, "completion-card");
renderRoadmap();
