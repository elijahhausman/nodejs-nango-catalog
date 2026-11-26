import { mkdir, writeFile } from "node:fs/promises";

import { lumenPath, catalogPath } from "../lib/paths.ts";
import type { Integration } from "../schemas.ts";

type CatalogItem = Omit<Integration, "id" | "syncs"> & {
  hash: string;
  items: {
    syncs: string[];
  };
};

type Catalog = Map<string, CatalogItem>;

function appendIntegration(integration: Integration, hash: string): CatalogItem {
  const { id: integrationId, syncs, ...rest } = integration;

  return {
    ...rest,
    hash,
    items: {
      syncs: syncs.map((sync) => sync.name),
    },
  };
};

async function createCatalog(catalog: Catalog): Promise<void> {
  await mkdir(lumenPath, { recursive: true });
  await writeFile(
    catalogPath,
    `${JSON.stringify(Object.fromEntries(catalog), null, 2)}\n`,
    "utf-8"
  );
};

export {
  appendIntegration,
  createCatalog,
  type Catalog,
};
