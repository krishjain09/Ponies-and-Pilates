'use client';
// components/sections/CTA.tsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function CTA({ onOpenSignup }: { onOpenSignup: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-[#F2D9E3]">
      {/* Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#C4637A]/20 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#6B2D3E]/8 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#C4637A]/12 blur-[80px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
        >
          <span className="font-serif italic text-[#C4637A] text-lg block mb-3">
            Mumbai&apos;s Most Unique Wellness Experience
          </span>
          <h2 className="font-serif text-[#6B2D3E] leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem,5.5vw,4.5rem)', fontWeight: 400 }}>
            Your First Session<br />Changes <em className="italic text-[#C4637A]">Everything</em>
          </h2>
          <p className="text-[#9C6070] text-base leading-relaxed mb-10 max-w-md mx-auto">
            Join hundreds of women who have found strength, serenity, and sisterhood
            at the most extraordinary address in Mumbai.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#events"
              className="inline-flex items-center gap-2 bg-[#6B2D3E] text-white text-[0.72rem] font-medium tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#C4637A] hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(180,80,110,0.35)] transition-all duration-300"
            >
              ✦ Book My First Class
            </a>
            <button
              onClick={onOpenSignup}
              className="inline-flex items-center gap-2 bg-transparent text-[#6B2D3E] border border-[#6B2D3E] text-[0.72rem] font-medium tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#6B2D3E] hover:text-white transition-all duration-300"
            >
              Join the Community
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
