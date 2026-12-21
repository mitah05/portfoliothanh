import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';

const MARQUEE_TOOLS = [
  'Haravan',
  'WordPress',
  'WooCommerce',
  'Sapo',
  'Odoo ERP',
  'Excel',
  'Google Sheets',
  'Canva',
  'CapCut',
  'ChatGPT',
  'Gemini',
  'Google Antigravity',
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full border-b border-[#DAD7CE] bg-[#F5F4F0]">
      {/* Full-bleed horizontal tool marquee (odivpds.my.id inspired) */}
      <div className="overflow-hidden border-b border-[#DAD7CE] bg-[#ECEAE4] py-7">
        <div className="animate-marquee items-center gap-12 pr-12">
          {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              className="flex items-center gap-12 whitespace-nowrap font-editorial text-4xl font-medium text-[#111111]/85 sm:text-5xl"
            >
              {tool}
              <span className="h-1.5 w-1.5 rounded-full bg-[#111111]/30" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Open editorial 4-row layout — ZERO small text, ZERO progress bars */}
      <div className="w-full px-6 py-24 sm:px-10 sm:py-32 lg:px-16 xl:px-24">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#DAD7CE] pb-10 font-editorial text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.025em] text-[#111111]"
        >
          Kỹ năng &amp; công cụ
        </motion.h2>

        <div className="divide-y divide-[#DAD7CE]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="grid grid-cols-1 gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-5">
                <h3 className="font-editorial text-3xl font-semibold text-[#111111] sm:text-[40px]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-x-9 gap-y-4 lg:col-span-7">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="border-b border-transparent pb-0.5 text-xl font-medium text-[#2A2D34] transition-colors hover:border-[#111111] hover:text-[#111111] sm:text-[22px]"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
