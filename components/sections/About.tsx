'use client';
// components/sections/About.tsx
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const PILLARS = [
  {
    icon: '🐴',
    title: 'Why Horses?',
    body: 'Horses are mirrors of our inner state. Their presence lowers cortisol, promotes mindfulness, and creates a meditative calm no studio can replicate. Being near them is medicine.',
  },
  {
    icon: '🌿',
    title: 'Why Outdoor Wellness?',
    body: 'Fresh air amplifies every stretch. Natural light, open skies, and grass beneath your mat transform your practice from a workout into a ritual. Mumbai\'s most beautiful outdoor studio.',
  },
  {
    icon: '💫',
    title: 'Why Community?',
    body: 'We curate intimate circles of like-minded women who lift each other. Post-session brunches, real friendships, shared breakthroughs — every session is a social event.',
  },
];

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <span ref={ref} className="font-serif text-[#6B2D3E] text-3xl font-semibold">
      {inView ? value : 0}{suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="about" className="bg-white py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-[#C4637A] text-[0.68rem] font-medium tracking-[0.24em] uppercase mb-3 block">
            Our Story
          </span>
          <h2 className="font-serif text-[#6B2D3E] leading-tight" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)', fontWeight: 400 }}>
            A Concept <em className="italic text-[#C4637A]">Born</em> from<br />Two Deep Passions
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative h-[560px]"
          >
            {/* Main blob image */}
            <div
              className="absolute top-0 left-0 w-[70%] h-[75%] overflow-hidden shadow-[0_24px_70px_rgba(107,45,62,0.2)]"
              style={{ borderRadius: '60% 40% 55% 45% / 45% 55% 45% 55%' }}
            >
              <Image src="/hero-pilates.jpeg" alt="Pilates class at racecourse" fill className="object-cover" />
            </div>

            {/* Secondary image — rounded rect */}
            <div className="absolute bottom-0 right-0 w-[52%] h-[50%] rounded-[2rem] overflow-hidden border-[5px] border-white shadow-[0_16px_50px_rgba(107,45,62,0.18)]">
              <Image src="/horse1.jpg" alt="Horse at Mahalaxmi" fill className="object-cover object-top" />
            </div>

            {/* Third small circle */}
            <div className="absolute top-[38%] right-[5%] w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg z-10">
              <Image src="/logo.jpeg" alt="Logo" fill className="object-cover" />
            </div>

            {/* Stat pill */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[28%] left-[-5%] bg-[#6B2D3E] text-white rounded-2xl px-5 py-4 shadow-xl z-10"
            >
              <div className="font-serif text-2xl font-semibold leading-none">🌿</div>
              <div className="text-xs tracking-wide mt-1 opacity-80">Mindful Living</div>
            </motion.div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-[#9C6070] text-base leading-relaxed mb-10 max-w-lg">
              What happens when the ancient discipline of Pilates meets the majestic energy of horses?
              Something extraordinary. We bring Mumbai&apos;s most ambitious women together for an
              experience that heals the body, calms the mind, and feeds the soul — set against the
              historic grandeur of Mahalaxmi Racecourse.
            </p>

            {/* Pillars */}
            <div className="flex flex-col gap-5">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
                  className="flex gap-4 items-start bg-[#FDF5F7] border-l-[3px] border-[#C4637A] rounded-r-2xl p-5 hover:translate-x-1.5 hover:shadow-[−4px_0_20px_rgba(180,80,110,0.12)] transition-all duration-300 cursor-default"
                >
                  <span className="text-2xl shrink-0 mt-0.5">{p.icon}</span>
                  <div>
                    <div className="font-serif text-[#6B2D3E] font-semibold text-base mb-1.5">{p.title}</div>
                    <div className="text-[#9C6070] text-sm leading-relaxed">{p.body}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { num: 500, suffix: '+', label: 'Community Members' },
            { num: 12, suffix: '', label: 'Expert Coaches' },
            { num: 30, suffix: '+', label: 'Sessions Held' },
            { num: 100, suffix: '%', label: 'Outdoor Bliss' },
          ].map(({ num, suffix, label }) => (
            <div
              key={label}
              className="text-center bg-[#FDF5F7] rounded-2xl p-6 border border-[#F0D8E4]"
            >
              <Counter value={num} suffix={suffix} />
              <div className="text-[#B08090] text-xs tracking-[0.14em] uppercase mt-2">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
