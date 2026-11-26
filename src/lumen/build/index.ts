import { styleText } from "node:util";

import { listIntegrations } from "./integrations.ts";
import { parseIntegration } from "./parse.ts";
import { bundleIntegration } from "./bundle.ts";
import { appendIntegration, createCatalog } from "./catalog.ts";
import type { Catalog } from "./catalog.ts";

import { resetCache } from "../lib/utils.ts";

async function build(): Promise<void> {
  await resetCache();

  const integrations = await listIntegrations();
  const catalog: Catalog = new Map();

  for (const { integration, path } of integrations) {
    if (catalog.has(integration.id)) {
      throw new Error(`[build] Duplicate integration id "${integration.id}"`);
    }

    await parseIntegration(integration);
    
    const hash = await bundleIntegration(path, integration.id);
    const item = appendIntegration(integration, hash);

    catalog.set(integration.id, item);
  };

  await createCatalog(catalog);

  console.log(
    styleText("green", "✓ Build finished successfully!")
  );
};

try {
  await build();
} catch (error) {
  console.error(
    styleText("red", `✗ An error occurred while building: ${error}`)
  );

  process.exitCode = 1;
};
