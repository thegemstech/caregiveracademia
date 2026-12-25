import { Photo } from "./photo";
import { Label, Action, Sequence } from "./ui";
import { More, Rich } from "./rich";
import { getSite } from "@/lib/content";
import { need } from "@/lib/meta";
import { items, lead, photo, withoutPhotos } from "@/lib/rich";

/** Sections in order: numbered points, the campus, the separate provider. */
export default async function Advisory({
  slug,
  labels,
  button,
  enquiry,
}: {
  slug: string;
  labels: [string, string];
  button: string;
  enquiry: string;
}) {
  const [page, { whatsapp }] = await Promise.all([need(slug), getSite()]);
  const [points, campus, provider, ...more] = page.sections;
  const image = photo(page.lead);
  return (
    <>
      <section className="paper">
        <div className="wrap section split">
          <div>
            <Label>{labels[0]}</Label>
            <h1>{page.title}</h1>
            <div className="lede">
              <Rich nodes={withoutPhotos(page.lead)} />
            </div>
            <Action href={whatsapp(enquiry)} className="btn mt-7">
              {button}
            </Action>
          </div>
          {image && <Photo priority {...image} className="corner" />}
        </div>
      </section>
      {points && (
        <section className="wrap section two-col">
          <div>
            <Label>{labels[1]}</Label>
            <h2>{points.title}</h2>
            <Rich nodes={lead(points.body)} />
          </div>
          <Sequence items={items(points.body)} />
        </section>
      )}
      <section className="sky">
        <div className="wrap section brief-row">
          {[campus, provider].map(
            (s, i) =>
              s && (
                <div key={s.id}>
                  <Label>{i ? "Separate provider" : "At the campus"}</Label>
                  <h2>{s.title}</h2>
                  <Rich nodes={s.body} />
                </div>
              ),
          )}
        </div>
      </section>
      <More sections={more} />
    </>
  );
}
