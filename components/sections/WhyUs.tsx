'use client';
// components/sections/WhyUs.tsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CARDS = [
  { icon: '🐴', title: 'Horse Interaction', body: 'Practice Pilates steps away from majestic thoroughbreds. Their energy is contagious — and deeply, profoundly calming.' },
  { icon: '👁', title: 'Expert Coaches', body: 'Certified instructors with international training who read your body, honour your limits, and push your potential.' },
  { icon: '🌿', title: 'Outdoor Experience', body: 'No ceiling. No screen. Just open Mumbai skies, fresh morning air, and grass beneath your mat. Nature amplifies everything.' },
  { icon: '👑', title: 'Premium Venue', body: 'Mahalaxmi Racecourse — Mumbai\'s most iconic address and a setting worthy of the best version of yourself.' },
  { icon: '💛', title: 'Intimate Groups', body: 'Max 20–30 women per session. Real attention. Deep connections. Every single time — no lost-in-a-crowd moments.' },
  { icon: '🍾', title: 'Community Driven', body: 'Post-session brunches, curated experiences, real friendships. This is a premium social club as much as a fitness brand.' },
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-28 bg-[#3D1A24] overflow-hidden">
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#C4637A]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#C4637A]/8 blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span className="text-[#C4637A] text-[0.68rem] font-medium tracking-[0.24em] uppercase block mb-4">
            Why Choose Us
          </span>
          <h2 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)', fontWeight: 400 }}>
            An Experience, Not{' '}
            <em className="italic text-[#C4637A]">Just</em> a Class
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-[1.75rem] p-7 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1.5 transition-all duration-400 cursor-default"
            >
              <div className="w-14 h-14 bg-[#C4637A]/15 border border-[#C4637A]/25 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="font-serif text-white text-lg font-medium mb-3">{card.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{card.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
