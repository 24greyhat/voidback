import type { ReactNode } from "react";
import CompoundChart from "./components/CompoundChart";
import EmbeddingBars from "./components/EmbeddingBars";
import FeedbackLoop from "./components/FeedbackLoop";
import PeopleGraph from "./components/PeopleGraph";
import Reveal from "./components/Reveal";
import StreamsGraph from "./components/StreamsGraph";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, LINKEDIN_URL, TWITTER_HANDLE, TWITTER_URL } from "./site";

const ANTP_DESCRIPTION =
  "Builds a model of your physical, mental and economic health and connects the dots you can't on your own.";

const faqs = [
  {
    q: "What things?",
    a: "Context layers. They take multiple inputs and form one output: a model of you. Then we build solutions for the problems you face, because the models we build know you.",
  },
  {
    q: "Everyone is doing that, what makes you different?",
    a: "ChatGPT knows your chat history and your name. Google knows your searches, your email and your Gemini conversations. Claude knows your code, decks and documents. The models we build know your body (through wearables), your work, your vents and your struggles, your physical and mental hardships, and your ambitions. We don't know anything about you, and everything vanishes at your request. The models are objective: if we don't improve your life, we aren't doing our job. They form a real model and tailor solutions to it, connecting your model closer to the world model, so you can succeed in the real world and not just in your version of it.",
  },
  {
    q: "Where's the moat in this?",
    a: "You are the moat. If we improve your life even a little, then our context layer worked, and our model of you is accurate enough to affect your life positively. One person whose life we've optimized, even by a little, is the proof.",
  },
  {
    q: "Sounds like AI slop!",
    a: "You're reading, you're engaged, you gave some of your time to this; might as well try and come to a real conclusion on your own.",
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
        "Personal context models",
        "AI personal management",
        "Human data streams",
        "Wearable data",
        "Personal productivity",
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

function Section({
  id,
  kicker,
  title,
  children,
  visual,
  caption,
}: {
  id?: string;
  kicker: string;
  title: string;
  children: ReactNode;
  visual?: ReactNode;
  caption?: string;
}) {
  const hid = `h-${kicker.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <section
      id={id}
      aria-labelledby={hid}
      className="mx-auto w-full max-w-4xl px-6 py-24 sm:py-32"
    >
      <Reveal>
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[var(--cream-dim)]">{kicker}</p>
        <h2 id={hid} className="max-w-2xl text-3xl font-light leading-tight tracking-[-0.02em] sm:text-5xl">
          {title}
        </h2>
        <div className="mt-6 max-w-xl text-base leading-relaxed text-[var(--cream-dim)] sm:text-lg">
          {children}
        </div>
      </Reveal>
      {visual && (
        <Reveal className="mt-12 rounded-2xl border border-cream/10 bg-white/[0.02] p-4 sm:p-8" delay={0.1}>
          <figure>
            {visual}
            {caption && (
              <figcaption className="mt-4 text-center text-xs tracking-wide text-[var(--cream-dim)]">
                {caption}
              </figcaption>
            )}
          </figure>
        </Reveal>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="flex flex-1 flex-col items-center">
        {/* ---------- hero ---------- */}
        <section className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-8">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute top-1/2 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2"
          />
          <header className="relative flex max-w-3xl flex-col items-center gap-8 text-center">
            <div
              className="hero-in flex items-center justify-center gap-[0.18em] text-[clamp(3.5rem,14vw,9rem)]"
              style={{ ["--d" as string]: "0s" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Voidback logo"
                fetchPriority="high"
                decoding="async"
                width={465}
                height={525}
                className="h-[0.95em] w-auto"
              />
              <h1 className="font-light leading-none tracking-[-0.04em]">
                Voidback
                <span className="sr-only"> — human context layers that compound</span>
              </h1>
            </div>
            <p
              className="hero-in max-w-2xl text-lg leading-relaxed sm:text-2xl"
              style={{ ["--d" as string]: "0.25s" }}
            >
              Connecting different streams of data to form an accurate model of people, and
              connecting the dots they can&apos;t.
            </p>
            <p
              className="hero-in text-sm uppercase tracking-[0.25em] text-[var(--cream-dim)]"
              style={{ ["--d" as string]: "0.5s" }}
            >
              Human context layers that compound
            </p>
          </header>

          <a
            href="#argument"
            aria-label="Scroll down"
            className="hero-in relative mt-16 text-[var(--cream-dim)] transition-colors hover:text-[var(--cream)]"
            style={{ ["--d" as string]: "0.9s" }}
          >
            <span className="bob block">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4v16M5 13l7 7 7-7" />
              </svg>
            </span>
          </a>
        </section>

        {/* ---------- argument ---------- */}
        <Section id="argument" kicker="The argument" title="You can't optimize a life you haven't modeled.">
          <p>
            Optimizing someone&apos;s life without an accurate model of them means optimizing for a
            guess, one built on insufficient data. So we start with the model, and everything else
            follows from it.
          </p>
        </Section>

        <Section
          kicker="Streams"
          title="Many streams, one person."
          visual={<StreamsGraph />}
          caption="Illustrative. Each stream is a fragment; together they form a model."
        >
          <p>
            Physical, mental and economic data each tell a fragment of the story. Together they form
            a model accurate enough to act on, and to connect dots a person can&apos;t connect alone.
          </p>
        </Section>

        <Section
          kicker="Compounding"
          title="Context that compounds."
          visual={<CompoundChart />}
          caption="Illustrative. Not measured data."
        >
          <p>
            Every stream adds a layer, and each layer makes the others more meaningful. The model
            gets sharper the longer it runs and the more it sees.
          </p>
        </Section>

        <Section
          kicker="Social graph"
          title="People like you."
          visual={<PeopleGraph />}
          caption="Every dot is an anonymous person, clustered with people like them."
        >
          <p>
            Every person&apos;s model is clustered with like-minded people. The agent learns how
            these people operate and what they&apos;re good at, and it knows what went wrong in the
            lives of people like you, so it can connect dots for you.
          </p>
        </Section>

        {/* ---------- privacy ---------- */}
        <Section
          kicker="Privacy"
          title="Anonymous by design."
          visual={<EmbeddingBars />}
          caption="What a person looks like to us: numbers only our agents can read."
        >
          <p>We don&apos;t know anything about you. The models we build do, and everything is noted in embeddings that only our agents understand.</p>
          <ul className="mt-6 space-y-3 text-sm sm:text-base">
            <li>
              <span className="text-[var(--cream)]">Anonymity first.</span> People are clustered and
              compared as embeddings, not readable profiles.
            </li>
            <li>
              <span className="text-[var(--cream)]">Gone at your request.</span> Everything vanishes
              when you ask.
            </li>
            <li>
              <span className="text-[var(--cream)]">Behind our backend.</span> The models sit behind
              a backend that goes through security audits.
            </li>
            <li>
              <span className="text-[var(--cream)]">Through review.</span> Our apps go through Apple
              review before they reach you.
            </li>
          </ul>
        </Section>

        {/* ---------- ANTP ---------- */}
        <section id="antp" className="flex w-full flex-col items-center px-6 py-24 text-center sm:py-32">
          <Reveal className="flex flex-col items-center gap-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--cream-dim)]">
              The model in practice
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/antp-mark.png" alt="ANTP logo" loading="lazy" decoding="async" width={269} height={352} className="h-24 w-auto" />
            <h2 className="text-4xl font-light tracking-[-0.02em] sm:text-5xl">ANTP</h2>
            <p className="max-w-md text-base leading-relaxed sm:text-lg">{ANTP_DESCRIPTION}</p>
            <p className="max-w-md text-sm leading-relaxed text-[var(--cream-dim)]">
              An AI that manages you the way a great manager would, learns your personality, tracks
              your body and work, and keeps you on track.
            </p>
            <a
              href="https://antplatform.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm tracking-wide underline decoration-[var(--cream-dim)] underline-offset-4 transition-colors hover:decoration-[var(--cream)]"
            >
              antplatform.ai
            </a>
          </Reveal>
        </section>

        {/* ---------- team ---------- */}
        <Section
          kicker="The team"
          title="Built with the people who use it."
          visual={<FeedbackLoop />}
          caption="Listen, change, test, repeat."
        >
          <p>
            Voidback is built by its founders, {founders[0].name} &amp; {founders[1].name}. We work every day to
            get things done. We listen to our beta testers, change the product based on what they
            tell us, and then do it all again.
          </p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-6 text-[var(--cream)]">
            {founders.map((f) => (
              <li key={f.name}>
                <a
                  href={f.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--cream-dim)] underline-offset-4 transition-colors hover:decoration-[var(--cream)]"
                >
                  {f.name}
                </a>
                <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-[var(--cream-dim)]">
                  Founder
                </span>
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------- questions ---------- */}
        <section className="mx-auto w-full max-w-2xl px-6 pb-24 sm:pb-32">
          <Reveal>
            <p className="mb-8 text-xs uppercase tracking-[0.25em] text-[var(--cream-dim)]">Questions</p>
            <dl className="space-y-8 text-base leading-relaxed text-[var(--cream-dim)]">
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="text-[var(--cream)]">{f.q}</dt>
                  <dd className="mt-1">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-3 px-8 pb-10 text-center text-xs tracking-wide text-[var(--cream-dim)]">
        <a
          href={TWITTER_URL}
          target="_blank"
          rel="me noopener noreferrer"
          className="underline decoration-[var(--cream-dim)] underline-offset-4 transition-colors hover:text-[var(--cream)] hover:decoration-[var(--cream)]"
        >
          @{TWITTER_HANDLE} on X
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="me noopener noreferrer"
          className="underline decoration-[var(--cream-dim)] underline-offset-4 transition-colors hover:text-[var(--cream)] hover:decoration-[var(--cream)]"
        >
          Voidback on LinkedIn
        </a>
        <span>© 2026 Voidback, Inc.</span>
      </footer>
    </>
  );
}
