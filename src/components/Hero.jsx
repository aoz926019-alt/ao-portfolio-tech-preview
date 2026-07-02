import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import GradientField from "./GradientField.jsx";
import { profile, stats } from "../data/content.js";

const line = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: 0,
    transition: { duration: 1.1, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <header
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-void"
    >
      <GradientField />

      <div className="relative z-10 mx-auto w-full max-w-[1700px] px-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-10 flex items-center justify-between border-b border-line-soft pb-5 font-mono text-[12px] uppercase tracking-[0.18em] text-ink-dim"
        >
          <span className="flex items-center gap-2">
            <MapPin size={13} className="text-accent" />
            {profile.location}
          </span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {profile.available}
          </span>
        </motion.div>

        <h1 className="font-display font-bold uppercase leading-[0.86] tracking-tight text-ink">
          <span className="block overflow-hidden text-[clamp(64px,11vw,190px)]">
            <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">
              Ao
            </motion.span>
          </span>
          <span className="block overflow-hidden text-[clamp(64px,11vw,190px)]">
            <motion.span
              custom={1}
              variants={line}
              initial="hidden"
              animate="show"
              className="block bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent"
            >
              Zhang
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-10">
          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[540px] text-[18px] leading-relaxed text-ink-dim"
          >
            <span className="font-medium text-ink">{profile.tagline}</span>
            <br />
            {profile.bio}
          </motion.p>

          <motion.a
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            href="#contact"
            className="group flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-4 font-mono text-[13px] uppercase tracking-[0.08em] text-void transition-colors duration-300 hover:bg-accent"
          >
            联系我
            <ArrowDown
              size={14}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-soft bg-line-soft md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.lab} className="bg-surface/80 px-6 py-6 backdrop-blur-sm">
              <div className="font-display text-[clamp(24px,2.6vw,36px)] font-semibold text-ink">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                {s.lab}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
}
