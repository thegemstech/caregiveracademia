import { notFound } from "next/navigation";
import { Action, Label, Intro, Enquire } from "@/components/ui";
import { More, Rich } from "@/components/rich";
import { Photo } from "@/components/photo";
import { getGuides } from "@/lib/content";
import { need, pageMeta } from "@/lib/meta";
export const generateMetadata = () =>
  pageMeta("guides", "/images/notebook-760.webp");
export default async function Page() {
  const [guides, page] = await Promise.all([getGuides(), need("guides")]);
  if (!guides.length) notFound();
  return (
    <>
      <Intro label="Resources" title={page.title}>
        <Rich nodes={page.lead} />
      </Intro>
      {guides.map((g, i) => (
        <article className="wrap section split" key={g.slug}>
          <Photo src={g.image} priority={!i} alt="" className="corner" />
          <div>
            <Label>Student guide</Label>
            <h2>{g.title}</h2>
            <p className="lede">{g.excerpt}</p>
            <Action href={"/guides/" + g.slug} className="btn mt-7">
              Read the guide
            </Action>
          </div>
        </article>
      ))}
      <More sections={page.sections} />
      <Enquire title="Preparing for your first visit?">
        <Action href="/faq">Browse campus and training FAQs</Action>
      </Enquire>
    </>
  );
}
