import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig({
  // Note: Using default config so no R2/KV setup is required for initial Workers deployment.
  // For ISR caching at scale, you can enable R2 and switch to r2IncrementalCache later.
});

export default {
  ...config,
  buildCommand: "npm run build",
};
