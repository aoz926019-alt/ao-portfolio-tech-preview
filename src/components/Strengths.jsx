import { motion } from "framer-motion";
import { BarChart3, Boxes, Languages, Briefcase } from "lucide-react";
import { capabilities } from "../data/content.js";
import { SectionEyebrow } from "./About.jsx";

const icons = [BarChart3, Boxes, Languages, Briefcase];

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Strengths() {
  return (
    <section id="skills" className="relative bg-void py-40">
      <div className="mx-auto max-w-[1700px] px-10">
        <SectionEyebrow index="03" label="CAPABILITIES / 个人优势" />

        <h2 className="mt-6 mb-16 font-display text-[clamp(40px,5vw,72px)] font-bold uppercase leading-none tracking-tight text-ink">
          What I <span className="text-accent">Bring</span>
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {capabilities.map((c, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={c.no}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: (i % 2) * 0.1 }}
                className="group relative overflow-hidden rounded-[28px] border border-line bg-surface/60 p-10 backdrop-blur-xl transition-colors duration-500 hover:border-accent/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] text-accent">{c.no}</span>
                  <Icon
                    size={22}
                    className="text-ink-faint transition-colors duration-500 group-hover:text-accent"
                  />
                </div>
                <h3 className="mt-6 font-display text-[28px] font-semibold text-ink">
                  {c.title}
                </h3>
                <div className="mt-1 text-[14px] text-ink-faint">{c.cn}</div>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink-dim">
                  {c.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {c.stack.map((s) => (
                    <span
                      key={s}
                      className="border-b border-accent/50 pb-0.5 font-mono text-[12px] text-ink-dim"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
