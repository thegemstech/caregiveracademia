"use client";
import { useState } from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { Action } from "./ui";
import { useSite } from "./site";

const round = (n: number) => Math.ceil(n / 100) * 100;
export function Planner() {
  const { ask, courses: all } = useSite();
  const courses = all.filter((c) => c.hours && c.fee.length);
  const [slug, set] = useState("caregiving-level-iv");
  const [weekly, study] = useState(30);
  const [months, save] = useState(6);
  const c = courses.find((o) => o.slug === slug) || courses[0];
  if (!c) return null;
  const weeks = Math.ceil(c.hours / weekly);
  const monthly =
    "NPR " +
    c.fee.map((f) => round(f / months).toLocaleString("en-US")).join("–");
  return (
    <section className="wrap section planner" aria-labelledby="planner-title">
      <div>
        <h2 id="planner-title">Plan your time and savings</h2>
        <label htmlFor="plan-course">Course</label>
        <select
          id="plan-course"
          value={c.slug}
          onChange={(e) => set(e.target.value)}
        >
          {courses.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>
        <label htmlFor="plan-hours">
          Training each week <output>{weekly} hours</output>
        </label>
        <input
          id="plan-hours"
          type="range"
          min={10}
          max={40}
          step={5}
          value={weekly}
          aria-valuetext={weekly + " hours a week"}
          style={{ "--fill": ((weekly - 10) / 30) * 100 + "%" } as never}
          onChange={(e) => study(Number(e.target.value))}
        />
        <label htmlFor="plan-months">
          Time to save{" "}
          <output>
            {months} {months === 1 ? "month" : "months"}
          </output>
        </label>
        <input
          id="plan-months"
          type="range"
          min={1}
          max={12}
          value={months}
          aria-valuetext={months + (months === 1 ? " month" : " months")}
          style={{ "--fill": ((months - 1) / 11) * 100 + "%" } as never}
          onChange={(e) => save(Number(e.target.value))}
        />
      </div>
      <div className="plan-result">
        <div aria-live="polite">
          <p>{c.hours} training hours would take about</p>
          <strong>{weeks} weeks</strong>
          <p>To save the published fee, set aside about</p>
          <strong>
            {monthly}
            <small> a month</small>
          </strong>
        </div>
        <p className="fine">
          This is an estimate for your own planning. It is not a class timetable
          or an instalment offer.
        </p>
        <div className="actions">
          <Action href={ask(c, "Class schedule")} className="btn">
            <CalendarDays size={18} />
            Ask for class times
          </Action>
          <Action href={ask(c, "Instalments")}>
            <MessageCircle size={18} />
            Ask about instalments
          </Action>
        </div>
      </div>
    </section>
  );
}
