import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full overflow-hidden bg-[#ECEAE4] px-6 pb-8 pt-12 sm:px-10 lg:px-16 xl:px-24">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-[#D2CFC4] pb-10 sm:flex-row sm:items-center">
        <p className="text-lg text-[#42454B]">
          © {PROFILE.copyrightYear} {PROFILE.fullName} — {PROFILE.university}
        </p>

        <div className="flex flex-wrap items-center gap-7 text-lg text-[#42454B]">
          <a href="#about" className="transition-colors hover:text-[#111111]">
            Giới thiệu
          </a>
          <a href="#projects" className="transition-colors hover:text-[#111111]">
            Dự án
          </a>
          <a href="#skills" className="transition-colors hover:text-[#111111]">
            Kỹ năng
          </a>
          <a href="#contact" className="transition-colors hover:text-[#111111]">
            Liên hệ
          </a>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#111111] bg-transparent text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F5F4F0]"
            aria-label="Lên đầu trang"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* Oversized bottom footer wordmark — generous line-height so Vietnamese diacritics breathe */}
      <div
        aria-hidden="true"
        className="select-none overflow-hidden pb-3 pt-8 text-center font-editorial text-[clamp(2.4rem,8vw,7.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111]"
      >
        {PROFILE.fullName}
      </div>
    </footer>
  );
}
