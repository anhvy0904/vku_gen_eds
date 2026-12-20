// Publish only the checked questions and slide images, never the source documents.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
import { build } from "vite";

const path = "materials/ktct-v2/";
const sources = ["study-seed/", "private/" + path];
const deployed = "https://vku-gen-eds.vercel.app/" + path;
const output = "dist/" + path;
const config = readFileSync("src/materials.ts", "utf8");
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
async function read(file, expected) {
  let bytes;
  const src = sources.find((dir) => existsSync(dir + file));
  if (src) bytes = readFileSync(src + file);
  else {
    // Git deployments reuse verified materials from the current production site.
    for (let i = 0; i < 3; i++) {
      try {
        const res = await fetch(deployed + file, {
          redirect: "error",
          signal: AbortSignal.timeout(20000),
        });
        if (!res.ok) throw Error(file + " HTTP " + res.status);
        bytes = Buffer.from(await res.arrayBuffer());
        break;
      } catch (err) {
        if (i === 2) throw err;
        await pause((i + 1) * 750);
      }
    }
  }
  if (digest(bytes) !== expected)
    throw Error("Material verification failed: " + file);
  return bytes;
}
const manifestHash = config.match(
  /const manifestHash\s*=\s*"([a-f0-9]{64})"/,
)?.[1];
const questionsHash = config.match(
  /const questionsHash\s*=\s*"([a-f0-9]{64})"/,
)?.[1];
const [manifest, questions] = await Promise.all([
  read("slides.json", manifestHash),
  read("questions.json", questionsHash),
]);
const bank = JSON.parse(questions);
if (bank.length !== 135 || new Set(bank.map((q) => q.number)).size !== 135)
  throw Error("Expected exactly 135 checked questions");
const pages = Object.entries(JSON.parse(manifest));
if (
  pages.length !== 260 ||
  !pages.every(([name]) => /^[2-6]\/\d+\.webp$/.test(name))
)
  throw Error("Invalid slide list");
process.env.VITE_MATERIALS = "all";
await build();
mkdirSync(output, { recursive: true });
writeFileSync(output + "slides.json", manifest);
writeFileSync(output + "questions.json", questions);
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
console.log("Verified", bank.length, "questions and", pages.length, "slides.");
