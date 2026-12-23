import type { ReactNode } from "react";
import AreasCycle from "./components/AreasCycle";
import Reveal from "./components/Reveal";
import ScrollProgress from "./components/ScrollProgress";
import {
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  TWITTER_HANDLE,
  TWITTER_URL,
} from "./site";

const ANTP_DESCRIPTION =
  "An agent for every part of your life, plus a social layer to connect, network or scroll. It builds a model of your body, mind and money and spots patterns you'd miss on your own.";

const link =
  "underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--ink)]";

const HEADLINE = "A platform for those who want to grow in a time where all it takes is a will.";

const antpScreens = [
  {
    src: "/screens/antp-dashboard.jpg",
    alt: "ANTP home screen showing quality of life, body, nutrition, goals and work cards",
    caption: "Your day at a glance",
  },
  {
    src: "/screens/antp-life-areas.jpg",
    alt: "ANTP screen with tiles for finances, training, steps, customization, settings and the agent",
    caption: "A tile for each area",
  },
  {
    src: "/screens/antp-nutrition.jpg",
    alt: "ANTP nutrition screen with macros and micronutrients labeled as estimates",
    caption: "Food, in plain numbers",
  },
  {
    src: "/screens/antp-stress.jpg",
    alt: "ANTP stress screen with charts from the body and from journal writing, marked not a diagnosis",
    caption: "Stress, honestly labeled",
  },
];

type Shot = { src: string; alt: string; caption: string };

const socialScreens: Shot[] = [
  {
    src: "/screens/antp-social-friends.jpg",
    alt: "ANTP social feed with stories, posts and friends who are already on the app",
    caption: "Your friends are already here",
  },
  {
    src: "/screens/antp-social-stories.jpg",
    alt: "ANTP story with a music card and quick emoji reactions",
    caption: "Stories, with music and reactions",
  },
  {
    src: "/screens/antp-social-tapes.jpg",
    alt: "ANTP Tapes, a vertical video feed with likes, comments and shares",
    caption: "Tapes, a feed to scroll",
  },
];

