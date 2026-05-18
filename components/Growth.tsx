"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Activity, Eye, Zap, Users } from "lucide-react";
import Reveal from "./Reveal";

export default function Growth() {
  return (
    <section
      id="growth"
      className="relative isolate w-full overflow-hidden py-32 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="blob bg-electric/25 w-[520px] h-[520px] left-10 top-32 animate-pulse-soft" />
        <div className="blob bg-white/[0.05] w-[420px] h-[420px] right-10 bottom-10 animate-float-slow" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <Reveal>
              <span className="mono inline-flex items-center gap-2">
                <span className="h-px w-8 bg-bone/30" />
                <span>(03) — Growth · Analytics</span>
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="editorial gradient-text mt-6 text-[10vw] sm:text-7xl md:text-[5.6rem] leading-[0.95] max-w-3xl text-balance">
                Numbers are the new <span className="italic font-light text-bone/70">narrative</span>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-bone/55 max-w-sm leading-relaxed">
              Every campaign is instrumented, tracked, and tuned in real time —
              shaped by signals, not assumptions.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-5">
          {/* Big chart panel */}
          <Reveal delay={0.05} className="col-span-12 lg:col-span-8">
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 sheen">
              <div className="flex items-start justify-between">
                <div>
                  <span className="mono">Performance · 12 mo</span>
                  <h3 className="editorial text-3xl sm:text-4xl mt-3">
                    Reach &amp; conversion
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <Tag>Reach</Tag>
                  <Tag accent>Conversion</Tag>
                </div>
              </div>

              <GrowthChart />

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-bone/60 text-sm">
                <Legend dot="bg-bone/60" label="Reach (M)" value="12.4" />
                <Legend dot="bg-electric" label="Conversion %" value="6.8" />
                <Legend dot="bg-white/30" label="CPL ↓" value="-42%" />
              </div>
            </div>
          </Reveal>

          {/* Side metric cards */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-5">
            <MetricCard
              icon={Activity}
              label="Engagement"
              value="+318%"
              foot="vs. prior quarter"
              accent
            />
            <MetricCard
              icon={Eye}
              label="Impressions"
              value="48.2M"
              foot="organic + paid"
            />
            <MetricCard
              icon={Users}
              label="Audience"
              value="612K"
              foot="net new followers"
            />
            <MetricCard
              icon={Zap}
              label="Launch velocity"
              value="3.4×"
              foot="time-to-market"
            />
          </div>

          {/* Bottom three panels */}
          <Reveal delay={0.1} className="col-span-12 md:col-span-4">
            <div className="glass rounded-3xl p-6 sm:p-7 h-full">
              <span className="mono">Live signal</span>
              <div className="mt-5 flex items-baseline gap-2">
                <h4 className="editorial text-5xl gradient-text">98.6</h4>
                <span className="text-bone/55 text-sm">/100</span>
              </div>
              <p className="mt-2 text-bone/60 text-sm">Brand sentiment index</p>
              <div className="mt-5 h-1 w-full rounded-full bg-white/5 overflow-hidden">
                <motion.span
                  initial={{ width: "0%" }}
                  whileInView={{ width: "98.6%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.22, 0.8, 0.2, 1] }}
                  className="block h-full bg-gradient-to-r from-electric/40 via-electric to-bone"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="col-span-12 md:col-span-4">
            <div className="glass rounded-3xl p-6 sm:p-7 h-full">
              <span className="mono">Channel mix</span>
              <div className="mt-5 space-y-3.5">
                <Bar label="Instagram" pct={84} />
                <Bar label="YouTube" pct={62} />
                <Bar label="Paid · Meta" pct={71} />
                <Bar label="LinkedIn" pct={48} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="col-span-12 md:col-span-4">
            <div className="glass rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <span className="mono">Latest report</span>
                <h4 className="editorial text-2xl mt-3 leading-tight">
                  Q2 — Brand Velocity Report
                </h4>
                <p className="mt-2 text-bone/55 text-sm">
                  How ADNEX clients outperformed their category by 4.2× on
                  weighted engagement.
                </p>
              </div>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-bone hover:text-electric transition-colors"
              >
                <span className="text-sm">Request the report</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Tag({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <span
      className={`mono px-2.5 py-1 rounded-full border ${
        accent
          ? "border-electric/40 text-electric"
          : "border-white/10 text-bone/60"
      }`}
    >
      {children}
    </span>
  );
}

function Legend({
  dot,
  label,
  value,
}: {
  dot: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-2 w-2 rounded-full ${dot}`} />
      <span className="text-bone/55">{label}</span>
      <span className="text-bone editorial tabular-nums">{value}</span>
    </div>
  );
}

function Bar({ label, pct }: { label: string; pct: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[12px] text-bone/55">
        <span>{label}</span>
        <span className="editorial text-bone tabular-nums">{pct}%</span>
      </div>
      <div className="mt-1.5 h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <motion.span
          initial={{ width: "0%" }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.22, 0.8, 0.2, 1] }}
          className="block h-full bg-gradient-to-r from-electric/30 via-electric to-bone"
        />
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  foot,
  accent,
}: {
  icon: typeof Activity;
  label: string;
  value: string;
  foot: string;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 0.8, 0.2, 1] }}
      className="glass rounded-3xl p-5 sm:p-6 relative overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <span className="mono">{label}</span>
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border ${
            accent
              ? "border-electric/30 bg-electric/10 text-electric"
              : "border-white/10 bg-white/[0.03] text-bone"
          }`}
        >
          <Icon size={14} strokeWidth={1.6} />
        </span>
      </div>
      <div className="mt-6 editorial text-4xl sm:text-[2.6rem] tabular-nums gradient-text">
        {value}
      </div>
      <p className="text-bone/45 text-xs mt-1">{foot}</p>
    </motion.div>
  );
}

function GrowthChart() {
  const ref = useRef<SVGSVGElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const paths = ref.current.querySelectorAll<SVGPathElement>("path[data-anim]");
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.getBoundingClientRect();
      p.style.transition = "stroke-dashoffset 2.2s cubic-bezier(.22,.8,.2,1)";
      p.style.strokeDashoffset = "0";
    });
  }, [inView]);

  return (
    <div className="relative mt-6 h-[260px] sm:h-[320px] w-full">
      {/* axes grid */}
      <div className="absolute inset-0 grid grid-rows-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="border-t hairline first:border-t-0 flex items-center"
          >
            <span className="mono text-bone/30 -translate-y-1/2 bg-ink/0 pr-2">
              {(100 - i * 25).toString().padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      <svg
        ref={ref}
        viewBox="0 0 800 300"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="fillGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5EE6FF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5EE6FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="strokeGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#5EE6FF" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#5EE6FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#F5F5F5" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* secondary curve */}
        <path
          data-anim
          d="M0,210 C90,180 170,225 250,200 C340,170 430,205 520,165 C600,135 690,170 800,140"
          fill="none"
          stroke="rgba(245,245,245,0.4)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* fill under main */}
        <path
          d="M0,240 C100,200 200,235 320,180 C440,130 540,170 640,110 C700,80 760,60 800,50 L800,300 L0,300 Z"
          fill="url(#fillGrad)"
          opacity="0.85"
        />

        {/* main */}
        <path
          data-anim
          d="M0,240 C100,200 200,235 320,180 C440,130 540,170 640,110 C700,80 760,60 800,50"
          fill="none"
          stroke="url(#strokeGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* end node */}
        <motion.circle
          cx="800"
          cy="50"
          r="5"
          fill="#5EE6FF"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 1.8, duration: 0.6 }}
        />
        <motion.circle
          cx="800"
          cy="50"
          r="14"
          fill="none"
          stroke="#5EE6FF"
          strokeOpacity="0.4"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 1.95, duration: 0.6 }}
        />
      </svg>

      {/* month labels */}
      <div className="absolute -bottom-6 inset-x-0 flex justify-between mono text-bone/30 px-1">
        {["JAN", "MAR", "MAY", "JUL", "SEP", "NOV"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}
