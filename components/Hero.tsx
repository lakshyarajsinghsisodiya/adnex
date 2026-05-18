"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import MagneticButton from "./MagneticButton";

const headlineWords = [
  "We", "Build", "Brands.",
  "You", "Grow", "Beyond.",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], ["0px", "12px"]);
  const filter = useTransform(blur, (b) => `blur(${b})`);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate h-[100svh] min-h-[760px] w-full overflow-hidden"
    >
      {/* Background banner with parallax */}
      <motion.div
        style={{ y, scale, filter }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/banner.png"
          alt="ADNEX cinematic background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/65 to-ink" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      {/* Ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob bg-electric/40 w-[520px] h-[520px] -top-32 -left-32 animate-pulse-soft" />
        <div className="blob bg-white/10 w-[420px] h-[420px] bottom-0 right-0 animate-float-slow" />
        <div className="blob bg-electric/20 w-[640px] h-[640px] left-1/2 -translate-x-1/2 top-1/3 animate-pulse-soft" />
      </div>

      {/* Grid overlay */}
      <div aria-hidden className="absolute inset-0 -z-10 grid-bg opacity-60" />

      {/* Top meta line */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.9 }}
        style={{ opacity }}
        className="absolute top-28 inset-x-0 flex justify-center"
      >
        <div className="mono flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-electric shadow-[0_0_10px_#5EE6FF]" />
          <span>Studio · India · Est. 2024</span>
          <span className="text-bone/30">/</span>
          <span>Cinematic Brand Systems</span>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 pt-20 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5"
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-electric animate-ping opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-electric" />
          </span>
          <span className="text-[11px] tracking-[0.18em] uppercase text-bone/75">
            Now accepting Q3 partnerships
          </span>
        </motion.div>

        <h1 className="editorial gradient-text text-[14vw] leading-[0.92] sm:text-[12vw] md:text-[9.5vw] lg:text-[8.5vw] text-balance">
          <span className="block overflow-hidden">
            <WordsLine words={["We", "Build", "Brands."]} delay={0.15} />
          </span>
          <span className="block overflow-hidden text-bone/85">
            <WordsLine words={["You", "Grow", "Beyond."]} delay={0.55} italic />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 0.8, 0.2, 1] }}
          className="mt-8 max-w-2xl text-balance text-[15px] sm:text-base leading-relaxed text-bone/65"
        >
          Cinematic branding systems for modern businesses. Strategy, design,
          content, growth, and immersive digital storytelling — engineered for
          brands that refuse to blend in.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.35 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <MagneticButton href="#portfolio">
            <span className="btn-primary">
              <span>Explore Work</span>
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </span>
          </MagneticButton>
          <MagneticButton href="#contact">
            <span className="btn-ghost">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                <Play size={10} strokeWidth={2} className="ml-[1px]" />
              </span>
              <span>Book a call</span>
            </span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom row: marquee + scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 bottom-0 z-10"
      >
        <div className="mx-auto max-w-7xl px-6 pb-10">
          <div className="flex items-end justify-between gap-6">
            <div className="hidden md:flex flex-col gap-2">
              <span className="mono">Scroll</span>
              <div className="relative h-16 w-px overflow-hidden bg-white/10">
                <motion.span
                  initial={{ y: "-100%" }}
                  animate={{ y: "100%" }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-electric to-transparent"
                />
              </div>
            </div>
            <div className="hidden md:block text-right">
              <span className="mono block mb-2">Awarded · Trusted</span>
              <span className="editorial text-bone/85 text-2xl tracking-tight">
                250+ Clients · 12M+ Reach
              </span>
            </div>
          </div>
        </div>

        {/* Brand marquee */}
        <div className="relative overflow-hidden border-y hairline bg-ink/40 backdrop-blur-sm">
          <div className="marquee-track gap-16 py-5 will-change-transform">
            {Array.from({ length: 2 }).map((_, dup) => (
              <div key={dup} className="flex items-center gap-16 pr-16">
                {[
                  "ADNEX STUDIO",
                  "★",
                  "CINEMATIC SYSTEMS",
                  "★",
                  "BRAND × GROWTH",
                  "★",
                  "WE BUILD, YOU GROW",
                  "★",
                  "AWARDED 2025",
                  "★",
                  "FOR MODERN BUSINESSES",
                  "★",
                ].map((t, i) => (
                  <span
                    key={`${dup}-${i}`}
                    className="editorial text-bone/65 text-2xl whitespace-nowrap tracking-[0.18em]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function WordsLine({
  words,
  delay = 0,
  italic = false,
}: {
  words: string[];
  delay?: number;
  italic?: boolean;
}) {
  return (
    <span className="inline-flex flex-wrap justify-center gap-x-[0.18em]">
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          initial={{ y: "110%", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 1.1,
            delay: delay + i * 0.09,
            ease: [0.22, 0.8, 0.2, 1],
          }}
          className={`inline-block ${italic ? "italic font-light" : ""}`}
          style={{ willChange: "transform" }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
