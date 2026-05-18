"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const stats = [
  { value: 250, suffix: "%+", label: "Client Growth", note: "YoY average uplift" },
  { value: 12, suffix: "M+", label: "Views Generated", note: "Across owned media" },
  { value: 500, suffix: "K+", label: "Revenue Driven", note: "For partnered brands" },
  { value: 98, suffix: "%", label: "Retention", note: "Long-term partnerships" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate w-full overflow-hidden py-32 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob bg-electric/20 w-[520px] h-[520px] -top-32 right-0 animate-float-slow" />
        <div className="blob bg-white/[0.04] w-[380px] h-[380px] bottom-10 -left-20 animate-pulse-soft" />
        <div className="absolute inset-0 dot-bg opacity-[0.35]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="mono inline-flex items-center gap-2">
                <span className="h-px w-8 bg-bone/30" />
                <span>(01) — The Studio</span>
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="editorial gradient-text mt-6 text-[10vw] sm:text-7xl md:text-[5.6rem] leading-[0.95] text-balance">
                A studio for brands that intend to be remembered.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-10">
            <Reveal delay={0.1}>
              <p className="text-bone/70 text-lg leading-relaxed text-pretty max-w-xl">
                ADNEX is a cinematic brand & growth studio. We craft visual
                systems, narratives and digital products for founders who treat
                their company like an artifact — designed once, refined forever.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 text-bone/55 leading-relaxed max-w-xl">
                Every engagement begins with story and ends with scale. We
                operate as an embedded partner: strategy, creative, and
                performance — under one calm room.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
                <div className="glass rounded-2xl p-4">
                  <span className="mono">Operating since</span>
                  <p className="editorial mt-2 text-3xl">2024</p>
                </div>
                <div className="glass rounded-2xl p-4">
                  <span className="mono">Industries</span>
                  <p className="editorial mt-2 text-3xl">17+</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border hairline bg-white/[0.02]">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  value,
  suffix,
  label,
  note,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  note: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.07, ease: [0.22, 0.8, 0.2, 1] }}
      className="group relative bg-ink/40 p-8 sm:p-10 hover:bg-white/[0.025] transition-colors duration-500"
    >
      <span className="mono">/0{index + 1}</span>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="editorial text-5xl sm:text-6xl gradient-text tabular-nums">
          {n}
        </span>
        <span className="editorial text-3xl sm:text-4xl text-electric">
          {suffix}
        </span>
      </div>
      <p className="mt-3 text-bone/80 text-base">{label}</p>
      <p className="mt-1 text-bone/40 text-sm">{note}</p>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-electric/0 via-electric/0 to-electric/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </motion.div>
  );
}
