import { motion } from "framer-motion";
import { projects } from "../data/content.js";
import { SectionEyebrow } from "./About.jsx";

const fadeUp = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Projects() {
  return (
    <section id="work" className="relative bg-void py-40">
      <div className="mx-auto max-w-[1700px] px-10">
        <SectionEyebrow index="02" label="SELECTED WORK / 精选项目" />

        <h2 className="mt-6 mb-16 font-display text-[clamp(40px,5vw,72px)] font-bold uppercase leading-none tracking-tight text-ink">
          Selected <span className="text-accent">Work</span>
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.no}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ delay: (i % 2) * 0.1 }}
              className={`group overflow-hidden rounded-[28px] border border-line bg-surface/60 backdrop-blur-xl transition-colors duration-500 hover:border-accent/50 ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              {p.images ? (
                <div className="relative border-b border-line-soft bg-surface-2 p-6">
                  <div className="absolute left-5 top-5 z-10 font-mono text-[12px] uppercase tracking-[0.1em] text-ink-faint">
                    {p.no} / {String(projects.length).padStart(2, "0")}
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-8 sm:grid-cols-4">
                    {p.images.map((shot) => (
                      <div
                        key={shot.label}
                        className="group/shot relative aspect-[9/17] overflow-hidden rounded-2xl border border-line-soft bg-void"
                      >
                        <img
                          src={shot.src}
                          alt={`${p.title} — ${shot.label}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/shot:scale-[1.04]"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-3 pt-8">
                          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-dim">
                            {shot.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/9] overflow-hidden border-b border-line-soft bg-surface-2">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 ${
                      p.fit === "contain"
                        ? "object-contain p-6"
                        : "object-cover object-top group-hover:scale-[1.03]"
                    }`}
                  />
                  <div className="absolute left-5 top-5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink-faint">
                    {p.no} / {String(projects.length).padStart(2, "0")}
                  </div>
                </div>
              )}

              <div className="p-8 lg:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-[26px] font-semibold text-ink">
                    {p.title}
                  </h3>
                  <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent">
                    {p.role}
                  </span>
                </div>
                <p className="mt-4 max-w-[70ch] text-[15px] leading-relaxed text-ink-dim">
                  {p.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line-soft px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-ink-faint"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
