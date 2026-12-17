import { defineConfig } from "vite";

export default defineConfig({
  // FishIQ may be hosted at the domain root or beneath a path such as /F-IQ/.
  // Relative asset URLs keep the production build portable between both.
  base: "./"
});
