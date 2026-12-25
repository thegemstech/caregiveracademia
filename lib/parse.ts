import { NodeType, parse as read, type HTMLElement } from "node-html-parser";
import type { Rich } from "./rich";

const keep = new Set(
  "h1 h2 h3 h4 p strong em u s a ul ol li br img blockquote table tbody tr td th".split(
    " ",
  ),
);
const rename: Record<string, string> = {
  b: "strong",
  i: "em",
  h5: "h4",
  h6: "h4",
};
const drop = new Set(
  "script style iframe object embed svg form noscript".split(" "),
);
const safe = (url = "") =>
  /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(url.trim())
    ? url.trim()
    : undefined;

/** Turn editor HTML into the few tags this site has styles for. */
export function parse(html: string): Rich[] {
  function walk(nodes: HTMLElement["childNodes"]): Rich[] {
    return nodes.flatMap((node): Rich[] => {
      if (node.nodeType === NodeType.TEXT_NODE) {
        const text = node.text.replace(/[\s\u00a0]+/g, " ");
        return text ? [text] : [];
      }
      if (node.nodeType !== NodeType.ELEMENT_NODE) return [];
      const el = node as HTMLElement;
      const name = el.rawTagName?.toLowerCase() || "";
      if (drop.has(name)) return [];
      const tag = rename[name] || name;
      const kids = walk(el.childNodes);
      if (!keep.has(tag)) return kids;
      if (tag === "br") return [{ tag, kids: [] }];
      if (tag === "img") {
        const src = safe(el.getAttribute("src"));
        return src
          ? [{ tag, src, alt: el.getAttribute("alt") || "", kids: [] }]
          : [];
      }
      if (tag === "a") {
        const href = safe(el.getAttribute("href"));
        return href ? [{ tag, href, kids }] : kids;
      }
      // The editor marks bullet lists this way and saves them all as <ol>.
      if (tag === "ol" && el.querySelector('li[data-list="bullet"]'))
        return [{ tag: "ul", kids }];
      const empty = !kids.some((k) => typeof k !== "string" || k.trim());
      return empty && !["td", "th"].includes(tag) ? [] : [{ tag, kids }];
    });
  }
  return walk(read(html).childNodes).filter(
    (n) => typeof n !== "string" || n.trim(),
  );
}
