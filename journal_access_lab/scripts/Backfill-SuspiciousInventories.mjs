import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    const value = argv[i + 1];
    if (!key.startsWith("--") || value == null) {
      continue;
    }
    out[key.slice(2)] = value;
    i += 1;
  }
  return out;
}

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
}

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (ch === "," && !inQuotes) {
      cells.push(current);
      current = "";
      continue;
    }
    current += ch;
  }

  cells.push(current);
  return cells;
}

function parseCsv(text) {
  const lines = stripBom(text).split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = parseCsvLine(line);
    const row = {};
    headers.forEach((header, idx) => {
      row[header] = cells[idx] ?? "";
    });
    return row;
  });
}

function normalizeTitle(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&amp;/g, "and")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "");
}

function titleMatches(container, matchTitles) {
  const normalizedContainer = normalizeTitle(container);
  return matchTitles.some((candidate) => normalizedContainer === normalizeTitle(candidate));
}

function getDateInfo(item) {
  for (const key of ["published-print", "published-online", "published"]) {
    const part = item?.[key];
    const first = part?.["date-parts"]?.[0];
    if (!Array.isArray(first) || first.length === 0) {
      continue;
    }
    return {
      source: key,
      year: first[0] ?? null,
      month: first[1] ?? null,
      day: first[2] ?? null,
    };
  }
  return null;
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function formatDate(date) {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
}

function parseDate(dateText) {
  return new Date(`${dateText}T00:00:00Z`);
}

function addDays(date, delta) {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + delta);
  return next;
}

function endOfMonth(date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0));
}

function daysBetween(start, end) {
  return Math.floor((end.getTime() - start.getTime()) / 86400000);
}

function buildMonthWindows(start, end) {
  const windows = [];
  let cursor = new Date(start.getTime());
  while (cursor <= end) {
    const monthEnd = endOfMonth(cursor);
    const currentEnd = monthEnd < end ? monthEnd : end;
    windows.push({
      start: new Date(cursor.getTime()),
      end: new Date(currentEnd.getTime()),
    });
    cursor = addDays(currentEnd, 1);
  }
  return windows;
}

function splitWindow(start, end) {
  const totalDays = daysBetween(start, end);
  const mid = addDays(start, Math.floor(totalDays / 2));
  return [
    { start, end: mid },
    { start: addDays(mid, 1), end },
  ];
}

function articleKey(article) {
  if (article.doi) {
    return `doi:${String(article.doi).trim().toLowerCase()}`;
  }
  return [
    "fallback",
    normalizeTitle(article.journal),
    article.year ?? "",
    article.month ?? "",
    article.day ?? "",
    normalizeTitle(article.title),
  ].join("|");
}

function mergeArticle(existing, metaPatch) {
  return {
    ...existing,
    selected: existing.selected ?? false,
    selection_reason: existing.selection_reason ?? "",
    access_level: existing.access_level ?? "unverified",
    asset_status: existing.asset_status ?? "not_started",
    paper_root: existing.paper_root ?? "",
    deconstruction_md: existing.deconstruction_md ?? "",
    notes: existing.notes ?? "",
    ...metaPatch,
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchCrossrefJson(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "journal-access-lab-inventory-backfill/1.0",
      accept: "application/json",
    },
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return response.json();
}

async function fetchWindow(target, start, end) {
  const articles = [];
  const seen = new Set();
  const queryJournal = encodeURIComponent(target.query_title);
  const base =
    `https://api.crossref.org/works?query.container-title=${queryJournal}` +
    `&filter=from-pub-date:${formatDate(start)},until-pub-date:${formatDate(end)},type:journal-article` +
    `&rows=1000&select=DOI,title,URL,container-title,type,published-print,published-online,published,author,issue,volume,page&cursor=`;

  let cursor = "*";
  while (true) {
    const payload = await fetchCrossrefJson(`${base}${encodeURIComponent(cursor)}`);
    const batchItems = Array.isArray(payload?.message?.items) ? payload.message.items : [];

    for (const item of batchItems) {
      const container = Array.isArray(item?.["container-title"]) ? String(item["container-title"][0] || "") : "";
      if (!titleMatches(container, target.match_titles)) {
        continue;
      }

      const dateInfo = getDateInfo(item);
      if (!dateInfo || Number(dateInfo.year) !== Number(target.year)) {
        continue;
      }

      const title = Array.isArray(item.title) ? String(item.title[0] || "") : String(item.title || "");
      const authorNames = Array.isArray(item.author)
        ? item.author
            .map((author) => `${author?.given || ""} ${author?.family || ""}`.trim())
            .filter(Boolean)
        : [];

      const article = {
        title,
        article_url: String(item.URL || ""),
        doi: String(item.DOI || ""),
        journal: container,
        year: dateInfo.year ?? null,
        month: dateInfo.month ?? null,
        day: dateInfo.day ?? null,
        article_type: String(item.type || ""),
        volume: String(item.volume || ""),
        issue: String(item.issue || ""),
        page: String(item.page || ""),
        author_names: authorNames,
        selected: false,
        selection_reason: "",
        access_level: "unverified",
        asset_status: "not_started",
        paper_root: "",
        deconstruction_md: "",
        notes: "",
      };

      const key = articleKey(article);
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      articles.push(article);
    }

    const nextCursor = String(payload?.message?.["next-cursor"] || "");
    if (batchItems.length < 1000 || !nextCursor || nextCursor === cursor) {
      break;
    }
    cursor = nextCursor;
    await sleep(200);
  }

  return {
    articles,
    suspicious: articles.length > 0 && articles.length % 1000 === 0,
  };
}

async function collectWindow(target, start, end, depth = 0) {
  const fetched = await fetchWindow(target, start, end);
  if (!fetched.suspicious || daysBetween(start, end) < 1) {
    return {
      articles: fetched.articles,
      unresolved: fetched.suspicious
        ? [{ start: formatDate(start), end: formatDate(end), count: fetched.articles.length, depth }]
        : [],
    };
  }

  const [left, right] = splitWindow(start, end);
  const leftResult = await collectWindow(target, left.start, left.end, depth + 1);
  const rightResult = await collectWindow(target, right.start, right.end, depth + 1);
  return {
    articles: [...leftResult.articles, ...rightResult.articles],
    unresolved: [...leftResult.unresolved, ...rightResult.unresolved],
  };
}

function sortArticles(articles) {
  return [...articles].sort((a, b) => {
    const monthDiff = (a.month ?? 99) - (b.month ?? 99);
    if (monthDiff !== 0) return monthDiff;
    const dayDiff = (a.day ?? 99) - (b.day ?? 99);
    if (dayDiff !== 0) return dayDiff;
    return String(a.title || "").localeCompare(String(b.title || ""));
  });
}

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
}

