import type { ReactNode } from "react";
import { Action, Quick } from "./ui";
import { Photo } from "./photo";
import {
  photo,
  slugify,
  withoutPhotos,
  words,
  type Rich as Node,
} from "@/lib/rich";

const fees = /^\[fees:\s*(.+)\]$/i;
/** A paragraph that holds only links gets the site's link style. */
const onlyLinks = (nodes: Node[]) =>
  nodes.some((n) => typeof n !== "string" && n.tag === "a") &&
  nodes.every((n) => (typeof n === "string" ? !n.trim() : n.tag === "a"));

/** Shows formatted CMS text with this site's own styles. */
export function Rich({ nodes }: { nodes: Node[] }): ReactNode {
  return nodes.map((n, i) => <Piece key={i} node={n} />);
}
function Piece({ node: n }: { node: Node }): ReactNode {
  if (typeof n === "string") return n;
  const inside = <Rich nodes={n.kids} />;
  switch (n.tag) {
    case "p": {
      const picture = photo(n.kids);
      if (picture) {
        const rest = withoutPhotos(n.kids);
        return (
          <>
            <Photo {...picture} />
            {words(rest) && (
              <p>
                <Rich nodes={rest} />
              </p>
            )}
          </>
        );
      }
      const table = words(n.kids).match(fees);
      if (table) return <Quick names={table[1].split(/\s*,\s*/)} />;
      if (onlyLinks(n.kids)) return <div className="actions">{inside}</div>;
      return <p>{inside}</p>;
    }
    case "a": {
      const href = n.href!.startsWith("tel:")
        ? n.href!.replace(/\s|%20/g, "")
        : n.href!;
      return <Action href={href}>{inside}</Action>;
    }
    case "img":
      return <Photo src={n.src!} alt={n.alt || ""} />;
    case "h1":
    case "h2":
      return <h2>{inside}</h2>;
    case "h3":
      return <h3 id={slugify(words(n.kids))}>{inside}</h3>;
    case "ul":
      return <ul className="checks">{inside}</ul>;
    case "ol":
      return <ol className="steps">{inside}</ol>;
    case "blockquote":
      return <div className="notice">{inside}</div>;
    case "table":
      return (
        <div className="rich-table">
          <table>{inside}</table>
        </div>
      );
    case "br":
      return <br />;
    default: {
      const Tag = n.tag as "strong";
      return <Tag>{inside}</Tag>;
    }
  }
}
/** Sections someone added in the CMS that the page design has no place for. */
export function More({
  sections,
}: {
  sections: { id: string; title: string; body: Node[] }[];
}) {
  return sections.map((s) => (
    <section key={s.id} className="wrap section two-col">
      <h2>{s.title}</h2>
      <div className="article">
        <Rich nodes={s.body} />
      </div>
    </section>
  ));
}
