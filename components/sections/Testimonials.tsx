'use client';
// components/sections/Testimonials.tsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TESTIMONIALS = [
  { name: 'Ananya Mehta', role: 'Graphic Designer · Bandra', init: 'A', quote: 'The most surreal morning of my life. Doing Pilates next to beautiful horses at Mahalaxmi — I cried actual tears of joy. Nothing has ever felt so alive.' },
  { name: 'Priya Singhania', role: 'Marketing Lead · South Mumbai', init: 'P', quote: "I've done Pilates in New York, London, Singapore. Nothing compares to this. The setting, the horses, the women — it's pure magic. Mumbai finally has something world-class." },
  { name: 'Rhea Kapoor', role: 'Startup Founder · Juhu', init: 'R', quote: 'Came for the Pilates, stayed for the community. Three of my closest friends now — met through this. The energy after each session carries me through the entire week.' },
  { name: 'Natasha D\'Souza', role: 'Doctor · Worli', init: 'N', quote: "This is what wellness should feel like — aspirational, grounded, and anchored in nature. I block every session months in advance. It's become non-negotiable for me." },
  { name: 'Shruti Patel', role: 'Investment Banker · Prabhadevi', init: 'S', quote: "Anika reads your body and your mood. I've never felt so seen in a fitness class. The racecourse backdrop at sunrise is something that stays with you forever." },
  { name: 'Kavya Nair', role: 'Architect · Bandra West', init: 'K', quote: 'The post-session brunch with the community is worth the price of admission alone. But the Pilates? Absolutely transformative. My posture has never been better.' },
];

function TestimonialCard({ t }: { t: typeof TESTIMONIALS[0] }) {
  return (
    <div className="relative shrink-0 w-[340px] bg-white rounded-[1.75rem] p-8 border border-[#F0D8E4] shadow-sm mx-3.5">
      <div className="absolute top-6 right-7 font-serif text-[5rem] leading-none text-[#F0D8E4] select-none italic">"</div>
      <div className="text-[#C4A060] text-sm tracking-widest mb-4">★★★★★</div>
      <p className="font-serif italic text-[#3D1A24] text-base leading-relaxed mb-6">{t.quote}</p>
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C4637A] to-[#6B2D3E] flex items-center justify-center text-white font-semibold font-serif text-base shrink-0">
          {t.init}
        </div>
        <div>
          <div className="font-serif text-[#6B2D3E] font-semibold text-sm leading-tight">{t.name}</div>
          <div className="text-[#B08090] text-[0.65rem] mt-0.5">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section ref={ref} className="py-28 bg-[#FDF5F7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <span className="text-[#C4637A] text-[0.68rem] font-medium tracking-[0.24em] uppercase block mb-3">
            Testimonials
          </span>
          <h2 className="font-serif text-[#6B2D3E] leading-tight" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)', fontWeight: 400 }}>
            What Our Community <em className="italic text-[#C4637A]">Says</em>
          </h2>
        </motion.div>
      </div>

      {/* Auto-scroll track */}
      <div className="relative overflow-hidden">
        {/* Edge fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#FDF5F7] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#FDF5F7] to-transparent pointer-events-none" />

        <motion.div
          className="flex"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          whileHover={{ animationPlayState: 'paused' }}
          style={{ width: 'max-content' }}
        >
          {doubled.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
