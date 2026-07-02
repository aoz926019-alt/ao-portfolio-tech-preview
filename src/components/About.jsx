import { motion } from "framer-motion";
import { Mail, Phone, GraduationCap } from "lucide-react";
import { profile, aboutMeta } from "../data/content.js";

const fadeUp = {
  hidden: { y: 32, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <section id="profile" className="relative bg-void py-40">
      <div className="mx-auto max-w-[1700px] px-10">
        <SectionEyebrow index="01" label="PROFILE / 关于" />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-10 grid grid-cols-1 gap-8 rounded-[32px] border border-line bg-surface/60 p-3 backdrop-blur-xl lg:grid-cols-[380px_1fr]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] lg:aspect-auto">
            <img
              src={profile.portrait}
              alt={profile.name}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 font-mono text-[12px] uppercase tracking-[0.12em] text-ink">
              {profile.name} · {profile.nameEn}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 p-6 lg:p-10">
            <div>
              <div className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-accent">
                <GraduationCap size={14} />
                {profile.role}
              </div>
              <p className="mt-6 max-w-[640px] text-[19px] leading-relaxed text-ink-dim">
                我是{profile.name},澳门大学环球商业管理专业本科生
                <span className="text-ink">(GPA 3.66,专业排名第一)</span>
                ,并完成了在比利时鲁汶大学的交换学期。我的方法是数据先行:用 SQL、R、Power
                BI、SPSS 把杂乱的数据变成可读的结论,再用生成式 AI
                把想法快速做成能用的看板、工具和 Web 应用。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-0 border-t border-line-soft sm:grid-cols-2">
              {aboutMeta.map((m) => (
                <div
                  key={m.k}
                  className="flex items-center justify-between gap-6 border-b border-line-soft py-4 font-mono text-[13px]"
                >
                  <span className="uppercase tracking-[0.06em] text-ink-faint">{m.k}</span>
                  <span className="text-right text-ink-dim">{m.v}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-[12px] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <Mail size={14} />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-[12px] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <Phone size={14} />
                {profile.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function SectionEyebrow({ index, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink-faint"
    >
      <span className="h-px w-6 bg-accent" />
      {index} — {label}
    </motion.div>
  );
}
