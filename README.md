# AI Auto-Paper Framework

An expandable, modular knowledge infrastructure for AI-assisted academic research and paper writing. Designed for geography and urban studies but applicable across disciplines.

**Philosophy:** Don't auto-generate papers from scratch. Instead, systematically crystallize expert knowledge into structured, traceable, AI-callable components that progressively accumulate across the full research-to-publication workflow.

## Repository Structure

```
├── AI-Auto-Paper-Framework/     # Core knowledge modules
│   ├── 00_Governance/           # Project charter, roadmap, taxonomy
│   ├── 01_Data/                 # Data source cards, Urban research inventory
│   ├── 02_Story/                # Research narrative templates, mechanism chains
│   ├── 03_Methods/              # Method cards (panel models, DID, spatial, PSM…)
│   ├── 04_Visualization/        # Figure library index, chart templates (R/Python)
│   ├── 05_Writing/              # Writing patterns (title→abstract→discussion→rebuttal)
│   ├── 06_Standards/            # 25 journal templates with submission checklists
│   ├── 07_Scouting/             # External skill tracking, platform monitoring
│   ├── 08_Case_Deconstruction/  # Paper dissection packets and pattern matrices
│   ├── 09_Templates/            # Intake templates
│   └── 10_Troubleshooting/      # Known issues and solutions
│
└── journal_access_lab/          # Paper acquisition automation
    ├── scripts/                 # 60+ Node.js / PowerShell automation scripts
    ├── inventories/             # 2018–2026 journal article metadata (25 journals)
    └── config.local.example.json
```

## Example Content (Urban Research)

The `AI-Auto-Paper-Framework/` folder contains real working content built around urban geography and climate research, covering:

- **Method cards**: fixed-effects panel models, DID, spatial Durbin, GWR, PSM, PCA, LDA
- **Journal standards**: Nature Cities, Nature Climate Change, Nature Sustainability, Global Environmental Change, Landscape & Urban Planning, and 20+ others
- **Case deconstruction**: 60 papers dissected (15 gold-refined, 45 data-first packets), with pattern matrices for data, story, method, figure, and expression
- **Writing templates**: 4-tier hierarchy from sentence banks to full section structures

All of this is **domain-swappable** — replace the urban research examples with your field's papers and journals.

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/ai-auto-paper-framework.git
cd ai-auto-paper-framework
```

### 2. Configure local paths (for `journal_access_lab` scripts only)

The automation scripts need to know where your local paper library lives:

```bash
cp journal_access_lab/config.local.example.json journal_access_lab/config.local.json
# Edit config.local.json: set "paperLibraryPath" to your paper storage directory
```

Or set an environment variable:

```bash
export PAPER_LIBRARY_PATH=/path/to/your/paper/library
```

### 3. Install script dependencies (optional, for acquisition scripts)

```bash
cd journal_access_lab
npm install   # if package.json exists, otherwise scripts use Node.js built-ins only
```

### 4. Use the framework

The `AI-Auto-Paper-Framework/` modules work standalone — just browse, copy, and adapt the Markdown templates. No setup required for the knowledge base itself.

## Core Workflow

```
Paper → Data-First Dissection → Pattern Extraction → Module Backfill → AI-Callable Knowledge
```

1. Acquire papers via `journal_access_lab/scripts/`
2. Dissect each paper using `08_Case_Deconstruction/` templates (data → story → method → figure)
3. Extract patterns into `data_patterns_matrix.md`, `story_patterns_matrix.md`, etc.
4. Backfill insights into `01_Data/`, `02_Story/`, `03_Methods/`, `04_Visualization/`, `05_Writing/`
5. Use accumulated knowledge to accelerate new research

## Key Design Principles

1. **Structure first, then expand** — establish fields and schema before filling content
2. **Seed first, then refine** — collect a usable initial set, improve through reading
3. **Deconstruct first, then automate** — crystallize expert knowledge structurally before building AI skills
4. **Traceability** — every integrated element tracks its source paper and confidence level

## Adapting to Your Domain

1. Replace `06_Standards/` journal templates with your target journals
2. Replace the `08_Case_Deconstruction/` example packets with papers from your field
3. Update `01_Data/` data source cards for your discipline's datasets
4. Adjust `03_Methods/` method cards to match your methodological toolkit
5. The `02_Story/` and `05_Writing/` modules are largely domain-agnostic

## License

MIT
