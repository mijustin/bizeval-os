# Keep Idea

## Your Task

Mark the current active opportunity as "kept" for future comparison.

1. Find the active opportunity (most recently updated `meta.json` in `opportunities/` with `"status": "active"`)
2. If no active opportunity exists, list all opportunities and ask the user which one to keep
3. Update `meta.json`:
   - Set `"status": "kept"`
   - Update `"updatedAt"`
4. Confirm to the user that the idea has been saved

Tell the user they can:
- Compare kept ideas with `/bizeval:compare-ideas`
- Start evaluating a new opportunity with `/bizeval:new-opportunity`
