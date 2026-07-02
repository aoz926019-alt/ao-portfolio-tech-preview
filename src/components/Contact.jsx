import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/content.js";
import GradientField from "./GradientField.jsx";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-void py-24"
    >
      <GradientField />

      <div className="relative z-10 mx-auto flex w-full max-w-[1700px] flex-1 flex-col justify-center px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink-faint"
        >
          <span className="h-px w-6 bg-accent" />
          04 — CONTACT / 联系
        </motion.div>

        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 font-display text-[clamp(56px,10vw,160px)] font-bold uppercase leading-[0.88] tracking-tight text-ink"
        >
          Let&apos;s <span className="text-accent">talk.</span>
        </motion.h2>

        <motion.a
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          href={`mailto:${profile.email}`}
          className="group mt-10 flex w-fit items-center gap-3 font-display text-[clamp(24px,3.5vw,48px)] font-medium text-ink transition-colors duration-300 hover:text-accent"
        >
          {profile.email}
          <ArrowUpRight
            size={32}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-16 flex flex-wrap gap-14"
        >
          {[
            { k: "Phone", v: profile.phone },
            { k: "Location", v: profile.location },
            { k: "Website", v: "Personal site ↗", href: profile.website },
            { k: "GitHub", v: "@aoz926019-alt ↗", href: profile.github },
          ].map((item) => (
            <div key={item.k}>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                {item.k}
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-[16px] text-ink transition-colors hover:text-accent"
                >
                  {item.v}
                </a>
              ) : (
                <div className="mt-2 text-[16px] text-ink">{item.v}</div>
              )}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1700px] px-10">
        <div className="flex items-center justify-between border-t border-line-soft pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">
          <span>© {year} 张敖 · AO ZHANG</span>
          <span>Business Analytics & Product</span>
        </div>
      </div>
    </section>
  );
}
