import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projects';
import type { ProjectDetail } from '../types/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectDetail) => void;
}

/**
 * CHỐT ĐÚNG 3 DỰ ÁN CÓ TÀI LIỆU & MINH CHỨNG.
 * Thiết kế thoáng kiểu tạp chí full-width lấy cảm hứng từ odivpds.my.id:
 * ảnh lớn sắc nét chuyển xám -> màu khi hover, tiêu đề lớn, một dòng mô tả vừa.
 */
export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden border-b border-[#DAD7CE] bg-[#FFFFFF] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 xl:px-24"
    >
      {/* Subtle section watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-16 select-none font-editorial text-[clamp(4rem,13vw,12rem)] font-semibold leading-none tracking-[-0.03em] text-[#111111]/[0.03] lg:right-16"
      >
        DỰ ÁN
      </div>

      <div className="relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#DAD7CE] pb-10"
        >
          <h2 className="font-editorial text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.025em] text-[#111111]">
            Dự án nổi bật
          </h2>
        </motion.div>

        {/* Full-width asymmetric editorial project rows */}
        <div className="divide-y divide-[#DAD7CE]">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.55 }}
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className="group grid cursor-pointer grid-cols-1 items-center gap-8 py-14 focus:outline-none sm:py-20 lg:grid-cols-12 lg:gap-14"
            >
              {/* Oversized Image */}
              <div
                className={`overflow-hidden border border-[#E5E3DC] bg-[#F5F4F0] lg:col-span-7 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                  <img
                    src={project.coverImage}
                    alt={project.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-contain object-center grayscale-[40%] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
              </div>

              {/* Clean, airy Title + single medium summary */}
              <div
                className={`flex flex-col justify-center lg:col-span-5 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <span className="font-editorial text-2xl italic text-[#6B6D72] tabular-nums sm:text-3xl">
                  {project.index}
                </span>
                <h3 className="mt-2 font-editorial text-[clamp(2.35rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#1D4ED8]">
                  {project.shortTitle}
                </h3>
                <p className="mt-5 text-lg leading-[1.7] text-[#42454B] sm:text-xl">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-lg text-[#6B6D72]">
                  {project.course}
                </p>

                <span className="mt-8 inline-flex w-fit items-center gap-2 border-b border-[#111111] pb-1 text-lg font-semibold text-[#111111] transition-colors group-hover:border-[#1D4ED8] group-hover:text-[#1D4ED8]">
                  Xem chi tiết
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
