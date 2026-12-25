"use client";
import { useCallback, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { X, Search, RotateCcw, Columns2 } from "lucide-react";
import {
  abroad,
  detail,
  general,
  price,
  time,
  type Course,
} from "@/lib/courses";
import { useSite } from "./site";
import { Action, CourseCard } from "./ui";
const initial = { type: "All", sort: "default", q: "", ids: [] as string[] };
const groups = ["All", general, abroad];
const key = "butwal-directory-v1";
function ComparisonLink({ receive }: { receive: (s: string) => void }) {
  const query = useSearchParams().get("compare");
  useEffect(() => {
    if (query) receive(query);
  }, [query, receive]);
  return null;
}
export default function Directory() {
  const { courses, bySlug } = useSite();
  const valid = useCallback(
    (ids: string[]) => [...new Set(ids)].filter((s) => !!bySlug(s)).slice(0, 3),
    [bySlug],
  );
  const [state, set] = useState(initial);
  const [ready, initialise] = useState(false);
  const [preset, receive] = useState("");
  const [pair, swap] = useState([0, 1]);
  const dialog = useRef<HTMLDialogElement>(null);
  const { type, sort, q, ids } = state;
  const hasMax = ids.length === 3;
  const selection = ids.map(bySlug).filter((c) => !!c);
  useEffect(() => {
    let saved = initial;
    try {
      const raw = JSON.parse(sessionStorage.getItem(key) || "null");
      if (
        raw &&
        groups.includes(raw.type) &&
        Array.isArray(raw.ids) &&
        typeof raw.q === "string"
      )
        saved = { ...initial, ...raw, ids: valid(raw.ids) };
    } catch {}
    const frame = requestAnimationFrame(() => {
      set(saved);
      initialise(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [valid]);
  useEffect(() => {
    if (ready)
      try {
        sessionStorage.setItem(key, JSON.stringify(state));
      } catch {}
  }, [state, ready]);
  useEffect(() => {
    if (!preset || !ready) return;
    const frame = requestAnimationFrame(() => {
      const ids = valid(preset.split(","));
      if (ids.length) {
        set((prev) => ({ ...prev, ids }));
        swap([0, 1]);
        if (ids.length > 1 && !dialog.current?.open)
          dialog.current?.showModal();
      }
      receive("");
    });
    return () => cancelAnimationFrame(frame);
  }, [preset, ready, valid]);
  function update(patch: Partial<typeof initial>) {
    set((prev) => ({ ...prev, ...patch }));
  }
  function toggle(slug: string) {
    update({
      ids: ids.includes(slug)
        ? ids.filter((id) => id !== slug)
        : valid([...ids, slug]),
    });
    swap([0, 1]);
  }
  function clear() {
    update({ ids: [] });
    swap([0, 1]);
  }
  function dismiss() {
    if (new URLSearchParams(location.search).has("compare"))
      history.replaceState(null, "", location.pathname);
  }
  function open() {
    history.replaceState(
      null,
      "",
      location.pathname + "?compare=" + ids.join(","),
    );
    dialog.current?.showModal();
  }
  const results = courses
    .filter(
      (c) =>
        (type === "All" || c.group === type) &&
        (c.title + " " + c.focus + " " + c.short)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "default"
        ? 0
        : sort === "fee"
          ? (a.fee[0] || Infinity) - (b.fee[0] || Infinity)
          : (a.hours || Infinity) - (b.hours || Infinity),
    );
  function pick(i: number, n: number) {
    const next = [...pair];
    if (pair.includes(n)) next[1 - i] = pair[i];
    next[i] = n;
    swap(next);
  }
  return (
    <div className="wrap directory">
      <Suspense>
        <ComparisonLink receive={receive} />
      </Suspense>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Training focus">
          {groups.map((g) => (
            <button
              key={g}
              aria-pressed={type === g}
              onClick={() => update({ type: g })}
            >
              {g}
            </button>
          ))}
        </div>
        <label className="searchbox">
          <Search size={19} />
          <input
            type="search"
            aria-label="Search courses"
            placeholder="Search courses"
            value={q}
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <select
          value={sort}
          aria-label="Sort courses"
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="default">Sort by</option>
          <option value="fee">Lowest fee first</option>
          <option value="duration">Shortest first</option>
        </select>
      </div>
      <div className="flex justify-between items-center mb-5 mt-2 fine">
        <span aria-live="polite">
          {results.length} {results.length === 1 ? "course" : "courses"} ·{" "}
          {ids.length} selected
        </span>
        <button className="link" onClick={() => set({ ...initial, ids })}>
          <RotateCcw size={16} />
          Reset filters
        </button>
      </div>
      {results.length ? (
        <div className="cards">
          {results.map((c, i) => (
            <CourseCard
              key={c.slug}
              first={i === 0}
              course={c}
              choice={
                <label className="choice">
                  <input
                    type="checkbox"
                    checked={ids.includes(c.slug)}
                    disabled={hasMax && !ids.includes(c.slug)}
                    onChange={() => toggle(c.slug)}
                    aria-label={"Compare " + c.title}
                  />
                  Compare
                </label>
              }
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No matching courses</h2>
          <p>Try a different name or remove a filter.</p>
          <button className="btn" onClick={() => set({ ...initial, ids })}>
            Show all courses
          </button>
        </div>
      )}
      <div className="fine mt-5">
        Fee ranges sort by the lower amount.{" "}
        <Action href="/contact?topic=Fees#counselling">
          Confirm current fee
        </Action>
      </div>
      {ids.length > 0 && (
        <div className="compare-tray">
          <div className="wrap">
            <div className="selection">
              <strong aria-live="polite">{ids.length} of 3 selected</strong>
              <p>
                {hasMax
                  ? "Remove one to select another."
                  : ids.length === 1
                    ? "Select at least one more course."
                    : "You can add one more course."}
              </p>
            </div>
            <div className="remove-list" aria-label="Remove selected courses">
              {selection.map((c) => (
                <button
                  key={c.slug}
                  aria-label={"Remove " + c.short}
                  onClick={() => toggle(c.slug)}
                >
                  {c.short} <X size={16} />
                </button>
              ))}
            </div>
            <button className="link" onClick={clear}>
              Clear all
            </button>
            <button className="btn" disabled={ids.length < 2} onClick={open}>
              <Columns2 size={18} />
              Compare {ids.length} {ids.length === 1 ? "course" : "courses"}
            </button>
          </div>
        </div>
      )}
      <dialog
        aria-labelledby="compare-title"
        className="compare-dialog"
        ref={dialog}
        onClose={dismiss}
      >
        <div className="dialog-title">
          <h2 id="compare-title">Compare courses</h2>
          <button
            aria-label="Close comparison"
            className="iconbtn"
            onClick={() => dialog.current?.close()}
          >
            <X size={19} />
          </button>
        </div>
        {selection.length >= 2 && (
          <>
            {hasMax && (
              <div className="swap">
                {pair.map((n, i) => (
                  <label key={i}>
                    Course {i + 1}
                    <select
                      value={n}
                      onChange={(e) => pick(i, Number(e.target.value))}
                    >
                      {selection.map((c, j) => (
                        <option value={j} key={c.slug}>
                          {c.short}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            )}
            <CompareTable items={selection} mobile={false} />
            <CompareTable items={pair.map((i) => selection[i])} mobile />
            <div className="actions">
              <Action href="/contact?topic=Fees#counselling">
                Confirm current fee
              </Action>
              <button className="link" onClick={() => dialog.current?.close()}>
                Change selection
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
function CompareTable({ items, mobile }: { items: Course[]; mobile: boolean }) {
  const { year, ask } = useSite();
  const rows: [string, (c: Course) => React.ReactNode][] = [
    ["Focus", (c) => c.focus],
    ["Training", time],
    [year + " fee", (c) => <strong>{price(c)}</strong>],
    ["Language", (c) => c.language || "Ask admissions"],
    [
      "Next steps",
      (c) => (
        <>
          <Action href={detail(c)} label={"View " + c.title}>
            View course
          </Action>
          <br />
          <Action href={ask(c)} label={"Ask about " + c.title}>
            Enquire
          </Action>
        </>
      ),
    ],
  ];
  return (
    <table className={"compare-grid " + (mobile ? "small-view" : "wide-view")}>
      <thead>
        <tr>
          <th scope="col">Programme</th>
          {items.map((c) => (
            <th scope="col" key={c.slug}>
              {c.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([title, render]) => (
          <tr key={title}>
            <th scope="row">{title}</th>
            {items.map((c) => (
              <td key={c.slug}>{render(c)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
