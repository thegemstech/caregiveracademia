import { Action, Intro } from "@/components/ui";
import { Rich } from "@/components/rich";
import { getSite } from "@/lib/content";
import { need } from "@/lib/meta";
import { tel } from "@/lib/site";

export async function Policy({ slug }: { slug: string }) {
  const [page, { branch }] = await Promise.all([need(slug), getSite()]);
  return (
    <>
      <Intro title={page.title} label="Caregiver Academia Butwal">
        <Rich nodes={page.lead} />
      </Intro>
      <div className="wrap section document">
        <nav className="contents" aria-label="On this page">
          <strong>On this page</strong>
          {page.sections.map((s) => (
            <a key={s.id} href={"#" + s.id}>
              {s.title}
            </a>
          ))}
        </nav>
        <article className="article policy">
          {page.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              <Rich nodes={s.body} />
            </section>
          ))}
          <address>
            <a href={"mailto:" + branch.email}>{branch.email}</a>
            <br />
            Hotline (Business WhatsApp){" "}
            <a href={tel(branch.admissions)}>{branch.admissions}</a>
            <br />
            Support <a href={tel(branch.support)}>{branch.support}</a>
            <br />
            {branch.address.replace(/Nepal$/, "Lumbini Province, Nepal")}
          </address>
          <Action href="/contact">Contact Butwal</Action>
        </article>
      </div>
    </>
  );
}