function Shots({ items, cols, round = "rounded-sm" }: { items: Shot[]; cols: string; round?: string }) {
  return (
    <ul
      className={`-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 ${cols}`}
    >
      {items.map((sc) => (
        <li key={sc.src} className="min-w-[70%] snap-center sm:min-w-0">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sc.src}
              alt={sc.alt}
              decoding="async"
              width={600}
              height={775}
              className={`w-full border border-[var(--rule)] bg-[var(--paper)] ${round}`}
            />
            <figcaption className="mt-3 text-sm text-[var(--ink-dim)]">{sc.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

const faqs = [
  {
    q: "What is Voidback?",
    a: "A company building a platform for people who want to grow. We use AI to make everyday problems simpler.",
  },
  {
    q: "What is ANTP?",
    a: "Our first product: an agent for every part of your life, plus a social layer to connect, network or scroll. It is with beta testers now, and their feedback drives every change.",
  },
  {
    q: "What makes it different?",
    a: "Most AI sees one slice of you. Our models see all of it, together. We know nothing about you, and everything vanishes when you ask.",
  },
  {
    q: "Can I leave?",
    a: "Yes, any time. Or never join. Everything vanishes when you ask.",
  },
];


// Both founders have equal standing: same markup, same styling, same data.
const founders = [
  {
    name: "Mohamed Tah",
    linkedin: "https://www.linkedin.com/in/mohamed-tah-7a73393b1/",
  },
  {
    name: "Ali Elnefeidi",
    linkedin: "https://www.linkedin.com/in/ali-elnefeidi-11478923b",
  },
];
const founderId = (name: string) =>
  `${SITE_URL}/#${name.toLowerCase().replace(/\s+/g, "-")}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "Voidback, Inc.",
      url: SITE_URL,
      slogan: SITE_TAGLINE,
      description: SITE_DESCRIPTION,
      foundingDate: "2026",
      sameAs: [TWITTER_URL, LINKEDIN_URL],
      founder: founders.map((f) => ({ "@id": founderId(f.name) })),
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/logo.png`,
        contentUrl: `${SITE_URL}/logo.png`,
        width: 464,
        height: 520,
        caption: "Voidback logo",
      },
      image: { "@id": `${SITE_URL}/#logo` },
      knowsAbout: [
        "Artificial intelligence",
        "Personal context models",
        "Personal finance",
        "Health pattern detection",
        "Mental and emotional wellbeing",
        "Habits and recovery",
        "Productivity",
        "Social platforms",
        "Privacy-preserving embeddings",
      ],
    },
    ...founders.map((f) => ({
      "@type": "Person",
      "@id": founderId(f.name),
      name: f.name,
      jobTitle: "Founder",
      url: f.linkedin,
      sameAs: [f.linkedin],
      worksFor: { "@id": `${SITE_URL}/#organization` },
    })),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: `${SITE_NAME} — ${SITE_TAGLINE}`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@id": `${SITE_URL}/#logo` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://antplatform.ai/#product",
      name: "ANTP",
      url: "https://antplatform.ai",
      applicationCategory: "ProductivityApplication",
      description: ANTP_DESCRIPTION,
      inLanguage: "en",
      creator: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

// One screen, one idea: a short title, at most one sentence, one visual.
function Scene({
  id,
  title,
  sub,
  children,
  band = false,
}: {
  id: string;
  title: string;
  sub?: string;
  children?: ReactNode;
  band?: boolean;
}) {
  const hid = `h-${id}`;
  return (
    <section
      id={id}
      aria-labelledby={hid}
      className={`scene relative flex min-h-svh w-full items-center overflow-hidden border-t border-[var(--rule)] ${
        band ? "bg-[var(--band)]" : ""
      }`}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-28">
        <Reveal>
          <h2
            id={hid}
            className="max-w-4xl font-serif text-5xl font-medium leading-[1.02] text-[var(--ink)] sm:text-7xl"
          >
            {title}
          </h2>
          {sub && (
            <p className="mt-8 max-w-xl text-lg text-[var(--ink-dim)] sm:text-2xl">{sub}</p>
          )}
        </Reveal>
        {children && (
          <Reveal className="mt-12" delay={0.15}>
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}

// Flip to false to show the full site. While true, visitors see only the banner.
const UNDER_DEVELOPMENT = true;

export default function Home() {
  if (UNDER_DEVELOPMENT) {
    return (
      <main className="relative flex min-h-svh flex-col items-center justify-center px-6">
        <span className="tick tl" aria-hidden="true" />
        <span className="tick tr" aria-hidden="true" />
        <span className="tick bl" aria-hidden="true" />
        <span className="tick br" aria-hidden="true" />

        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt=""
            width={464}
            height={520}
            fetchPriority="high"
            className="h-20 w-auto sm:h-24"
          />
          <h1 className="mt-8 font-serif text-4xl font-medium tracking-tight text-[var(--ink)] sm:text-6xl">
            Voidback
          </h1>
          <p className="mono mt-3 text-[11px] text-[var(--ink-dim)]">Financial Services</p>

          <div className="mt-12 h-px w-56 bg-[var(--rule)]" aria-hidden="true">
            <div className="build-bar h-px w-1/4 bg-[var(--ink)]" />
          </div>

          <p className="mono mt-6 flex items-center gap-3 text-xs text-[var(--ink)]">
            <span className="status-dot" aria-hidden="true" />
            Under construction
          </p>
        </div>

        <p className="mono absolute bottom-8 text-[10px] text-[var(--ink-dim)]">
          © 2026 Voidback, Inc.
        </p>
      </main>
    );
  }
  return <FullSite />;
}

function FullSite() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollProgress />

      {/* ---------- notice ---------- */}
      <div className="mono border-b border-[var(--rule)] bg-[var(--band)] px-6 py-2 text-center text-[11px] text-[var(--ink-dim)]">
        Site under development
      </div>

      {/* ---------- header ---------- */}
      <header className="border-b border-[var(--rule)] px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Voidback logo"
            fetchPriority="high"
            decoding="async"
            width={464}
            height={520}
            className="logo-inv h-9 w-auto"
          />
          <p className="font-serif text-2xl text-[var(--ink)]">Voidback</p>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center">
        {/* ---------- 1. hero ---------- */}
        <section className="scene relative w-full overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] items-center justify-center bg-[var(--accent)] md:flex"
            aria-hidden="true"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" width={464} height={520} className="logo-white h-40 w-auto" />
          </div>
          <div className="relative z-10 mx-auto grid min-h-[calc(100svh-4.5rem)] w-full max-w-5xl items-center gap-10 px-6 py-12">
            <div className="max-w-xl">
              <h1 className="font-serif text-4xl font-normal leading-[1.1] text-[var(--ink)] sm:text-6xl">
                {HEADLINE.split(" ").map((w, i) => (
                  <span key={i}>
                    <span className="hero-word" style={{ ["--d" as string]: `${0.1 + i * 0.07}s` }}>
                      {w}
                    </span>{" "}
                  </span>
                ))}
              </h1>
              <p
                className="hero-in mt-8 max-w-md text-xl text-[var(--ink-dim)] sm:text-2xl"
                style={{ ["--d" as string]: "1.4s" }}
              >
                AI for the hard parts of life.
              </p>
              <a
                href="#areas"
                className="hero-in mt-10 inline-flex items-center gap-2 text-base font-medium text-[var(--ink)] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-[var(--ink)]"
                style={{ ["--d" as string]: "1.8s" }}
              >
                See how
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v16M5 13l7 7 7-7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- 2. areas ---------- */}
        <Scene id="areas" title="One platform for every part of your life." band>
          <AreasCycle />
        </Scene>

        {/* ---------- 2b. within ---------- */}
        <Scene
          id="within"
          title="How did you sleep before your last bad day?"
        />

        {/* ---------- 4. ANTP ---------- */}
        <Scene id="antp" title="Meet ANTP." sub="Friends, stories and an Agent." band>
          <a
            href="https://antplatform.ai"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-base font-medium text-[var(--ink)] ${link}`}
          >
            antplatform.ai
          </a>
          <p className="mono mt-4 text-xs text-[var(--ink-dim)]">Free on iPhone</p>
        </Scene>

        {/* ---------- 4b. the agent ---------- */}
        <Scene
          id="agent"
          title="An agent for every part of life."
          sub="It finds patterns you can't, like how food, sleep, stress or a new medication connect."
        >
          <Shots items={antpScreens} cols="sm:grid-cols-4" />
        </Scene>

        {/* ---------- 4c. the social layer ---------- */}
        <Scene id="social" title="And people to share it with." band>
          <Shots items={socialScreens} cols="sm:grid-cols-3" round="rounded-[12.5%/5.8%] border-0" />
        </Scene>

        {/* ---------- 5. control ---------- */}
        <Scene id="control" title="You decide what stays.">
          <ul className="max-w-xl divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-left">
            {["Leave any time.", "Everything vanishes when you ask.", "Stay anonymous."].map((t, i) => (
              <li key={t} className="flex items-center gap-4 py-5">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path
                    d="M7 12.5l3.2 3.2L17 9"
                    pathLength={1}
                    className="draw"
                    style={{ ["--d" as string]: `${0.4 + i * 0.4}s` }}
                  />
                </svg>
                <span
                  className="rise font-serif text-2xl text-[var(--ink)] sm:text-4xl"
                  style={{ ["--d" as string]: `${i * 0.4}s` }}
                >
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </Scene>

        {/* ---------- 6. scope ---------- */}
        <Scene id="scope" title="The whole stack." band>
          <ul className="grid max-w-2xl gap-4 sm:grid-cols-2">
            {["Software", "Hardware"].map((name) => (
              <li
                key={name}
                className="cell flex min-h-48 flex-col justify-end bg-white p-8"
              >
                <p className="cell-text font-serif text-3xl sm:text-4xl">{name}</p>
              </li>
            ))}
          </ul>
        </Scene>

        {/* ---------- 6b. courage ---------- */}
        <Scene
          id="courage"
          title="We chose the hard one."
          sub="The difficulty is the reason."
        />

        {/* ---------- 7. loop ---------- */}
        <section
          id="loop"
          aria-labelledby="h-loop"
          className="scene flex min-h-svh w-full items-center border-t border-[var(--rule)]"
        >
          <div className="mx-auto w-full max-w-5xl px-6 py-24">
            <Reveal>
              <h2 id="h-loop" className="font-serif text-5xl font-medium leading-[1.02] text-[var(--ink)] sm:text-7xl">
                You speak. We ship.
              </h2>
              <p className="mt-10 font-serif text-3xl text-[var(--ink)] sm:text-5xl" aria-label="Launch, listen, fix, update">
                {["Launch.", "Listen.", "Fix.", "Update."].map((w, i) => (
                  <span key={w}>
                    <span className="cyc" style={{ ["--d" as string]: `${i * 1.5}s` }}>
                      {w}
                    </span>{" "}
                  </span>
                ))}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- 8. team ---------- */}
        <Scene id="team" title="Two founders. All in." band>
          <ul className="grid max-w-lg grid-cols-2 gap-8">
            {founders.map((f) => (
              <li key={f.name}>
                <a
                  href={f.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-serif text-2xl text-[var(--ink)] sm:text-3xl ${link}`}
                >
                  {f.name}
                </a>
                <span className="mt-2 block text-xs font-medium uppercase tracking-[0.2em] text-[var(--ink-dim)]">
                  Founder
                </span>
              </li>
            ))}
          </ul>
        </Scene>

        {/* ---------- 9. questions ---------- */}
        <section
          id="questions"
          aria-labelledby="h-questions"
          className="scene w-full border-t border-[var(--rule)]"
        >
          <div className="mx-auto w-full max-w-5xl px-6 py-24">
            <Reveal>
              <h2
                id="h-questions"
                className="mb-10 font-serif text-5xl font-medium text-[var(--ink)] sm:text-6xl"
              >
                Questions
              </h2>
              <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-1">
                    <summary className="flex items-center justify-between gap-4 py-4 font-serif text-lg text-[var(--ink)] sm:text-xl">
                      {f.q}
                      <span aria-hidden="true" className="plus shrink-0 text-2xl leading-none text-[var(--ink-dim)]">
                        +
                      </span>
                    </summary>
                    <p className="pb-5 text-base leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        {/* ---------- 9. start ---------- */}
        <Scene id="start" title="Start with ANTP.">
          <a
            href="https://antplatform.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="cta mono inline-flex items-center gap-3 bg-[var(--accent)] px-7 py-4 text-sm font-medium text-white"
          >
            antplatform.ai
            <span aria-hidden="true">→</span>
          </a>
        </Scene>
      </main>

      <footer className="w-full border-t border-[var(--rule)] bg-[var(--band)] px-6 py-8 text-sm text-[var(--ink-dim)]">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Voidback, Inc. A Delaware C corporation.</p>
          <ul className="flex gap-6">
            <li>
              <a href={TWITTER_URL} target="_blank" rel="me noopener noreferrer" className={link}>
                @{TWITTER_HANDLE} on X
              </a>
            </li>
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="me noopener noreferrer" className={link}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
