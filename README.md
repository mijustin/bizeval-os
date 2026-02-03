# BizEval OS

A Claude Code-powered tool for evaluating indie and bootstrapper business opportunities. Guides you through a structured evaluation process and delivers a Go/Caution/No-Go recommendation with financial projections.

## Getting Started

### Prerequisites
- [Claude Code](https://claude.ai/claude-code) CLI installed
- Node.js 18+

### Setup

```bash
git clone https://github.com/mijustin/bizeval-os.git
cd bizeval-os
npm install
```

### Link the dashboard to your opportunity data

The dashboard reads opportunity data from the `opportunities/` directory. Create a symlink so Vite can serve it:

```bash
ln -sf "$(pwd)/opportunities" public/opportunities
```

### Run the Dashboard

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the dashboard. A sample evaluation ("DevPulse") is included so you can see how the dashboard looks with data.

### Start Evaluating

Open Claude Code in the project directory and run:

```
/bizeval:new-opportunity
```

Then follow the sequential flow through each phase.

## Evaluation Flow

Run these commands sequentially in Claude Code:

| # | Command | Purpose |
|---|---------|---------|
| 1 | `/bizeval:new-opportunity` | Describe your business idea |
| 2 | `/bizeval:market-research` | Market validation & competitor analysis |
| 3 | `/bizeval:founder-fit` | Evaluate founder advantages & differentiators |
| 4 | `/bizeval:cost-analysis` | Estimate startup & ongoing costs |
| 5 | `/bizeval:financial-forecast` | P&L projections at 6mo, 1yr, 2yr, 3yr |
| 6 | `/bizeval:final-report` | Generate Go/Caution/No-Go recommendation |

### Utility Commands

| Command | Purpose |
|---------|---------|
| `/bizeval:keep-idea` | Save idea for future comparison |
| `/bizeval:archive-idea` | Archive idea for posterity |
| `/bizeval:compare-ideas` | Compare kept ideas side-by-side |
| `/bizeval:list-ideas` | List all opportunities by status |

## How It Works

Each evaluation creates a folder in `opportunities/` with structured data (JSON) and narrative summaries (Markdown). The dashboard reads this data to provide visual exploration of your evaluations.

### Traffic Light System

- **Go** (green) — Strong signal, proceed with confidence
- **Caution** (yellow) — Concerns exist but the opportunity is viable
- **No-Go** (red) — Significant red flags, reconsider

## Tech Stack

- **Evaluation Engine**: Claude Code slash commands
- **Dashboard**: React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Recharts
