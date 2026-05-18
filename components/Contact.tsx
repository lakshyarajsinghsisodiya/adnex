"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      className="relative isolate w-full overflow-hidden py-32 sm:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="blob bg-electric/30 w-[640px] h-[640px] -top-32 left-1/2 -translate-x-1/2 animate-pulse-soft" />
        <div className="blob bg-white/[0.05] w-[420px] h-[420px] bottom-0 right-0 animate-float-slow" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="mono inline-flex items-center gap-2">
                <span className="h-px w-8 bg-bone/30" />
                <span>(06) — Begin</span>
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="editorial gradient-text mt-6 text-[11vw] sm:text-7xl md:text-[5.6rem] leading-[0.92] text-balance">
                Let&rsquo;s build something the market cannot ignore.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-bone/55 leading-relaxed max-w-md">
                Tell us about your company, your stage, and the ambition behind
                this conversation. We respond within one business day.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-10 space-y-4 text-bone/75">
                <ContactRow icon={Mail} label="hello@adnex.studio" />
                <ContactRow icon={Phone} label="+91 · on request" />
                <ContactRow icon={MapPin} label="India · Remote-friendly" />
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 glass rounded-2xl p-5 max-w-md">
                <span className="mono">Currently</span>
                <p className="mt-2 text-bone leading-relaxed">
                  Accepting <span className="text-electric">3 partnership</span>{" "}
                  engagements for Q3 · 2026.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 4200);
              }}
              className="glass-strong rounded-3xl p-6 sm:p-10 relative overflow-hidden sheen"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field name="name" label="Full name" />
                <Field name="company" label="Company" />
                <Field name="email" label="Email" type="email" wide />
                <Field name="budget" label="Project budget (optional)" wide />
                <Textarea name="message" label="Tell us about your vision" />
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <p className="text-bone/45 text-xs max-w-xs leading-relaxed">
                  By submitting, you agree to be contacted by ADNEX about your
                  inquiry. We never share your data.
                </p>
                <MagneticButton>
                  <motion.span
                    layout
                    className="btn-primary !px-6 !py-3.5"
                    animate={{
                      backgroundColor: sent ? "#5EE6FF" : "#f5f5f5",
                      color: sent ? "#050505" : "#050505",
                    }}
                  >
                    {sent ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Sent — we&rsquo;ll be in touch</span>
                      </>
                    ) : (
                      <>
                        <span>Send brief</span>
                        <ArrowUpRight size={16} />
                      </>
                    )}
                  </motion.span>
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
}: {
  icon: typeof Mail;
  label: string;
}) {
  return (
    <li className="flex items-center gap-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline bg-white/[0.02]">
        <Icon size={14} strokeWidth={1.6} />
      </span>
      <span>{label}</span>
    </li>
  );
}

function Field({
  name,
  label,
  type = "text",
  wide,
}: {
  name: string;
  label: string;
  type?: string;
  wide?: boolean;
}) {
  return (
    <div className={`field ${wide ? "sm:col-span-2" : ""}`}>
      <input id={name} name={name} type={type} placeholder=" " />
      <label htmlFor={name}>{label}</label>
    </div>
  );
}

function Textarea({ name, label }: { name: string; label: string }) {
  return (
    <div className="field sm:col-span-2">
      <textarea id={name} name={name} placeholder=" " rows={5} />
      <label htmlFor={name}>{label}</label>
    </div>
  );
}
