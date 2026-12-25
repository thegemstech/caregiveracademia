import { abroad, general, type Course } from "./courses";

export type Answers = {
  who: string;
  where: string;
  school: string;
  budget: string;
};
export type Question = {
  id: keyof Answers;
  title: string;
  options: { value: string; name: string; hint?: string }[];
};
const questions: Question[] = [
  {
    id: "who",
    title: "Who would you like to care for?",
    options: [
      { value: "older", name: "Older adults" },
      { value: "family", name: "Children and families" },
      { value: "patients", name: "Patients, with a nursing team" },
      { value: "anyone", name: "I’m open to anyone" },
    ],
  },
  {
    id: "where",
    title: "Where do you hope to use your training?",
    options: [
      { value: "open", name: "Nepal, or not sure yet" },
      { value: "israel", name: "Israel" },
      { value: "kaigo-japan", name: "Japan" },
      { value: "psw-canada", name: "Canada" },
    ],
  },
  {
    id: "school",
    title: "What have you finished at school?",
    options: [
      { value: "see", name: "Class 10 (SEE)" },
      { value: "plus2", name: "Class 12 (+2) or above" },
      { value: "none", name: "Not Class 10 yet" },
    ],
  },
  {
    id: "budget",
    title: "How much can you plan to spend?",
    options: [
      { value: "60000", name: "Up to NPR 60,000" },
      { value: "150000", name: "Up to NPR 150,000" },
      { value: "200000", name: "Up to NPR 200,000" },
      { value: "", name: "I’m not sure" },
    ],
  },
];

const suits: Record<string, Record<string, number>> = {
  older: {
    "aged-care": 4,
    "kaigo-japan": 2,
    "psw-canada": 2,
    "caregiving-level-iv": 2,
    israel: 1,
    cna: 1,
  },
  family: { "caregiving-level-iv": 5 },
  patients: { cna: 5, "psw-canada": 1, "aged-care": 1 },
  anyone: { "caregiving-level-iv": 4, "aged-care": 1, cna: 1 },
};
/** Only offers a destination while its course is published. */
export const questionsFor = (courses: Course[]) =>
  questions.map((q) =>
    q.id === "where"
      ? {
          ...q,
          options: q.options.filter(
            (o) =>
              o.value === "open" || courses.some((c) => c.slug === o.value),
          ),
        }
      : q,
  );

function score(c: Course, a: Answers) {
  // A chosen destination decides the first result. Other answers rank the rest.
  let total = suits[a.who]?.[c.slug] || 0;
  if (a.where === c.slug) total += 20;
  else if (c.group === general) total += 3;
  else total -= 3;
  if (c.plusTwo && a.school !== "plus2") total -= 12;
  if (a.budget && c.fee.length) {
    const max = Number(a.budget);
    if (c.fee.at(-1)! <= max) total += 2;
    else if (c.fee[0] > max) total -= 3;
  }
  return total;
}
export function match(courses: Course[], a: Answers) {
  return [...courses].sort((x, y) => score(y, a) - score(x, a)).slice(0, 2);
}

/** Plain reasons and cautions, taken only from the published course record. */
export function explain(c: Course, a: Answers) {
  const good: string[] = [];
  const check: string[] = [];
  if (a.where === c.slug)
    good.push(
      c.language
        ? "Prepares you for this destination, with " +
            c.language.replace(" · ", ", ") +
            "."
        : "Prepares you for this destination.",
    );
  good.push(c.focus);
  if (a.school === "none")
    check.push(
      "Our courses list Class 10 or equivalent. Ask admissions about your options.",
    );
  else if (c.plusTwo && a.school === "see")
    check.push("This course lists Class 12 (+2) or equivalent.");
  else good.push("Your schooling meets the published education level.");
  if (a.who === "patients" && a.school !== "plus2" && !c.plusTwo)
    check.push(
      "Our CNA course supports nursing teams, but it lists Class 12 (+2) for entry.",
    );
  if (a.budget && c.fee.length) {
    const max = Number(a.budget);
    if (c.fee.at(-1)! <= max) good.push("The published fee fits your budget.");
    else if (c.fee[0] <= max)
      check.push("The top of the fee range is above your budget.");
    else
      check.push(
        "The published fee is above your budget. Ask about instalments.",
      );
  }
  if (c.group === abroad)
    check.push(
      "Training does not secure a visa, a job or a recruitment place.",
    );
  return { good, check };
}
