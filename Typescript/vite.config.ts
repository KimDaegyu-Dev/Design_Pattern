// vite.config.ts
import { defineConfig } from "vite";
import { ViteUserConfig } from "vitest/config";

export default defineConfig({
  plugins: [],
  test: {
    globals: true, // Jest 스타일 expect 사용
  },
});
