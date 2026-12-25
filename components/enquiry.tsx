"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MessagesSquare, Phone, Check, FileText, Send } from "lucide-react";
import { cmsSite } from "@/lib/cms-address";
import { price, counselling, time } from "@/lib/courses";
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
export function Enquiry() {
  const { bySlug } = useSite();
  const params = useSearchParams();
  const topic = params.get("topic") || "";
  return (
    <EnquiryForm
      key={params.toString()}
      initial={bySlug(params.get("course"))?.slug || ""}
      initialTopic={topics.includes(topic) ? topic : topics[0]}
    />
  );
}
/** Sends an enquiry to Messages in the CMS. WhatsApp stays as another way. */
export function EnquiryForm({
  initial = "",
  initialTopic = topics[0],
}: {
  initial?: string;
  initialTopic?: string;
}) {
  const { ask, branch, bySlug } = useSite();
  const [id, set] = useState(initial);
  const [topic, choose] = useState(initialTopic);
  const [state, go] = useState<"" | "sending" | "sent" | "failed">("");
  const thanks = useRef<HTMLHeadingElement>(null);
  /** Set at once, so two quick clicks cannot send the message twice. */
  const busy = useRef(false);
  const course = bySlug(id);
  useEffect(() => {
    if (state === "sent") thanks.current?.focus();
  }, [state]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const form = new FormData(e.currentTarget);
    const value = (name: string) => String(form.get(name) || "").trim();
    // People never see this field. Programs that fill in every box do.
    if (value("website")) return go("sent");
    busy.current = true;
    go("sending");
    try {
      const response = await fetch(cmsSite + "/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          phone: value("phone"),
          ...(value("email") && { email: value("email") }),
          subject: topic + (course ? " – " + course.short : ""),
          message: [
            "Course: " + (course?.title || "Not decided yet"),
            "Asking about: " + topic,
            "",
            value("message") || "(No message written.)",
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("status " + response.status);
      go("sent");
    } catch {
      go("failed");
    } finally {
      busy.current = false;
    }
  }

  const whatsapp = (
    <Action href={ask(course, topic)} className={cmsSite ? "link" : "btn"}>
      <MessagesSquare size={18} />
      {cmsSite ? "Use WhatsApp instead" : "Continue to WhatsApp"}
    </Action>
  );
  if (state === "sent")
    return (
      <div className="composer sent">
        <Check size={34} className="tick" aria-hidden />
        <h3 ref={thanks} tabIndex={-1}>
          Thank you. We have your message.
        </h3>
        <p>
          Admissions will contact you using the details you gave. For a quicker
          answer, call during opening hours.
        </p>
        <div className="actions">
          <Action href={tel(branch.admissions)}>
            <Phone size={17} />
            {branch.admissions}
          </Action>
          <button type="button" className="link" onClick={() => go("")}>
            Send another message
          </button>
        </div>
      </div>
    );
  return (
    <form className="composer" onSubmit={send}>
      {cmsSite && (
        <div className="fields">
          <div>
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              pattern=".*\S.*"
              title="Enter your name"
            />
          </div>
          <div>
            <label htmlFor="phone">Phone or WhatsApp number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={24}
              pattern="[+0-9][0-9 \(\)\-]{6,}"
              title="Enter a phone number with at least 7 digits"
            />
          </div>
          <div className="wide">
            <label htmlFor="email">
              Email <span>(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={150}
            />
          </div>
        </div>
      )}
      <div className="fields">
        <div>
          <label htmlFor="programme">Course</label>
          <SelectCourse value={id} change={set} unsure="Help me choose" />
        </div>
        <div>
          <label htmlFor="topic">I’d like to ask about</label>
          <select
            id="topic"
            value={topic}
            onChange={(e) => choose(e.target.value)}
          >
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      {cmsSite && (
        <>
          <label htmlFor="message">
            Your message <span>(optional)</span>
          </label>
          <textarea id="message" name="message" maxLength={2000} rows={4} />
          <div className="trap" aria-hidden>
            <label htmlFor="website">Leave this empty</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <p className="fine">
            Admissions will use these details to answer your enquiry. See our{" "}
            <Link href="/privacy">privacy policy</Link>.
          </p>
        </>
      )}
      <p role="alert" className="form-error">
        {state === "failed" &&
          "Your message was not sent. Check your connection and try again, or call " +
            branch.admissions +
            "."}
      </p>
      <div className="actions">
        {cmsSite && (
          <button className="btn" disabled={state === "sending"}>
            <Send size={18} />
            {state === "sending" ? "Sending…" : "Send message"}
          </button>
        )}
        {whatsapp}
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
