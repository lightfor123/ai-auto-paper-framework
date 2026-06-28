/**
 * Central path resolution for CommonJS scripts in journal_access_lab.
 * Setup: create journal_access_lab/config.local.json with:
 *   { "paperLibraryPath": "/absolute/path/to/your/paper/library" }
 * Or set the PAPER_LIBRARY_PATH environment variable.
 */
const path = require('path');
const fs = require('fs');

const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const FRAMEWORK_ROOT = path.join(PROJECT_ROOT, 'AI-Auto-Paper-Framework');
const LAB_ROOT = path.resolve(__dirname, '..');

function loadPaperLibrary() {
  const cfgPath = path.join(LAB_ROOT, 'config.local.json');
  if (fs.existsSync(cfgPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
      if (cfg.paperLibraryPath) return cfg.paperLibraryPath;
    } catch {}
  }
  return process.env.PAPER_LIBRARY_PATH || null;
}

const PAPER_LIBRARY = loadPaperLibrary();

function requirePaperLibrary() {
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

module.exports = { PROJECT_ROOT, FRAMEWORK_ROOT, LAB_ROOT, PAPER_LIBRARY, requirePaperLibrary };
