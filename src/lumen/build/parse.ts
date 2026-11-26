import { integrationPath, syncPath } from "../lib/paths.ts";
import { exists, loadConfig } from "../lib/utils.ts";
import { syncSchema, type Integration } from "../schemas.ts";

export async function parseIntegration(integration: Integration): Promise<void> {
  const { id, name, syncs } = integration;
  const folder = integrationPath(id);

  if (!await exists(folder)) {
    throw new Error(`[parseIntegration] The folder name for ${name} does not match its id`);
  };

  for (const sync of syncs) {
    const syncName = sync.name;
    const syncItem = syncPath(id, syncName);

    if (!await exists(syncItem)) {
      throw new Error(`[parseIntegration] ${name} declares a sync named "${syncName}", but isn't found at "${syncItem}"`);
    };

    const data = await loadConfig(syncItem, syncSchema);

    if (data.name !== syncName) {
      throw new Error(`[parseIntegration] The sync name specified at "${syncItem}" isn't the same name as the file name "${syncName}"`);
    };
  };
};
