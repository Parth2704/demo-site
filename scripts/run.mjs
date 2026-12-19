// Usage: npm run dev -- <slug>      npm run build -- <slug>
// Builds a single business from data/businesses/<slug>.json and copies the result to dist/<slug>/
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [mode = "dev", slugArg] = process.argv.slice(2);
const slug = slugArg || process.env.BUSINESS || "sample-salon";
const dir = path.join("data", "businesses");
const file = path.join(dir, `${slug}.json`);

if (!fs.existsSync(file)) {
  const available = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.replace(".json", ""));
  console.error(`\nNo business file: ${file}\nAvailable: ${available.join(", ")}\n`);
  process.exit(1);
}

const env = { ...process.env, BUSINESS: slug };
console.log(`\n> ${mode} "${slug}"\n`);

if (mode === "build") {
  fs.rmSync(".next", { recursive: true, force: true });
  fs.rmSync("out", { recursive: true, force: true });
}

const r = spawnSync("npx", ["next", mode === "build" ? "build" : "dev"], { stdio: "inherit", env, shell: true });
if (r.status !== 0) process.exit(r.status ?? 1);

if (mode === "build") {
  const dist = path.join("dist", slug);
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync("dist", { recursive: true });
  fs.cpSync("out", dist, { recursive: true });

  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  if (data.demo?.enabled !== false) {
    // Extra safety for Netlify: tell crawlers not to index a demo.
    fs.writeFileSync(path.join(dist, "_headers"), "/*\n  X-Robots-Tag: noindex, nofollow\n");
  }
  console.log(`\nDone. Upload the folder: ${dist}\n(Netlify: drag and drop it at app.netlify.com/drop)\n`);
}
