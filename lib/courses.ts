import {
  facts,
  items,
  photo,
  same,
  sections,
  words,
  type Item,
  type Rich,
  type Section,
} from "./rich";

/** What every page needs to list a course. Sent to the browser, so keep it small. */
export type Course = {
  slug: string;
  title: string;
  short: string;
  group: string;
  hours: number;
  /** One fixed amount, or the two ends of a range. Empty means ask. */
  fee: number[];
  focus: string;
  image: string;
  alt: string;
  language?: string;
  /** Entry needs Class 12 or equivalent. */
  plusTwo: boolean;
  related: string[];
};
/** Everything on the course's own page. */
export type FullCourse = Course & {
  intro: string;
  entry: Rich[];
  skills: Item[];
  /** The first section with a heading of its own. */
  training?: Section;
  extras: Section[];
  faqs: Item[];
  seoTitle?: string;
  seoDesc?: string;
};
export type CourseSource = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  body: Rich[];
  seoTitle?: string;
  seoDesc?: string;
};
export const general = "General training";
export const abroad = "Destination-focused";
const numbers = (text = "") =>
  (text.match(/\d[\d,]*/g) || []).map((n) => Number(n.replace(/,/g, "")));

/** Read a course from the headings and "Course details" list in its post. */
export function readCourse(source: CourseSource): FullCourse {
  const doc = sections(source.body);
  const rest = [...doc.sections];
  const take = (title: string) => {
    const i = rest.findIndex((s) => same(s.title, title));
    return i < 0 ? [] : rest.splice(i, 1)[0].body;
  };
  const detail = facts(take("Course details"));
  const skills = items(take("What you’ll practise"));
  const entry = take("Entry requirements");
  const faqs = items(take("Course questions"));
  const [training, ...extras] = rest;
  return {
    slug: source.slug,
    title: source.title,
    short: detail["short-name"] || source.title,
    group: same(detail.type || "", abroad) ? abroad : general,
    hours: numbers(detail["training-hours"])[0] || 0,
    fee: numbers(detail["fee-npr"] || detail.fee)
      .slice(0, 2)
      .sort((a, b) => a - b),
    focus: source.excerpt,
    image: source.image || photo(source.body)?.src || "",
    alt: detail["photo-description"] || source.title,
    intro: words(doc.lead) || source.excerpt,
    language: detail.language,
    plusTwo: /class 12|\+2|plus two/i.test(words(entry)),
    entry,
    skills,
    training,
    extras,
    faqs,
    related: (detail["related-courses"] || "").split(/\s*,\s*/).filter(Boolean),
    seoTitle: source.seoTitle,
    seoDesc: source.seoDesc,
  };
}

/** Leaves out the long text that only the course's own page shows. */
export const brief = (c: FullCourse): Course => ({
  slug: c.slug,
  title: c.title,
  short: c.short,
  group: c.group,
  hours: c.hours,
  fee: c.fee,
  focus: c.focus,
  image: c.image,
  alt: c.alt,
  language: c.language,
  plusTwo: c.plusTwo,
  related: c.related,
});

const money = (n: number) => n.toLocaleString("en-US");
export const price = (c: Course) =>
  c.fee.length ? "NPR " + c.fee.map(money).join("–") : "Ask admissions";
export const time = (c: Course) =>
  c.hours ? c.hours + " hours" : "Ask admissions";
export const detail = (c: Course) => "/courses/" + c.slug;
export const apply = (c?: Course) =>
  "/admissions" + (c ? "?course=" + c.slug : "");
export const comparison = (list: Course[]) =>
  "/courses?compare=" + list.map((c) => c.slug).join(",");
export const message = (c?: Course, topic = "Fees and schedules") => {
  const start =
    "Hello Caregiver Academia Butwal, " +
    (c
      ? "I’m interested in the " +
        (c.slug === "kaigo-japan" ? "Kaigo course" : c.title) +
        ". "
      : "I’d like help choosing a caregiver course. ");
  const topics: Record<string, string> = {
    "Fees and schedules":
      "Could you confirm the total fee, next start date and class times?",
    Fees: "Could you confirm the current fee for the next batch and what it includes?",
    "Class schedule":
      "Could you share the next start date and weekly class times?",
    "Campus visit":
      "When could I visit the campus and speak with a counsellor?",
    "Course content":
      "Could you share the course outline and practical training arrangements?",
    Instalments:
      "Are instalments available for my batch? Could you share the payment schedule?",
  };
  return start + (topics[topic] || topics["Fees and schedules"]);
};
export const counselling = (c?: Course, topic?: string) =>
  "/contact" +
  (c || topic
    ? "?" +
      new URLSearchParams({
        ...(c && { course: c.slug }),
        ...(topic && { topic }),
      })
    : "") +
  "#counselling";
