import { MapPin, Phone } from "lucide-react";
import { Label, SweepTitle, Action, Sequence } from "@/components/ui";
import { More, Rich } from "@/components/rich";
import { getSite } from "@/lib/content";
import { counselling } from "@/lib/courses";
import { need, pageMeta } from "@/lib/meta";
import { items, lead } from "@/lib/rich";
import { tel } from "@/lib/site";
export const generateMetadata = () => pageMeta("campus");
export default async function Campus() {
  const [page, { branch }] = await Promise.all([need("campus"), getSite()]);
  const [visit, ...more] = page.sections;
  const [road, area, ...town] = branch.address.split(/\s*,\s*/);
  return (
    <>
      <section className="paper">
        <div className="wrap section split">
          <div>
            <Label>Campus visit</Label>
            <h1>
              <SweepTitle>{page.title}</SweepTitle>
            </h1>
            <div className="lede mt-8">
              <Rich nodes={page.lead} />
            </div>
            <div className="actions mt-7">
              <Action href={branch.map} className="btn">
                <MapPin size={19} />
                Get directions
              </Action>
              <Action href={counselling(undefined, "Campus visit")}>
                Arrange a visit
              </Action>
            </div>
          </div>
          <address className="campus-sign">
            <span>{branch.name}</span>
            <h2>
              {road}
              <br />
              {area}
            </h2>
            <p>{town.join(", ")}</p>
            <hr />
            <p>
              {branch.hours} · Nepal time
              <br />
              {branch.closed}
            </p>
          </address>
        </div>
      </section>
      {visit && (
        <section className="wrap section two-col">
          <div>
            <Label>Before you travel</Label>
            <h2>{visit.title}</h2>
            <Rich nodes={lead(visit.body)} />
            <Action href={tel(branch.admissions)} className="link mt-6">
              <Phone size={18} />
              {branch.admissions}
            </Action>
          </div>
          <Sequence items={items(visit.body)} />
        </section>
      )}
      <More sections={more} />
    </>
  );
}
