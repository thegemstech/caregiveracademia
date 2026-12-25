"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  ExternalLink,
  MapPin,
  Phone,
  Plus,
  MessageCircle,
  CalendarDays,
} from "lucide-react";
import { detail, price, time, type Course } from "@/lib/courses";
import { tel } from "@/lib/site";
import { slugify, type Item } from "@/lib/rich";
import { Rich } from "./rich";
import { useSite } from "./site";
import { CoursePhoto } from "./motion";
import { Photo } from "./photo";
import { OpenNow } from "./open-now";

type ActionProps = {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
};
export function Action({
  href,
  children,
  className = "link",
  label,
}: ActionProps) {
  if (/^https?:/.test(href))
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label ? label + " (opens in a new tab)" : undefined}
        className={className}
      >
        {children}
        <ExternalLink size={15} aria-hidden />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  if (/^(tel|mailto):/.test(href))
    return (
      <a href={href} aria-label={label} className={className}>
        {children}
      </a>
    );
  return (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  );
}
export function Brand({ onNavigate }: { onNavigate?: () => void } = {}) {
  return (
    <Link
      onClick={onNavigate}
      href="/"
      aria-label="Caregiver Academia Butwal home"
      className="brand"
    >
      <img
        src="/images/logo.webp"
        width={1024}
        height={337}
        alt="Caregiver Academia"
      />
      <span>Butwal</span>
    </Link>
  );
}
export function Sweep({ children }: { children: ReactNode }) {
  return (
    <span className="sweep">
      {children}
      <svg
        viewBox="0 0 220 19"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M3 15Q81 -7 201 5Q219 7 219 10Q218 11 201 10Q89 3 6 19Q-2 20 3 15"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
/** The page title with the brand underline on its last word. */
export function SweepTitle({ children }: { children: string }) {
  const [, start, last] = children.match(/^(.*\s)?(\S+)$/) || [];
  return (
    <>
      {start}
      <Sweep>{last || children}</Sweep>
    </>
  );
}
export function Label({ children }: { children: ReactNode }) {
  return <div className="kicker">{children}</div>;
}
export function Intro({
  label,
  title,
  children,
  plain = false,
}: {
  label: string;
  title: string;
  children?: ReactNode;
  plain?: boolean;
}) {
  return (
    <section className={"intro " + (plain ? "" : "paper")} data-intro>
      <div className="wrap">
        <Label>{label}</Label>
        <h1>{title}</h1>
        {children && <div className="lede">{children}</div>}
      </div>
    </section>
  );
}
export function Breadcrumb({
  parent,
  href,
  title,
}: {
  parent: string;
  href: string;
  title: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <Link href="/">Home</Link>
      <ChevronRight />
      <Link href={href}>{parent}</Link>
      <ChevronRight />
      <span aria-current="page">{title}</span>
    </nav>
  );
}
export function Disclosures({
  items,
  first = false,
}: {
  items: Item[];
  first?: boolean;
}) {
  return (
    <div className="questions">
      {items.map(({ title, body }, i) => (
        <details key={title} open={first && i === 0}>
          <summary>
            {title}
            <Plus size={20} />
          </summary>
          <Rich nodes={body} />
        </details>
      ))}
    </div>
  );
}
export function Sequence({
  items,
  numbered = true,
}: {
  items: Item[];
  numbered?: boolean;
}) {
  return (
    <ol className={numbered ? "sequence" : "sequence plain"}>
      {items.map(({ title, body }) => (
        <li key={title}>
          <div>
            <h3>{title}</h3>
            <Rich nodes={body} />
          </div>
        </li>
      ))}
    </ol>
  );
}
export function CourseCard({
  course: c,
  choice,
  first,
}: {
  course: Course;
  choice?: ReactNode;
  /** The top card on a page loads its photo at once. */
  first?: boolean;
}) {
  const { year } = useSite();
  return (
    <article className="course-card">
      <Link className="card-photo" href={detail(c)} tabIndex={-1} aria-hidden>
        <CoursePhoto slug={c.slug}>
          <Photo
            src={c.image}
            alt={c.alt}
            priority={first}
            sizes="(min-width: 1280px) 385px,(min-width: 980px) 31vw,(min-width: 640px) 46vw, 95vw"
          />
        </CoursePhoto>
      </Link>
      <div className="course-body">
        <div className="duration">
          <Clock3 size={16} />
          {time(c)}
        </div>
        <h3>
          <Link href={detail(c)}>{c.title}</Link>
        </h3>
        <p>{c.focus}</p>
        <div className="fee">
          {year} fee <span>·</span> <strong>{price(c)}</strong>
        </div>
        <div className="card-actions">
          <Action href={detail(c)} label={"View course, " + c.title}>
            View course
            <ChevronRight size={17} />
          </Action>
          {choice}
        </div>
      </div>
    </article>
  );
}
export function FeeTable({
  items,
  compact = false,
}: {
  items: Course[];
  compact?: boolean;
}) {
  const { year, ask } = useSite();
  return (
    <table className="fees-table">
      <caption>{year} published fees</caption>
      <thead>
        <tr>
          <th scope="col">Course</th>
          <th scope="col">Training time</th>
          <th scope="col">Fee (NPR)</th>
          {!compact && (
            <th scope="col">
              <span className="sr-only">Enquire on WhatsApp</span>
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {items.map((c) => (
          <tr key={c.slug}>
            <th scope="row">
              <Link href={detail(c)}>{c.title}</Link>
            </th>
            <td>{time(c)}</td>
            <td>{price(c)}</td>
            {!compact && (
              <td>
                <Action
                  href={ask(c, "Fees")}
                  label={"Confirm fee for " + c.title + " on WhatsApp"}
                >
                  <MessageCircle size={17} />
                  Confirm fee
                </Action>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
/** The fee table for courses named in guide text, such as [fees: cna, israel]. */
export function Quick({ names }: { names: string[] }) {
  const { courses } = useSite();
  const found = courses.filter((c) =>
    names.some((n) => [c.slug, slugify(c.short)].includes(slugify(n))),
  );
  if (!found.length) return null;
  return (
    <>
      {found.map((c) => (
        <p key={c.slug}>
          <strong>{c.short}</strong> · {c.focus}
        </p>
      ))}
      <FeeTable items={found} compact />
    </>
  );
}
export function Trainer({ full = false }: { full?: boolean }) {
  const t = useSite().team[0];
  if (!t) return null;
  return (
    <section className={"trainer " + (full ? "" : "wrap section")} id="team">
      <Photo
        src={t.image}
        alt={t.name}
        sizes="(min-width: 800px) 320px, 70vw"
        priority={full}
      />
      <div>
        <Label>{full ? "Campus leadership" : "Meet your lead trainer"}</Label>
        <h2>{t.name}</h2>
        <h3>{t.role}</h3>
        <Rich nodes={t.bio} />
        {!full && (
          <Action href="/about#team">
            Meet the team <ArrowRight size={18} />
          </Action>
        )}
      </div>
    </section>
  );
}
export function Address() {
  const { branch } = useSite();
  return (
    <div className="address">
      <p>
        <MapPin />
        {branch.address}
      </p>
      <p>
        <Clock3 />
        <span>
          {branch.hours}
          <br />
          {branch.closed} · Nepal time
          <OpenNow />
        </span>
      </p>
      <p>
        <Phone />
        <a href={tel(branch.admissions)}>{branch.admissions}</a>
      </p>
    </div>
  );
}
export function Visit() {
  const { branch } = useSite();
  return (
    <section className="sky">
      <div className="wrap visit">
        <div>
          <Label>Kalikanagar, Butwal</Label>
          <h2>Visit the campus</h2>
          <Action href={branch.map} className="btn">
            <MapPin size={18} />
            Get directions
          </Action>
        </div>
        <Address />
      </div>
    </section>
  );
}
export function Enquire({
  title = "Have a question?",
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  const { branch } = useSite();
  return (
    <section className="sky">
      <div className="wrap section flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2>{title}</h2>
          {children}
        </div>
        <div className="actions">
          <Action href="/contact#counselling" className="btn">
            <MessageCircle size={18} />
            Free counselling
          </Action>
          <Action href={tel(branch.admissions)}>
            <Phone size={18} />
            {branch.admissions}
          </Action>
        </div>
      </div>
    </section>
  );
}
export function NextBatch({ course: c }: { course: Course }) {
  const { ask } = useSite();
  return (
    <Action href={ask(c, "Class schedule")}>
      <CalendarDays size={18} />
      {c.slug === "kaigo-japan"
        ? "Ask about the next Kaigo batch"
        : "Ask about the next batch"}
    </Action>
  );
}
