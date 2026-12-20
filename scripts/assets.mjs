import { cpSync } from "node:fs";
cpSync("node_modules/pdfjs-dist/wasm", "public/pdf-wasm", { recursive: true });
