import { z } from "zod";

const syncSchema = z.strictObject({
  name: z.string(),
  handle: z.function({
    input: [z.array(z.unknown())],
    output: z.promise(z.void()),
  }),
});

const integrationSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  limit: z.number(),
  scopes: z.array(z.string()),
  syncs: z.array(syncSchema),
});

type Sync = z.infer<typeof syncSchema>;
type Integration = z.infer<typeof integrationSchema>;

export { integrationSchema, syncSchema };
export type { Integration, Sync };
