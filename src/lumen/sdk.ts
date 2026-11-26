import {
  integrationSchema,
  syncSchema,
  type Integration,
  type Sync,
} from "./schemas.ts";

export function integration(definition: Integration): Integration {
  return integrationSchema.parse(definition);
}

export function sync(definition: Sync): Sync {
  return syncSchema.parse(definition);
}
