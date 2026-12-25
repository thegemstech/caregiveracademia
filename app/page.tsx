import {
  ArrowRight,
  Clock3,
  GraduationCap,
  MapPin,
  Wallet,
} from "lucide-react";
import { need, pageMeta } from "@/lib/meta";
import { getMoments, getPhrases } from "@/lib/activities";
import { getSite } from "@/lib/content";
import { items, photo, withoutPhotos, words } from "@/lib/rich";
import { More, Rich } from "@/components/rich";
import { Finder } from "@/components/finder";
import { Matcher } from "@/components/match";
import { Count, Depth } from "@/components/motion";
import { Moments } from "@/components/moments";
import { OpenNow } from "@/components/open-now";
import { Phrases } from "@/components/phrases";
import { Photo } from "@/components/photo";
import {
  Label,
  Action,
  SweepTitle,
  Trainer,
  Visit,
  Sequence,
  FeeTable,
  Disclosures,
} from "@/components/ui";
export const generateMetadata = () => pageMeta("home");
/** Sections in order: course finder, a practical class, fees, questions. */
export default async function Home() {
  const [page, { courses }, moments, phrases] = await Promise.all([
    need("home"),
    getSite(),
    getMoments(),
    getPhrases(),
  ]);
  const [finder, practice, costs, questions, ...more] = page.sections;
  const image = photo(page.lead);
  const practical = practice && photo(practice.body);
  const hours = courses.map((c) => c.hours).filter(Boolean);
  const lowest = Math.min(...courses.flatMap((c) => c.fee));
  return (
    <>
      <section className="paper home-hero" data-intro>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="place">
              <MapPin aria-hidden size={18} />
              Kalikanagar, Butwal
            </div>
            <h1>
              <SweepTitle>{page.title}</SweepTitle>
            </h1>
            <Rich nodes={withoutPhotos(page.lead)} />
            <div className="actions">
              <Action className="btn" href="/#match">
                Find my course <ArrowRight size={20} />
              </Action>
              <Action href="/fees">
                View fees <ArrowRight size={18} />
              </Action>
            </div>
            <OpenNow />
          </div>
          <Depth>
            <Photo
              src={image?.src || "/images/hero-1536.webp"}
              alt={image?.alt || ""}
              priority
              sizes="(min-width: 1300px) 655px, (min-width: 840px) 51vw, 96vw"
            />
            <ul className="hero-facts">
              <li>
                <GraduationCap aria-hidden />
                <span>
                  <strong>
                    <Count value={courses.length} />
                  </strong>{" "}
                  courses
                </span>
              </li>
              {hours.length > 0 && (
                <li>
                  <Clock3 aria-hidden />
                  <span>
                    <strong>
                      <Count value={Math.min(...hours)} />–
                      <Count value={Math.max(...hours)} />
                    </strong>{" "}
                    training hours
                  </span>
                </li>
              )}
              {lowest < Infinity && (
                <li>
                  <Wallet aria-hidden />
                  <span>
                    From{" "}
                    <strong>
                      NPR <Count value={lowest} />
                    </strong>
                  </span>
                </li>
              )}
            </ul>
          </Depth>
        </div>
      </section>
      <Matcher />
      {finder && <Finder title={finder.title} note={words(finder.body)} />}
      {practice && (
        <section className="sky">
          <div className="wrap section split">
            {practical && <Photo {...practical} className="corner" />}
            <div>
              <Label>How you’ll learn</Label>
              <h2>{practice.title}</h2>
              <Sequence items={items(practice.body)} />
            </div>
          </div>
        </section>
      )}
      {moments && <Moments {...moments} />}
      {phrases && (
        <section className="wrap section">
          <Phrases {...phrases} />
        </section>
      )}
      <section className="wrap section fees-home">
        <div className="section-head">
          <h2>{costs?.title || "Compare training costs"}</h2>
          <Action href="/fees">
            View all course fees <ArrowRight size={18} />
          </Action>
        </div>
        <Rich nodes={costs?.body || []} />
        <FeeTable items={courses.slice(0, 3)} compact />
        <Action href="/contact?topic=Fees#counselling">
          Confirm current fee
        </Action>
      </section>
      <div className="paper" id="about">
        <Trainer />
      </div>
      {questions && (
        <section id="faq" className="wrap section two-col">
          <div>
            <Label>Before you enrol</Label>
            <h2>{questions.title}</h2>
            <Action href="/faq" className="link mt-5">
              All questions <ArrowRight size={18} />
            </Action>
          </div>
          <Disclosures items={items(questions.body)} />
        </section>
      )}
      <More sections={more} />
      <div id="contact">
        <Visit />
      </div>
    </>
  );
}
