/** Formatted text from the CMS, as plain data that can go to the browser. */
export type Rich =
  | string
  | { tag: string; href?: string; src?: string; alt?: string; kids: Rich[] };
export type Item = { title: string; body: Rich[] };
export type Section = { title: string; id: string; body: Rich[] };
export type Photo = { src: string; alt: string };

const inline = new Set(["strong", "em", "u", "s", "a"]);
const join = (nodes: Rich[]): string =>
  nodes
    .map((n) =>
      typeof n === "string"
        ? n
        : inline.has(n.tag)
          ? join(n.kids)
          : " " + join(n.kids) + " ",
    )
    .join("");
export const words = (nodes: Rich[]) => join(nodes).replace(/\s+/g, " ").trim();
const is = (n: Rich, tag: string) => typeof n !== "string" && n.tag === tag;
const kids = (n: Rich) => (typeof n === "string" ? [] : n.kids);

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/^\d+\. /, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
/** Compare headings without worrying about capitals or apostrophes. */
export const same = (a: string, b: string) =>
  slugify(a.replace(/[’']/g, "")) === slugify(b.replace(/[’']/g, ""));

/** Everything before the first heading of this level, then one part per heading. */
function split(nodes: Rich[], tag: string) {
  const lead: Rich[] = [];
  const parts: Item[] = [];
  for (const n of nodes) {
    if (is(n, tag)) {
      if (words([n])) parts.push({ title: words([n]), body: [] });
    } else (parts.at(-1)?.body || lead).push(n);
  }
  return { lead, parts };
}
export function sections(nodes: Rich[]) {
  const { lead, parts } = split(nodes, "h2");
  const used = new Map<string, number>();
  return {
    lead,
    sections: parts.map((p): Section => {
      const id = slugify(p.title) || "section";
      const n = (used.get(id) || 0) + 1;
      used.set(id, n);
      return { ...p, id: n > 1 ? id + "-" + n : id };
    }),
  };
}
export const items = (nodes: Rich[]) => split(nodes, "h3").parts;
export const lead = (nodes: Rich[]) => split(nodes, "h3").lead;

function find(nodes: Rich[], tag: string): Rich[] {
  return nodes.flatMap((n) => (is(n, tag) ? [n] : find(kids(n), tag)));
}
export function photo(nodes: Rich[]): Photo | undefined {
  const n = find(nodes, "img")[0];
  return n && typeof n !== "string" && n.src
    ? { src: n.src, alt: n.alt || "" }
    : undefined;
}
export const withoutPhotos = (nodes: Rich[]): Rich[] =>
  nodes.filter((n) => !find([n], "img").length);
export const list = (nodes: Rich[]) => find(nodes, "li").map(kids);
export const table = (nodes: Rich[]) =>
  find(nodes, "tr").map((row) =>
    [...find(kids(row), "td"), ...find(kids(row), "th")].map((c) => words([c])),
  );
/** "Name: value" lines, as used in Course details. */
export function facts(nodes: Rich[]) {
  const found: Record<string, string> = {};
  for (const line of list(nodes)) {
    const [, name, value] = words(line).match(/^([^:]+?)\s*:\s*(.+)$/) || [];
    if (name) found[slugify(name)] = value;
  }
  return found;
}
