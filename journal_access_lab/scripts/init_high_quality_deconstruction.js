const fs = require("fs");
const path = require("path");

function arg(name) {
  const idx = process.argv.indexOf(name);
  return idx >= 0 ? process.argv[idx + 1] : null;
}

const assetDir = arg("--asset-dir");
const outputDir = arg("--output-dir");

if (!assetDir || !outputDir) {
  console.error("Usage: node init_high_quality_deconstruction.js --asset-dir <dir> --output-dir <dir>");
  process.exit(1);
}

function readJsonIfExists(file) {
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

function readTextIfExists(file) {
  if (!fs.existsSync(file)) return "";
  return fs.readFileSync(file, "utf8").trim();
}

const metadata = readJsonIfExists(path.join(assetDir, "metadata.json")) || {};
const status = readJsonIfExists(path.join(assetDir, "acquisition_status.json")) || {};
const imageManifest = readJsonIfExists(path.join(assetDir, "image_manifest.json")) || [];
const articleUrl = readTextIfExists(path.join(assetDir, "article_url.txt")) || metadata.url || "";

const year = metadata.year || path.basename(path.dirname(path.dirname(assetDir))) || "";
const journal = metadata.journal || path.basename(path.dirname(assetDir)) || "";
const slug = path.basename(assetDir);
const title = metadata.title || slug;
const imageCount = Array.isArray(imageManifest)
  ? imageManifest.length
  : Array.isArray(imageManifest.images)
    ? imageManifest.images.length
    : 0;

const assetDepth =
  status.pdf_saved === true && status.html_saved === true
    ? "HTML+PDF"
    : status.html_saved === true
      ? "HTML only"
      : imageCount > 0
        ? "Images-assisted"
        : "Unknown";

const md = `# 高质量全文拆解：${title}

## 论文

- 标题：${title}
- 年份：${year}
- 期刊：${journal}
- 资产深度：${assetDepth}
- 原文链接：${articleUrl}
- 资产目录：\`${assetDir}\`

## 1. 一句话结论

- 

## 2. 研究问题与场景

- 核心问题：
- 研究对象：
- 为什么值得做：

## 3. 文献缺口与贡献

- 缺口类型：
- 作者如何定位：
- 贡献类型：

## 4. 数据与变量

- 区域与样本：
- 时间跨度：
- 核心变量：
- 数据源：
- 数据整合方式：

## 5. 方法链与识别逻辑

- 主方法：
- 步骤链：
- 关键假设：
- 稳健性：
- 局限：

## 6. 图表推进逻辑

- 图 1：
- 图 2：
- 图 3：
- 图表如何服务故事：
- 图片数：${imageCount}

## 7. 结果与机制

- 主结果：
- 异质性：
- 机制或解释：
- 讨论怎么收：

## 8. 写作与期刊表达信号

- 标题风格：
- 摘要风格：
- 引言铺垫：
- 结果段风格：
- 讨论段风格：

## 9. 最值得复用的 3 个点

1.
2.
3.

## 10. 模块回填

- \`02_Story\`：
- \`03_Methods\`：
- \`04_Visualization\`：
- \`05_Writing\`：
- \`06_Standards\`：
`;

fs.mkdirSync(outputDir, { recursive: true });
const outFile = path.join(outputDir, `${year}_${journal.replace(/[\\\\/:*?"<>|]/g, "_")}_${slug}_refined.md`);
fs.writeFileSync(outFile, md, "utf8");
console.log(outFile);
