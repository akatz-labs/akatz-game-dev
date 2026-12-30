# Patch MCP asset workflow

Find a matching asset, preserve its credits and prove it loads in the built game.

Use the connected Patch tools when available. The game connector uses https://patch.gg/api/mcp with Streamable HTTP. The docs search endpoint is separate. If already configured locally, pch mcp is the CLI transport. Avoid editing global instructions, logging in or publishing as part of a local asset search.

Call guide first and inspect the live schemas. Use asset_facets to learn available filters, then search_assets for a concrete role such as a weathered mooring post. Compare thumbnail, format and scale to the current scene. Use get_asset to confirm identity, variants, size and exact credit.

For a selected item call get_asset_files. Follow the returned paths and loading instructions, preserve recipe_credits in the project's release metadata and record ID, variant and local mapping. Use pch assets add with selected IDs when the authorized project uses the CLI. Keep secrets and transient download URLs out of the client.

If disconnected, keep a locally authored proxy with the same bounds, pivot and material slots. Record the unresolved query and continue gameplay work. Never invent asset IDs. For delivery, build a clean output directory with index.html and relative assets. Check the current recipe for credits and host needs. Keep remote publication a separate decision.

## Playtest

Load a clean build at a nested URL. Inspect the network for missing files and verify the selected variant, orientation, collisions and credits. Use pch check on the output if configured. A successful search alone proves no integration.

## Try asking

Find a low-poly dock prop through Patch and fit it to this graybox. Keep the credits, verify a cold start and leave the build local.

## References

[Patch MCP](../sources.md#d1) · [Patch CLI](../sources.md#d2) · [Patch recipes](../sources.md#d3)
