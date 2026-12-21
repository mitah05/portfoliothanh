import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  ZoomIn,
} from 'lucide-react';
import type { ProjectDetail, ProjectGalleryItem } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

type GalleryFilter = 'ALL' | ProjectGalleryItem['category'];

const FILTER_LABELS: { key: GalleryFilter; label: string }[] = [
  { key: 'ALL', label: 'Tất cả' },
  { key: 'UI', label: 'Giao diện' },
  { key: 'Admin', label: 'Quản trị' },
  { key: 'Analytics', label: 'Phân tích' },
  { key: 'Diagram', label: 'Sơ đồ' },
];

const STATUS_TEXT = {
  verified: 'Đã thực hiện',
  simulated: 'Dữ liệu mô phỏng',
  planned: 'Mục tiêu kế hoạch',
  pending: 'Chờ đo thực tế',
};

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [filter, setFilter] = useState<GalleryFilter>('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setFilter('ALL');
    setLightboxIdx(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      } else if (lightboxIdx !== null) {
        const filtered =
          filter === 'ALL'
            ? project.gallery
            : project.gallery.filter((g) => g.category === filter);
        if (e.key === 'ArrowRight') {
          setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((i) =>
            i === null ? null : (i - 1 + filtered.length) % filtered.length
          );
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, lightboxIdx, filter, onClose]);

  const filteredGallery = project
    ? filter === 'ALL'
      ? project.gallery
      : project.gallery.filter((g) => g.category === filter)
    : [];

  const availableCategories = project
    ? new Set(project.gallery.map((g) => g.category))
    : new Set<ProjectGalleryItem['category']>();

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#F5F4F0]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          {/* Sticky full-width top bar */}
          <div className="sticky top-0 z-20 flex h-18 w-full items-center justify-between border-b border-[#DAD7CE] bg-[#F5F4F0]/95 px-6 backdrop-blur-md sm:px-10 lg:px-16 xl:px-24">
            <span className="truncate font-editorial text-2xl font-semibold text-[#111111] sm:text-3xl">
              {project.shortTitle}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-[#111111] bg-transparent px-5 py-2.5 text-base font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F5F4F0]"
              aria-label="Đóng chi tiết dự án"
            >
              Đóng
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full px-6 pb-24 pt-12 sm:px-10 sm:pt-16 lg:px-16 xl:px-24"
          >
            {/* Header */}
            <header className="border-b border-[#DAD7CE] pb-14">
              <span className="font-editorial text-3xl italic text-[#6B6D72] tabular-nums">
                {project.index}
              </span>
              <h2
                id="project-detail-title"
                className="mt-2 max-w-5xl font-editorial text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#111111]"
              >
                {project.title}
              </h2>
              <p className="mt-6 max-w-3xl text-xl leading-[1.7] text-[#42454B] sm:text-2xl">
                {project.subtitle}
              </p>

              <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#DAD7CE] pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-lg text-[#6B6D72]">Học phần</p>
                  <p className="mt-1 text-xl font-semibold text-[#111111]">{project.course}</p>
                </div>
                <div>
                  <p className="text-lg text-[#6B6D72]">Thời gian</p>
                  <p className="mt-1 text-xl font-semibold text-[#111111]">{project.period}</p>
                </div>
                <div>
                  <p className="text-lg text-[#6B6D72]">Vai trò cá nhân</p>
                  <p className="mt-1 text-xl font-semibold text-[#111111]">
                    {project.myRolePlaceholder}
                  </p>
                </div>
              </div>

              {project.externalLinks && project.externalLinks.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-4">
                  {project.externalLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-[#F5F4F0] transition-colors hover:bg-[#1D4ED8]"
                    >
                      {link.label}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-12 overflow-hidden border border-[#DAD7CE] bg-white">
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  className="max-h-[72vh] w-full object-contain bg-[#ECEAE4]"
                />
              </div>
            </header>

            {/* My Role & Contributions */}
            <section className="grid grid-cols-1 gap-10 border-b border-[#DAD7CE] py-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[52px]">
                  Vai trò &amp; Đóng góp
                </h3>
                <p className="mt-4 text-xl font-medium text-[#1D4ED8]">
                  {project.myRolePlaceholder}
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-xl leading-[1.8] text-[#42454B]">
                  {project.myRoleNote}
                </p>
              </div>
            </section>

            {/* Overview & Background */}
            <section className="grid grid-cols-1 gap-10 border-b border-[#DAD7CE] py-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[52px]">
                  Bối cảnh &amp; Mục tiêu
                </h3>
              </div>
              <div className="space-y-8 lg:col-span-7">
                <p className="text-xl leading-[1.8] text-[#42454B]">
                  {project.background}
                </p>
                <div>
                  <h4 className="font-editorial text-3xl font-semibold text-[#111111]">
                    Mục tiêu chính
                  </h4>
                  <ul className="mt-4 space-y-3.5 text-lg leading-[1.7] text-[#42454B] sm:text-[19px]">
                    {project.objectives.map((obj) => (
                      <li key={obj} className="border-l-2 border-[#111111] pl-4">
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-editorial text-3xl font-semibold text-[#111111]">
                    Thách thức
                  </h4>
                  <ul className="mt-4 space-y-3.5 text-lg leading-[1.7] text-[#42454B] sm:text-[19px]">
                    {project.challenges.map((ch) => (
                      <li key={ch} className="border-l-2 border-[#C7C4BA] pl-4">
                        {ch}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Process */}
            <section className="border-b border-[#DAD7CE] py-16">
              <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[52px]">
                Quy trình triển khai
              </h3>
              <ol className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {project.processSteps.map((step, i) => (
                  <li key={step.phase} className="border-t border-[#111111] pt-5">
                    <span className="font-editorial text-2xl italic text-[#6B6D72] tabular-nums">
                      0{i + 1}
                    </span>
                    <h4 className="mt-2 font-editorial text-3xl font-semibold text-[#111111]">
                      {step.phase}
                    </h4>
                    <p className="mt-3 text-lg leading-[1.7] text-[#42454B]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Tools & Deliverables */}
            <section className="grid grid-cols-1 gap-12 border-b border-[#DAD7CE] py-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[46px]">
                  Công cụ &amp; Nền tảng
                </h3>
                <ul className="mt-8 divide-y divide-[#DAD7CE] border-t border-[#DAD7CE]">
                  {project.tools.map((t) => (
                    <li key={t.name} className="py-5">
                      <p className="text-xl font-semibold text-[#111111]">{t.name}</p>
                      <p className="mt-1 text-lg text-[#42454B]">{t.purpose}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6">
                <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[46px]">
                  Hạng mục bàn giao
                </h3>
                <ul className="mt-8 divide-y divide-[#DAD7CE] border-t border-[#DAD7CE]">
                  {project.deliverables.map((d) => (
                    <li key={d} className="py-5 text-lg leading-[1.7] text-[#42454B] sm:text-[19px]">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Results */}
            <section className="border-b border-[#DAD7CE] py-16">
              <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[52px]">
                Kết quả thực tế
              </h3>
              <div className="mt-10 divide-y divide-[#DAD7CE] border-t border-[#DAD7CE]">
                {project.results.map((r) => (
                  <div
                    key={r.heading}
                    className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-10"
                  >
                    <div className="lg:col-span-5">
                      <h4 className="font-editorial text-3xl font-semibold text-[#111111]">
                        {r.heading}
                      </h4>
                      <p className="mt-1.5 text-lg font-medium text-[#1D4ED8]">
                        {STATUS_TEXT[r.status]}
                      </p>
                    </div>
                    <p className="text-lg leading-[1.75] text-[#42454B] lg:col-span-7 sm:text-[19px]">
                      {r.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Gallery */}
            <section className="pt-16">
              <div className="flex flex-col justify-between gap-6 border-b border-[#DAD7CE] pb-8 sm:flex-row sm:items-end">
                <h3 className="font-editorial text-4xl font-semibold text-[#111111] sm:text-[52px]">
                  Hình ảnh minh chứng
                </h3>
                <div className="flex flex-wrap gap-2">
                  {FILTER_LABELS.filter(
                    (f) => f.key === 'ALL' || availableCategories.has(f.key)
                  ).map((btn) => (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => {
                        setFilter(btn.key);
                        setLightboxIdx(null);
                      }}
                      className={`px-4 py-2 text-base font-medium transition-colors ${
                        filter === btn.key
                          ? 'bg-[#111111] text-[#F5F4F0]'
                          : 'border border-[#DAD7CE] bg-white text-[#42454B] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredGallery.map((img, i) => (
                  <figure
                    key={img.src}
                    onClick={() => setLightboxIdx(i)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIdx(i);
                      }
                    }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DAD7CE] bg-white">
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#111111]/85 text-white opacity-0 transition-opacity group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                    <figcaption className="mt-3 text-base leading-relaxed text-[#42454B] sm:text-[17px]">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </motion.div>

          {/* Lightbox */}
          <AnimatePresence>
            {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(null);
                }}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#111111]/95 p-4"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx(null);
                  }}
                  className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#111111]/80 text-white transition-colors hover:bg-white hover:text-[#111111]"
                  aria-label="Đóng ảnh phóng to"
                >
                  <X className="h-5 w-5" />
                </button>

                {filteredGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx(
                          (lightboxIdx - 1 + filteredGallery.length) %
                            filteredGallery.length
                        );
                      }}
                      className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#111111]/80 text-white transition-colors hover:bg-white hover:text-[#111111] sm:left-6"
                      aria-label="Ảnh trước"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx((lightboxIdx + 1) % filteredGallery.length);
                      }}
                      className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#111111]/80 text-white transition-colors hover:bg-white hover:text-[#111111] sm:right-6"
                      aria-label="Ảnh tiếp theo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <div
                  className="max-h-[84vh] max-w-6xl px-14 sm:px-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={filteredGallery[lightboxIdx].src}
                    alt={filteredGallery[lightboxIdx].caption}
                    className="mx-auto max-h-[74vh] w-auto max-w-full bg-white object-contain"
                  />
                  <p className="mt-4 text-center text-base text-[#E5E5E5]">
                    {lightboxIdx + 1} / {filteredGallery.length} —{' '}
                    {filteredGallery[lightboxIdx].caption}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
