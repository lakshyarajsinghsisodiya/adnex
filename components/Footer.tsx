"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Instagram, Youtube, Linkedin, Twitter, ArrowUp } from "lucide-react";

const cols = [
  {
    title: "Studio",
    links: ["About", "Manifesto", "Careers", "Press"],
  },
  {
    title: "Capabilities",
    links: ["Brand", "Film", "Web", "Growth"],
  },
  {
    title: "Connect",
    links: ["Contact", "Instagram", "LinkedIn", "YouTube"],
  },
];

export default function Footer() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(fmt());
    const t = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className="relative isolate w-full overflow-hidden border-t hairline pt-24 pb-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="blob bg-electric/30 w-[640px] h-[640px] left-1/2 -translate-x-1/2 -bottom-72 animate-pulse-soft" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/15 bg-white/[0.03]">
                <Image
                  src="/logo.png"
                  alt="ADNEX"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <span className="editorial text-bone text-lg tracking-[0.2em]">
                ADNEX
              </span>
            </div>

            <p className="mt-8 editorial text-bone/85 text-3xl sm:text-4xl leading-tight max-w-xl text-balance">
              We build brands. <span className="italic font-light text-bone/55">You grow beyond.</span>
            </p>
            <p className="mt-5 text-bone/45 max-w-md leading-relaxed">
              A cinematic brand &amp; growth studio for businesses that intend
              to be remembered.
            </p>

            <div className="mt-8 flex items-center gap-2.5">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Twitter, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label="social link"
                  className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border hairline bg-white/[0.02] hover:bg-electric/10 transition-colors"
                >
                  <Icon
                    size={15}
                    strokeWidth={1.6}
                    className="group-hover:text-electric transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <span className="mono">{c.title}</span>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-bone/65 hover:text-bone transition-colors text-[15px]"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <GiantMark />

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t hairline">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-bone/45 text-sm">
            <span>© {new Date().getFullYear()} ADNEX Studio</span>
            <span>·</span>
            <a href="#" className="hover:text-bone transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-bone transition-colors">
              Terms
            </a>
          </div>
          <div className="flex items-center gap-4 text-bone/45 text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-electric animate-ping opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-electric" />
              </span>
              IST · {time}
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 hover:text-bone transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function GiantMark() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.4, ease: [0.22, 0.8, 0.2, 1] }}
      className="relative select-none"
    >
      <h2 className="editorial text-center text-[27vw] leading-[0.85] tracking-tightest gradient-text">
        ADNEX
      </h2>
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <span className="mono text-bone/40 mb-2">EST · 2024 — ∞</span>
      </div>
    </motion.div>
  );
}
