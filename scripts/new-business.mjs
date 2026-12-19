// Usage: npm run new -- <slug> <family>
// family: appointment | menu | portfolio | emergency   (gym = appointment with the "ink" theme)
import fs from "node:fs";
import path from "node:path";

const [slug, family = "appointment"] = process.argv.slice(2);
const templates = {
  appointment: "sample-salon",
  menu: "sample-cafe",
  portfolio: "sample-interiors",
  emergency: "sample-plumber",
  gym: "sample-gym",
};

if (!slug || !templates[family]) {
  console.error("Usage: npm run new -- <slug> <appointment|menu|portfolio|emergency|gym>");
  process.exit(1);
}
const target = path.join("data", "businesses", `${slug}.json`);
if (fs.existsSync(target)) {
  console.error(`${target} already exists.`);
  process.exit(1);
}
fs.copyFileSync(path.join("data", "businesses", `${templates[family]}.json`), target);
console.log(`\nCreated ${target} from the "${family}" starter.\nEdit it, then run:  npm run dev -- ${slug}\n`);
