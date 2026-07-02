import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { nav, profile } from "../data/content.js";

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-[1700px] items-center justify-between px-10 py-6">
        <a
          href="#top"
          className="font-display text-[15px] font-semibold tracking-wide text-ink"
        >
          张敖<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative font-mono text-[12px] uppercase tracking-[0.14em] text-ink-dim transition-colors duration-300 hover:text-ink"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="group flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-[12px] uppercase tracking-[0.1em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          Contact
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </motion.nav>
  );
}
