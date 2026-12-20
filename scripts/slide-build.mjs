// Copy only reviewed page images. Source PDFs and the question bank stay out of the site.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
import { build } from "vite";

const path = "materials/ktct-v2/";
const src = ["slide-seed/", "private/" + path].find((dir) =>
  existsSync(dir + "slides.json"),
);
const deployed = "https://vku-gen-eds.vercel.app/" + path;
const output = "dist/" + path;
const config = readFileSync("src/materials.ts", "utf8");
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
async function read(file, expected) {
  let bytes;
  if (src) bytes = readFileSync(src + file);
  else {
    // A Git deployment keeps the currently published slide set. A missing or
    // altered page must fail the build rather than replace the live copy.
    for (let i = 0; i < 3; i++) {
      try {
        const res = await fetch(deployed + file, {
          redirect: "error",
          signal: AbortSignal.timeout(20000),
        });
        if (!res.ok) throw Error("Slide " + file + " HTTP " + res.status);
        bytes = Buffer.from(await res.arrayBuffer());
        break;
      } catch (err) {
        if (i === 2) throw err;
        await pause((i + 1) * 750);
      }
    }
  }
  if (digest(bytes) !== expected)
    throw Error("Slide verification failed: " + file);
  return bytes;
}
const manifestHash = config.match(
  /const manifestHash\s*=\s*"([a-f0-9]{64})"/,
)?.[1];
const manifest = await read("slides.json", manifestHash);
const pages = Object.entries(JSON.parse(manifest));
if (
  pages.length !== 260 ||
  !pages.every(([name]) => /^[2-6]\/\d+\.webp$/.test(name))
)
  throw Error("Invalid slide list");
process.env.VITE_MATERIALS = "slides";
await build();
mkdirSync(output, { recursive: true });
writeFileSync(output + "slides.json", manifest);
let next = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (next < pages.length) {
      const [file, expected] = pages[next++];
      const bytes = await read(file, expected);
      mkdirSync(output + file[0], { recursive: true });
      writeFileSync(output + file, bytes);
    }
  }),
);
console.log("Published build includes " + pages.length + " verified slides.");
