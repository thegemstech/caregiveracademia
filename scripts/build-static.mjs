// Builds the site as plain files in out/, with the old .html addresses.
import { rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const { status } = spawnSync(process.execPath, [next, "build", "--webpack"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "true" },
});
if (status) process.exit(status);
await import("./legacy.mjs");
// The placeholder address used while no guide is published.
rmSync("out/guides/none", { recursive: true, force: true });
