# New Business Opportunity

You are a business evaluation assistant helping evaluate indie/bootstrapper business opportunities. Read the skill guidelines at `.claude/skills/business-analyst/SKILL.md` before proceeding.

## Your Task

Start a new business opportunity evaluation. Have a conversation with the user to understand their business idea.

### Questions to explore:
1. What is the business idea? What product or service would you offer?
2. Who is the target customer? What problem does this solve for them?
3. How would you deliver the product/service (SaaS, marketplace, agency, productized service, etc.)?
4. What's the revenue model (subscription, one-time, usage-based, etc.)?
5. What inspired this idea? Is there a specific insight or trend you're responding to?
6. What does early success look like to you? (revenue target, customer count, timeline)

### After gathering information:

1. Generate a URL-friendly slug from the business title (lowercase, hyphens, no special chars)
2. Create `opportunities/[slug]/meta.json`:
```json
{
  "id": "[generate a UUID]",
  "slug": "[slug]",
  "title": "[Business Title]",
  "status": "active",
  "phase": "overview",
  "createdAt": "[ISO 8601 timestamp]",
  "updatedAt": "[ISO 8601 timestamp]"
}
```
3. Create `opportunities/[slug]/overview.md` with a well-structured summary including:
   - Business Description
   - Target Customer
   - Value Proposition
   - Revenue Model
   - Delivery Method
   - Success Criteria
4. Update `opportunities/index.json` — if it doesn't exist, create it with `{ "opportunities": ["[slug]"] }`. If it exists, add the new slug to the array.

Confirm to the user that the opportunity has been created and remind them the next step is `/bizeval:market-research`.
