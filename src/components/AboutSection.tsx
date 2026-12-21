import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full border-b border-[#DAD7CE] bg-[#F5F4F0] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 xl:px-24"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* 3:4 portrait frame slightly scaled down to match text column height */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3"
        >
          <div className="aspect-[3/4] w-full max-w-[320px] overflow-hidden border border-[#DAD7CE] bg-[#ECEAE4] lg:max-w-none">
            {PROFILE.avatarUrl ? (
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.fullName}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#6B6D72]">
                <User className="h-12 w-12 stroke-[1.2]" />
                <p className="mt-4 font-editorial text-2xl font-medium text-[#111111]">
                  [ẢNH ĐẠI DIỆN]
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Oversized statement + full-width matching body copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-9"
        >
          <h2 className="font-editorial text-[clamp(2.35rem,4.6vw,4.15rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#111111]">
            Tập trung vào vận hành sàn TMĐT, quy trình đơn hàng và ứng dụng công cụ số vào công việc thực tế.
          </h2>

          <p className="mt-8 w-full text-xl leading-[1.75] text-[#42454B] sm:text-[22px]">
            Tôi đã thực hành thông qua các dự án học tập có tài liệu và sản phẩm cụ thể: thiết lập cửa hàng và xử lý đơn trên Haravan, xây dựng website bán hàng WordPress/WooCommerce, và phân tích – thiết kế hệ thống hỗ trợ bảo hành tích hợp Chatbot AI.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#DAD7CE] pt-10 sm:grid-cols-3">
            {PROFILE.about.highlights.map((item) => (
              <div key={item.label}>
                <p className="font-editorial text-3xl font-semibold text-[#111111] sm:text-[34px]">
                  {item.value}
                </p>
                <p className="mt-1.5 text-lg text-[#6B6D72]">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
