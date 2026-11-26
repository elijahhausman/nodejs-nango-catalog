import { sync } from "../../../lumen/sdk.ts";

export default sync({
  "name": "messages",
  async handle(records) {
    for (const record of records) {
      console.log(record);
    }
  },
});
