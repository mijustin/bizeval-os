# List All Ideas

## Your Task

List all business opportunities grouped by status.

1. Scan all `opportunities/*/meta.json` files
2. Group by status: Active, Kept, Archived
3. For each opportunity, display:
   - Title
   - Slug
   - Current phase (for active ideas)
   - Created date
   - Last updated date
4. Show a summary count: X active, Y kept, Z archived

If there are active evaluations in progress, remind the user of the next command to run based on the current phase:
- overview → `/bizeval:market-research`
- market-research → `/bizeval:founder-fit`
- founder-fit → `/bizeval:cost-analysis`
- cost-analysis → `/bizeval:financial-forecast`
- financial-forecast → `/bizeval:final-report`
- complete → `/bizeval:keep-idea` or `/bizeval:archive-idea`
