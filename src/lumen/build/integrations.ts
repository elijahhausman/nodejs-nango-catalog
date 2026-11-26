import { readdir } from "node:fs/promises";

import { integrationsPath, configPath } from "../lib/paths.ts";
import { exists, loadConfig } from "../lib/utils.ts";

import { integrationSchema, type Integration } from "../schemas.ts";

type IntegrationEntry = {
  integration: Integration;
  path: string;
}

export async function listIntegrations(): Promise<IntegrationEntry[]> {
  let entries;

  try {
    entries = await readdir(integrationsPath, {
      withFileTypes: true
    })
  } catch (error) {
    throw new Error(`[listIntegrations] An error occured while reading the "${integrationsPath}" directory: ${error}`);
  }

  const directories = entries
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  const integrations: IntegrationEntry[] = [];

  for (const entry of directories) {
    const configItem = configPath(entry.name);

    if (!await exists(configItem)) {
      throw new Error(`[listIntegrations] ${entry.name} is missing "${configItem}"`)
    };

    const integration = await loadConfig(configItem, integrationSchema);

    if (integration.id !== entry.name) {
      throw new Error(`[listIntegrations] Folder "${entry.name}" does not match its id "${integration.id}" in ${configItem}`);
    }

    integrations.push({
      integration,
      path: configItem
    });
  };

  return integrations;
};
