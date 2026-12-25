"use client";
import { useState } from "react";
import {
  HeartHandshake,
  Globe2,
  MessagesSquare,
  Columns2,
  ArrowRight,
} from "lucide-react";
import { Action, CourseCard } from "./ui";
import { useSite } from "./site";
import { abroad } from "@/lib/courses";
import { inWords } from "@/lib/site";
export function Finder({ title, note }: { title: string; note: string }) {
  const { courses } = useSite();
  const [destination, set] = useState(false);
  const shown = courses.filter((c) => (c.group === abroad) === destination);
  return (
    <section className="wrap finder" id="courses">
      <div className="finder-head">
        <h2>{title}</h2>
        <Action href="/courses" className="link compare-all">
          <Columns2 size={19} />
          Compare all {inWords(courses.length)}
          <ArrowRight size={18} />
        </Action>
      </div>
      <div
        className="finder-tabs"
        role="group"
        aria-label="Choose a type of training"
      >
        <button aria-pressed={!destination} onClick={() => set(false)}>
          <HeartHandshake />
          Caregiving skills
        </button>
        <button aria-pressed={destination} onClick={() => set(true)}>
          <Globe2 />
          Training for a destination
        </button>
        <Action href="/#match" className="help">
          <MessagesSquare />
          Help me choose
        </Action>
      </div>
      <div
        className="cards swap-in"
        aria-live="polite"
        key={String(destination)}
      >
        {shown.map((c) => (
          <CourseCard key={c.slug} course={c} />
        ))}
      </div>
      <div className="fine flex gap-3 flex-wrap items-center mt-5">
        {note}{" "}
        <Action href="/contact?topic=Fees#counselling">
          Confirm current fee
        </Action>
      </div>
    </section>
  );
}
