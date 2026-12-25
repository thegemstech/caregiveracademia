"use client";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, Volume2 } from "lucide-react";
import { Action } from "./ui";

export type Phrase = {
  scene: string;
  text: string;
  say: string;
  means: string;
};
export type Language = {
  name: string;
  lang: string;
  dir?: "rtl";
  course?: { slug: string; name: string };
  phrases: Phrase[];
};

function subscribe(change: () => void) {
  if (!("speechSynthesis" in window)) return () => {};
  speechSynthesis.addEventListener("voiceschanged", change);
  return () => speechSynthesis.removeEventListener("voiceschanged", change);
}
/** Only offer audio when the device really has a voice for the language. */
function useVoice(lang: string) {
  return useSyncExternalStore(
    subscribe,
    () =>
      "speechSynthesis" in window
        ? speechSynthesis
            .getVoices()
            .find((v) =>
              v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()),
            ) || null
        : null,
    () => null,
  );
}

export function Phrases({
  title,
  intro,
  languages: list,
  only = false,
}: {
  title: string;
  intro: string;
  languages: Language[];
  only?: boolean;
}) {
  const [chosen, choose] = useState(0);
  const [scene, show] = useState(list[0].phrases.length > 1 ? 1 : 0);
  const l = list[chosen];
  const p = l.phrases[scene] || l.phrases[0];
  const voice = useVoice(l.lang);
  function speak() {
    const line = new SpeechSynthesisUtterance(p.text);
    line.lang = l.lang;
    line.voice = voice;
    line.rate = 0.8;
    speechSynthesis.cancel();
    speechSynthesis.speak(line);
  }
  return (
    <div className={"phrases " + (only ? "single" : "")}>
      <div>
        <h2>{only ? "Try a first phrase" : title}</h2>
        <p>
          {only ? "Choose a moment and practise saying it out loud." : intro}
        </p>
        {!only && (
          <div className="filters" role="group" aria-label="Language">
            {list.map((item, i) => (
              <button
                key={item.name}
                aria-pressed={i === chosen}
                onClick={() => choose(i)}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        {!only && l.course && (
          <Action href={"/courses/" + l.course.slug}>
            {l.course.name} <ArrowRight size={18} />
          </Action>
        )}
      </div>
      <div className="phrase-card">
        <div className="scenes" role="group" aria-label="Moment">
          {l.phrases.map((item, i) => (
            <button
              key={item.scene}
              aria-pressed={i === scene}
              onClick={() => show(i)}
            >
              {item.scene}
            </button>
          ))}
        </div>
        <div className="phrase" aria-live="polite" key={l.name + scene}>
          <p className="script" lang={l.lang} dir={l.dir}>
            {p.text}
          </p>
          <p className="say">{p.say}</p>
          <p>{p.means}</p>
        </div>
        {voice && (
          <button className="btn outline" onClick={speak}>
            <Volume2 size={19} />
            Hear it
          </button>
        )}
      </div>
    </div>
  );
}
