import { Trainer, Visit, Label } from "@/components/ui";
import { More, Rich } from "@/components/rich";
import { Photo } from "@/components/photo";
import { getSite } from "@/lib/content";
import { need, pageMeta } from "@/lib/meta";
export const generateMetadata = async () =>
  pageMeta("about", (await getSite()).team[0]?.image);
export default async function About() {
  const [page, { team }] = await Promise.all([need("about"), getSite()]);
  const brief = page.sections.slice(0, 2);
  return (
    <>
      <section className="paper">
        <div className="wrap section story">
          <div>
            <Label>About Caregiver Academia</Label>
            <h1>{page.title}</h1>
          </div>
          <div>
            <Rich nodes={page.lead} />
          </div>
        </div>
      </section>
      <div className="wrap section">
        <Trainer full />
        <div className="people">
          {team.slice(1).map((t) => (
            <article key={t.slug}>
              <Photo src={t.image} alt={t.name} sizes="230px" />
              <div>
                <h3>{t.name}</h3>
                <strong>{t.role}</strong>
                <Rich nodes={t.bio} />
              </div>
            </article>
          ))}
        </div>
      </div>
      <section className="wrap brief-row">
        {brief.map((s) => (
          <div key={s.id}>
            <h2>{s.title}</h2>
            <Rich nodes={s.body} />
          </div>
        ))}
      </section>
      <More sections={page.sections.slice(2)} />
      <Visit />
    </>
  );
}
