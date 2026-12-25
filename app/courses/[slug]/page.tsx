import { notFound } from "next/navigation";
import { Clock3, MessageCircle, Columns2 } from "lucide-react";
import {
  abroad,
  apply,
  comparison,
  counselling,
  detail,
  price,
  time,
} from "@/lib/courses";
import { getPhrases } from "@/lib/activities";
import { getCourse, getSite } from "@/lib/content";
import { items, lead, photo, withoutPhotos } from "@/lib/rich";
import { Rich } from "@/components/rich";
import {
  Action,
  Disclosures,
  Breadcrumb,
  Label,
  CourseCard,
  Sequence,
  NextBatch,
} from "@/components/ui";
import { CoursePhoto } from "@/components/motion";
import { Photo } from "@/components/photo";
import { Phrases } from "@/components/phrases";
import { absolute, meta, origin } from "@/lib/meta";
type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return (await getSite()).courses.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { year } = await getSite();
  const c = await getCourse((await params).slug);
  if (!c) notFound();
  return meta(
    detail(c),
    c.seoTitle || c.title + " in Butwal",
    c.seoDesc ||
      c.focus +
        " Explore " +
        (c.hours ? c.hours + " hours of training, " : "") +
        year +
        " fees, entry requirements and admission in Butwal.",
    c.image,
  );
}
export default async function Course({ params }: Props) {
  const { slug } = await params;
  const [site, phrases, c] = await Promise.all([
    getSite(),
    getPhrases(),
    getCourse(slug),
  ]);
  const { ask, branch, year } = site;
  if (!c) notFound();
  const related = site.related(c);
  const [other] = related;
  const inPairs = c.group === abroad;
  const triple = slug === "caregiving-level-iv";
  const language = phrases?.languages.filter((l) => l.course?.slug === slug);
  // The training section: a photo and text, the steps, then notes and links.
  const steps = c.training ? items(c.training.body) : [];
  const opening = c.training ? lead(c.training.body) : [];
  const picture = photo(opening);
  const caption = withoutPhotos(opening);
  const notes = steps.flatMap((s) => s.body.slice(1));
  const points = steps.map((s) => ({ ...s, body: s.body.slice(0, 1) }));
  const structured = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: c.intro,
    url: origin + detail(c) + "/",
    image: absolute(c.image),
    provider: {
      "@type": "EducationalOrganization",
      name: branch.name,
      "@id": origin + "/#institute",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      ...(c.hours && { courseWorkload: "PT" + c.hours + "H" }),
      location: branch.address,
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
      />
      <div className="paper">
        <div className="wrap">
          <Breadcrumb title={c.short} href="/courses" parent="Courses" />
          <div className="detail-lead" data-intro id="overview">
            <div>
              <Label>{c.group}</Label>
              <h1>{c.title}</h1>
              <p className="lede">{c.intro}</p>
            </div>
            <CoursePhoto slug={c.slug}>
              <Photo src={c.image} alt={c.alt} priority className="corner" />
            </CoursePhoto>
          </div>
        </div>
      </div>
      <div className="wrap detail-layout">
        <aside className="summary-box">
          <div className="brief-stats">
            <div>
              <p>{year} published fee</p>
              <strong>{price(c)}</strong>
            </div>
            <div>
              <p>Training time</p>
              <b>
                <Clock3 size={18} />
                {time(c)}
              </b>
            </div>
          </div>
          <Action href={ask(c)} className="btn">
            <MessageCircle size={18} />
            Ask about this course
          </Action>
          <Action href={apply(c)} className="btn outline">
            Apply in Butwal
          </Action>
          {other && (
            <Action href={comparison([c, other])} className="link">
              <Columns2 size={18} />
              Compare with {other.short}
            </Action>
          )}
        </aside>
        <article className="reading">
          <nav className="jump" aria-label="Course sections">
            {["Overview", "Skills", "Training", "Fees", "FAQs"].map((s) => (
              <a key={s} href={"#" + s.toLowerCase()}>
                {s}
              </a>
            ))}
          </nav>
          <section id="skills">
            <h2>What you’ll practise</h2>
            <p>{c.focus}</p>
            <Disclosures items={c.skills} first />
          </section>
          <section id="training">
            <h2>{c.training?.title || "How training works"}</h2>
            {picture && caption.length > 0 ? (
              <figure>
                <Photo {...picture} />
                <figcaption>
                  <Rich nodes={caption} />
                </figcaption>
              </figure>
            ) : picture ? (
              <Photo {...picture} />
            ) : (
              <Rich nodes={caption} />
            )}
            {inPairs || triple ? (
              <div className={"contexts " + (triple ? "triple" : "")}>
                {points.map(({ title, body }) => (
                  <div key={title}>
                    <h3>{title}</h3>
                    <Rich nodes={body} />
                  </div>
                ))}
              </div>
            ) : (
              <Sequence items={points} numbered={slug !== "cna"} />
            )}
            <Rich nodes={notes} />
          </section>
          {c.extras.map((s) => {
            const list = items(s.body);
            return (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                <Rich nodes={lead(s.body)} />
                {list.length > 0 && <Sequence items={list} />}
              </section>
            );
          })}
          {phrases && language && language.length > 0 && (
            <section>
              <Phrases {...phrases} languages={language} only />
            </section>
          )}
          <section>
            <h2>Entry requirements</h2>
            <Rich nodes={c.entry} />
            <Action href={counselling(c)}>
              Check eligibility with admissions
            </Action>
          </section>
          <section id="fees">
            <h2>Fees and class times</h2>
            <p>
              The {year} published fee is <strong>{price(c)}</strong>. Ask for a
              written breakdown of tuition, materials and any extras.{" "}
              {c.hours > 0 &&
                "The " + c.hours + " hours refer to training time. "}
              Your weekly timetable will depend on the batch.
            </p>
            <div className="actions">
              <Action href={ask(c, "Fees")}>Confirm current fee</Action>
              <NextBatch course={c} />
            </div>
          </section>
          <section id="faqs">
            <h2>Course questions</h2>
            <Disclosures items={c.faqs} />
          </section>
        </article>
      </div>
      {other && (
        <section className="sky">
          <div className="wrap section">
            <div className="section-head">
              <h2>Related courses</h2>
              <Action href={comparison([c, other])}>
                Compare with {other.short}
              </Action>
            </div>
            <div className="related">
              {related.map((r) => (
                <CourseCard key={r.slug} course={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
