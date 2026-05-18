"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import Reveal from "./Reveal";

const quotes = [
  {
    quote:
      "ADNEX did not redesign our brand. They re-engineered the way our company is perceived. The cinematic identity now opens doors we used to chase.",
    name: "Aanya Mehrotra",
    role: "Founder, Halcyon Atelier",
  },
  {
    quote:
      "A rare studio that holds taste, strategy and execution under one roof. Our launch hit 12M views in the first month — and we still feel underexposed.",
    name: "Karthik Sundar",
    role: "CMO, Volta Mobility",
  },
  {
    quote:
      "The level of craft is almost suspicious. Every reel, every frame, every word — it all feels like one cinematic universe pointing at our business.",
    name: "Hannah Beck",
    role: "Director, Nordwind Studios",
  },
  {
    quote:
      "We tripled revenue without ever lowering the brand bar. That sentence used to be impossible in our category.",
    name: "Riya Kapoor",
    role: "CEO, Mirae Beauty",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, []);

  const next = () => setIdx((i) => (i + 1) % quotes.length);
  const prev = () => setIdx((i) => (i - 1 + quotes.length) % quotes.length);

  return (
    <section
      id="testimonials"
      className="relative isolate w-full overflow-hidden py-32 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="blob bg-electric/20 w-[480px] h-[480px] -top-20 left-1/2 -translate-x-1/2 animate-pulse-soft" />
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <Reveal>
            <span className="mono inline-flex items-center gap-2 justify-center">
              <span className="h-px w-8 bg-bone/30" />
              <span>(05) — Trusted voices</span>
              <span className="h-px w-8 bg-bone/30" />
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="editorial gradient-text mt-6 text-[10vw] sm:text-7xl md:text-[5.4rem] leading-[0.95] text-balance">
              Words from founders &amp; operators.
            </h2>
          </Reveal>
        </div>

        <div className="relative glass-strong rounded-[2rem] p-8 sm:p-14 overflow-hidden">
          <Quote
            size={48}
            strokeWidth={1}
            className="absolute -top-4 left-6 sm:left-10 text-electric/30"
          />

          <div className="relative min-h-[260px] sm:min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                transition={{ duration: 0.9, ease: [0.22, 0.8, 0.2, 1] }}
              >
                <p className="editorial text-[26px] sm:text-3xl md:text-[2.4rem] leading-[1.18] text-balance text-bone/95">
                  &ldquo;{quotes[idx].quote}&rdquo;
                </p>

                <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="editorial text-xl">{quotes[idx].name}</p>
                    <p className="text-bone/55 text-sm">{quotes[idx].role}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="text-electric"
                        fill="currentColor"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-1.5">
              {quotes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === idx ? "w-10 bg-electric" : "w-5 bg-white/15"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                aria-label="Previous"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border hairline bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border hairline bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