function loadJournalTemplates(manifestsDir) {
  const templates = new Map();
  for (const entry of fs.readdirSync(manifestsDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.startsWith("journal_inventory_targets_") || !entry.name.endsWith(".json")) {
      continue;
    }
    const items = JSON.parse(stripBom(fs.readFileSync(path.join(manifestsDir, entry.name), "utf8")));
    for (const item of items) {
      const journal = String(item.journal || "");
      if (!journal || templates.has(journal)) {
        continue;
      }
      templates.set(journal, {
        journal,
        publisher_family: String(item.publisher_family || ""),
        query_title: String(item.query_title || journal),
        match_titles: Array.isArray(item.match_titles) && item.match_titles.length > 0 ? item.match_titles.map(String) : [journal],
      });
    }
  }
  return templates;
}

const args = parseArgs(process.argv.slice(2));
const summaryCsvPath = args.summaryCsv;
const manifestsDir = args.manifestsDir;
const reportOut = args.reportOut;

if (!summaryCsvPath || !manifestsDir || !reportOut) {
  console.error("Usage: node Backfill-SuspiciousInventories.mjs --summaryCsv <inventory_master_summary.csv> --manifestsDir <manifestsDir> --reportOut <report.json>");
  process.exit(1);
}

const summaryRows = parseCsv(fs.readFileSync(summaryCsvPath, "utf8"));
const suspiciousRows = summaryRows.filter((row) => String(row.suspicious_cap).toLowerCase() === "true");
const templates = loadJournalTemplates(manifestsDir);
const report = [];

for (const row of suspiciousRows) {
  const journal = String(row.journal || "");
  const template = templates.get(journal);
  if (!template) {
    throw new Error(`No journal template found for ${journal}`);
  }

  const inventoryPath = String(row.inventory_path || "");
  const untilDateText = String(row.until_date || "");
  const inventory = JSON.parse(stripBom(fs.readFileSync(inventoryPath, "utf8")));
  const oldArticles = Array.isArray(inventory.articles) ? inventory.articles : [];
  const oldMeta = new Map(oldArticles.map((article) => [articleKey(article), article]));

  const target = {
    ...template,
    year: Number(row.year),
  };

  const yearStart = parseDate(`${target.year}-01-01`);
  const yearEnd = parseDate(untilDateText);
  const windows = buildMonthWindows(yearStart, yearEnd);

  const collected = [];
  const unresolved = [];
  for (const window of windows) {
    const result = await collectWindow(target, window.start, window.end, 0);
    collected.push(...result.articles);
    unresolved.push(...result.unresolved);
    await sleep(150);
  }

  const mergedMap = new Map();
  for (const article of collected) {
    const key = articleKey(article);
    const existing = oldMeta.get(key);
    mergedMap.set(key, mergeArticle(article, existing || {}));
  }

  const finalArticles = sortArticles([...mergedMap.values()]);
  const finalInventory = {
    ...inventory,
    journal: target.journal,
    year: target.year,
    publisher_family: template.publisher_family || inventory.publisher_family || "",
    inventory_status: "collected",
    source_url:
      `segmented-crossref-backfill:${template.query_title}:${target.year}:${formatDate(yearStart)}:${formatDate(yearEnd)}`,
    generated_at: new Date().toISOString().replace("T", " ").slice(0, 19),
    selection_notes:
      "Full journal-year metadata inventory collected before target article selection. suspicious_cap rows were backfilled with segmented date windows.",
    until_date: untilDateText,
    article_count: finalArticles.length,
    suspicious_cap: unresolved.length > 0,
    backfill_strategy: "segmented_month_then_bisect",
    backfill_unresolved_windows: unresolved,
    articles: finalArticles,
  };

  writeJson(inventoryPath, finalInventory);
  report.push({
    journal: target.journal,
    year: target.year,
    inventory_path: inventoryPath,
    before_count: Number(row.article_count),
    after_count: finalArticles.length,
    suspicious_after: unresolved.length > 0,
    unresolved_windows: unresolved,
  });
}

writeJson(reportOut, report);
console.log(JSON.stringify({ processed: report.length, report_out: reportOut }, null, 2));
