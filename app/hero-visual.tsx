"use client";

import { useEffect, useRef } from "react";

import { LogoMark } from "./chrome";

const BLOBS = [
  {
    size: "55%",
    background:
      "radial-gradient(circle, #7AA8FF 0%, #C9DBFF 60%, transparent 100%)",
    position: { top: "20%", left: "10%" },
  },
  {
    size: "60%",
    background:
      "radial-gradient(circle, #A99BFF 0%, #DED8FF 55%, transparent 100%)",
    position: { top: "10%", right: "10%" },
  },
  {
    size: "50%",
    background:
      "radial-gradient(circle, #8BE3F0 0%, #CFF3F8 55%, transparent 100%)",
    position: { bottom: "15%", right: "15%" },
  },
  {
    size: "48%",
    background:
      "radial-gradient(circle, #9FB6FF 0%, #D9E4FF 55%, transparent 100%)",
    position: { top: "45%", left: "20%" },
  },
  {
    size: "45%",
    background:
      "radial-gradient(circle, #C4B5FF 0%, #EAE4FF 55%, transparent 100%)",
    position: { bottom: "20%", left: "5%" },
  },
] satisfies { size: string; background: string; position: React.CSSProperties }[];

const SPEEDS = [1400, 1800, 1100, 2000, 1500];

const PILLS = ["Full-Stack", "Scalable", "Transparent"];

/**
 * The gradient blobs drift on randomised timings, so the motion is driven from
 * JS rather than CSS keyframes. Stays static under prefers-reduced-motion.
 */
export function HeroVisual() {
  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const axis = () => Math.round(rand(15, 85));
    const radius = () =>
      `${axis()}% ${axis()}% ${axis()}% ${axis()}% / ${axis()}% ${axis()}% ${axis()}% ${axis()}%`;

    const timers: ReturnType<typeof setTimeout>[] = [];

    blobRefs.current.forEach((blob, index) => {
      if (!blob) return;

      blob.style.borderRadius = radius();
      if (reduceMotion) return;

      const base = SPEEDS[index % SPEEDS.length];

      const step = () => {
        const scale = rand(0.7, 1.35);
        const duration = base + rand(-base * 0.15, base * 0.15);

        blob.style.transition = `transform ${duration}ms ease-in-out, border-radius ${duration}ms ease-in-out`;
        blob.style.transform = `translate(${rand(-35, 35)}%, ${rand(-35, 35)}%) rotate(${rand(-90, 90)}deg) scale(${scale}, ${scale * rand(0.8, 1.2)})`;
        blob.style.borderRadius = radius();

        timers.push(setTimeout(step, duration));
      };

      timers.push(setTimeout(step, rand(0, 400)));
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="bg-lb-soft-2 relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/5 md:aspect-[1/1.02]">
      <div className="absolute -inset-1/4 z-0">
        {BLOBS.map((blob, index) => (
          <div
            key={index}
            ref={(el) => {
              blobRefs.current[index] = el;
            }}
            className="absolute opacity-85 blur-[40px] will-change-transform"
            style={{
              width: blob.size,
              height: blob.size,
              background: blob.background,
              ...blob.position,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-10 bg-white/40 backdrop-blur-[26px] backdrop-saturate-150" />

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-[18px] p-6 text-center">
        <LogoMark className="h-[clamp(52px,9vw,76px)] w-[clamp(52px,9vw,76px)]" />
        <div className="font-display text-lb-ink text-[clamp(2.6rem,6vw,4.2rem)] tracking-[-0.02em]">
          Libernet
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {PILLS.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-black/8 bg-white/70 px-3.5 py-1.5 text-[0.72rem] font-medium text-black/70"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
