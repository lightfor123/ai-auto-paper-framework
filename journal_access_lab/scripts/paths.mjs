/**
 * Central path resolution for journal_access_lab scripts.
 * Derives all project paths from this file's location — no hardcoded user paths.
 *
 * Setup: create journal_access_lab/config.local.json with:
 *   { "paperLibraryPath": "/absolute/path/to/your/paper/library" }
 * Or set the PAPER_LIBRARY_PATH environment variable.
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// scripts/ -> journal_access_lab/ -> project root
export const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

// AI-Auto-Paper-Framework/ lives at the project root
export const FRAMEWORK_ROOT = path.join(PROJECT_ROOT, 'AI-Auto-Paper-Framework');

// Lab root (journal_access_lab/)
export const LAB_ROOT = path.resolve(__dirname, '..');

function loadPaperLibrary() {
  const cfgPath = path.join(LAB_ROOT, 'config.local.json');
  if (fs.existsSync(cfgPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
      if (cfg.paperLibraryPath) return cfg.paperLibraryPath;
    } catch {}
  }
  return process.env.PAPER_LIBRARY_PATH ?? null;
}

export const PAPER_LIBRARY = loadPaperLibrary();

export function requirePaperLibrary() {
  if (!PAPER_LIBRARY) {
    throw new Error(
      'Paper library path not configured.\n' +
      'Create journal_access_lab/config.local.json with:\n' +
      '  { "paperLibraryPath": "/absolute/path/to/paper/library" }\n' +
      'Or set the PAPER_LIBRARY_PATH environment variable.'
    );
  }
  return PAPER_LIBRARY;
}
