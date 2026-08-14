import Link from "next/link";

import {
  CONTACT,
  Footer,
  GITHUB,
  LogoMark,
  Nav,
  STARKOM,
  gradText,
  pillDark,
  pillGradient,
  shell,
} from "./chrome";
import { HeroVisual } from "./hero-visual";

const PROBLEMS = [
  {
    title: "The Illusion of Decentralisation",
    body: "Today's dApps are built on a fragile foundation. While the backend may be on-chain, the frontend lives on centralised servers, creating a critical point of failure. This is not Web3, it is Web 2.5!",
    icon: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
  {
    title: "Held Back by Legacy Tech",
    body: "Current blockchains were not built to run the entire web. Their legacy tech slows innovation, making fully on-chain experiences too complex, slow, and expensive to build and use.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: "Persistent Centralised Control",
    body: "Reliance on centralised servers means the threats of censorship, outages, and surveillance persist. The promise of a truly decentralised web remains unfulfilled.",
    icon: (
      <>
        <path d="M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-4z" />
        <path d="M9 12h6" />
      </>
    ),
  },
];

const TAGS = [
  "Censorship",
  "Centralisation",
  "Surveillance",
  "High Fees",
  "Slow Innovation",
  "Web 2.5",
];

const QUANTUM = [
  {
    title: "Signatures Become Forgeable",
    body: "Elliptic-curve signatures secure almost every chain in use today. Shor's algorithm solves the underlying problem efficiently on a quantum computer, so the security does not weaken - it collapses.",
  },
  {
    title: "Identities Can Be Impersonated",
    body: "Once a private key can be derived from its public counterpart, any account can be perfectly spoofed - and on a network where identity is the account, that is the whole system.",
  },
  {
    title: "Stored History Loses Its Guarantee",
    body: "A decentralised web keeps its content and its history on the network itself. Data committed under broken cryptography can no longer be proven untampered.",
  },
  {
    title: "It Cannot Be Patched Later",
    body: "Elliptic curves are structural, not a setting. A network that adopts them has to be rebuilt to remove them - which is why the choice has to be made at the foundation.",
  },
];

const PILLARS = [
  {
    num: "01",
    title: "True Full-Stack Decentralisation",
    items: [
      [
        "On-chain frontend & backend",
        "Your app interface and its logic run entirely on the network - eliminating central servers and single points of failure.",
      ],
      [
        "Self-Sustaining dApps (ssdApps)",
        "Apps that operate end-to-end on the chain - no bridge dependencies, no external hosting.",
      ],
      [
        "Built-in decentralised storage",
        "Content lives directly within the network and peer storage - seamless, permanent, and censorship-resistant.",
      ],
    ],
  },
  {
    num: "02",
    title: "Scalable, Future-Ready Infrastructure",
    items: [
      [
        "Clean-slate blockchain architecture",
        "Designed from day one for performance and growth - free from legacy-drag and built for modern demands.",
      ],
      [
        "Optimised throughput & low latency",
        "Built to support real-world full-chain apps with efficiency and speed.",
      ],
      [
        "Modular & upgrade-friendly design",
        "The platform evolves as emerging technologies and adoption needs change.",
      ],
    ],
  },
  {
    num: "03",
    title: "Transparent Governance",
    items: [
      [
        "Token-holder voting moderation",
        "Token holders vote on content moderation - transparent, community-led, and aligned with network values.",
      ],
      [
        "Open & auditable moderation process",
        "Every decision and appeal is visible and traceable - accountability built-in, no hidden walls.",
      ],
      [
        "Fairness-first ecosystem design",
        "Modelling content standards through community consensus - governance you can see, trust you can feel.",
      ],
    ],
  },
];

function Eyebrow({
  children,
  tone = "accent",
}: {
  children: React.ReactNode;
  tone?: "accent" | "red" | "violet";
}) {
  const colour =
    tone === "red"
      ? "text-lb-red"
      : tone === "violet"
        ? "text-lb-violet"
        : "text-lb-accent";
  return (
    <div
      className={`${colour} mb-3.5 inline-block text-[0.72rem] font-medium tracking-[0.12em] uppercase`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section
        className={`${shell} grid items-center gap-8 pt-10 pb-16 md:grid-cols-2 md:gap-14 md:pb-[72px]`}
      >
        <div>
          <h1 className="font-display mb-[18px] max-w-[560px] text-[clamp(2.2rem,3.8vw,3.2rem)] leading-[1.08] tracking-[-0.015em]">
            The Next Gen
            <br />
            <span className={gradText}>Internet.</span>
          </h1>
          <p className="mb-8 max-w-[450px] text-[1.02rem] leading-[1.6] text-black/60">
            We are designing a new Internet from the ground up. Libernet is the
            Web3 the way it should always have been.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href={CONTACT} className={pillGradient}>
              Get in touch
            </a>
            <Link
              href="#quantum"
              className="text-lb-ink px-1 py-[11px] text-[0.82rem] font-medium no-underline"
            >
              Why the quantum threat matters &nbsp;↓
            </Link>
          </div>
        </div>

        <div className="order-first md:order-none">
          <HeroVisual />
        </div>
      </section>

      {/* PROBLEM */}
      <section
        id="problem"
        className="bg-lb-soft border-y border-black/5 px-6 py-24 md:px-10"
      >
        <div className="mx-auto w-full max-w-[1080px]">
          <div className="mb-11 text-center">
            <Eyebrow tone="red">The Problem</Eyebrow>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.015em]">
              Today&apos;s Internet Is{" "}
              <span className={gradText}>Not Fully Decentralised.</span>
            </h2>
          </div>

          <div className="mb-9 grid gap-[18px] md:grid-cols-3">
            {PROBLEMS.map((problem) => (
              <div
                key={problem.title}
                className="rounded-2xl border border-black/8 bg-white p-6"
              >
                <div className="text-lb-red mb-4 flex h-[38px] w-[38px] items-center justify-center rounded-[11px] border border-[rgba(229,72,77,0.18)] bg-[rgba(229,72,77,0.08)]">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {problem.icon}
                  </svg>
                </div>
                <h3 className="mb-2 text-[0.98rem] font-medium">
                  {problem.title}
                </h3>
                <p className="text-[0.85rem] leading-[1.6] text-black/55">
                  {problem.body}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="hover:text-lb-violet rounded-full border border-black/10 bg-white px-[15px] py-[7px] text-[0.74rem] font-medium text-black/55 transition-colors hover:border-[rgba(124,92,255,0.4)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* QUANTUM THREAT */}
      <section id="quantum" className="bg-lb-dark px-6 py-24 text-white md:px-10">
        <div className="mx-auto w-full max-w-[1000px]">
          <div className="mb-10 text-center">
            <Eyebrow tone="red">The Quantum Threat</Eyebrow>
            <h2 className="font-display mb-3.5 text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.18] tracking-[-0.015em]">
              A New Internet Cannot Run on
              <br />
              Cryptography with an Expiry Date.
            </h2>
            <p className="mx-auto max-w-[560px] text-[0.9rem] leading-[1.65] text-white/55">
              Nearly every chain in production today secures its accounts with
              elliptic-curve cryptography. That assumption does not survive a
              sufficiently powerful quantum computer - and an Internet built to
              last cannot inherit it.
            </p>
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {QUANTUM.map((card) => (
              <div
                key={card.title}
                className="relative overflow-hidden rounded-2xl border border-[rgba(229,72,77,0.18)] bg-gradient-to-b from-[rgba(229,72,77,0.07)] to-[rgba(229,72,77,0.02)] px-[22px] py-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,rgba(229,72,77,0.45),transparent)]"
              >
                <h3 className="mb-[7px] text-[0.92rem] font-medium">
                  {card.title}
                </h3>
                <p className="text-[0.82rem] leading-[1.6] text-white/55">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-[0.8rem] leading-[1.7] text-white/35">
            Q-day: the day a Cryptographically Relevant Quantum Processor (CRQP)
            becomes available.
            <br />
            Google has set 2029 as its own deadline to finish migrating to
            quantum-safe cryptography -{" "}
            <a
              href="https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/"
              target="_blank"
              rel="noopener"
              className="text-white/60 underline underline-offset-2 transition-colors hover:text-white"
            >
              read Google&apos;s migration timeline
            </a>
            .
          </div>

          <div className="mt-11 flex flex-wrap items-center justify-between gap-6 rounded-[18px] border border-[rgba(124,92,255,0.28)] bg-gradient-to-br from-[rgba(59,110,246,0.14)] to-[rgba(124,92,255,0.1)] px-8 py-8">
            <div>
              <h3 className="font-display mb-2 text-[clamp(1.2rem,2.2vw,1.5rem)] tracking-[-0.01em]">
                Libernet Is Built Quantum-Resistant from the Foundation.
              </h3>
              <p className="max-w-[560px] text-[0.87rem] leading-[1.6] text-white/60">
                Its cryptographic backbone is Starkom - a quantum-resistant,
                natively recursive zkSTARK engine, built in-house by the Libernet
                team.
              </p>
            </div>
            <a
              href={STARKOM}
              target="_blank"
              rel="noopener"
              className="text-lb-ink inline-block rounded-full bg-white px-[22px] py-[11px] text-[0.82rem] font-medium whitespace-nowrap no-underline transition-opacity hover:opacity-85"
            >
              Explore Starkom &nbsp;↗
            </a>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="px-6 py-24 md:px-10">
        <div className="mx-auto mb-13 max-w-[700px] text-center">
          <Eyebrow tone="violet">The Solution</Eyebrow>
          <h2 className="font-display mb-3.5 text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.015em]">
            Web3. Decentralised. <span className={gradText}>Finally.</span>
          </h2>
          <p className="text-[0.92rem] leading-[1.6] text-black/60">
            Full-Stack, Scalable, Transparent - the three properties a real
            decentralised web has to have at once.
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-[1240px] gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-[18px] border border-black/8 bg-white px-7 py-[30px] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(124,92,255,0.32)] hover:shadow-[0_22px_46px_rgba(124,92,255,0.14)]"
            >
              <div className="mb-3.5 flex items-center gap-2.5">
                <LogoMark className="h-[15px] w-[15px] opacity-65" />
                <span className={`font-display text-[0.8rem] ${gradText}`}>
                  {pillar.num}
                </span>
              </div>
              <h3 className="mb-5 text-[1.05rem] leading-[1.3] font-medium tracking-[-0.008em]">
                {pillar.title}
              </h3>
              <ul className="flex flex-col gap-4">
                {pillar.items.map(([term, desc]) => (
                  <li
                    key={term}
                    className="relative pl-4 before:absolute before:top-[7px] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gradient-to-br before:from-[#3B6EF6] before:to-[#7C5CFF] before:content-['']"
                  >
                    <span className="mb-[3px] block text-[0.87rem] font-medium">
                      {term}
                    </span>
                    <span className="block text-[0.82rem] leading-[1.55] text-black/55">
                      {desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* DEV STATUS */}
      <section className="px-6 pb-24 md:px-10">
        <div className="border-l-lb-violet bg-lb-soft mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-[18px] rounded-2xl border border-black/8 border-l-[3px] px-[26px] py-[22px]">
          <span className="text-lb-violet h-[30px] w-[30px] shrink-0">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="h-full w-full"
              aria-hidden="true"
            >
              <circle cx="9" cy="5.5" r="3" />
              <circle cx="9" cy="26.5" r="3" />
              <circle cx="23" cy="12" r="3" />
              <path d="M9 8.5v15" />
              <path d="M9 17c0-5 4.5-5 11-5" />
            </svg>
          </span>
          <p className="min-w-[260px] flex-1 text-[0.9rem] leading-[1.6] text-black/60">
            Libernet is under active development by the Libernet team. All the
            code lives on GitHub.
          </p>
          <a href={GITHUB} target="_blank" rel="noopener" className={pillDark}>
            View on GitHub
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28 md:px-10">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center gap-[18px] rounded-3xl border border-[rgba(124,92,255,0.16)] bg-[radial-gradient(120%_140%_at_15%_0%,rgba(124,92,255,0.16),transparent_60%),radial-gradient(110%_130%_at_90%_100%,rgba(59,110,246,0.16),transparent_58%),#F6F7FB] px-[6%] py-[76px] text-center">
          <LogoMark className="mb-1 h-[42px] w-[42px]" />
          <h2 className="font-display max-w-[620px] text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] tracking-[-0.015em]">
            Join the Internet&apos;s Next Era with{" "}
            <span className={gradText}>Libernet.</span>
          </h2>
          <p className="max-w-[460px] text-[0.92rem] text-black/60">
            Stay informed. Get in touch for early access, updates &amp; exclusive
            insights.
          </p>
          <a href={CONTACT} className={`${pillGradient} mt-1.5`}>
            Get in touch
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
