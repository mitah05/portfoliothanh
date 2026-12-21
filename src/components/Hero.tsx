import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import type { ProjectDetail } from '../types/portfolio';

interface HeroProps {
  onSelectProject: (project: ProjectDetail) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-72px)] w-full flex-col justify-between overflow-hidden border-b border-[#DAD7CE] bg-[#F5F4F0]"
    >
      {/* Subtle oversized background editorial watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-4 text-center font-editorial text-[clamp(4.5rem,17vw,16rem)] font-semibold leading-[0.82] tracking-[-0.03em] text-[#111111]/[0.035]"
      >
        PORTFOLIO
      </div>

      {/* Centerpiece Showcase Strip: 3 real projects */}
      <div className="relative z-10 order-2 w-full px-6 py-6 sm:px-10 md:order-1 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center lg:gap-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`group relative w-full overflow-hidden border border-[#DAD7CE] bg-white text-left focus:outline-none focus:ring-2 focus:ring-[#111111] ${
                idx === 1 ? 'md:-translate-y-4 lg:-translate-y-6' : ''
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  className="h-full w-full object-contain object-center grayscale-[55%] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#ECEAE4] bg-[#FFFFFF] px-4 py-3.5">
                <span className="font-editorial text-2xl font-semibold text-[#111111] sm:text-[26px]">
                  {project.shortTitle}
                </span>
                <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[#6B6D72] transition-all group-hover:translate-x-1 group-hover:text-[#111111]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom Editorial Anchor (odivpds.my.id inspired; sits above strip on mobile) */}
      <div className="relative z-10 order-1 flex w-full flex-col justify-between gap-6 px-6 pb-4 pt-6 sm:px-10 md:order-2 md:flex-row md:items-end md:gap-8 md:pb-12 md:pt-8 lg:px-16 lg:pb-14 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
        >
          <h1 className="font-editorial text-[clamp(2.8rem,5.6vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[#111111]">
            {PROFILE.fullName}
          </h1>
          <p className="mt-4 text-lg text-[#42454B] sm:text-xl lg:text-2xl">
            Sinh viên năm cuối Thương mại điện tử — Trường Đại học Kinh tế, Đại học Đà Nẵng.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 md:shrink-0"
        >
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="group inline-flex items-center gap-2.5 bg-[#111111] px-8 py-4 text-[17px] font-semibold text-[#F5F4F0] transition-colors hover:bg-[#1D4ED8]"
          >
            Xem dự án
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center border border-[#111111] bg-transparent px-8 py-4 text-[17px] font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F5F4F0]"
          >
            Liên hệ
          </button>
        </motion.div>
      </div>
    </section>
  );
}
