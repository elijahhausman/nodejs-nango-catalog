import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

import { build } from "esbuild";

import { buildPath } from "../lib/paths.ts";

export async function bundleIntegration(configPath: string, integrationId: string): Promise<string> {
  const outfile = buildPath(integrationId);
  
  try {
    await build({
      entryPoints: [configPath],
      outfile,

      bundle: true,
      platform: "node",
      format: "esm",
      target: "esnext",

      packages: "bundle",
      external: ["zod"],

      sourcemap: false,
      minify: false
    });
  } catch (error) {
    throw new Error(`[bundleIntegration] Failed to bundle ${integrationId}: ${error}`);
  };

  const bundle = await readFile(outfile, "utf-8");
  const hash = createHash("sha256").update(bundle, "utf8").digest("hex");

  return hash;
};
