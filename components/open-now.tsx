"use client";
import { useSyncExternalStore } from "react";
import { readHours, status } from "@/lib/hours";
import { useSite } from "./site";

function subscribe(change: () => void) {
  const timer = setInterval(change, 30000);
  return () => clearInterval(timer);
}
export function OpenNow() {
  const { hours } = useSite().branch;
  const week = readHours(hours);
  // Hours written another way are shown as they are, with no open or closed claim.
  const text = useSyncExternalStore(
    subscribe,
    () => (week ? status(week).text : hours),
    () => hours,
  );
  return (
    <span
      className={"open-now " + (text.startsWith("Usually") ? "is-open" : "")}
    >
      <i aria-hidden />
      {text}
    </span>
  );
}
