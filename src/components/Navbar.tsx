import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án' },
  { id: 'skills', label: 'Kỹ năng' },
  { id: 'career', label: 'Định hướng' },
  { id: 'contact', label: 'Liên hệ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) current = item.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#DAD7CE] bg-[#F5F4F0]/95 backdrop-blur-md'
          : 'border-b border-[#DAD7CE]/60 bg-[#F5F4F0]/90 backdrop-blur-sm'
      }`}
    >
      <div className="flex h-18 w-full items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-24">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-editorial whitespace-nowrap text-2xl font-bold tracking-tight text-[#111111] transition-opacity hover:opacity-75 sm:text-3xl"
        >
          {PROFILE.fullName}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative whitespace-nowrap py-1 text-[17px] transition-colors ${
                  isActive
                    ? 'font-semibold text-[#111111]'
                    : 'font-normal text-[#6B6D72] hover:text-[#111111]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="editorial-nav-line"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#111111]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#DAD7CE] bg-white text-[#111111] lg:hidden"
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#DAD7CE] bg-[#F5F4F0] lg:hidden"
            aria-label="Điều hướng di động"
          >
            <div className="flex flex-col divide-y divide-[#E4E1D9] px-6 py-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`py-4 text-xl ${
                    activeId === item.id
                      ? 'font-semibold text-[#111111]'
                      : 'text-[#6B6D72]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
