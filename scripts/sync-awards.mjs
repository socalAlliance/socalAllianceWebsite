import { writeFile } from "node:fs/promises";
import { loadAwards } from "../lib/awards.mjs";
const data = await loadAwards();
await writeFile("data/awards.json", JSON.stringify(data, null, 2) + "\n");
console.log("Saved", data.total, "awards");
