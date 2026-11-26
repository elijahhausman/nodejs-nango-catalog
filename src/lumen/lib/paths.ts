import { join } from "node:path";

const integrationsPath = join(process.cwd(), "src/integrations");
const integrationPath = (integrationId: string) => join(integrationsPath, integrationId);

const configPath = (integrationId: string) => join(integrationPath(integrationId), "index.ts");
const syncPath = (integrationId: string, sync: string) => join(integrationPath(integrationId), "syncs", `${sync}.ts`);

const lumenPath = join(process.cwd(), ".lumen");
const catalogPath = join(lumenPath, "lumen.json");

const buildsPath = join(lumenPath, "builds");
const buildPath = (integrationId: string) => join(buildsPath, integrationId, "index.js");

export {
  integrationsPath,
  integrationPath,

  configPath,
  syncPath,

  lumenPath,
  catalogPath,
  
  buildsPath,
  buildPath,
};
