"use client";

import { motion } from "framer-motion";
import {
  Share2,
  Film,
  Video,
  PenTool,
  Globe,
  Compass,
  CalendarRange,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "./Reveal";
import { useState } from "react";

const services = [
  {
    icon: Share2,
    title: "Social Media Management",
    blurb:
      "Daily storytelling, audience architecture, and content systems that compound.",
    tag: "Always-on",
  },
  {
    icon: Film,
    title: "Reels Editing",
    blurb:
      "Cinematic short-form built for retention curves, not vanity metrics.",
    tag: "Performance",
  },
  {
    icon: Video,
    title: "Video Production",
    blurb:
      "End-to-end direction, lens, motion and post — shaped for narrative weight.",
    tag: "Studio",
  },
  {
    icon: PenTool,
    title: "Graphic Designing",
    blurb:
      "Editorial systems, type, and identity components engineered for restraint.",
    tag: "Identity",
  },
  {
    icon: Globe,
    title: "Website Development",
    blurb:
      "Production-grade Next.js sites with cinematic motion and clean architecture.",
    tag: "Engineering",
  },
  {
    icon: Compass,
    title: "Brand Strategy",
    blurb:
      "Positioning, voice, and narrative frameworks that outlast trend cycles.",
    tag: "Foundational",
  },
  {
    icon: CalendarRange,
    title: "Content Planning",
    blurb:
      "Editorial calendars built around outcomes — not posting cadence.",
    tag: "Systems",
  },
  {
    icon: TrendingUp,
    title: "Paid Marketing",
    blurb:
      "Performance creative + media buying that scales without losing brand.",
    tag: "Growth",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate w-full overflow-hidden py-32 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="blob bg-electric/15 w-[640px] h-[640px] top-40 left-1/2 -translate-x-1/2 animate-pulse-soft" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <Reveal>
              <span className="mono inline-flex items-center gap-2">
                <span className="h-px w-8 bg-bone/30" />
                <span>(02) — Capabilities</span>
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="editorial gradient-text mt-6 text-[10vw] sm:text-7xl md:text-[5.6rem] leading-[0.95] max-w-3xl text-balance">
                Eight disciplines. <span className="italic font-light text-bone/70">One studio.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-bone/55 max-w-sm leading-relaxed">
              Every service is delivered as part of a unified system — designed
              to compound, never to fragment.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border hairline bg-white/[0.02]">
          {services.map((s, i) => (
            <ServiceCard key={s.title} index={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  blurb,
  tag,
  index,
}: {
  icon: typeof Share2;
  title: string;
  blurb: string;
  tag: string;
  index: number;
}) {
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.85, delay: index * 0.05, ease: [0.22, 0.8, 0.2, 1] }}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setCoords({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className="group relative bg-ink/40 p-7 sm:p-8 min-h-[260px] flex flex-col justify-between overflow-hidden transition-transform duration-500 hover:-translate-y-1"
    >
      {/* Glow follow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, rgba(94,230,255,0.18), transparent 60%)`,
        }}
      />
      {/* Edge gradient on hover */}
      <span className="pointer-events-none absolute inset-px rounded-[1.4rem] bg-gradient-to-br from-electric/0 via-white/[0.04] to-electric/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative flex items-start justify-between">
        <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl glass-strong">
          <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-electric/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Icon size={18} className="relative text-bone" strokeWidth={1.6} />
        </div>
        <span className="mono">{tag}</span>
      </div>

      <div className="relative mt-10">
        <h3 className="editorial text-2xl sm:text-[1.65rem] text-bone leading-tight">
          {title}
        </h3>
        <p className="mt-3 text-bone/55 text-[14.5px] leading-relaxed max-w-[28ch]">
          {blurb}
        </p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-bone/55 group-hover:text-electric transition-colors">
          <span>Learn more</span>
          <ArrowUpRight
            size={13}
            className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>

      <span className="absolute top-4 right-4 mono text-bone/30">
        /0{index + 1}
      </span>
    </motion.article>
  );
}
