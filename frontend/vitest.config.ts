import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    passWithNoTests: true,
    environment: "happy-dom",
    setupFiles: ["./vitest.setup.ts"],
  },
});
