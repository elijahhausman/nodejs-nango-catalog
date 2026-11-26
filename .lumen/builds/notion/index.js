// src/lumen/schemas.ts
import { z } from "zod";
var syncSchema = z.strictObject({
  name: z.string(),
  handle: z.function({
    input: [z.array(z.unknown())],
    output: z.promise(z.void())
  })
});
var integrationSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  limit: z.number(),
  scopes: z.array(z.string()),
  syncs: z.array(syncSchema)
});

// src/lumen/sdk.ts
function integration(definition) {
  return integrationSchema.parse(definition);
}
function sync(definition) {
  return syncSchema.parse(definition);
}

// src/integrations/notion/syncs/messages.ts
var messages_default = sync({
  "name": "messages",
  async handle(records) {
    for (const record of records) {
      console.log(record);
    }
  }
});

// src/integrations/notion/index.ts
var index_default = integration({
  id: "notion",
  name: "Notion",
  description: "Import your knowledge bases and internal systems",
  limit: 3,
  scopes: ["Notion.All"],
  syncs: [messages_default]
});
export {
  index_default as default
};
