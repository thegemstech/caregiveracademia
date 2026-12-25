"use client";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Columns2,
  Info,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { Action } from "./ui";
import { Photo, sizesOf } from "./photo";
import { comparison, detail, price, time } from "@/lib/courses";
import { explain, match, questionsFor, type Answers } from "@/lib/match";
import { useSite } from "./site";

const resultSizes = "(min-width: 900px) 420px, 92vw";
const blank: Answers = { who: "", where: "", school: "", budget: "" };

export function Matcher() {
  const { courses } = useSite();
  const questions = questionsFor(courses);
  const [step, go] = useState(0);
  const [back, turn] = useState(false);
  const [answers, set] = useState(blank);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const done = step === questions.length;
  const question = questions[step];

  useEffect(() => {
    // Keep keyboard and screen reader users with the new question.
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);
  useEffect(() => {
    // Fetch the possible results early, so the photo is ready to be revealed.
    if (step !== questions.length - 1) return;
    for (const o of question.options) {
      const [first] = match(courses, { ...answers, [question.id]: o.value });
      if (first?.image)
        preload(first.image, {
          as: "image",
          imageSrcSet: sizesOf(first.image),
          imageSizes: resultSizes,
        });
    }
  }, [step, questions.length, question, courses, answers]);
  function move(next: number) {
    moved.current = true;
    turn(next < step);
    go(next);
  }
  function choose(value: string) {
    set((prev) => ({ ...prev, [question.id]: value }));
    move(step + 1);
  }

  return (
    <section className="matcher-band" id="match" aria-label="Find your course">
      <div className="wrap">
        <div className="matcher">
          <div className="matcher-top">
            <span>
              {done
                ? "Your match"
                : "Question " + (step + 1) + " of " + questions.length}
            </span>
            <div className="matcher-bar" aria-hidden>
              {questions.map((q, i) => (
                <i key={q.id} className={i < step ? "full" : ""} />
              ))}
            </div>
            {step > 0 && (
              <button
                className="link"
                onClick={() => {
                  if (done) set(blank);
                  move(done ? 0 : step - 1);
                }}
              >
                {done ? <RotateCcw size={16} /> : <ArrowLeft size={17} />}
                {done ? "Start again" : "Back"}
              </button>
            )}
          </div>
          {done ? (
            <Result answers={answers} heading={heading} />
          ) : (
            <div
              className={"matcher-step slide " + (back ? "back" : "")}
              key={question.id}
            >
              <h2 ref={heading} tabIndex={-1}>
                {question.title}
              </h2>
              <div className="options">
                {question.options.map((o) => (
                  <button key={o.name} onClick={() => choose(o.value)}>
                    {o.name}
                    <ArrowRight size={19} aria-hidden />
                  </button>
                ))}
              </div>
              <p className="fine">
                Your answers stay on this page. Nothing is saved or sent.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Result({
  answers,
  heading,
}: {
  answers: Answers;
  heading: React.RefObject<HTMLHeadingElement | null>;
}) {
  const { ask, courses, year } = useSite();
  const [first, second] = match(courses, answers);
  const { good, check } = explain(first, answers);
  return (
    <div className="matcher-result">
      <Photo src={first.image} alt={first.alt} sizes={resultSizes} />
      <div>
        <h2 ref={heading} tabIndex={-1}>
          {first.title}
        </h2>
        <p className="matcher-facts">
          <strong>{time(first)}</strong>
          <strong>{price(first)}</strong>
          <span>{year} published fee</span>
        </p>
        <ul className="reasons">
          {good.map((text) => (
            <li key={text}>
              <Check size={19} aria-hidden />
              {text}
            </li>
          ))}
          {check.map((text) => (
            <li key={text} className="caution">
              <Info size={19} aria-hidden />
              {text}
            </li>
          ))}
        </ul>
        <div className="actions">
          <Action href={detail(first)} className="btn">
            View course <ArrowRight size={19} />
          </Action>
          <Action href={ask(first)}>
            <MessageCircle size={18} />
            Ask on WhatsApp
          </Action>
        </div>
        {second && (
          <p className="also">
            Also worth a look:{" "}
            <Action href={detail(second)}>{second.short}</Action>
            <Action href={comparison([first, second])}>
              <Columns2 size={17} />
              Compare both
            </Action>
          </p>
        )}
      </div>
    </div>
  );
}
