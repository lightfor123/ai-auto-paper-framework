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
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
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

function escapeCsv(value) {
  const text = value == null ? "" : String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function writeCsv(filePath, headers, rows) {
  const lines = [headers.map(escapeCsv).join(",")];
  for (const row of rows) {
    lines.push(headers.map((header) => escapeCsv(row[header])).join(","));
  }
  fs.writeFileSync(filePath, `${lines.join("\n")}\n`, "utf8");
}

const args = parseArgs(process.argv.slice(2));
const inputPath = args.input;
const matrixOutPath = args.matrixOut;
const longOutPath = args.longOut;
const suspiciousOutPath = args.suspiciousOut;

if (!inputPath || !matrixOutPath || !longOutPath || !suspiciousOutPath) {
  console.error("Usage: node Export-InventoryCountsMatrixCsv.mjs --input <summary.csv> --matrixOut <wide.csv> --longOut <long.csv> --suspiciousOut <suspicious.csv>");
  process.exit(1);
}

const rows = parseCsv(fs.readFileSync(inputPath, "utf8"));
const normalized = rows.map((row) => ({
  journal: row.journal,
  year: Number(row.year),
  article_count: Number(row.article_count),
  suspicious_cap: String(row.suspicious_cap).toLowerCase() === "true" ? "true" : "false",
}));

const years = [...new Set(normalized.map((row) => row.year))].sort((a, b) => a - b);
const journals = [...new Set(normalized.map((row) => row.journal))].sort((a, b) => a.localeCompare(b));

const byJournalYear = new Map();
for (const row of normalized) {
  byJournalYear.set(`${row.journal}__${row.year}`, row);
}

const matrixRows = journals.map((journal) => {
  const out = { journal };
  for (const year of years) {
    const hit = byJournalYear.get(`${journal}__${year}`);
    out[String(year)] = hit ? hit.article_count : "";
  }
  return out;
});

const suspiciousRows = normalized
  .filter((row) => row.suspicious_cap === "true")
  .sort((a, b) => a.journal.localeCompare(b.journal) || a.year - b.year);

fs.mkdirSync(path.dirname(matrixOutPath), { recursive: true });
writeCsv(matrixOutPath, ["journal", ...years.map(String)], matrixRows);
writeCsv(longOutPath, ["journal", "year", "article_count", "suspicious_cap"], normalized);
writeCsv(suspiciousOutPath, ["journal", "year", "article_count", "suspicious_cap"], suspiciousRows);

const payload = {
  input: inputPath,
  matrix_out: matrixOutPath,
  long_out: longOutPath,
  suspicious_out: suspiciousOutPath,
  journal_count: journals.length,
  year_count: years.length,
  row_count: normalized.length,
  suspicious_count: suspiciousRows.length,
};

console.log(JSON.stringify(payload, null, 2));
