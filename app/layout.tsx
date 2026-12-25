import "./globals.css";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";
import Link from "next/link";
import { Header, MobileActions } from "@/components/navigation";
import { Action, Brand } from "@/components/ui";
import { SiteProvider } from "@/components/site";
import { getSiteData } from "@/lib/content";
import { detail } from "@/lib/courses";
import { readHours, schemaHours } from "@/lib/hours";
import { tel, type SiteData } from "@/lib/site";
import { origin } from "@/lib/meta";

const photos = "https://res.cloudinary.com";

function Footer({ data }: { data: SiteData }) {
  const { branch, courses, footer, legal } = data;
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>{branch.address}</p>
            <p>
              {branch.hours}
              <br />
              {branch.closed}
            </p>
            <Action href={branch.map}>Get directions</Action>
          </div>
          <div>
            <h3>Training programmes</h3>
            {courses.map((c) => (
              <Link key={c.slug} href={detail(c)}>
                {c.short}
              </Link>
            ))}
          </div>
          <div>
            <h3>{footer.heading}</h3>
            {footer.links.map((l) => (
              <Action key={l.path + l.name} href={l.path} className="">
                {l.name}
              </Action>
            ))}
          </div>
          <div>
            <h3>Get in touch</h3>
            <p>Admissions</p>
            <a href={tel(branch.admissions)}>{branch.admissions}</a>
            <p>Student support</p>
            <a href={tel(branch.support)}>{branch.support}</a>
            <a className="mail" href={"mailto:" + branch.email}>
              {branch.email}
            </a>
          </div>
        </div>
        <div className="credits">
          <span>{footer.credit || "Operated by " + branch.operator}</span>
          <div className="flex gap-6">
            {legal.map((l) => (
              <Action key={l.path} href={l.path} className="">
                {l.name}
              </Action>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
export default async function Layout({ children }: { children: ReactNode }) {
  const data = await getSiteData();
  // Course photos come from another address. Open that connection early.
  if (data.courses.some((c) => c.image.startsWith(photos))) preconnect(photos);
  const { branch } = data;
  const week = readHours(branch.hours);
  const org = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": origin + "/#institute",
    name: branch.name,
    url: origin,
    logo: origin + "/images/logo.webp",
    image: origin + "/cover.jpg",
    telephone: branch.admissions,
    email: branch.email,
    hasMap: branch.map,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address
        .split(/\s*,\s*/)
        .slice(0, 2)
        .join(", "),
      addressLocality: "Butwal",
      addressRegion: "Lumbini",
      addressCountry: "NP",
    },
    ...(week && { openingHours: schemaHours(week) }),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: branch.support,
        contactType: "Student support",
      },
    ],
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteProvider data={data}>
          <Header />
          <main id="main">{children}</main>
          <MobileActions />
          <Footer data={data} />
        </SiteProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
        />
      </body>
    </html>
  );
}
