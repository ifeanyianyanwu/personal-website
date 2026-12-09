import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { CopyEmail } from "@/components/copy-email";
import { ThemeToggle } from "@/components/nav";
import { ViewSwitch } from "@/components/view-switch";
import { Year } from "@/components/year";
import { about, brief, contact, links, profile } from "@/content/site";
import { formatDate, getJournal, plainTitle } from "@/lib/journal";
import { getWork } from "@/lib/work";

// The default view. Title and description fall back to the root layout's.
export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * The quick read, and the site's default view at `/`: everything on one calm page, for a 30-second skim.
 * The full home lives at `/home`; `/brief` redirects here. Outside `(site)`, so it has no pen line, intro,
 * smooth scroll or site nav; it brings its own header.
 */
export default async function Brief() {
  const [work, posts] = await Promise.all([getWork(), getJournal()]);
  const projects = brief.work.flatMap((b) => {
    const entry = work.find((w) => w.slug === b.slug);
    return entry ? [{ ...b, title: entry.title, result: entry.result }] : [];
  });
  const latest = posts.slice(0, 2);
  const [degree] = about.education;

  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip bg-surface text-[1.0625rem] leading-[1.6]">
      {/* Decorative: the name set huge and pale behind the intro. */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-[46%] font-serif text-[clamp(9rem,24vw,21rem)] leading-none tracking-[-0.03em] whitespace-nowrap text-mist select-none max-md:left-0 max-md:-translate-x-3"
      >
        {profile.name.split(" ")[0]}
      </span>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:rounded-full focus:bg-cta focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-cta-fg"
      >
        Skip to content
      </a>

      <header className="relative mx-auto flex w-full max-w-[65rem] items-center justify-between gap-3 px-(--page-pad) py-4">
        <Link href="/" className="font-semibold tracking-tight">
          {profile.name}
        </Link>
        <div className="flex items-center gap-2">
          <ViewSwitch current="brief" compact />
          <ThemeToggle />
        </div>
      </header>

      <div className="relative mx-auto grid w-full max-w-[65rem] gap-14 px-(--page-pad) pt-28 pb-20 md:grid-cols-[12rem_minmax(0,40rem)] md:pt-32 lg:gap-20">
        <aside aria-label="At a glance" className="hidden flex-col gap-9 pt-[13.5rem] text-[0.95rem] leading-normal md:order-first md:flex">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-muted">Now</h2>
            <p>{brief.now.role}</p>
            <p className="mt-1 text-muted">
              {brief.now.where} Updated {brief.now.updated}.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-semibold text-muted">Latest writing</h2>
            <ul className="flex flex-col gap-2">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/journal/${p.slug}`} className="underline decoration-line-strong underline-offset-4 hover:decoration-current">
                    {plainTitle(p)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-semibold text-muted">Elsewhere</h2>
            <ul className="flex flex-col gap-2 [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_a:hover]:decoration-current">
              <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={links.cv}>CV (PDF)</a></li>
              <li><a href="/journal/rss.xml">RSS</a></li>
            </ul>
          </div>
        </aside>

        <main id="main" tabIndex={-1} className="flex flex-col gap-16 outline-none">
          <section className="flex flex-col gap-5">
            <h1 className="font-serif text-[clamp(3rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]">{brief.greeting}</h1>
            <p className="text-lede">{brief.intro}</p>
            <p>{brief.proof}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <CopyEmail className="bg-cta text-cta-fg max-sm:w-full" />
              <a
                href={links.cv}
                className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong px-6 text-[0.95rem] font-medium transition hover:border-fg/50 max-sm:w-full"
              >
                Download CV
              </a>
              <p className="text-[0.95rem] text-muted sm:ml-2">{brief.available}</p>
            </div>
            <p className="text-[0.95rem] text-muted md:hidden">
              Now: {brief.now.role} {brief.now.where}
            </p>
          </section>

          <section aria-labelledby="brief-work">
            <h2 id="brief-work" className="mb-3 text-[0.95rem] font-semibold text-muted">Selected work</h2>
            <ul className="border-b border-line">
              {projects.map((p) => (
                <Row key={p.slug} side={p.when} head={<Link href={`/work/${p.slug}`} className="link-hl justify-self-start">{p.title}</Link>}>
                  <p className="col-span-full text-muted">
                    {p.line} <span className="font-semibold text-fg">{p.result}.</span>
                  </p>
                </Row>
              ))}
            </ul>
            <p className="mt-4">
              <Link href="/work" className="link-hl">All {work.length} projects</Link>
            </p>
          </section>

          <section aria-labelledby="brief-experience">
            <h2 id="brief-experience" className="mb-3 text-[0.95rem] font-semibold text-muted">Experience</h2>
            <ul className="border-b border-line">
              {about.roles.map((r) => (
                <Row
                  key={r.org}
                  side={r.when}
                  head={
                    <p>
                      <strong className="font-semibold">{r.title}</strong>, {r.org}
                    </p>
                  }
                >
                  {brief.roles[r.org] && <p className="col-span-full text-muted">{brief.roles[r.org]}</p>}
                </Row>
              ))}
              <Row side={degree.where.slice(-4)} head={<p className="font-semibold">{degree.title}</p>} />
            </ul>
          </section>

          <section aria-labelledby="brief-writing">
            <h2 id="brief-writing" className="mb-3 text-[0.95rem] font-semibold text-muted">Writing</h2>
            <ul className="border-b border-line">
              {latest.map((p) => (
                <Row key={p.slug} side={formatDate(p.date)} head={<Link href={`/journal/${p.slug}`} className="link-hl justify-self-start">{plainTitle(p)}</Link>}>
                  <p className="col-span-full text-muted">{p.summary}</p>
                </Row>
              ))}
            </ul>
          </section>

          <section aria-labelledby="brief-life">
            <h2 id="brief-life" className="mb-3 text-[0.95rem] font-semibold text-muted">Off the clock</h2>
            <p>
              {brief.offClock} <em className="font-serif text-[1.3rem]">{profile.signature}</em>
            </p>
          </section>
        </main>
      </div>

      <footer id="contact" className="mt-auto bg-sky text-on-sky">
        <div className="mx-auto flex w-full max-w-[65rem] flex-col gap-5 px-(--page-pad) pt-16 pb-10">
          <h2 className="font-serif text-[clamp(2.5rem,5vw,3.25rem)] leading-[1.04] tracking-[-0.02em]">
            {contact.headline.lead} {contact.headline.accent}
          </h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
            <a href={`mailto:${profile.email}`} className="text-lg break-all underline decoration-current/30 underline-offset-4 hover:decoration-current">
              {profile.email}
            </a>
            <CopyEmail className="bg-on-sky text-sky max-sm:w-full" />
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="underline decoration-current/30 underline-offset-4 hover:decoration-current">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer" className="underline decoration-current/30 underline-offset-4 hover:decoration-current">GitHub</a>
            <a href={links.cv} className="underline decoration-current/30 underline-offset-4 hover:decoration-current">CV (PDF)</a>
          </div>
          <p className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm">
            <span>
              © <Year /> {profile.name}
            </span>
            <Link href="/home" className="font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current">
              See the full site
            </Link>
          </p>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}

/** A ruled list row: the item on the left, a date or year on the right, details beneath. */
function Row({ head, side, children }: { head: React.ReactNode; side: string; children?: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-4">
      {head}
      <span className="text-sm whitespace-nowrap text-muted">{side}</span>
      {children}
    </li>
  );
}
