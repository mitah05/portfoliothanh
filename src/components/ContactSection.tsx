import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const items = [
    { key: 'email', ...PROFILE.contact.email },
    { key: 'phone', ...PROFILE.contact.phone },
    { key: 'facebook', ...PROFILE.contact.facebook },
    { key: 'location', ...PROFILE.contact.location },
  ];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden border-b border-[#DAD7CE] bg-[#F5F4F0] px-6 pb-0 pt-24 sm:px-10 sm:pt-32 lg:px-16 xl:px-24"
    >
      <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <h2 className="font-editorial text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-[#111111]">
            Kết nối &amp; Liên hệ
          </h2>
          <p className="mt-6 max-w-md text-xl leading-[1.7] text-[#42454B]">
            Sẵn sàng trao đổi cho cơ hội thực tập trong lĩnh vực Thương mại điện tử tại Đà Nẵng.
          </p>

          <div className="mt-9">
            {PROFILE.cvAvailable && PROFILE.cvUrl ? (
              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-2.5 bg-[#111111] px-8 py-4 text-[17px] font-semibold text-[#F5F4F0] transition-colors hover:bg-[#1D4ED8]"
              >
                <Download className="h-5 w-5" />
                Tải CV (PDF)
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center gap-2.5 border border-[#C7C4BA] bg-transparent px-8 py-4 text-[17px] font-medium text-[#6B6D72]"
              >
                <Download className="h-5 w-5" />
                CV PDF (Đang cập nhật)
              </button>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="divide-y divide-[#DAD7CE] border-t border-[#DAD7CE] lg:col-span-7"
        >
          {items.map((item) => {
            const hasLiveHref = !item.isPlaceholder && Boolean(item.href);
            const isExternal = item.href.startsWith('http');

            return (
              <div
                key={item.key}
                className="flex flex-wrap items-center justify-between gap-4 py-6"
              >
                <span className="text-lg text-[#6B6D72] sm:text-xl">{item.label}</span>

                <div className="flex items-center gap-4">
                  <span
                    className={`text-xl font-medium sm:text-2xl ${
                      item.isPlaceholder ? 'text-[#42454B]' : 'text-[#111111]'
                    }`}
                  >
                    {item.value}
                  </span>

                  {!item.isPlaceholder && (item.key === 'email' || item.key === 'phone') && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value)}
                      className="inline-flex h-9 w-9 items-center justify-center border border-[#DAD7CE] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                      aria-label={`Sao chép ${item.label}`}
                    >
                      {copiedKey === item.key ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}

                  {hasLiveHref && (
                    <a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="inline-flex h-9 w-9 items-center justify-center bg-[#111111] text-white transition-colors hover:bg-[#1D4ED8]"
                      aria-label={`Mở ${item.label}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Edge-to-edge faint watermark matching odivpds.my.id — generous leading so Vietnamese accents never clip */}
      <div
        aria-hidden="true"
        className="mt-16 select-none overflow-hidden pb-2 pt-8 text-center font-editorial text-[clamp(3.6rem,13vw,12rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111]/[0.055]"
      >
        KẾT NỐI
      </div>
    </section>
  );
}
