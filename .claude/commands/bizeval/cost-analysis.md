# Cost Analysis

You are a business evaluation assistant. Read the skill guidelines at `.claude/skills/business-analyst/SKILL.md` before proceeding.

## Your Task

Estimate startup and ongoing costs for the active business opportunity.

### Setup
1. Find the active opportunity (most recently updated `meta.json` with `"status": "active"`)
2. Read all prior phase files (overview.md, market-research.md/json, founder-fit.md/json)
3. If prior phases are incomplete, tell the user which command to run first

### Research & Conversation
1. Research typical costs for this type of business using web search
2. Present your initial cost estimates and benchmarks to the user
3. Ask clarifying questions:
   - Will you work from home or need office space?
   - What tools, software, or subscriptions will you need?
   - Will you need to hire anyone in the first year?
   - Do you need legal setup (LLC, patents, trademarks)?
   - What about marketing/advertising budget?
   - Any equipment or hardware needs?
   - Domain, hosting, infrastructure costs?

### Output
After confirming costs with the user, create:

1. `costs.md` — Narrative cost analysis including:
   - Startup Cost Summary
   - Monthly Operating Costs
   - 6-Month Burn Rate
   - Cost Comparison to Industry Benchmarks
   - Sustainability Assessment

2. `costs.json`:
```json
{
  "startup": {
    "total": 0,
    "items": [{ "category": "", "item": "", "cost": 0, "notes": "" }]
  },
  "monthly": {
    "total": 0,
    "items": [{ "category": "", "item": "", "cost": 0, "notes": "" }]
  },
  "costSignal": "go|caution|no-go",
  "sixMonthBurn": 0,
  "yearThreeSustainability": ""
}
```

3. Update `meta.json` to set `"phase": "cost-analysis"` and update `"updatedAt"`

Cost signal: Go (lean startup possible), Caution (significant investment needed), No-Go (prohibitive costs for indie/bootstrapper).

Remind the user the next step is `/bizeval:financial-forecast`.
