import "server-only";
import type { Language } from "@/components/phrases";
import type { Moment } from "@/components/moments";
import { getPage, getSite } from "./content";
import { items, list, photo, same, table, withoutPhotos, words } from "./rich";

const best = /\s*\[best\]\s*/i;
/**
 * The care moments page. Each Heading 2 is a moment: a photo, the scene, then
 * the question as Heading 3 and a list of answers. The answer in bold comes
 * first, the reply follows it, and [best] marks the right one.
 */
export async function getMoments() {
  const page = await getPage("care-moments");
  if (!page) return undefined;
  const moments = page.sections.flatMap((s): Moment[] => {
    const question = items(s.body)[0];
    if (!question) return [];
    const answers = list(question.body).map((line) => {
      const bold = line.find(
        (n) => typeof n !== "string" && n.tag === "strong",
      );
      const reply = words(line.filter((n) => n !== bold));
      return {
        text: bold ? words([bold]) : reply.replace(best, ""),
        reply: bold ? reply.replace(best, "") : "",
        best: best.test(words(line)),
      };
    });
    const right = answers.findIndex((o) => o.best);
    // A moment without a marked answer could never be finished, so leave it out.
    if (answers.length < 2 || right < 0) return [];
    const before = s.body.slice(
      0,
      s.body.findIndex((n) => typeof n !== "string" && n.tag === "h3"),
    );
    return [
      {
        name: s.title,
        image: photo(before),
        scene: words(withoutPhotos(before)),
        ask: question.title,
        best: right,
        options: answers.map(({ text, reply }) => ({ text, reply })),
      },
    ];
  });
  return moments.length
    ? { title: page.title, intro: words(page.lead), moments }
    : undefined;
}

const codes: Record<string, string> = {
  japanese: "ja-JP",
  hebrew: "he-IL",
  arabic: "ar",
  english: "en-GB",
  german: "de-DE",
  korean: "ko-KR",
  nepali: "ne-NP",
  romanian: "ro-RO",
  polish: "pl-PL",
};
/**
 * The first phrases page. Each Heading 2 is a language with a "Course:" line
 * and a table of moment, phrase, how to say it and meaning.
 */
export async function getPhrases() {
  const [page, { courses }] = await Promise.all([
    getPage("first-phrases"),
    getSite(),
  ]);
  if (!page) return undefined;
  const languages = page.sections.flatMap((s): Language[] => {
    const phrases = table(s.body)
      .slice(1)
      .filter((row) => row.length >= 4 && row[0] && row[1])
      .map(([scene, text, say, means]) => ({ scene, text, say, means }));
    if (!phrases.length) return [];
    const name = words(s.body).match(/Course:\s*(.+?)\s+Moment\b/i)?.[1] || "";
    const course = courses.find((c) =>
      [c.short, c.title, c.slug].some((own) => same(own, name)),
    );
    const lang = codes[s.title.trim().toLowerCase()] || "und";
    return [
      {
        name: s.title,
        lang,
        ...(/^(he|ar)/.test(lang) && { dir: "rtl" as const }),
        ...(course && { course: { slug: course.slug, name: course.short } }),
        phrases,
      },
    ];
  });
  return languages.length
    ? { title: page.title, intro: words(page.lead), languages }
    : undefined;
}
