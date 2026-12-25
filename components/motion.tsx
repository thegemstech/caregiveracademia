"use client";
import { useEffect, useRef, ViewTransition, type ReactNode } from "react";

/** A course photo that grows into the course page's main photo, and back. */
export function CoursePhoto({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={"course-" + slug} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}

/** Shifts the hero's layers with the mouse. Only those layers are restyled. */
export function Depth({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = box.current?.closest<HTMLElement>(".home-hero");
    const allowed = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!hero || !box.current) return;
    const layers = box.current.querySelectorAll<HTMLElement | SVGElement>(
      ".photo img, .hero-facts, .pulse-line",
    );
    let frame = 0;
    let at = { x: 0, y: 0 };
    const place = (x: number, y: number) => {
      at = { x, y };
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        const area = hero.getBoundingClientRect();
        const near = at.x || at.y;
        const dx = near ? ((at.x - area.left) / area.width) * 2 - 1 : 0;
        const dy = near ? ((at.y - area.top) / area.height) * 2 - 1 : 0;
        for (const layer of layers) {
          layer.style.setProperty("--x", dx.toFixed(2));
          layer.style.setProperty("--y", dy.toFixed(2));
        }
      });
    };
    const move = (e: PointerEvent) => {
      if (allowed.matches && e.pointerType === "mouse")
        place(e.clientX, e.clientY);
    };
    const leave = () => place(0, 0);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div className="hero-visual" ref={box}>
      <svg
        className="pulse-line"
        viewBox="0 0 1200 120"
        fill="none"
        aria-hidden
      >
        <path
          pathLength={1}
          d="M0 72H118l13-11 13 11h17l8 11 17-71 19 97 13-37h19l15-17 17 17H1200"
        />
      </svg>
      {children}
    </div>
  );
}

/**
 * A number that counts up once. The real number is always in the page, and the
 * moving digits are drawn over it by CSS, so nothing shifts or goes missing.
 */
export function Count({ value }: { value: number }) {
  const text = value.toLocaleString("en-US");
  const comma = text.indexOf(",");
  const lead = comma < 0 ? text : text.slice(0, comma);
  return (
    <span
      className="count"
      data-rest={comma < 0 ? "" : text.slice(comma)}
      style={{ "--to": Number(lead) } as React.CSSProperties}
    >
      {text}
    </span>
  );
}
