/**
 * npm test                          checks the files in out/
 * npm test -- http://localhost:3000 checks a running site
 */
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
const base = process.argv[2]?.replace(/\/$/, "");
const redirects = JSON.parse(readFileSync("lib/redirects.json", "utf8"));
const seen = new Map();
/** The page at this address, or undefined when there is none. */
async function read(path) {
  if (!seen.has(path))
    seen.set(
      path,
      base
        ? fetch(base + path).then((r) => (r.ok ? r.text() : undefined))
        : (() => {
            const file =
              "out" + path + (path.endsWith("/") ? "index.html" : "");
            return existsSync(file) ? readFileSync(file, "utf8") : undefined;
          })(),
    );
  return seen.get(path);
}
const sitemap = await read("/sitemap.xml");
assert.ok(sitemap, "sitemap");
const paths = [
  ...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g),
].map(([, path]) => path || "/");
const fixed = ["/", "/courses/", "/fees/", "/admissions/", "/contact/"];
for (const path of fixed) assert.ok(paths.includes(path), path + " in sitemap");
assert.ok(
  paths.some((p) => /^\/courses\/[^/]+\/$/.test(p)),
  "course pages",
);

const titles = new Set();
const canon = new Set();
await Promise.all(
  paths.map(async (path) => {
    const html = await read(path);
    assert.ok(html, path + " opens");
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path + " h1");
    const title = html.match(/<title>(.+?)<\/title>/)?.[1];
    const url = html.match(/<link rel="canonical" href="(.+?)"/)?.[1];
    assert.ok(title && !titles.has(title), path + " title");
    assert.ok(url && !canon.has(url), path + " canonical");
    assert.ok(html.includes('property="og:image"'), path + " social image");
    titles.add(title);
    canon.add(url);
    const visible = html.replace(/<script.*?<\/script>/gs, "");
    assert.ok(!/\{\w+\}|%7B\w+%7D/.test(visible), path + " unfilled {detail}");
    for (const [, ref] of visible.matchAll(/<a [^>]*?href="([^"#?]+)[^"]*"/g))
      if (/^\/(?!_next)/.test(ref))
        assert.ok(await read(ref), path + " links to " + ref);
    for (const [, src] of visible.matchAll(/<img [^>]*?src="(\/[^"]+)"/g))
      assert.ok(existsSync("public" + src), path + " missing " + src);
    console.log("OK", path);
  }),
);
assert.equal(Object.keys(redirects).length, 13);
for (const [path, target] of Object.entries(redirects)) {
  if (base) {
    const r = await fetch(base + path, { redirect: "manual" });
    assert.ok([301, 308].includes(r.status), path + " redirect");
    assert.ok(r.headers.get("location")?.endsWith(target), path + " target");
  } else assert.ok((await read(path))?.includes(target), path);
  assert.ok((await read(target))?.includes("<h1"), target);
}
const home = await read("/");
assert.ok(home.includes('id="faq"') && home.includes('id="courses"'));
assert.ok(home.includes('id="match"'));
assert.ok((await read("/contact/")).includes('href="tel:+'));
assert.ok((await read("/admissions/")).includes("student-info?branch=Butwal"));
const fees = await read("/fees/");
assert.ok(/NPR \d/.test(fees) && fees.includes("https://wa.me/"));
assert.ok(fees.includes("Plan your time and savings"));
if (base) {
  const missing = await fetch(base + "/no-such-page/");
  assert.equal(missing.status, 404);
  assert.ok((await missing.text()).includes("find that"));
} else {
  assert.ok((await read("/404.html")).includes("find that"));
  assert.ok(existsSync("out/fees/__next.fees.__PAGE__.txt"), "preload files");
}
console.log(
  "Checked " +
    titles.size +
    " pages: titles, canonical links, internal links, photos, old addresses, fees, contact links and the 404 page.",
);
