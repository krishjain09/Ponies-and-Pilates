'use client';
// components/sections/Classes.tsx
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Clock, User, Zap, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { Class } from '@/types';

const LEVEL_BADGE: Record<string, { bg: string; text: string; label: string }> = {
  Beginner:     { bg: 'bg-emerald-500', text: 'text-white', label: 'Beginner' },
  Intermediate: { bg: 'bg-amber-500',   text: 'text-white', label: 'Intermediate' },
  Advanced:     { bg: 'bg-red-500',     text: 'text-white', label: 'Advanced' },
  'All Levels': { bg: 'bg-[#6B2D3E]',  text: 'text-white', label: 'All Levels' },
};

function ClassCard({ cls, index }: { cls: Class; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const badge = LEVEL_BADGE[cls.level] ?? LEVEL_BADGE['All Levels'];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.14, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-[#FDF5F7] rounded-[2rem] p-8 overflow-hidden border border-[#F0D8E4] hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(107,45,62,0.16)] transition-all duration-500 cursor-pointer"
    >
      {/* Decorative circle */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#C4637A]/6 group-hover:scale-150 transition-transform duration-700" />

      {/* Level badge */}
      <span className={`inline-block text-[0.6rem] font-semibold tracking-[0.18em] uppercase rounded-full px-3 py-1.5 mb-5 ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>

      <h3 className="font-serif text-[#6B2D3E] text-2xl font-medium mb-3">{cls.title}</h3>
      <p className="text-[#9C6070] text-sm leading-relaxed mb-7">{cls.description}</p>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { Icon: Clock, label: 'Duration', value: `${cls.duration} min` },
          { Icon: User, label: 'Instructor', value: cls.instructor },
          { Icon: Zap, label: 'Schedule', value: cls.schedule },
          { Icon: Zap, label: 'Price', value: formatPrice(cls.price) },
        ].map(({ Icon, label, value }) => (
          <div key={label} className="bg-white rounded-xl p-3.5 border border-[#F0D8E4]">
            <div className="text-[#B08090] text-[0.58rem] tracking-[0.14em] uppercase mb-0.5 flex items-center gap-1">
              <Icon size={9} className="text-[#C4637A]" /> {label}
            </div>
            <div className="font-serif text-[#6B2D3E] text-sm font-semibold leading-tight">{value}</div>
          </div>
        ))}
      </div>

      {/* Spots */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full animate-pulse ${cls.spotsLeft <= 3 ? 'bg-red-400' : 'bg-emerald-400'}`} />
          <span className="text-xs text-[#9C6070]">
            {cls.spotsLeft <= 3 ? `Only ${cls.spotsLeft} spots left!` : `${cls.spotsLeft} spots available`}
          </span>
        </div>
        <button className="flex items-center gap-1.5 bg-[#6B2D3E] hover:bg-[#C4637A] text-white text-[0.65rem] font-medium tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300 group/btn">
          Book <ArrowRight size={11} className="group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

export default function Classes() {
  const [classes, setClasses] = useState<Class[]>([]);
  const bannerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-60px' });

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bannerY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  useEffect(() => {
    fetch('/api/classes')
      .then(r => r.json())
      .then(d => { if (d.success) setClasses(d.data); });
  }, []);

  return (
    <section ref={sectionRef} id="classes" className="pb-28 overflow-hidden bg-white">
      {/* ── PARALLAX BANNER ── */}
      <div ref={bannerRef} className="relative h-[62vh] overflow-hidden mb-20">
        <motion.div style={{ y: bannerY }} className="absolute inset-0 scale-110">
          <Image
            src="/class.jpg"
            alt="Pilates class at Mahalaxmi Racecourse"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Deep overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0810]/25 via-[#1A0810]/30 to-[#1A0810]/75" />

        {/* Banner content */}
        <div className="absolute inset-0 flex items-end">
          <div className="w-full max-w-7xl mx-auto px-6 pb-10 lg:pb-14 flex flex-col lg:flex-row items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="text-white/65 text-[0.68rem] tracking-[0.22em] uppercase mb-3">Our Classes</div>
              <h2 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)', fontWeight: 300 }}>
                Move. Breathe.<br />
                <em className="italic">Transform.</em>
              </h2>
              <p className="font-serif italic text-white/70 text-lg mt-3">
                Pilates unlike anything Mumbai has seen
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="shrink-0 inline-flex items-center gap-2 bg-white text-[#6B2D3E] text-[0.72rem] font-semibold tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#C4637A] hover:text-white transition-all duration-300 hover:shadow-[0_12px_40px_rgba(180,80,110,0.35)]"
            >
              Book a Class ✦
            </motion.button>
          </div>
        </div>

        {/* Floating stat pill */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-8 right-8 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-5 py-4"
        >
          <div className="font-serif text-white text-2xl font-semibold leading-none">3</div>
          <div className="text-white/65 text-[0.6rem] tracking-wide uppercase mt-1">Class Formats</div>
        </motion.div>
      </div>

      {/* ── CLASS CARDS ── */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-12"
        >
          <span className="text-[#C4637A] text-[0.68rem] tracking-[0.24em] uppercase block mb-3">Choose Your Journey</span>
          <h3 className="font-serif text-[#6B2D3E] text-3xl font-light">
            Find Your <em className="italic text-[#C4637A]">Perfect</em> Flow
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls, i) => (
            <ClassCard key={cls._id} cls={cls} index={i} />
          ))}
        </div>

        {/* Additional image teaser */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-14 relative rounded-[2rem] overflow-hidden h-56 lg:h-72"
        >
          <Image src="/poster.jpeg" alt="Exclusive class experience" fill className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3D1A24]/80 to-transparent" />
          <div className="absolute inset-0 flex items-center px-10 lg:px-16">
            <div>
              <div className="text-[#C4637A] text-[0.68rem] tracking-[0.22em] uppercase mb-3">Premium Add-on</div>
              <h4 className="font-serif text-white text-2xl lg:text-3xl font-light mb-4">
                Private One-on-One<br /><em className="italic">Sessions Available</em>
              </h4>
              <button className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-[0.68rem] font-medium tracking-widest uppercase px-6 py-3 rounded-full hover:bg-white hover:text-[#6B2D3E] transition-all duration-300">
                Enquire Now <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
