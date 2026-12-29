import type { Metadata } from "next";
import { Marker } from "../../../components/ui/Marker";
import { type RuledRow, RuledRows } from "../../../components/ui/RuledRows";
import { Tape } from "../../../components/ui/Tape";
import { pageAlternates } from "../../../lib/alternates";
import { OG_SIZE, ogImageUrl } from "../../../lib/og-url";

const DESCRIPTION = "What this site knows about you, where it goes and how to have it deleted.";

export const metadata: Metadata = {
  title: "Privacy",
  description: DESCRIPTION,
  alternates: pageAlternates("/privacy"),
  openGraph: {
    title: "Privacy · Davide Imola",
    description: DESCRIPTION,
    url: "https://davideimola.dev/privacy",
    images: [
      {
        url: ogImageUrl({
          title: "Privacy",
          category: "site",
          path: "/privacy",
          lead: DESCRIPTION,
        }),
        ...OG_SIZE,
      },
    ],
  },
};

// Every claim here is something the site, newsletter-svc or its cluster does:
// change it, and UPDATED, in the same PR that changes one of them.
const UPDATED = "29 December 2026";

const ROWS: RuledRow[] = [
  {
    label: "In short",
    body: "No account, no ads, no cookies set by this site. I only get your name or your email if you type them into a form.",
  },
  {
    label: "Who is responsible",
    body: (
      <>
        Me, Davide Imola, in Verona, Italy. For anything on this page, write to{" "}
        <a href="mailto:hello@davideimola.dev">hello@davideimola.dev</a>.
      </>
    ),
  },
  {
    label: "Contact form",
    body: (
      <>
        <p>
          Your name, email address and message reach my mailbox, on Apple's iCloud, through{" "}
          <a href="https://resend.com/legal/privacy-policy">Resend</a>, which keeps its own copy for
          a limited time. I use them only to answer you, and they stay in my mailbox until I delete
          them.
        </p>
        <p>The legal basis is my legitimate interest in answering the people who write to me.</p>
      </>
    ),
  },
  {
    label: "Newsletter",
    body: (
      <>
        <p>
          <a href="https://agentonguard.substack.com">Agent on Guard</a> lives on Substack. You
          subscribe there, not here: Substack stores your address, sends the emails and measures
          them, opens included, under <a href="https://substack.com/privacy">its privacy policy</a>.
          I see the list of subscribers and those numbers. This site receives nothing.
        </p>
        <p>
          If you subscribed to the earlier newsletter on this site, your address is still on a
          server I run myself, in Germany, with when you subscribed and when you confirmed. It has
          not been moved to Substack. The legal basis is your consent.
        </p>
        <p>
          Its issues were sent from that same server, with no tracking pixel and no tracked links: I
          do not know whether you open one or what you click. I do see whether it was delivered, and
          that record is deleted after 30 days. Like any web server, mine logs the IP address of
          whoever opens a confirmation or unsubscribe link.
        </p>
        <p>
          The list is backed up, encrypted, to{" "}
          <a href="https://www.backblaze.com/company/policy/privacy">Backblaze</a> in the
          Netherlands. Backups are kept for about 90 days.
        </p>
        <p>
          Every issue has an unsubscribe link, and it works at once. After that I keep your address
          only so that nothing reaches you again. Ask me and I will delete it entirely; it then
          leaves the backups as they expire.
        </p>
      </>
    ),
  },
  {
    label: "Bot check",
    body: (
      <>
        The contact form is protected by{" "}
        <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare Turnstile</a>. It
        loads with the contact page and reads your IP address and some technical details of your
        browser to tell people from bots.
      </>
    ),
  },
  {
    label: "Comments",
    body: (
      <>
        <p>
          Comments under the posts are GitHub Discussions, shown through{" "}
          <a href="https://github.com/giscus/giscus/blob/main/PRIVACY-POLICY.md">giscus</a>. When
          you scroll near them, your browser contacts giscus and GitHub. Commenting takes a GitHub
          account, and what you write is public and falls under{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub's privacy statement
          </a>
          .
        </p>
        <p>
          Reactions and comments from dev.to are fetched by this site's server, avatars included, so
          your browser never contacts dev.to unless you follow a link to it.
        </p>
      </>
    ),
  },
  {
    label: "Covers on /now",
    body: (
      <>
        The covers of what I am reading and playing on <a href="/now">the now page</a> load straight
        from the sites that publish them, such as Google Books, IGDB or Panini. Those sites see your
        IP address, as they would if you visited them.
      </>
    ),
  },
  {
    label: "Statistics",
    body: (
      <>
        <p>
          <a href="https://umami.is/privacy">Umami</a> counts page views, where they came from and
          the kind of browser and device, without cookies and without following you to other sites.
          It also counts a few actions, such as a click through to the newsletter, a sent message, a
          CV download or a click on a talk's rating link, never with an address, a name or a message
          attached. Its script is served from this domain.
        </p>
        <p>
          <a href="https://vercel.com/docs/speed-insights/privacy-policy">Vercel Speed Insights</a>{" "}
          measures how fast the pages load, with the page, the browser, the kind of device and the
          country.
        </p>
        <p>
          The legal basis is my legitimate interest in knowing what gets read and whether the site
          works.
        </p>
      </>
    ),
  },
  {
    label: "Hosting",
    body: (
      <>
        The site runs on <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, which keeps
        technical logs of the requests it serves, IP addresses included, to run the service and keep
        it secure.
      </>
    ),
  },
  {
    label: "In your browser",
    body: "This site sets no cookies. If you pick the light or dark theme by hand, your browser remembers it, and until you close the tab it remembers that you have already seen the home page's photo animation. Neither is sent to me. Turnstile, giscus and GitHub may store something of their own.",
  },
  {
    label: "Outside the EU",
    body: "Resend, Cloudflare, GitHub, Google, Apple, Vercel, Umami, Backblaze and Substack are not EU companies, so some of this data may be handled outside the European Union, under the terms each of them publishes.",
  },
  {
    label: "Your rights",
    body: (
      <>
        You can ask me for a copy of your data, to correct it, to delete it or to stop using it, and
        you can withdraw your consent to the newsletter at any time. An email is enough. If you
        think I got something wrong, you can also complain to the{" "}
        <a href="https://www.garanteprivacy.it">Garante</a>, the Italian data protection authority.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div className="max-w-[1136px] mx-auto px-4 sm:px-8 pt-10 md:pt-10">
      <header className="flex flex-col items-start gap-5 max-w-[820px]">
        <Tape tilt={0}>Privacy</Tape>
        <h1 className="m-0 font-sans font-bold text-fg text-[42px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.045em]">
          As little as <Marker>possible.</Marker>
        </h1>
        <p className="m-0 font-sans text-[18px] sm:text-[20px] leading-[1.5] text-fg-muted">
          {DESCRIPTION}
        </p>
        <p className="m-0 font-mono text-[13px] text-fg-subtle">Updated {UPDATED}</p>
      </header>

      <RuledRows rows={ROWS} />
    </div>
  );
}
