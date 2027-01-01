// Times production builds of Vite and Ionify on the same app and checks the output.
// Usage: node scripts/bench.mjs [runs=3] [tools=vite,ionify]
import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const RUNS = Number(process.argv[2] ?? 3);
const TOOLS = (process.argv[3] ?? "vite,ionify").split(",");
const cmd = {
  vite: "npx vite build --outDir dist-vite --emptyOutDir",
  ionify: "npx ionify build --out-dir dist-ionify",
};
const out = { vite: "dist-vite", ionify: "dist-ionify" };
const textFile = join(root, "src/features/feature05/C12.tsx");
const twFile = join(root, "src/features/feature07/C3.tsx");
const original = { text: readFileSync(textFile, "utf8"), tw: readFileSync(twFile, "utf8") };

function build(tool, label) {
  const t = performance.now();
  try {
    execSync(cmd[tool], { cwd: root, stdio: "pipe", env: { ...process.env, NO_COLOR: "1" } });
  } catch (e) {
    writeFileSync(join(root, `results/${tool}-${label}.log`), `${e.stdout}\n${e.stderr}`);
    throw new Error(`${tool} ${label} failed; see results/${tool}-${label}.log`);
  }
  return Math.round(performance.now() - t);
}
function files(dir) {
  return readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => statSync(f).isFile());
}
function contains(tool, ext, needle) {
  return files(join(root, out[tool])).some((f) => f.endsWith(ext) && readFileSync(f, "utf8").includes(needle));
}
function summary(tool) {
  const all = files(join(root, out[tool]));
  const size = (ext) => all.filter((f) => f.endsWith(ext)).reduce((s, f) => s + statSync(f).size, 0);
  return { js: all.filter((f) => f.endsWith(".js")).length, jsKB: Math.round(size(".js") / 1024), cssKB: Math.round(size(".css") / 1024) };
}

const rows = [];
try {
  for (const tool of TOOLS) {
    for (let r = 1; r <= RUNS; r++) {
      writeFileSync(textFile, original.text);
      writeFileSync(twFile, original.tw);
      for (const p of [out[tool], ".ionify", "node_modules/.vite"]) rmSync(join(root, p), { recursive: true, force: true });

      const cold = build(tool, `cold${r}`);
      const noop = build(tool, `noop${r}`);

      const marker = `edited-${tool}-${r}`;
      writeFileSync(textFile, original.text.replace("item 12", `item 12 ${marker}`));
      const edit = build(tool, `edit${r}`);
      const editOk = contains(tool, ".js", marker);

      const hex = `#${tool === "vite" ? "1" : "2"}${r}a0b${r}`;
      writeFileSync(twFile, original.tw.replace('className="mt-2 rounded', `className="mt-2 bg-[${hex}] rounded`));
      const tw = build(tool, `tw${r}`);
      const twOk = contains(tool, ".css", hex.toLowerCase()) || contains(tool, ".css", hex);

      rows.push({ tool, run: r, cold, noop, edit, editOk, tw, twOk, ...summary(tool) });
      console.log(JSON.stringify(rows.at(-1)));
    }
  }
} finally {
  writeFileSync(textFile, original.text);
  writeFileSync(twFile, original.tw);
}
writeFileSync(join(root, "results/bench.json"), JSON.stringify(rows, null, 2));
