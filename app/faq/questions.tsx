"use client";
import { useEffect, useState } from "react";
import { Search, Plus } from "lucide-react";
import { Action } from "@/components/ui";
import { Rich } from "@/components/rich";
import { words, type Item } from "@/lib/rich";
type Group = { category: string; rows: (Item & { id: string })[] };
export default function Questions({ groups }: { groups: Group[] }) {
  const [q, search] = useState(""),
    [cat, filter] = useState("All topics");
  const shown = groups
    .map((g) => ({
      ...g,
      rows: g.rows.filter(
        (row) =>
          (cat === "All topics" || cat === g.category) &&
          (g.category + " " + row.title + " " + words(row.body))
            .toLowerCase()
            .includes(q.trim().toLowerCase()),
      ),
    }))
    .filter((g) => g.rows.length);
  useEffect(() => {
    function reveal() {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  function reset() {
    search("");
    filter("All topics");
  }
  const matches = shown.reduce((n, g) => n + g.rows.length, 0);
  return (
    <section className="wrap faqs">
      <div className="faq-search">
        <label className="searchbox">
          <Search size={20} />
          <input
            type="search"
            aria-label="Search questions"
            placeholder="Search questions"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter questions by topic"
          value={cat}
          onChange={(e) => filter(e.target.value)}
        >
          {["All topics", ...groups.map((g) => g.category)].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {(q || cat !== "All topics") && (
          <button className="link" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {matches} {matches === 1 ? "question" : "questions"}
      </p>
      {shown.map((g) => (
        <section key={g.category} className="two-col">
          <h2>{g.category}</h2>
          <div className="questions">
            {g.rows.map(({ id, title, body }) => (
              <details
                key={id}
                id={id}
                onToggle={(e) => {
                  if (e.currentTarget.open)
                    history.replaceState(null, "", "#" + id);
                  else if (location.hash === "#" + id)
                    history.replaceState(null, "", location.pathname);
                }}
              >
                <summary>
                  {title}
                  <Plus size={20} />
                </summary>
                <Rich nodes={body} />
              </details>
            ))}
          </div>
        </section>
      ))}
      {!shown.length && (
        <div className="empty">
          <h2>No questions found</h2>
          <p>Try a shorter search or choose another topic.</p>
          <Action href="/contact#counselling" className="btn">
            Ask a counsellor
          </Action>
        </div>
      )}
    </section>
  );
}
