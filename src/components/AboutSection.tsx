import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full border-b border-[#DAD7CE] bg-[#F5F4F0] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 xl:px-24"
    >
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
        {/* 3:4 portrait frame aligned flush top-to-bottom with content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4"
        >
          <div className="aspect-[3/4] w-full max-w-[400px] overflow-hidden border border-[#DAD7CE] bg-[#ECEAE4] lg:h-full lg:max-w-none">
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

        {/* Balanced statement + full-width copy + single-line highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="flex flex-col justify-between lg:col-span-8"
        >
          <div>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,3.35rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#111111]">
              Tập trung vào vận hành sàn TMĐT, quy trình đơn hàng và ứng dụng công cụ số vào công việc thực tế.
            </h2>

            <p className="mt-6 w-full text-lg leading-[1.75] text-[#42454B] sm:text-xl">
              Tôi đã thực hành thông qua các dự án học tập có tài liệu và sản phẩm cụ thể: thiết lập cửa hàng và xử lý đơn trên Haravan, xây dựng website bán hàng WordPress/WooCommerce, và phân tích – thiết kế hệ thống hỗ trợ bảo hành tích hợp Chatbot AI.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#DAD7CE] pt-8 sm:grid-cols-[1.1fr_1.45fr_0.75fr] lg:mt-12">
            {PROFILE.about.highlights.map((item) => (
              <div key={item.label}>
                <p className="font-editorial text-2xl font-semibold leading-snug text-[#111111] xl:text-[28px]">
                  {item.value}
                </p>
                <p className="mt-1 text-base text-[#6B6D72] sm:text-lg">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
