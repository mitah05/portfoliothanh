import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export function CareerSection() {
  return (
    <section
      id="career"
      className="w-full border-b border-[#DAD7CE] bg-[#FFFFFF] px-6 py-24 sm:px-10 sm:py-32 lg:px-16 xl:px-24"
    >
      <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <h2 className="font-editorial text-[clamp(3rem,5.6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#111111]">
            Định hướng nghề nghiệp
          </h2>
          <p className="mt-6 max-w-md text-xl leading-[1.7] text-[#42454B]">
            Mong muốn tham gia thực tập ở các công việc vận hành gian hàng, theo dõi đơn hàng, phối hợp chiến dịch và phân tích dữ liệu cơ bản.
          </p>
        </motion.div>

        <div className="divide-y divide-[#DAD7CE] border-t border-[#DAD7CE] lg:col-span-7">
          {PROFILE.careerDirections.map((track, idx) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-editorial text-2xl italic text-[#6B6D72] tabular-nums sm:col-span-1">
                0{idx + 1}
              </span>
              <h3 className="font-editorial text-3xl font-semibold text-[#111111] sm:col-span-5 sm:text-[34px]">
                {track.title}
              </h3>
              <p className="text-lg leading-[1.68] text-[#42454B] sm:col-span-6 sm:text-[19px]">
                {track.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
