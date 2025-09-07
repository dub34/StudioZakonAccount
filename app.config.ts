import { defineConfig } from "@solidjs/start/config";

export default defineConfig({
  start: {
    server: {
      preset: "node-server",
      experimental: {
        asyncContext: true
      }
    }
  },
  server: {
    host: "0.0.0.0",
    port: 5000
  }
});