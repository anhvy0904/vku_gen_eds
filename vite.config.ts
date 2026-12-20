import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  server: {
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
