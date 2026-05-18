"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const projects = [
  {
    id: "01",
    title: "Halcyon Atelier",
    category: "Luxury Brand · Direction",
    year: "2025",
    blurb:
      "A heritage atelier reimagined as a modern cinematic system — identity, film and digital flagship.",
    accent: "from-[#2a3a4a] to-[#0a0f15]",
  },
  {
    id: "02",
    title: "Nordwind Studios",
    category: "Editorial · Web",
    year: "2025",
    blurb:
      "A minimalist content studio with a typographic universe built for editorial rigor.",
    accent: "from-[#1e2a2a] to-[#070a0a]",
  },
  {
    id: "03",
    title: "Volta Mobility",
    category: "Tech · Launch",
    year: "2024",
    blurb:
      "Brand system, launch film and performance creative for a next-generation mobility platform.",
    accent: "from-[#1a1d2c] to-[#06070b]",
  },
  {
    id: "04",
    title: "Mirae Beauty",
    category: "Cosmetic · Growth",
    year: "2024",
    blurb:
      "Visual rebrand and full-funnel growth that turned a niche label into a category leader.",
    accent: "from-[#2c1a25] to-[#0b0608]",
  },
];

export default function Portfolio() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const titleX = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative isolate w-full overflow-hidden py-32 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob bg-electric/15 w-[520px] h-[520px] -top-20 right-0 animate-pulse-soft" />
        <div className="blob bg-white/[0.05] w-[420px] h-[420px] bottom-0 left-0 animate-float-slow" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <Reveal>
              <span className="mono inline-flex items-center gap-2">
                <span className="h-px w-8 bg-bone/30" />
                <span>(04) — Selected Work</span>
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <motion.h2
                style={{ x: titleX }}
                className="editorial gradient-text mt-6 text-[12vw] sm:text-[8.5vw] md:text-[7vw] leading-[0.92] whitespace-nowrap"
              >
                Case Films &amp; Systems
              </motion.h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-bone/55 max-w-sm leading-relaxed">
              A curated selection. Every project is delivered as a complete
              cinematic system — identity, narrative, and motion.
            </p>
          </Reveal>
        </div>

        <div className="space-y-6 sm:space-y-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="#contact"
            className="btn-ghost"
            data-cursor="hover"
          >
            <span>View full archive</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 1, delay: index * 0.06, ease: [0.22, 0.8, 0.2, 1] }}
      className="group relative grid grid-cols-12 gap-4 sm:gap-6 items-center rounded-3xl border hairline bg-white/[0.02] p-4 sm:p-5 overflow-hidden"
    >
      <div className="col-span-12 lg:col-span-7 relative">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.accent}`}
            />
            <Image
              src="/banner.png"
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover opacity-60 mix-blend-luminosity transition-transform duration-[1.6s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
          </motion.div>

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="mono px-2 py-1 rounded-full border border-white/15 bg-ink/40 backdrop-blur">
              {project.id}
            </span>
            <span className="mono px-2 py-1 rounded-full border border-white/15 bg-ink/40 backdrop-blur">
              {project.year}
            </span>
          </div>

          <div className="absolute bottom-4 right-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bone text-ink transition-transform duration-500 group-hover:scale-110">
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-5 px-2 sm:px-4 lg:pr-8 py-4 lg:py-6">
        <span className="mono">{project.category}</span>
        <h3 className="editorial mt-4 text-4xl sm:text-5xl gradient-text leading-[0.95] text-balance">
          {project.title}
        </h3>
        <p className="mt-4 text-bone/55 leading-relaxed max-w-md">
          {project.blurb}
        </p>

        <div className="mt-7 flex items-center gap-3">
          <Pill>Identity</Pill>
          <Pill>Film</Pill>
          <Pill>Growth</Pill>
        </div>
      </div>

      {/* hover glow border */}
      <span className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 ring-1 ring-electric/30 shadow-[0_0_80px_-20px_rgba(94,230,255,0.35)]" />
    </motion.article>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] tracking-[0.16em] uppercase text-bone/55 border hairline rounded-full px-2.5 py-1">
      {children}
    </span>
  );
}
