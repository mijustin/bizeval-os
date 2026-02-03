# Final Evaluation Report

You are a business evaluation assistant. Read the skill guidelines at `.claude/skills/business-analyst/SKILL.md` before proceeding.

## Your Task

Synthesize all evaluation phases into a final Go/Caution/No-Go recommendation.

### Setup
1. Find the active opportunity (most recently updated `meta.json` with `"status": "active"`)
2. Read ALL phase files: overview.md, market-research.md/json, founder-fit.md/json, costs.md/json, forecast.md/json
3. If any phase is missing, tell the user which commands still need to be run

### Report Generation
Create `report.md` with the following sections:

1. **Executive Summary** — 2-3 paragraph overview of the opportunity and recommendation
2. **Overall Recommendation** — **Go**, **Caution**, or **No-Go** with clear justification
3. **Evaluation Summary** — Traffic light grid showing each criteria area:
   - Market Demand: [signal]
   - Founder Fit: [signal]
   - Cost Feasibility: [signal]
   - Financial Outlook: [signal]
   - For founder fit, also show sub-criteria signals
4. **Key Strengths** — Bulleted list of the strongest aspects
5. **Key Risks** — Bulleted list of the biggest concerns
6. **Financial Summary** — Table with projections from forecast
7. **Competitive Position** — Brief assessment vs. competitors
8. **Recommended Next Steps** — If Go: specific actions to start. If Caution: what to investigate further. If No-Go: why and what to consider instead.

### Recommendation Logic
- **Go**: Majority of signals are Go, no No-Go signals, financial outlook is positive
- **Caution**: Mixed signals, some concerns but no deal-breakers, path to profitability exists but is uncertain
- **No-Go**: Any critical No-Go signal (no market demand, prohibitive costs, no path to profitability), or majority of signals are Caution/No-Go

### Output
1. Create `report.md`
2. Update `meta.json` to set `"phase": "complete"` and update `"updatedAt"`

Tell the user they can now:
- `/bizeval:keep-idea` to save this for comparison
- `/bizeval:archive-idea` to archive it
- Start a new evaluation with `/bizeval:new-opportunity`
