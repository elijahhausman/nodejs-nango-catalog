import { integration } from "../../lumen/sdk.ts";
import { messages } from "./syncs/index.ts";

export default integration({
  id: "outlook",

  name: "Outlook",
  description: "Ground Lumen with your emails and communication style",

  limit: 3,
  scopes: ["Outlook.Mail"],

  syncs: [messages],
});
