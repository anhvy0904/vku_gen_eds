import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, createReadStream } from "node:fs";
import { resolve } from "node:path";
const materials =
  "^/materials/ktct-v2/(?:questions\\.json|[2-6]/[1-9][0-9]?\\.webp)(?:\\?.*)?$";
export default defineConfig({
  plugins: [
    react(),
    {
      name: "study-materials",
      configureServer(server) {
        const allow = new RegExp(materials);
        server.middlewares.use((req, res, next) => {
          const url = req.url || "";
          if (!allow.test(url)) return next();
          const path = resolve("private" + url.split("?")[0]);
          if (!existsSync(path)) return next();
          res.setHeader(
            "Content-Type",
            path.endsWith(".json") ? "application/json" : "image/webp",
          );
          createReadStream(path).on("error", next).pipe(res);
        });
      },
    },
  ],
  preview: { proxy: {} },
  server: {
    proxy: {
      [materials]: {
        target: "https://vku-gen-eds.vercel.app",
        changeOrigin: true,
      },
    },
    fs: {
      deny: [
        "**/private/**",
        "**/.git/**",
        "**/.env*",
        "**/*.{pdf,docx,pem,crt}",
      ],
    },
  },
});
