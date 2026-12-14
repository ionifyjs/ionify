// Generates a React + TypeScript + Tailwind 4 app of a chosen size.
// Usage: node scripts/generate.mjs [features=30] [componentsPerFeature=50]
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FEATURES = Number(process.argv[2] ?? 30);
const PER = Number(process.argv[3] ?? 50);
const root = new URL("..", import.meta.url).pathname;
const src = join(root, "src");
const colors = ["slate", "red", "amber", "emerald", "sky", "violet", "pink", "teal"];
const pick = (i, list) => list[i % list.length];

rmSync(join(src, "features"), { recursive: true, force: true });
const w = (p, s) => { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, s); };

const features = [];
for (let f = 0; f < FEATURES; f++) {
  const fname = `feature${String(f).padStart(2, "0")}`;
  features.push(fname);
  const dir = join(src, "features", fname);
  for (let i = 0; i < PER; i++) {
    const deps = [i - 1, i - 7].filter((d) => d >= 0 && d % 5 === 0);
    const color = pick(f + i, colors);
    w(join(dir, `C${i}.tsx`), `import { useState } from "react";
import { Card } from "../../shared/Card";
import { cn } from "../../shared/cn";
import { formatDay } from "../../shared/format";
${deps.map((d) => `import { C${d} } from "./C${d}";`).join("\n")}

export function C${i}() {
  const [count, setCount] = useState(${i});
  return (
    <Card title="${fname} item ${i}" tone="border border-${color}-200">
      <p className={cn("text-xs text-${color}-700", count % 2 === 0 && "font-medium")}>
        Updated {formatDay(new Date(2026, ${f % 12}, ${(i % 28) + 1}))}
      </p>
      <button className="mt-2 rounded bg-${color}-600 px-2 py-1 text-xs text-white" onClick={() => setCount(count + 1)}>
        Clicked {count}
      </button>
${deps.map((d) => `      <C${d} />`).join("\n")}
    </Card>
  );
}
`);
  }
  const roots = Array.from({ length: PER }, (_, i) => i).filter((i) => i % 5 !== 0);
  w(join(dir, "Page.tsx"), `${roots.map((i) => `import { C${i} } from "./C${i}";`).join("\n")}

export default function Page() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
${roots.map((i) => `      <C${i} />`).join("\n")}
    </div>
  );
}
`);
}

w(join(src, "routes.tsx"), `import { lazy } from "react";
export const routes = [
${features.map((f) => `  { path: "${f}", Component: lazy(() => import("./features/${f}/Page")) },`).join("\n")}
];
`);
console.log(`generated ${FEATURES} features x ${PER} components = ${FEATURES * PER} components`);
