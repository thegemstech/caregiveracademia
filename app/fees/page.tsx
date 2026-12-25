import {
  Action,
  Disclosures,
  FeeTable,
  Enquire,
  Intro,
  Label,
} from "@/components/ui";
import { Planner } from "@/components/planner";
import { More, Rich } from "@/components/rich";
import { getSite } from "@/lib/content";
import { need, pageMeta } from "@/lib/meta";
import { items, lead } from "@/lib/rich";
export const generateMetadata = () =>
  pageMeta("fees", "/images/notebook-760.webp");
/** Sections in order: training hours, included, extra costs, questions. */
export default async function Fees() {
  const [page, { ask, courses }] = await Promise.all([need("fees"), getSite()]);
  const [hours, included, extra, questions, ...more] = page.sections;
  return (
    <>
      <Intro plain label="Training costs" title={page.title}>
        <Rich nodes={page.lead} />
      </Intro>
      <div className="wrap fee-page">
        <FeeTable items={courses} />
        <div className="fine">
          <Rich nodes={hours?.body || []} />
        </div>
      </div>
      <section className="sky">
        <div className="wrap section split items-start">
          {[included, extra].map(
            (s, i) =>
              s && (
                <div key={s.id}>
                  <Label>{i ? "Before you pay" : "Included"}</Label>
                  <h2>{s.title}</h2>
                  <div className="mt-5">
                    <Rich nodes={s.body} />
                  </div>
                </div>
              ),
          )}
        </div>
      </section>
      <Planner />
      {questions && (
        <section className="wrap section two-col payment">
          <div>
            <h2>{questions.title}</h2>
            <Rich nodes={lead(questions.body)} />
            <Action className="link mt-4" href={ask(undefined, "Instalments")}>
              Ask about instalments
            </Action>
          </div>
          <Disclosures items={items(questions.body)} />
        </section>
      )}
      <More sections={more} />
      <Enquire title="Confirm your current fee" />
    </>
  );
}
