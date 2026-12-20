import { build } from "vite";
import { cpSync, readFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
const mode = process.argv[2];
if (!["all", "questions"].includes(mode))
  throw new Error("Choose all or questions.");
process.env.VITE_MATERIALS = mode;
const outDir = "private/preview-" + mode;
const src = "private/materials/ktct-v2/";
const dest = outDir + "/materials/ktct-v2/";
const config = readFileSync("src/materials.ts", "utf8");
const hash = (path) =>
  createHash("sha256")
    .update(readFileSync(src + path))
    .digest("hex");
if (!config.includes(hash("questions.json")))
  throw new Error("Unverified questions");
if (mode === "all") {
  if (!config.includes(hash("slides.json")))
    throw new Error("Unverified manifest");
  const pages = JSON.parse(readFileSync(src + "slides.json"));
  if (
    Object.keys(pages).length !== 260 ||
    Object.entries(pages).some(([path, digest]) => hash(path) !== digest)
  )
    throw new Error("Unverified slides");
}
await build({ build: { outDir, emptyOutDir: false } });
mkdirSync(dest, { recursive: true });
cpSync(src + "questions.json", dest + "questions.json");
if (mode === "all") {
  cpSync(src + "slides.json", dest + "slides.json");
  for (const path of Object.keys(JSON.parse(readFileSync(src + "slides.json"))))
    cpSync(src + path, dest + path);
}
