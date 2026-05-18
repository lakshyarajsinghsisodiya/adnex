"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Growth", href: "#growth" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 16);
    if (latest > previous && latest > 120) setHidden(true);
    else setHidden(false);
  });

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 0.8, 0.2, 1] }}
        className="fixed top-0 inset-x-0 z-[80] flex justify-center px-4 sm:px-6 pt-4 sm:pt-6"
      >
        <div
          className={`flex items-center justify-between gap-4 w-full max-w-7xl rounded-full px-3 sm:px-4 py-2.5 transition-all duration-500 ${
            scrolled
              ? "glass-strong shadow-[0_10px_60px_rgba(0,0,0,0.35)]"
              : "border border-transparent"
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full"
            aria-label="ADNEX home"
          >
            <span className="relative inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/15 bg-white/[0.03]">
              <Image
                src="/logo.png"
                alt="ADNEX"
                fill
                sizes="28px"
                className="object-cover"
                priority
              />
            </span>
            <span className="editorial text-bone text-[15px] tracking-[0.18em]">
              ADNEX
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative px-4 py-2 text-[13px] tracking-wide text-bone/70 hover:text-bone transition-colors"
              >
                <span className="relative">
                  {l.label}
                  <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-transparent via-electric to-transparent transition-all duration-500 group-hover:w-full" />
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex btn-primary !py-2.5 !px-4 text-[12.5px]"
            >
              <span>Start a project</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full glass"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <motion.div
        initial={false}
        animate={{ opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? "auto" : "none" }}
        transition={{ duration: 0.45 }}
        className="fixed inset-0 z-[70] md:hidden"
      >
        <div className="absolute inset-0 bg-ink/85 backdrop-blur-2xl" />
        <div className="relative h-full flex flex-col items-center justify-center gap-8 px-8">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              initial={{ y: 24, opacity: 0 }}
              animate={{
                y: mobileOpen ? 0 : 24,
                opacity: mobileOpen ? 1 : 0,
              }}
              transition={{
                duration: 0.6,
                delay: mobileOpen ? 0.1 + i * 0.06 : 0,
                ease: [0.22, 0.8, 0.2, 1],
              }}
              className="editorial text-5xl text-bone"
            >
              {l.label}
            </motion.a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary mt-6"
          >
            Start a project
          </a>
        </div>
      </motion.div>
    </>
  );
}
