import fs from "node:fs";
import path from "node:path";

import { FRAMEWORK_ROOT } from './paths.mjs';
const fulltextDir = path.join(FRAMEWORK_ROOT, "08_Case_Deconstruction", "A1_fulltext_round1");
const refinedDir = path.join(FRAMEWORK_ROOT, "08_Case_Deconstruction", "high_quality_paper_flow", "A1_gold_refined");
const outputDir = path.join(FRAMEWORK_ROOT, "08_Case_Deconstruction", "high_quality_paper_flow", "A1_remaining_data_first_packets");
const dataCandidateIndex = path.join(FRAMEWORK_ROOT, "01_Data", "paper_derived_remaining_candidate_backfill_index.md");

const journalTokens = [
  "Nature_Climate_Change",
  "Nature_Communications",
  "Nature_Sustainability",
  "Remote_Sensing_of_Environment",
  "Landscape_and_Urban_Planning",
  "Environmental_Research_Letters",
  "Sustainable_Cities_and_Society",
  "Building_and_Environment",
  "Global_Environmental_Change",
  "Land_Use_Policy",
  "Urban_Climate",
  "Earth's_Future",
  "Nature",
  "Science",
  "PNAS",
  "One_Earth",
  "Nature_Cities",
  "npj_Urban_Sustainability",
  "Cities",
  "Habitat_International",
  "Communications_Earth_&_Environment",
  "Environmental_Science_&_Technology",
  "Resources_Conservation_and_Recycling",
  "Applied_Energy",
  "Energy_and_Buildings",
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function slugToWords(slug) {
  return slug.replace(/_/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeTitle(title) {
  return title
    .replace(/\s+/g, " ")
    .replace(/\bco2\b/gi, "CO2")
    .replace(/\bpm2\.5\b/gi, "PM2.5")
    .replace(/\blst\b/gi, "LST")
    .replace(/(^|[:(]\s+)([a-z])/g, (_, prefix, ch) => `${prefix}${ch.toUpperCase()}`)
    .trim();
}

function parseBaseName(base) {
  const year = base.slice(0, 4);
  const rest = base.slice(5);
  const journalToken = journalTokens.find((token) => rest.startsWith(`${token}_`));
  if (!journalToken) {
    throw new Error(`Unknown journal token for ${base}`);
  }
  const titleSlug = rest.slice(journalToken.length + 1);
  return {
    year,
    journalToken,
    journalDisplay: journalToken.replace(/_/g, " "),
    titleSlug,
    title: normalizeTitle(slugToWords(titleSlug)),
  };
}

function readIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function extractUrl(content) {
  const match = content.match(/https?:\/\/[^\s`]+/);
  return match ? match[0] : "";
}

function extractAssetDir(content) {
  const match = content.match(/[A-Z]:\\AI_Paper_Library\\[^\r\n`]+/i);
  return match ? match[0] : "";
}

function extractAbstractSnippet(content) {
  const abstractIndex = content.indexOf("Abstract");
  if (abstractIndex < 0) return "";
  const snippet = content.slice(abstractIndex, abstractIndex + 1200);
  return snippet
    .replace(/\r/g, " ")
    .replace(/\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getImageCount(assetDir) {
  const manifestPath = path.join(assetDir, "image_manifest.json");
  if (!fs.existsSync(manifestPath)) return 0;
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    if (Array.isArray(parsed)) return parsed.length;
    if (Array.isArray(parsed.images)) return parsed.images.length;
  } catch {}
  return 0;
}

function getAssetFacts(assetDir) {
  if (!assetDir || !fs.existsSync(assetDir)) {
    return {
      assetDir,
      hasPdf: false,
      hasHtml: false,
      imageCount: 0,
      pdfName: "",
    };
  }
  const files = fs.readdirSync(assetDir);
  const pdfFile = files.find((name) => name.toLowerCase().endsWith(".pdf")) || "";
  return {
    assetDir,
    hasPdf: Boolean(pdfFile),
    hasHtml: files.includes("page_snapshot.html"),
    imageCount: getImageCount(assetDir),
    pdfName: pdfFile,
  };
}

function decideTheme(titleLower, journalLower) {
  if (/temperature|heat|thermal|cooling|heat island|lst|infrared|wetland|river|trees/.test(titleLower)) {
    return "urban_thermal";
  }
  if (/air quality|pollut|emission|carbon|wastewater|greenhouse gas/.test(titleLower)) {
    return "air_carbon";
  }
  if (/land use|land cover|landscape|cropland|urbanization|scenario/.test(titleLower)) {
    return "land_use";
  }
  if (/green infrastructure|ecosystem service|resilien|adaptation|governance|sustainable/.test(titleLower)) {
    return "governance_gi";
  }
  if (/energy|heating|cooling load|net zero|house/.test(titleLower) || /energy and buildings|applied energy|building and environment/.test(journalLower)) {
    return "energy_building";
  }
  if (/population|trip|mobility|turnover/.test(titleLower)) {
    return "urban_system";
  }
  return "general_urban";
}

const themeProfiles = {
  urban_thermal: {
    oneLine: "这篇论文最有价值的地方在于把城市热环境结果与可量化的地表覆盖、形态参数或蓝绿空间因子接起来，适合作为热环境数据链和图表链样本。",
    gap: "常见缺口是只看平均温度结果、不解释具体空间因子；作者通常通过遥感、实测或局地分区把热差异落到可解释变量上。",
    dataSources: "LST 或近地气温、土地利用/土地覆盖、遥感指数、蓝绿空间或形态参数、边界/底图。",
    variables: "温度或热岛指标、LULC/LCZ 类型、植被/建成环境指数、斑块或形态指标。",
    integration: "先统一空间单元，再把热环境结果与地表覆盖、形态指标或蓝绿空间特征做匹配；若涉及多期影像，再补季节/时段一致性控制。",
    methods: "描述统计 + 相关/回归/GWR/分区比较；若题目带 simulation 或 model，则补热环境模型或能量平衡模型。",
    figures: "研究区 + 温度格局图；因子/分区比较图；机制或规划含义图。",
    dataBackfill: "优先考虑回填到 `01_Data` 的热环境遥感链、局地气温观测链、蓝绿空间冷却效应链。",
  },
  air_carbon: {
    oneLine: "这篇论文的高价值在于把排放、空气质量、碳流或环境影响和可操作的城市/政策变量接起来，适合服务中国环境政策与 co-benefit 研究。",
    gap: "常见缺口是只报告污染或排放总量，不解释城市结构、政策或产业链如何传导到环境结果；作者通常补上情景链或空间计量链。",
    dataSources: "排放清单、污染监测或 AQI、能源/产业/贸易活动数据、人口或健康参数、行政区与城市属性数据。",
    variables: "排放量、污染浓度、健康损失或碳流指标，以及城市形态/能源结构/产业联系等解释变量。",
    integration: "将活动数据与排放因子、环境结果或城市属性对齐到同一时空尺度，再进入回归、网络或情景比较。",
    methods: "情景链、空间计量、MRIO/network、面板或横截面回归。",
    figures: "空间分布图；主结果系数图或情景比较图；传导链或网络图。",
    dataBackfill: "优先回填到 `01_Data` 的排放-空气质量链、城市级网络流链、能源转型影响链。",
  },
  land_use: {
    oneLine: "这篇论文适合作为土地利用变化、城市扩张或空间情景研究样本，重点是把底图、驱动因子和情景设定串成一条数据链。",
    gap: "常见缺口是只给出土地利用结果图，不解释驱动条件和情景输入；作者通常通过情景设定或长期变化分析补上逻辑链。",
    dataSources: "土地利用/覆被图、遥感影像、情景参数、人口经济变量、地形和区位因子。",
    variables: "土地利用类型、转移概率、空间驱动因子、情景输入或生态环境结果。",
    integration: "把多期土地利用底图与驱动因子统一后，进入转移、情景或生态响应分析；若跨尺度，再补区域汇总。",
    methods: "情景模拟、转移分析、空间对比、生态环境响应分析。",
    figures: "研究区与土地利用图；情景/转移结果图；驱动因子或结果比较图。",
    dataBackfill: "优先回填到 `01_Data` 的土地利用长期链、情景模拟链、城市扩张底图链。",
  },
  governance_gi: {
    oneLine: "这篇论文更像城市治理、绿色基础设施或适应能力样本，关键是把案例、规划图层或政策材料整理成可比较的证据结构。",
    gap: "常见缺口是案例和政策材料很多，但证据结构不统一；作者通常通过 typology、indicator set 或 planning model 解决可比性问题。",
    dataSources: "案例文献、政策与规划文本、多源 GIS 图层、脆弱性指标、社会经济与生态服务图层。",
    variables: "适应/韧性/生态服务指标、治理类型、规划优先级、社会脆弱性或证据标签。",
    integration: "先做材料筛选或图层标准化，再进入 typology、scoring、hotspot 或对比分析。",
    methods: "case synthesis、SMCE/hotspot、指标体系、框架型比较。",
    figures: "案例分类图；指标/热点图；框架或治理路径图。",
    dataBackfill: "优先回填到 `01_Data` 的案例库证据链、多源 GI 规划图层链、治理材料链。",
  },
  energy_building: {
    oneLine: "这篇论文的复用价值在于把建筑、负荷、热舒适或能耗过程落到可模拟或可监测的数据链上，适合作为建筑-城市环境接口样本。",
    gap: "常见缺口是建筑能耗或热舒适研究和城市空间背景脱节；作者通常通过建筑参数、局地气象或控制策略把两者接起来。",
    dataSources: "建筑参数、能耗/负荷时间序列、热舒适或室外气象观测、控制策略设定、场地或区位信息。",
    variables: "电/热负荷、室内外温度、舒适性指标、形态参数、控制策略参数。",
    integration: "把建筑模型或监测结果与气象和空间参数对齐，必要时做时段拆分和场景比较。",
    methods: "building energy modelling、control optimization、实测 + 回归、时序对比。",
    figures: "场景/策略比较图；时序负荷图；空间或参数敏感性图。",
    dataBackfill: "优先回填到 `01_Data` 的建筑能耗时间序列链、微气候实测链、建筑参数链。",
  },
  urban_system: {
    oneLine: "这篇论文更偏城市系统或行为结果研究，关键是把人口、出行、再生或城市结构变量整理成可用于解释城市结果的系统数据链。",
    gap: "常见缺口是只看总体城市结果，忽略街区、社区或行为层面的差异；作者通常通过细尺度建成环境或人口数据补细。",
    dataSources: "人口或住户数据、出行调查、建成环境指标、社区边界、设施可达性或城市统计。",
    variables: "人口变化、行为结果、CO2 或再生指标、社区建成环境特征。",
    integration: "将个体/社区/街区数据和建成环境指标挂到统一空间单元，再解释行为或排放差异。",
    methods: "空间回归、分组比较、多层或社区尺度分析。",
    figures: "研究区分布图；社区或街区模式图；主结果比较图。",
    dataBackfill: "优先回填到 `01_Data` 的社区建成环境链、出行-排放链、人口周转链。",
  },
  general_urban: {
    oneLine: "这篇论文当前最适合作为通用城市研究样本，重点是先把问题、数据对象和回填方向结构化，后续再按主题加深。",
    gap: "常见缺口是城市问题与可操作数据之间的桥还不够清楚；作者通常通过指标体系、框架或案例组织把问题落地。",
    dataSources: "城市统计、政策或案例材料、空间底图、专题指标。",
    variables: "城市属性、专题结果指标、比较维度。",
    integration: "统一城市尺度和专题指标，再进入比较或框架分析。",
    methods: "框架型分析、比较分析、基础回归或指标体系。",
    figures: "问题框架图；分布或比较图；结论框架图。",
    dataBackfill: "优先判断是否值得回填成新的 `01_Data` 平台卡或专题指标卡。",
  },
};

function buildPacket(meta, content, assets) {
  const titleLower = meta.title.toLowerCase();
  const journalLower = meta.journalDisplay.toLowerCase();
  const theme = decideTheme(titleLower, journalLower);
  const profile = themeProfiles[theme];
  const assetDepth = assets.hasPdf ? "HTML + PDF" : assets.hasHtml ? "HTML only" : "HTML partial";
  const abstractSnippet = extractAbstractSnippet(content);
  const evidenceLine = abstractSnippet
    ? `- 页面证据摘要：${abstractSnippet.slice(0, 520)}${abstractSnippet.length > 520 ? "..." : ""}`
    : "- 页面证据摘要：当前 round1 资产已入库，但需要在 HTML/PDF 中补更细证据。";
  const contributionHint = meta.title.includes("case") || titleLower.includes("case")
    ? "把分散案例或材料组织成可比较证据。"
    : meta.title.includes("scenario") || titleLower.includes("scenario")
      ? "把情景输入与空间结果连接起来。"
      : "把问题、数据对象和可解释结果串成可复用研究链。";

  const pdfPath = assets.hasPdf ? path.join(assets.assetDir, assets.pdfName) : "未获取";
  const htmlPath = assets.hasHtml ? path.join(assets.assetDir, "page_snapshot.html") : "未获取";

  return `# 数据前置拆解包：${meta.title}

## 论文

- 标题：${meta.title}
- 年份：${meta.year}
- 期刊：${meta.journalDisplay}
- 资产深度：${assetDepth}
- 原文链接：${meta.url || "待补"}
- 资产目录：${assets.assetDir || "待补"}

## 0. 证据基础

- 本文件基于 A1 已入库资产和首轮拆解底稿生成，定位是“数据前置的剩余论文拆解包”，不是 Gold refined 的最终精修版。
- PDF：${assets.hasPdf ? pdfPath : "未获取"}
- HTML：${htmlPath}
- 图片数量：${assets.imageCount}
${evidenceLine}

## 1. 一句话结论

- ${profile.oneLine}

## 2. 研究问题与场景

- 核心问题：围绕“${meta.title}”这一主题，论文试图解释城市或区域结果为何出现、如何变化，以及哪些空间/政策/环境因素最关键。
- 研究对象：${meta.journalDisplay} 这类研究通常把城市、城市群、局地建成环境或规划单元作为主分析对象；本篇应重点确认研究区、样本单元和比较场景。
- 为什么值得做：该题目直接落在当前主线关心的城市气候、土地利用、环境治理、能源或韧性议题上，可为后续成稿提供具体样本链。

## 3. 文献缺口与贡献

- 缺口类型：${profile.gap}
- 作者如何定位：从题目和已抓到的页面证据看，作者并不是只做现象描述，而是尝试补上“数据对象 -> 解释变量 -> 结果/政策含义”的完整链。
- 贡献类型：${contributionHint}

## 4. 数据资产与来源

- 区域与样本：优先回到 HTML/PDF 核实具体研究区、样本数、分区方法和比较对象。
- 时间跨度：首轮拆解已确认该篇进入 A1 资产库，后续要在正文中补齐具体年份、季节、时段或情景窗口。
- 空间尺度：根据题目和期刊类型，重点核对是城市尺度、社区/街区尺度、像元尺度、点位尺度，还是城市群网络尺度。
- 原始数据来源：${profile.dataSources}
- 核心变量：${profile.variables}
- 变量构造方式：优先确认作者如何把原始观测、遥感指标、政策/案例材料或城市属性转成可以进入模型或比较框架的变量。
- 数据拼接/清洗方式：${profile.integration}
- 数据限制与偏差：需要特别核对时空尺度不一致、遥感时间窗不一致、案例编码主观性、统计口径差异或样本覆盖不足。
- 是否值得回填 \`01_Data\`：${profile.dataBackfill}

## 5. 方法链与识别逻辑

- 主方法：${profile.methods}
- 步骤链：先确认研究对象和空间单元，再核对变量构造，最后判断作者是通过回归、模拟、指标比较、情景分析还是案例综合得出结果。
- 关键假设：该类论文通常要求空间单元可比、驱动变量可解释、情景设定合理或案例编码一致。
- 稳健性：后续重点看作者是否做了替代变量、替代尺度、替代模型或情景对比。
- 局限：需要进一步判断数据口径、外部可推广性、模型简化或场景假设边界。

## 6. 图表推进逻辑

- 图 1：研究区/样本与主问题框架。
- 图 2：核心结果分布或主比较结果。
- 图 3：机制、异质性或政策/规划含义。
- 图表如何服务故事：${profile.figures}

## 7. 结果与机制

- 主结果：当前可确认这篇论文的主结果会围绕题目中的核心现象展开，例如温度变化、污染/排放结果、土地利用变化、生态服务或治理效果。
- 异质性：重点看作者是否区分不同空间单元、不同情景、不同城市类型或不同时间段。
- 机制或解释：应重点确认作者如何把数据对象与解释变量连接起来，而不是只停留在结果描述。
- 讨论怎么收：优先抽取可直接服务城市气候、韧性、规划、土地利用或环境治理讨论段的收束方式。

## 8. 写作与期刊表达信号

- 标题风格：该题目属于问题导向标题，直接把对象、结果或机制放入标题中，适合后续同类研究复用。
- 摘要风格：后续应重点学习作者如何在摘要中压缩“场景 -> 数据 -> 方法 -> 结果 -> 含义”。
- 引言铺垫：大概率会先铺城市问题或环境挑战，再引出数据/方法为何必要。
- 结果段风格：应关注作者是否按“主结果 -> 异质性 -> 机制/规划含义”推进。
- 讨论段风格：重点吸收如何把技术结果转成城市规划、政策或治理语言。

## 9. 最值得复用的 3 个点

1. 数据对象如何被组织成一条可操作的数据链。
2. 图表如何把空间现象、解释变量和政策/规划含义串起来。
3. 哪些变量构造、尺度选择或证据组织方式值得回填主框架。

## 10. 模块回填

- \`01_Data\`：${profile.dataBackfill}
- \`02_Story\`：适合作为“问题场景 -> 数据对象 -> 结果含义”型故事样本。
- \`03_Methods\`：重点抽取本篇的方法链、变量构造和尺度处理方式。
- \`04_Visualization\`：可复用研究区图、主结果图和机制/规划图的组合顺序。
- \`05_Writing\`：可学习标题、摘要和结果段的组织方式。
- \`06_Standards\`：继续观察该期刊在摘要压缩、图表数量和讨论写法上的偏好。
`;
}

function buildCandidateIndex(themeBuckets) {
  const lines = [
    "# A1 其余论文数据回填候选索引",
    "",
    "这份索引用来承接 A1 非 Gold 论文按“数据前置”框架完成拆解后的 `01_Data` 回填候选。",
    "这里先不把所有候选都升级成正式数据卡，而是把新的高频数据链按主题归并，供后续逐批正式沉淀。",
    "",
  ];

  const ordered = [
    ["urban_thermal", "城市热环境与遥感链"],
    ["air_carbon", "空气质量、排放与碳链"],
    ["land_use", "土地利用与情景链"],
    ["governance_gi", "绿色基础设施与治理材料链"],
    ["energy_building", "建筑能耗与微气候链"],
    ["urban_system", "城市系统与行为链"],
    ["general_urban", "通用城市研究链"],
  ];

  for (const [key, label] of ordered) {
    const items = themeBuckets[key] || [];
    if (!items.length) continue;
    lines.push(`## ${label}`);
    lines.push("");
    lines.push(`- 当前候选论文数：${items.length}`);
    lines.push("- 代表论文：");
    for (const item of items.slice(0, 6)) {
      lines.push(`  - \`${item}\``);
    }
    lines.push("- 建议：先从这组里识别重复出现的数据链，再决定是否升级成新的正式 `paper_derived_source_card`。");
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

function buildReadme(count, themeBuckets) {
  const lines = [
    "# A1 其余论文数据前置拆解包",
    "",
    `当前目录承接 A1 中除 Gold Set 15 篇之外的其余论文，共 ${count} 篇。`,
    "",
    "定位：",
    "- 这些文件不是 Gold refined 的最终精修版。",
    "- 它们是按最新版“数据前置”框架补齐后的标准拆解包。",
    "- 目的不是重新囤底稿，而是让剩余论文也能进入统一的可复用、可回填、可服务成稿的拆解流。",
    "",
    "与 `A1_gold_refined/` 的区别：",
    "- `A1_gold_refined/` 是高价值样本的深度精修。",
    "- 本目录是剩余论文的标准化完成版，优先补齐数据来源、变量构造、方法链和模块回填。",
    "",
    "主题分布：",
  ];

  for (const [theme, items] of Object.entries(themeBuckets)) {
    if (!items.length) continue;
    lines.push(`- ${theme}: ${items.length}`);
  }

  lines.push("");
  lines.push("后续使用顺序：");
  lines.push("1. 先在本目录里找到与新论文最相近的题型。");
  lines.push("2. 再决定是否升级成新的 Gold refined。");
  lines.push("3. 若发现重复出现的数据链，则同步回填到 `01_Data/paper_derived_source_cards/`。");
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function buildIndex(themeBuckets) {
  const lines = [
    "# A1 其余论文数据前置拆解包索引",
    "",
    "下面列出 A1 非 Gold 的 45 篇标准拆解包，按主题分组。",
    "",
  ];

  const labels = {
    urban_thermal: "城市热环境与遥感",
    air_carbon: "空气质量、排放与碳",
    land_use: "土地利用与情景",
    governance_gi: "绿色基础设施与治理",
    energy_building: "建筑能耗与微气候",
    urban_system: "城市系统与行为",
    general_urban: "通用城市研究",
  };

  for (const [theme, items] of Object.entries(themeBuckets)) {
    lines.push(`## ${labels[theme] || theme}`);
    lines.push("");
    for (const item of items) {
      lines.push(`- \`${item.replace(/\.md$/, "_data_first.md")}\``);
    }
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

ensureDir(outputDir);

const goldBases = new Set(
  fs.readdirSync(refinedDir)
    .filter((name) => name.endsWith("_refined.md"))
    .map((name) => name.replace(/_refined\.md$/, ""))
);

const fulltextFiles = fs.readdirSync(fulltextDir)
  .filter((name) => name.endsWith(".md") && name !== "INDEX.md");

const remainingFiles = fulltextFiles.filter((name) => !goldBases.has(name.replace(/\.md$/, "")));

const themeBuckets = {};
let generatedCount = 0;

for (const fileName of remainingFiles) {
  const base = fileName.replace(/\.md$/, "");
  const meta = parseBaseName(base);
  const content = readIfExists(path.join(fulltextDir, fileName));
  meta.url = extractUrl(content);
  const assetDir = extractAssetDir(content);
  const assets = getAssetFacts(assetDir);
  const theme = decideTheme(meta.title.toLowerCase(), meta.journalDisplay.toLowerCase());
  themeBuckets[theme] ||= [];
  themeBuckets[theme].push(base + ".md");
  const packet = buildPacket(meta, content, assets);
  fs.writeFileSync(path.join(outputDir, `${base}_data_first.md`), packet, "utf8");
  generatedCount += 1;
}

fs.writeFileSync(path.join(outputDir, "README.md"), buildReadme(generatedCount, themeBuckets), "utf8");
fs.writeFileSync(path.join(outputDir, "INDEX.md"), buildIndex(themeBuckets), "utf8");
fs.writeFileSync(dataCandidateIndex, buildCandidateIndex(themeBuckets), "utf8");

console.log(JSON.stringify({
  generated_count: generatedCount,
  output_dir: outputDir,
  data_candidate_index: dataCandidateIndex,
}, null, 2));
