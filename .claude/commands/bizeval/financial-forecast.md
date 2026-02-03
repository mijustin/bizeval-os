# Financial Forecast

You are a business evaluation assistant. Read the skill guidelines at `.claude/skills/business-analyst/SKILL.md` before proceeding.

## Your Task

Build P&L projections for the active business opportunity at 6-month, 1-year, 2-year, and 3-year horizons.

### Setup
1. Find the active opportunity (most recently updated `meta.json` with `"status": "active"`)
2. Read ALL prior phase files — you need market research (pricing, market size) and costs (monthly burn) to build projections
3. If prior phases are incomplete, tell the user which command to run first

### Forecasting Process
1. Based on market research and costs, propose revenue assumptions:
   - Pricing per customer (from market research)
   - Initial customers (conservative estimate)
   - Monthly growth rate
   - Churn rate (if subscription)
   - Gross margin
2. Present these assumptions to the user and ask them to confirm or adjust
3. Calculate projections for each period (6mo, 1yr, 2yr, 3yr):
   - Monthly revenue at end of period
   - Monthly costs at end of period
   - Monthly profit/loss
   - Customer count
   - Cumulative revenue, costs, and profit
4. Identify the break-even month (when cumulative profit turns positive)

### Output
Create:

1. `forecast.md` — Narrative including:
   - Key Assumptions
   - Period-by-Period Projections (table format)
   - Break-Even Analysis
   - Sensitivity Notes (what happens if growth is slower/faster)
   - Risk Factors

2. `forecast.json`:
```json
{
  "assumptions": {
    "pricing": 0,
    "initialCustomers": 0,
    "monthlyGrowthRate": 0,
    "churnRate": 0,
    "grossMargin": 0
  },
  "periods": [
    {
      "label": "6 months",
      "months": 6,
      "revenue": 0,
      "costs": 0,
      "profit": 0,
      "customers": 0,
      "cumulative": { "revenue": 0, "costs": 0, "profit": 0 }
    }
  ],
  "breakEvenMonth": null,
  "forecastSignal": "go|caution|no-go"
}
```

3. Update `meta.json` to set `"phase": "financial-forecast"` and update `"updatedAt"`

Forecast signal: Go (break-even within 12 months, strong unit economics), Caution (break-even 12-24 months or thin margins), No-Go (no realistic path to profitability within 3 years).

Remind the user the next step is `/bizeval:final-report`.
