import { Suspense } from "react";
import { Phone, MapPin, MessageCircle, Mail } from "lucide-react";
import { Label, Action, Address } from "@/components/ui";
import { Composer, Draft } from "@/components/enquiry";
import { More, Rich } from "@/components/rich";
import { getSite } from "@/lib/content";
import { need, pageMeta } from "@/lib/meta";
import { tel } from "@/lib/site";
export const generateMetadata = () =>
  pageMeta("contact", "/images/advice-760.webp");
/** Sections in order: admissions, student support, counselling. */
export default async function Page() {
  const [page, { branch, ask }] = await Promise.all([
    need("contact"),
    getSite(),
  ]);
  const [admissions, support, counsellor, ...more] = page.sections;
  return (
    <>
      <section className="wrap section contact-grid">
        <div>
          <Label>Contact us</Label>
          <h1>{page.title}</h1>
          <Rich nodes={page.lead} />
          <div className="contact-row">
            <h2>{admissions?.title || "Admissions"}</h2>
            <Rich nodes={admissions?.body || []} />
            <div className="actions">
              <Action href={tel(branch.admissions)}>
                <Phone size={18} />
                {branch.admissions}
              </Action>
              <Action href={ask()}>
                <MessageCircle size={18} />
                WhatsApp
              </Action>
            </div>
          </div>
          <div className="contact-row" id="support">
            <h2>{support?.title || "Current student support"}</h2>
            <Rich nodes={support?.body || []} />
            <Action
              href={tel(branch.support)}
              label={"Call current student support " + branch.support}
            >
              <Phone size={18} />
              {branch.support}
            </Action>
          </div>
          <Action className="link mail" href={"mailto:" + branch.email}>
            <Mail size={18} />
            {branch.email}
          </Action>
        </div>
        <aside className="sky visit-card">
          <Label>Campus visits</Label>
          <h2>Kalikanagar</h2>
          <Address />
          <Action href={branch.map} className="btn">
            <MapPin size={17} />
            Get directions
          </Action>
        </aside>
      </section>
      <section className="paper" id="counselling">
        <div className="wrap section two-col">
          <div>
            <Label>Free counselling</Label>
            <h2>{counsellor?.title || "Ask a counsellor"}</h2>
            <div className="mt-5">
              <Rich nodes={counsellor?.body || []} />
            </div>
          </div>
          <Suspense
            fallback={<Draft initial="" initialTopic="Fees and schedules" />}
          >
            <Composer />
          </Suspense>
        </div>
      </section>
      <More sections={more} />
    </>
  );
}
