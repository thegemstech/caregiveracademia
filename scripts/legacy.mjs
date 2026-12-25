import {
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, relative, sep } from "node:path";
const urls = JSON.parse(readFileSync("lib/redirects.json", "utf8"));
const rules = [];
for (const [old, path] of Object.entries(urls)) {
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Caregiver Academia Butwal</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=' +
    path +
    '"><script>location.replace(' +
    JSON.stringify(path) +
    '+location.search+location.hash)</script></head><body><a href="' +
    path +
    '">Continue to the new page</a></body></html>';
  writeFileSync("out" + old, html);
  rules.push(old + " " + path + " 301");
}
writeFileSync("out/_redirects", rules.join("\n") + "\n");

// On Windows, Next.js exports its preload files as nested folders
// (__next.fees/__PAGE__.txt). The browser asks for __next.fees.__PAGE__.txt.
const folders = readdirSync("out", { recursive: true, withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name.startsWith("__next."))
  .map((e) => join(e.parentPath, e.name));
for (const folder of folders) {
  const files = readdirSync(folder, { recursive: true, withFileTypes: true });
  for (const file of files.filter((e) => e.isFile())) {
    const path = join(file.parentPath, file.name);
    const name = relative(folder, path).split(sep).join(".");
    renameSync(path, folder + "." + name);
  }
  rmSync(folder, { recursive: true });
}
