import { defineConfig } from "vite";

export default defineConfig({
  // jalur relatif: game ini juga dipasang di sub-folder (play.covatom.com/negeri-wkwk/)
  base: "./",
  // Engine & data papan dibagi dengan server (supabase/functions/_shared).
  server: { fs: { allow: [".."] } },
  build: { outDir: "dist", chunkSizeWarningLimit: 1500 },
});
