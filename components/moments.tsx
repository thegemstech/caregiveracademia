"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { Action } from "./ui";
import { Photo } from "./photo";

export type Moment = {
  image?: { src: string; alt: string };
  name: string;
  scene: string;
  ask: string;
  best: number;
  options: { text: string; reply: string }[];
};

export function Moments({
  title,
  intro,
  moments,
}: {
  title: string;
  intro: string;
  moments: Moment[];
}) {
  const [index, go] = useState(0);
  const [picks, set] = useState<(number | null)[]>(moments.map(() => null));
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const m = moments[index];
  const pick = picks[index];
  const right = pick === m.best;
  const last = index === moments.length - 1;
  const finished = picks.every((p, i) => p === moments[i].best);

  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [index]);
  function move(next: number) {
    moved.current = true;
    go(next);
  }
  return (
    <section className="moments" aria-labelledby="moments-title">
      <div className="wrap section">
        <div className="moments-head">
          <h2 id="moments-title">{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="moment-tabs" role="group" aria-label="Choose a moment">
          {moments.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={i === index}
              onClick={() => go(i)}
            >
              {picks[i] === item.best && (
                <Check className="tick" size={17} aria-hidden />
              )}
              {item.name}
              {picks[i] === item.best && (
                <span className="sr-only"> (answered)</span>
              )}
            </button>
          ))}
        </div>
        <div className="moment" key={m.name}>
          <Photo
            src={m.image?.src || ""}
            alt={m.image?.alt || ""}
            className="corner"
          />
          <div>
            <h3 ref={heading} tabIndex={-1}>
              {m.scene} <span>{m.ask}</span>
            </h3>
            <div className="choices">
              {m.options.map((o, i) => (
                <button
                  key={o.text}
                  aria-pressed={pick === i}
                  className={pick === i ? (right ? "yes" : "no") : ""}
                  onClick={() =>
                    set((prev) => prev.map((p, n) => (n === index ? i : p)))
                  }
                >
                  {o.text}
                  {pick === i && right && (
                    <Check className="tick" size={22} aria-hidden />
                  )}
                </button>
              ))}
            </div>
            <div className="reply" aria-live="polite">
              {pick !== null && (
                <p key={pick}>
                  <strong>{right ? "Good call." : "Think again."}</strong>{" "}
                  {m.options[pick].reply}
                </p>
              )}
            </div>
            {right && (
              <div className="actions">
                {last || finished ? (
                  <>
                    <Action href="/courses" className="btn light">
                      See courses that teach this <ArrowRight size={19} />
                    </Action>
                    <button
                      className="link"
                      onClick={() => {
                        set(moments.map(() => null));
                        move(0);
                      }}
                    >
                      <RotateCcw size={16} />
                      Start again
                    </button>
                  </>
                ) : (
                  <button className="btn light" onClick={() => move(index + 1)}>
                    Next moment <ArrowRight size={19} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
