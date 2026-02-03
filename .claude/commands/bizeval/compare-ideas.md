# Compare Ideas

## Your Task

Compare all "kept" opportunities side-by-side.

1. Scan all `opportunities/*/meta.json` files for entries with `"status": "kept"`
2. If fewer than 2 kept ideas exist, tell the user they need at least 2 kept ideas to compare. Suggest running `/bizeval:keep-idea` on completed evaluations.
3. For each kept idea, read all available JSON files (market-research.json, founder-fit.json, costs.json, forecast.json)
4. Present a comparison table including:
   - Idea name
   - Overall recommendation (from report or signals)
   - Market demand signal
   - Founder fit signal
   - Cost signal
   - Forecast signal
   - Startup costs
   - Monthly costs
   - Break-even month
   - 3-year projected profit
5. Provide a brief analysis of which opportunity appears strongest and why
6. Ask the user if they'd like deeper comparison on any specific dimension
