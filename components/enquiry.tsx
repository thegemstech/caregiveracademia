"use client";
import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { MessagesSquare, Copy, Phone, Check, FileText } from "lucide-react";
import { message, price, counselling, time } from "@/lib/courses";
import { tel } from "@/lib/site";
import type { Section } from "@/lib/rich";
import { Rich } from "./rich";
import { useSite } from "./site";
import { Action, Label } from "./ui";
function SelectCourse({
  value,
  change,
  unsure,
}: {
  value: string;
  change: (v: string) => void;
  unsure: string;
}) {
  const { courses } = useSite();
  return (
    <select
      id="programme"
      value={value}
      onChange={(e) => change(e.target.value)}
    >
      <option value="">{unsure}</option>
      {courses.map((c) => (
        <option key={c.slug} value={c.slug}>
          {c.title}
        </option>
      ))}
    </select>
  );
}
const topics = [
  "Fees and schedules",
  "Fees",
  "Class schedule",
  "Campus visit",
  "Course content",
  "Instalments",
];
export function Composer() {
  const { bySlug } = useSite();
  const params = useSearchParams();
  const topic = params.get("topic") || "";
  return (
    <Draft
      key={params.toString()}
      initial={bySlug(params.get("course"))?.slug || ""}
      initialTopic={topics.includes(topic) ? topic : topics[0]}
    />
  );
}
export function Draft({
  initial,
  initialTopic,
}: {
  initial: string;
  initialTopic: string;
}) {
  const { branch, bySlug, whatsapp } = useSite();
  const [id, set] = useState(initial),
    [topic, choose] = useState(initialTopic);
  const [edit, write] = useState<string | null>(null),
    [status, report] = useState("");
  const original = message(bySlug(id), topic);
  const text = edit ?? original,
    custom = original !== text;
  const area = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      report("Copied. Paste your message into the WhatsApp chat.");
    } catch {
      area.current?.focus();
      area.current?.select();
      report(
        "Select Copy on your device, then paste your message in WhatsApp.",
      );
    }
  }
  function reset() {
    write(null);
    report("");
  }
  return (
    <form className="composer" onSubmit={(e) => e.preventDefault()}>
      <div className="fields">
        <div>
          <label htmlFor="programme">Course</label>
          <SelectCourse
            value={id}
            change={(v) => {
              set(v);
              reset();
            }}
            unsure="Help me choose"
          />
        </div>
        <div>
          <label htmlFor="topic">I’d like to ask about</label>
          <select
            id="topic"
            value={topic}
            onChange={(e) => {
              choose(e.target.value);
              reset();
            }}
          >
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <label htmlFor="draft">Your message</label>
      <textarea
        ref={area}
        id="draft"
        aria-describedby="draft-help"
        value={text}
        maxLength={1000}
        rows={5}
        onChange={(e) => {
          write(e.target.value);
          report("");
        }}
      />
      <p id="draft-help" className="fine">
        {!text.trim()
          ? "Write a message or restore the suggested text."
          : custom
            ? "Copy your edits, then paste them in the chat. Your personal wording stays out of the link."
            : "You can edit this message. Changing the course or topic resets the draft."}
      </p>
      <div className="actions">
        <button
          type="button"
          className="link"
          disabled={!text.trim()}
          onClick={copy}
        >
          {status.startsWith("Copied") ? (
            <Check size={18} />
          ) : (
            <Copy size={18} />
          )}
          Copy message
        </button>
        {custom && (
          <button type="button" className="link" onClick={reset}>
            Restore suggestion
          </button>
        )}
      </div>
      <p aria-live="polite" className="fine">
        {status}
      </p>
      <div className="actions">
        {text.trim() ? (
          <Action
            className="btn"
            href={custom ? whatsapp("").split("?")[0] : whatsapp(original)}
          >
            <MessagesSquare size={18} />
            Continue to WhatsApp
          </Action>
        ) : (
          <button className="btn" disabled>
            Continue to WhatsApp
          </button>
        )}
        <Action href={tel(branch.admissions)}>
          <Phone size={17} />
          Call admissions
        </Action>
      </div>
    </form>
  );
}
type Steps = { options?: Section; portal?: Section };
export function Admission(steps: Steps) {
  const params = useSearchParams();
  return (
    <AdmissionForm
      key={params.toString()}
      initial={params.get("course") || ""}
      {...steps}
    />
  );
}
export function AdmissionForm({
  initial = "",
  options,
  portal,
}: { initial?: string } & Steps) {
  const { ask, branch, bySlug, year } = useSite();
  // The checklist stays visible. The advice makes way for the chosen course.
  const isList = (n: Section["body"][number]) =>
    typeof n !== "string" && ["ul", "ol"].includes(n.tag);
  const checklist = options?.body.filter(isList) || [];
  const advice = options?.body.filter((n) => !isList(n)) || [];
  const [choice, set] = useState(initial);
  const c = bySlug(choice);
  return (
    <section className="wrap section admission-layout">
      <div className="application">
        <div>
          <span>1</span>
          <div>
            <h2>
              <label htmlFor="programme">Choose a programme</label>
            </h2>
            <SelectCourse
              value={c?.slug || ""}
              change={set}
              unsure="I’m unsure"
            />
          </div>
        </div>
        <div>
          <span>2</span>
          <div>
            <h2>{c ? "Check the details" : options?.title}</h2>
            {c ? (
              <div aria-live="polite">
                <h3>{c.title}</h3>
                <p>
                  <strong>{price(c)}</strong> · {year} fee
                  <br />
                  {time(c)} of training
                </p>
                <Action href={ask(c, "Fees")}>Confirm current fee</Action>
              </div>
            ) : (
              <Rich nodes={advice} />
            )}
            <Rich nodes={checklist} />
            <Action className={c ? "link" : "btn"} href={counselling(c)}>
              Free counselling
            </Action>
          </div>
        </div>
        <div>
          <span>3</span>
          <div>
            <h2>{portal?.title}</h2>
            <Rich nodes={portal?.body || []} />
            <Action href={branch.portal} className={c ? "btn" : "btn outline"}>
              Continue to the admission portal
            </Action>
          </div>
        </div>
      </div>
      <aside className="summary-box">
        <FileText size={30} className="text-blue mb-5" />
        <Label>Application summary</Label>
        <h3>{c?.title || "Course undecided"}</h3>
        <p>{c ? time(c) + " of training" : "Start with free counselling."}</p>
        {c && (
          <p>
            {year} fee · {price(c)}
          </p>
        )}
        <hr className="my-5 border-slate-200" />
        <p>Campus</p>
        <b>Kalikanagar, Butwal</b>
        <Action href={tel(branch.admissions)}>
          <Phone size={17} />
          {branch.admissions}
        </Action>
      </aside>
    </section>
  );
}
