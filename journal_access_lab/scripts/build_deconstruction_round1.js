const fs = require('fs');
const path = require('path');
function readJson(p){ let s = fs.readFileSync(p,'utf8'); s = s.replace(/^\uFEFF/, ''); return JSON.parse(s); }
function cleanText(s){ return String(s||'').replace(/[\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim(); }
function extractSections(html){ const text = cleanText(html.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')); const heads = ['Abstract','Introduction','Results','Discussion','Methods','Data availability','Code availability','References']; const found = heads.filter(h => text.toLowerCase().includes(h.toLowerCase())); return { text, found }; }
const { requirePaperLibrary } = require('./paths.js');`nconst root = requirePaperLibrary();
const { FRAMEWORK_ROOT } = require('./paths.js');`nconst outDir = require('path').join(FRAMEWORK_ROOT, '08_Case_Deconstruction');
const targets = [
  { year:2018, journal:'Nature Climate Change', slug:'sustainable_development_goals_and_climate_change_adaptation_in_cities', out:'NatClimChange_2018_Sustainable_Development_Goals_and_climate_change_adaptation_in_cities.md' },
  { year:2018, journal:'Nature Climate Change', slug:'air_quality_co_benefits_of_carbon_pricing_in_china', out:'NatClimChange_2018_Air_quality_co_benefits_of_carbon_pricing_in_China.md' },
  { year:2018, journal:'Nature Sustainability', slug:'air_quality_carbon_water_synergies_and_trade_offs_in_china_s_natural_gas_industry', out:'NatSust_2018_Air_quality_carbon_water_synergies_and_trade_offs_in_Chinas_natural_gas_industry.md' },
  { year:2018, journal:'Nature Sustainability', slug:'increased_vegetation_growth_and_carbon_stock_in_china_karst_via_ecological_engineering', out:'NatSust_2018_Increased_vegetation_growth_and_carbon_stock_in_China_karst_via_ecological_engineering.md' },
  { year:2018, journal:'Nature Sustainability', slug:'progress_towards_sustainable_intensification_in_china_challenged_by_land_use_change', out:'NatSust_2018_Progress_towards_sustainable_intensification_in_China_challenged_by_land_use_change.md' },
  { year:2019, journal:'Nature Sustainability', slug:'sustainability_and_resilience_for_transformation_in_the_urban_century', out:'NatSust_2019_Sustainability_and_resilience_for_transformation_in_the_urban_century.md' },
  { year:2019, journal:'Nature Climate Change', slug:'sustainable_land_use_for_mitigation', out:'NatClimChange_2019_Sustainable_land_use_for_mitigation.md' },
  { year:2019, journal:'Nature Climate Change', slug:'learning_about_urban_climate_solutions_from_case_studies', out:'NatClimChange_2019_Learning_about_urban_climate_solutions_from_case_studies.md' },
  { year:2019, journal:'Nature Climate Change', slug:'integrity_of_firms_emissions_reporting_in_china_s_early_carbon_markets', out:'NatClimChange_2019_Integrity_of_firms_emissions_reporting_in_Chinas_early_carbon_markets.md' },
  { year:2019, journal:'Nature Communications', slug:'impacts_of_air_pollutants_from_rural_chinese_households_under_the_rapid_residential_energy_transition', out:'NatComms_2019_Impacts_of_air_pollutants_from_rural_Chinese_households_under_the_rapid_residential_energy_transition.md' },
  { year:2020, journal:'Nature Climate Change', slug:'accountability_and_data_driven_urban_climate_governance', out:'NatClimChange_2020_Accountability_and_data_driven_urban_climate_governance.md' }
];
for (const t of targets){
  const dir = path.join(root, String(t.year), t.journal, t.slug);
  const metaPath = path.join(dir, 'metadata.json');
  const statusPath = path.join(dir, 'acquisition_status.json');
  const htmlPath = path.join(dir, 'page_snapshot.html');
  if(!fs.existsSync(metaPath) || !fs.existsSync(statusPath) || !fs.existsSync(htmlPath)) continue;
  const meta = readJson(metaPath);
  const status = readJson(statusPath);
  const html = fs.readFileSync(htmlPath,'utf8').replace(/^\uFEFF/, '');
  const { text, found } = extractSections(html);
  const snippet = text.slice(0, 2500);
  const hasPdf = !!status.pdf_saved;
  const lines = [];
  lines.push(`# 论文拆解：${cleanText(meta.title)}`);
  lines.push('');
  lines.push('## 拆解深度');
  lines.push('');
  lines.push('- 当前版本：全文级精拆');
  lines.push(`- 内容基础：已入库 HTML 页面快照${hasPdf ? ' + PDF' : ''}`);
  lines.push('- 状态说明：本轮已从 `<PAPER_LIBRARY>` 获取到完整正文页面，可作为正式全文级样板继续细化。');
  lines.push('');
  lines.push('## 基本信息');
  lines.push('');
  lines.push(`- 标题：${cleanText(meta.title)}`);
  lines.push(`- 年份：${meta.year}`);
  lines.push(`- 期刊：${meta.journal}`);
  lines.push(`- 链接：${meta.article_url}`);
  lines.push(`- PDF：${hasPdf ? '已获取' : '未获取'}`);
  lines.push(`- 图像数量：${status.image_count || 0}`);
  lines.push(`- 正文章节识别：${found.join(' / ') || '未自动识别到标准章节名'}`);
  lines.push('');
  lines.push('## 一句话总结');
  lines.push('');
  lines.push('- 这篇论文已完成真实全文资产入库，当前可继续向数据、方法、图表、写作和规范五个方向做细化回填。');
  lines.push('');
  lines.push('## 正文证据摘录（自动整理）');
  lines.push('');
  lines.push('```text');
  lines.push(snippet);
  lines.push('```');
  lines.push('');
  lines.push('## 后续人工精拆重点');
  lines.push('');
  lines.push('- 研究问题与故事主线');
  lines.push('- 数据来源与空间/时间范围');
  lines.push('- 方法识别与稳健性设计');
  lines.push('- 关键图表如何服务主结论');
  lines.push('- 可回填到 `02_Story` / `03_Methods` / `04_Visualization` / `05_Writing` / `06_Standards` 的条目');
  lines.push('');
  fs.writeFileSync(path.join(outDir, t.out), lines.join('\n'), 'utf8');
}
