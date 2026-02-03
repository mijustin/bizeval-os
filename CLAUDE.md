# BizEval OS

Business Opportunity OS — a Claude Code-powered tool for evaluating indie/bootstrapper business opportunities.

## Project Structure

- `.claude/commands/bizeval/` — Slash commands for the evaluation flow
- `.claude/skills/business-analyst/` — AI behavior guidelines for evaluations
- `opportunities/` — Generated data (one folder per idea, named by slug)
- `src/` — Vite + React dashboard for visual exploration

## How Opportunities Are Stored

Each opportunity lives in `opportunities/[slug]/` and contains:
- `meta.json` — Status, timestamps, slug, title, current phase
- `overview.md` — Business description (Phase 1)
- `market-research.md` + `market-research.json` — Market validation (Phase 2)
- `founder-fit.md` + `founder-fit.json` — Founder advantages (Phase 3)
- `costs.md` + `costs.json` — Startup & ongoing costs (Phase 4)
- `forecast.md` + `forecast.json` — P&L projections (Phase 5)
- `report.md` — Final Go/Caution/No-Go report (Phase 6)

## Sequential Command Flow

1. `/bizeval:new-opportunity` — Describe the business idea, creates meta.json + overview.md
2. `/bizeval:market-research` — Market validation & competitor analysis
3. `/bizeval:founder-fit` — Founder advantages & differentiators
4. `/bizeval:cost-analysis` — Startup & ongoing cost estimation
5. `/bizeval:financial-forecast` — P&L projections (6mo, 1yr, 2yr, 3yr)
6. `/bizeval:final-report` — Synthesize into Go/Caution/No-Go recommendation

Utility commands:
- `/bizeval:keep-idea` — Mark as "kept" for comparison
- `/bizeval:archive-idea` — Move to archive
- `/bizeval:compare-ideas` — Side-by-side comparison of kept ideas
- `/bizeval:list-ideas` — List all opportunities by status

## Important Context for Commands

- Each phase command should read all prior phase files to maintain context continuity
- The active opportunity is identified by finding the most recently updated `meta.json` with status "active"
- Traffic light system: Go (green), Caution (yellow), No-Go (red)
- Financial projections should be conservative by default
- All JSON files follow the schemas defined in `src/types/opportunity.ts`

## Dashboard

Run with `npm run dev` (port 5173). The dashboard reads opportunity data from `opportunities/` via the Vite dev server. The `opportunities/` directory must be symlinked into `public/` for static serving: `ln -sf "$(pwd)/opportunities" public/opportunities`

## Data Format Conventions

- Signals are always one of: `"go"`, `"caution"`, `"no-go"`
- Monetary values are numbers (no currency symbols in JSON)
- Dates use ISO 8601 format
- Slugs are lowercase, hyphen-separated
