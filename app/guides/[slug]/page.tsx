import { notFound } from "next/navigation";
import { Breadcrumb, Enquire } from "@/components/ui";
import { Rich } from "@/components/rich";
import { getGuides } from "@/lib/content";
import { meta } from "@/lib/meta";
type Props = { params: Promise<{ slug: string }> };
/** A static export needs at least one address, even with no guide published. */
const none = "none";
export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.length
    ? guides.map(({ slug }) => ({ slug }))
    : [{ slug: none }];
}
async function read({ params }: Props) {
  const { slug } = await params;
  const guide = (await getGuides()).find((g) => g.slug === slug);
  if (!guide) notFound();
  return guide;
}
export async function generateMetadata(props: Props) {
  const g = await read(props);
  return meta(
    "/guides/" + g.slug,
    g.seoTitle || g.title,
    g.seoDesc || g.excerpt,
    g.image,
  );
}
export default async function Page(props: Props) {
  const g = await read(props);
  return (
    <>
      <div className="paper">
        <div className="wrap">
          <Breadcrumb parent="Student guides" href="/guides" title={g.title} />
          <div className="article-head">
            <h1>{g.title}</h1>
            <div className="lede">
              <Rich nodes={g.lead} />
            </div>
          </div>
        </div>
      </div>
      <div className="wrap section document">
        <nav className="contents" aria-label="Article contents">
          <strong>In this guide</strong>
          {g.sections.map((s) => (
            <a key={s.id} href={"#" + s.id}>
              {s.title}
            </a>
          ))}
        </nav>
        <article className="article">
          {g.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              <Rich nodes={s.body} />
            </section>
          ))}
        </article>
      </div>
      <Enquire title="Discuss your shortlist" />
    </>
  );
}
