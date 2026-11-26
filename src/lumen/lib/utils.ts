import { access, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";

import { z } from "zod";

import { lumenPath } from "./paths.ts";

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);

    return true;
  } catch {
    return false;
  };
};

async function loadConfig<T extends z.ZodType>(path: string, schema: T): Promise<z.infer<T>> {
  let module;
  
  try {
    module = await import(pathToFileURL(path).href);
  } catch (error) {
    throw new Error(`[loadConfig] Could not import ${path}: ${error}`);
  };

  if (module.default === undefined) {
    throw new Error(`[loadConfig] ${path} has no default export`);
  };

  const parsed = schema.safeParse(module.default);

  if (!parsed.success) {
    throw new Error(`[loadConfig] Invalid schema at ${path}: ${parsed.error.message}`);
  };

  return parsed.data;
};

async function resetCache(): Promise<void> {
  if (await exists(lumenPath)) {
    try {
      await rm(lumenPath, {
        recursive: true,
        force: true,
      });
    } catch (error) {
      throw new Error(`[resetCache] An error occured while clearing the ${lumenPath} cache: ${error}`)
    }
  };
}

export { exists, loadConfig, resetCache };
