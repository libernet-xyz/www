import Link from "next/link";

import logo from "./logo.png";

export const CONTACT = "mailto:alr@libernet.xyz";
export const GITHUB = "https://github.com/libernet-xyz";
export const STARKOM = "https://starkom.io";

export const shell = "mx-auto w-full max-w-[1240px] px-6 md:px-10";

export const pillDark =
  "bg-lb-ink inline-block rounded-full px-[22px] py-[11px] text-[0.82rem] font-medium text-white no-underline transition-opacity hover:opacity-80";

export const pillGradient =
  "from-lb-accent to-lb-violet inline-block rounded-full bg-gradient-to-br px-6 py-3 text-[0.85rem] font-medium text-white no-underline shadow-[0_16px_36px_rgba(59,110,246,0.28)] transition-opacity hover:opacity-90";

export const gradText =
  "from-lb-accent to-lb-violet bg-gradient-to-r bg-clip-text text-transparent";

/** The Libernet mark. Imported so Next resolves the URL under any basePath. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.src}
      alt=""
      aria-hidden="true"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}

export function Nav() {
  return (
    <nav className={`${shell} flex items-center justify-between gap-5 py-6`}>
      <div className="flex items-center gap-10">
        <Link href="/" className="flex items-center gap-[11px] no-underline">
          <LogoMark className="h-[21px] w-[21px]" />
          <span className="font-display text-lb-ink text-[1.05rem] tracking-[-0.02em]">
            Libernet
          </span>
        </Link>
        <div className="hidden gap-[26px] md:flex">
          <Link href="/#problem" className="text-[0.85rem] text-black/60 no-underline transition-colors hover:text-black">
            The Problem
          </Link>
          <Link href="/#quantum" className="text-[0.85rem] text-black/60 no-underline transition-colors hover:text-black">
            Quantum Threat
          </Link>
          <Link href="/#solution" className="text-[0.85rem] text-black/60 no-underline transition-colors hover:text-black">
            Web3. Finally.
          </Link>
          <Link href="/blog" className="text-[0.85rem] text-black/60 no-underline transition-colors hover:text-black">
            Blog
          </Link>
        </div>
      </div>
      <a href={CONTACT} className={pillDark}>
        Get in touch
      </a>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-lb-dark mt-auto px-6 pt-14 text-white md:px-10">
      <div className="mx-auto grid w-full max-w-[1240px] gap-8 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <h3 className="font-display mb-[18px] text-[1.35rem] leading-[1.25] tracking-[-0.02em]">
            The Final Web3:
            <br />
            Full-Stack, Scalable, Transparent.
          </h3>
        </div>
        <div>
          <div className="mb-[14px] text-[0.7rem] tracking-[0.06em] text-white/35 uppercase">
            Explore
          </div>
          {[
            ["The Problem", "/#problem"],
            ["Quantum Threat", "/#quantum"],
            ["Web3. Finally.", "/#solution"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="mb-2.5 block text-[0.85rem] text-white/60 no-underline transition-colors hover:text-white"
            >
              {label}
            </Link>
          ))}
        </div>
        <div>
          <div className="mb-[14px] text-[0.7rem] tracking-[0.06em] text-white/35 uppercase">
            Project
          </div>
          <Link
            href="/blog"
            className="mb-2.5 block text-[0.85rem] text-white/60 no-underline transition-colors hover:text-white"
          >
            Blog
          </Link>
          {[
            ["Starkom", STARKOM],
            ["GitHub", GITHUB],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener"
              className="mb-2.5 block text-[0.85rem] text-white/60 no-underline transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
          <a
            href={CONTACT}
            className="mb-2.5 block text-[0.85rem] text-white/60 no-underline transition-colors hover:text-white"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="font-display w-screen relative left-1/2 -translate-x-1/2 bg-clip-text px-2 pt-8 pb-5 text-center text-[clamp(3.6rem,20vw,18rem)] leading-[1.05] tracking-[-0.03em] text-transparent select-none [background-image:linear-gradient(105deg,#FFFFFF_20%,#C9B8FF_55%,#7C5CFF_95%)]">
        Libernet
      </div>

      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-between gap-3 py-5 text-center text-[0.78rem] text-white/35 sm:flex-row sm:text-left">
        <span>© 2026 Libernet.</span>
        <span>Quantum-resistant by design. Powered by Starkom.</span>
      </div>
    </footer>
  );
}
