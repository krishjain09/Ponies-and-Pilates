'use client';
// components/sections/Hero.tsx
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, ArrowDown } from 'lucide-react';

export default function Hero({ onOpenSignup }: { onOpenSignup: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const floatAnim = (delay: number) => ({
    y: [0, -14, 0] as number[],
    transition: { duration: 5 + delay, repeat: Infinity, ease: 'easeInOut' as const, delay },
  });

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-[#F9EDF2]" id="home">
      {/* Soft gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[65vw] h-[65vw] rounded-full bg-[#F2D9E3]/60 blur-[100px] -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[45vw] h-[45vw] rounded-full bg-[#E8C8D4]/40 blur-[80px] translate-y-1/4 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-6 min-h-screen grid lg:grid-cols-2 items-center gap-12 pt-24 pb-16">
        {/* LEFT — Text */}
        <motion.div style={{ y: textY, opacity }} className="relative z-10 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="inline-flex items-center gap-2.5 bg-[#C4637A]/10 border border-[#C4637A]/20 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C4637A] animate-pulse" />
            <span className="text-[#C4637A] text-[0.68rem] font-medium tracking-[0.2em] uppercase">
              Now Launching · Mumbai
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="font-serif text-[#6B2D3E] leading-[1.04] mb-5"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', fontWeight: 400 }}
          >
            Where <em className="text-[#C4637A] not-italic">Wellness</em><br />
            Meets Equestrian<br />
            <em className="italic font-light">Elegance</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-serif italic text-[#C4637A] text-xl mb-4 font-light"
          >
            Pilates. Ponies. Pure Bliss.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-[#9C6070] text-base leading-relaxed mb-10 max-w-md"
          >
            Experience Pilates unlike anything Mumbai has seen — set against the
            historic grandeur of Mahalaxmi Racecourse, with thoroughbred horses as your backdrop.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <a
              href="#events"
              className="inline-flex items-center gap-2 bg-[#6B2D3E] text-white text-[0.72rem] font-medium tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#C4637A] hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(180,80,110,0.35)] transition-all duration-300"
            >
              ✦ Explore Events
            </a>
            <a
              href="#classes"
              className="inline-flex items-center gap-2 bg-transparent text-[#6B2D3E] border border-[#6B2D3E] text-[0.72rem] font-medium tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#6B2D3E] hover:text-white transition-all duration-300"
            >
              View Classes
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex gap-8 pt-8 border-t border-[#E8C8D4]"
          >
            {[
              { num: '500+', label: 'Community Members' },
              { num: '12',   label: 'Expert Coaches' },
              { num: '100%', label: 'Outdoor Bliss' },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="font-serif text-[#6B2D3E] text-2xl font-semibold leading-none mb-1">{num}</div>
                <div className="text-[#B08090] text-[0.65rem] tracking-[0.14em] uppercase">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — Image collage */}
        <motion.div style={{ y: bgY }} className="relative order-1 lg:order-2 h-[520px] lg:h-[680px]">
          {/* Main tall card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            className="absolute top-0 left-[5%] w-[58%] h-[82%] rounded-[2.5rem] overflow-hidden shadow-[0_32px_80px_rgba(107,45,62,0.25)]"
          >
            <Image src="/story2.jpeg" alt="Pilates at Mahalaxmi Racecourse" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3D1A24]/40 via-transparent to-transparent" />
          </motion.div>

          {/* Secondary organic shape */}
          <motion.div
            animate={floatAnim(0.8)}
            className="absolute bottom-0 right-0 w-[48%] h-[55%] rounded-[40%_60%_55%_45%/45%_55%_60%_40%] overflow-hidden shadow-[0_20px_60px_rgba(107,45,62,0.2)] border-4 border-white"
          >
            <Image src="/story3.jpeg" alt="Horse Pilates session" fill className="object-cover" />
          </motion.div>

          {/* Floating location pill */}
          <motion.div
            animate={floatAnim(1.2)}
            className="absolute bottom-[38%] left-0 bg-white/85 backdrop-blur-md border border-white/60 rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="flex items-center gap-2">
              <MapPin size={13} className="text-[#C4637A]" />
              <div>
                <div className="text-[#6B2D3E] font-semibold text-xs leading-tight">Mahalaxmi Racecourse</div>
                <div className="text-[#B08090] text-[0.6rem] tracking-wide">Mumbai, India</div>
              </div>
            </div>
          </motion.div>

          {/* Floating badge */}
          <motion.div
            animate={floatAnim(0.4)}
            className="absolute top-[12%] right-[2%] bg-[#6B2D3E] text-white rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="text-[0.6rem] tracking-[0.15em] uppercase opacity-70 mb-0.5">Next Session</div>
            <div className="font-serif text-base font-semibold leading-tight">6:30 AM</div>
            <div className="text-[0.6rem] opacity-70 mt-0.5">Sunrise Flow</div>
          </motion.div>

          {/* Logo circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8, type: 'spring', stiffness: 200 }}
            className="absolute top-[45%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-4 border-white shadow-xl overflow-hidden z-10"
          >
            <Image src="/logo.jpeg" alt="Logo" fill className="object-cover" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#C4637A] text-[0.6rem] tracking-[0.25em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-[#C4637A]" />
        </motion.div>
      </motion.div>

      {/* Mobile CTA bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/90 backdrop-blur-md border-t border-[#E8C8D4]">
        <button
          onClick={onOpenSignup}
          className="w-full bg-[#6B2D3E] text-white text-xs font-medium tracking-widest uppercase py-3.5 rounded-full hover:bg-[#C4637A] transition-colors"
        >
          Join the Club — It&apos;s Free
        </button>
      </div>
    </section>
  );
}
