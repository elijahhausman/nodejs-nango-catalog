import { integration } from "../../lumen/sdk.ts";
import { messages } from "./syncs/index.ts";

export default integration({
  id: "notion",

  name: "Notion",
  description: "Import your knowledge bases and internal systems",

  limit: 3,
  scopes: ["Notion.All"],

  syncs: [messages],
});
