# Archive Idea

## Your Task

Archive the current active opportunity.

1. Find the active opportunity (most recently updated `meta.json` in `opportunities/` with `"status": "active"`)
2. If no active opportunity exists, list all opportunities and ask the user which one to archive
3. Update `meta.json`:
   - Set `"status": "archived"`
   - Update `"updatedAt"`
4. Confirm to the user that the idea has been archived

Tell the user they can start evaluating a new opportunity with `/bizeval:new-opportunity`.
