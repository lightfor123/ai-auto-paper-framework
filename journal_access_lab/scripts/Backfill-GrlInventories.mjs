import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");

function stripBom(text) {
  return text.replace(/^\uFEFF/, "");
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

function getDateParts(item) {
  for (const name of ["published-print", "published-online", "published"]) {
    const part = item?.[name];
    const dp = part?.["date-parts"]?.[0];
    if (Array.isArray(dp) && dp.length > 0) {
      return {
        source: name,
        year: Number(dp[0] ?? 0),
        month: dp.length >= 2 ? Number(dp[1]) : null,
        day: dp.length >= 3 ? Number(dp[2]) : null,
      };
    }
  }
  return null;
}

async function fetchJson(url, retries = 4) {
  let lastError;
  for (let i = 0; i < retries; i += 1) {
    try {
      const res = await fetch(url, {
        headers: {
          "user-agent": "CodexInventoryBot/1.0 (mailto:local@example.com)",
          "accept": "application/json",
        },
      });
      if (!res.ok) {
        throw new Error(`HTTP_${res.status}`);
      }
      return await res.json();
    } catch (error) {
      lastError = error;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw lastError;
}

async function loadTargets(filePath) {
  const raw = JSON.parse(stripBom(await fs.readFile(filePath, "utf8")));
  return Array.isArray(raw) ? raw : [raw];
}

async function buildInventory(target, outputRoot) {
  const journal = String(target.journal);
  const year = Number(target.year);
  const publisherFamily = String(target.publisher_family || "");
  const queryTitle = String(target.query_title || journal);
  const matchTitles = Array.isArray(target.match_titles) ? target.match_titles : [journal];
  const untilDate = `${year}-12-31`;
  const encodedJournal = encodeURIComponent(queryTitle);
  const baseUrl = `https://api.crossref.org/works?query.container-title=${encodedJournal}&filter=from-pub-date:${year}-01-01,until-pub-date:${untilDate},type:journal-article&rows=1000&select=DOI,title,URL,container-title,type,published-print,published-online,published,author,issue,volume,page&cursor=`;

  const articles = [];
  const seenDois = new Set();
  let cursor = "*";

  while (true) {
    const url = `${baseUrl}${encodeURIComponent(cursor)}`;
    const obj = await fetchJson(url);
    const batchItems = Array.isArray(obj?.message?.items) ? obj.message.items : [];

    for (const item of batchItems) {
      const container = Array.isArray(item["container-title"]) ? String(item["container-title"][0] || "") : "";
      if (!titleMatches(container, matchTitles)) continue;

      const dateInfo = getDateParts(item);
      if (!dateInfo || dateInfo.year !== year) continue;

      const doi = String(item.DOI || "");
      if (doi && seenDois.has(doi)) continue;
      if (doi) seenDois.add(doi);

      const title = Array.isArray(item.title) ? String(item.title[0] || "") : String(item.title || "");
      const authorNames = Array.isArray(item.author)
        ? item.author
            .map((a) => `${a?.given || ""} ${a?.family || ""}`.trim())
            .filter(Boolean)
        : [];

      articles.push({
        title,
        article_url: String(item.URL || ""),
        doi,
        journal: container || journal,
        year: dateInfo.year,
        month: dateInfo.month,
        day: dateInfo.day,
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
      });
    }

    const nextCursor = String(obj?.message?.["next-cursor"] || "");
    if (!nextCursor || batchItems.length < 1000 || nextCursor === cursor) {
      break;
    }
    cursor = nextCursor;
    await new Promise((r) => setTimeout(r, 250));
  }

  articles.sort((a, b) => {
    const monthDiff = Number(a.month || 0) - Number(b.month || 0);
    if (monthDiff !== 0) return monthDiff;
    const dayDiff = Number(a.day || 0) - Number(b.day || 0);
    if (dayDiff !== 0) return dayDiff;
    return String(a.title).localeCompare(String(b.title));
  });

  const inventory = {
    journal,
    year,
    publisher_family: publisherFamily,
    inventory_status: "collected",
    source_url: baseUrl,
    generated_at: new Date().toISOString().replace("T", " ").slice(0, 19),
    selection_notes: "Full journal-year metadata inventory collected before target article selection.",
    until_date: untilDate,
    article_count: articles.length,
    suspicious_cap: articles.length === 1000 || articles.length === 2000,
    articles,
  };

  const journalSafe = journal.replace(/[\\/:*?"<>|]/g, "_");
  const outDir = path.join(outputRoot, String(year));
  const outPath = path.join(outDir, `${journalSafe}_inventory.json`);
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(outPath, `${JSON.stringify(inventory, null, 2)}\n`, "utf8");

  return {
    journal,
    year,
    publisher_family: publisherFamily,
    article_count: articles.length,
    until_date: untilDate,
    suspicious_cap: inventory.suspicious_cap,
    inventory_path: outPath,
  };
}

async function writeSummary(outputRoot, rows) {
  const summaryPath = path.join(outputRoot, "inventory_master_summary.json");
  await fs.writeFile(summaryPath, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
  return summaryPath;
}

async function main() {
  const jobs = [
    {
      targetsPath: path.join(ROOT, "journal_access_lab", "manifests", "tmp_grl_2000_2017.json"),
      outputRoot: path.join(ROOT, "journal_access_lab", "inventories", "2000_2017_all"),
    },
    {
      targetsPath: path.join(ROOT, "journal_access_lab", "manifests", "tmp_grl_2018.json"),
      outputRoot: path.join(ROOT, "journal_access_lab", "inventories", "2018_all"),
    },
    {
      targetsPath: path.join(ROOT, "journal_access_lab", "manifests", "tmp_grl_2019_2026.json"),
      outputRoot: path.join(ROOT, "journal_access_lab", "inventories", "2019_2026_all"),
    },
  ];

  const results = [];

  for (const job of jobs) {
    const targets = await loadTargets(job.targetsPath);
    const jobRows = [];
    for (const target of targets) {
      jobRows.push(await buildInventory(target, job.outputRoot));
    }

    const existingSummaryPath = path.join(job.outputRoot, "inventory_master_summary.json");
    let existing = [];
    try {
      existing = JSON.parse(stripBom(await fs.readFile(existingSummaryPath, "utf8")));
      if (!Array.isArray(existing)) existing = [];
    } catch {}

    const keyOf = (row) => `${row.journal}__${row.year}`;
    const merged = [...existing.filter((row) => keyOf(row) !== "Geophysical Research Letters__" + row.year)];
    const jobMap = new Map(jobRows.map((row) => [keyOf(row), row]));
    const filtered = merged.filter((row) => !jobMap.has(keyOf(row)));
    const finalRows = [...filtered, ...jobRows].sort((a, b) => Number(a.year) - Number(b.year) || String(a.journal).localeCompare(String(b.journal)));

    const summaryPath = await writeSummary(job.outputRoot, finalRows);
    results.push({
      targets_path: job.targetsPath,
      output_root: job.outputRoot,
      rows_written: jobRows.length,
      summary_path: summaryPath,
    });
  }

  console.log(JSON.stringify(results, null, 2));
}

await main();
