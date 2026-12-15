import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// base "./" keeps the build portable (Cloudflare Pages root or GitHub Pages subpath).
export default defineConfig({
  base: "./",
  plugins: [react()],
  test: { environment: "node", include: ["src/**/*.test.{ts,tsx}"] },
});
