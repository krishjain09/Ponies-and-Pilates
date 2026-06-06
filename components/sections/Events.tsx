'use client';
// components/sections/Events.tsx
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, Star, MapPin, ArrowRight, Zap } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { Event } from '@/types';

const LEVEL_COLOR: Record<string, string> = {
  'Beginner': 'bg-emerald-100 text-emerald-700',
  'Intermediate': 'bg-amber-100 text-amber-700',
  'Advanced': 'bg-red-100 text-red-700',
  'All Levels': 'bg-[#F0D8E4] text-[#6B2D3E]',
};

function formatEventDate(dateStr: string) {
  const d = new Date(dateStr);
  return {
    day: d.getDate().toString().padStart(2, '0'),
    month: d.toLocaleString('en-IN', { month: 'short' }),
    full: d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }),
  };
}

function EventCard({ event, index }: { event: Event; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const d = formatEventDate(event.date);
  const pct = Math.round(((event.capacity - event.spotsLeft) / event.capacity) * 100);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative bg-white rounded-[1.75rem] overflow-hidden border border-[#F0D8E4] hover:-translate-y-2 hover:shadow-[0_28px_64px_rgba(107,45,62,0.18)] transition-all duration-500 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D1A24]/60 via-transparent to-transparent" />

        {/* Date badge */}
        <div className="absolute top-4 right-4 bg-white rounded-xl px-3 py-2 text-center shadow-lg">
          <div className="font-serif text-[#6B2D3E] text-xl font-bold leading-none">{d.day}</div>
          <div className="text-[#C4637A] text-[0.62rem] font-medium tracking-wide uppercase mt-0.5">{d.month}</div>
        </div>

        {/* Spots warning */}
        {event.spotsLeft <= 5 && (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#6B2D3E] text-white rounded-full px-3 py-1.5">
            <Zap size={10} className="fill-current" />
            <span className="text-[0.6rem] font-medium tracking-wide">Only {event.spotsLeft} left</span>
          </div>
        )}

        {/* Category on image */}
        <div className="absolute bottom-4 left-4">
          <span className="text-[0.6rem] font-medium tracking-[0.18em] uppercase text-white/80">{event.category}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-serif text-[#6B2D3E] text-lg font-medium leading-snug">{event.title}</h3>
          <span className={`shrink-0 text-[0.58rem] font-medium tracking-wide uppercase rounded-full px-2.5 py-1 ${LEVEL_COLOR[event.level]}`}>
            {event.level}
          </span>
        </div>

        <p className="text-[#9C6070] text-xs leading-relaxed mb-4 line-clamp-2">{event.description}</p>

        {/* Meta row */}
        <div className="flex flex-wrap gap-3 text-[#B08090] text-xs mb-4">
          <span className="flex items-center gap-1.5"><Clock size={11} className="text-[#C4637A]" />{event.time}</span>
          <span className="flex items-center gap-1.5"><Users size={11} className="text-[#C4637A]" />{event.spotsLeft} spots</span>
          <span className="flex items-center gap-1.5"><MapPin size={11} className="text-[#C4637A]" />Mahalaxmi</span>
        </div>

        {/* Capacity bar */}
        <div className="mb-5">
          <div className="flex justify-between text-[0.62rem] text-[#B08090] mb-1.5">
            <span>Capacity</span>
            <span>{pct}% filled</span>
          </div>
          <div className="h-1 bg-[#F0D8E4] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${pct}%` } : {}}
              transition={{ duration: 1, delay: index * 0.12 + 0.4, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#C4637A] to-[#6B2D3E] rounded-full"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[#6B2D3E] font-semibold text-base font-serif">{formatPrice(event.price)}</div>
            <div className="text-[#B08090] text-[0.6rem] tracking-wide">per person</div>
          </div>
          <button className="flex items-center gap-1.5 bg-[#FDF5F7] hover:bg-[#6B2D3E] text-[#6B2D3E] hover:text-white text-[0.68rem] font-medium tracking-widest uppercase px-4 py-2.5 rounded-full transition-all duration-300 group/btn">
            Reserve <ArrowRight size={11} className="group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [featured, setFeatured] = useState<Event | null>(null);
  const [activeTag, setActiveTag] = useState('All');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    fetch('/api/events')
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setEvents(d.data);
          setFeatured(d.data.find((e: Event) => e.isFeatured) || d.data[0]);
        }
      });
  }, []);

  const tags = ['All', 'Sunrise', 'Brunch', 'Community', 'Luxury', 'Full Moon'];
  const nonFeatured = events.filter(e => !e.isFeatured);
  const fd = featured ? formatEventDate(featured.date) : null;

  return (
    <section ref={ref} id="events" className="py-28 bg-gradient-to-b from-[#FDF5F7] via-white to-[#FDF5F7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <span className="text-[#C4637A] text-[0.68rem] font-medium tracking-[0.24em] uppercase block mb-3">
              Upcoming Events
            </span>
            <h2 className="font-serif text-[#6B2D3E] leading-tight" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)', fontWeight: 400 }}>
              Experiences <em className="italic text-[#C4637A]">Curated</em><br />
              for the Extraordinary
            </h2>
          </motion.div>
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="hidden lg:inline-flex items-center gap-2 text-[#6B2D3E] border border-[#6B2D3E] rounded-full px-7 py-3 text-[0.72rem] font-medium tracking-widest uppercase hover:bg-[#6B2D3E] hover:text-white transition-all duration-300 self-end"
          >
            View All Events <ArrowRight size={13} />
          </motion.a>
        </div>

        {/* ── FEATURED EVENT ── */}
        {featured && fd && (
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative rounded-[2.5rem] overflow-hidden mb-10 cursor-pointer group h-[520px] lg:h-[580px]"
          >
            {/* BG image */}
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
              priority
            />

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A0810]/90 via-[#1A0810]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A0810]/50 to-transparent" />

            {/* Featured label */}
            <div className="absolute top-8 left-8">
              <span className="inline-flex items-center gap-2 bg-[#C4637A] text-white text-[0.64rem] font-medium tracking-[0.2em] uppercase px-4 py-2 rounded-full">
                <Star size={10} className="fill-current" /> Featured Event
              </span>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
              <div>
                <div className="flex items-center gap-2 text-white/65 text-xs mb-3">
                  <MapPin size={12} className="text-[#C4637A]" /> Mahalaxmi Racecourse, Mumbai
                </div>
                <h3 className="font-serif text-white leading-tight mb-4" style={{ fontSize: 'clamp(2rem,4.5vw,3.4rem)', fontWeight: 400 }}>
                  {featured.title}
                </h3>
                <p className="text-white/65 text-sm leading-relaxed max-w-lg mb-6">{featured.description}</p>
                <button className="inline-flex items-center gap-2 bg-white text-[#6B2D3E] text-[0.72rem] font-semibold tracking-widest uppercase px-8 py-3.5 rounded-full hover:bg-[#C4637A] hover:text-white hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-all duration-300">
                  Reserve Your Spot ↗
                </button>
              </div>

              {/* Meta pills */}
              <div className="flex lg:flex-col gap-3 flex-wrap">
                {[
                  { label: 'Date', value: `${fd.day} ${fd.month}` },
                  { label: 'Time', value: featured.time },
                  { label: 'Capacity', value: `${featured.capacity} Spots` },
                  { label: 'Level', value: featured.level },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5 text-center min-w-[100px]">
                    <div className="text-white/55 text-[0.58rem] tracking-[0.15em] uppercase">{label}</div>
                    <div className="font-serif text-white text-sm font-semibold mt-0.5">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── TAG FILTER ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex gap-2 flex-wrap mb-10"
        >
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`text-[0.65rem] font-medium tracking-widest uppercase px-4 py-2 rounded-full border transition-all duration-300 ${
                activeTag === tag
                  ? 'bg-[#6B2D3E] text-white border-[#6B2D3E]'
                  : 'bg-transparent text-[#C4637A] border-[#E8C8D4] hover:border-[#C4637A]'
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* ── EVENTS GRID ── */}
        <AnimatePresence mode="wait">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nonFeatured.map((event, i) => (
              <EventCard key={event._id} event={event} index={i} />
            ))}
          </div>
        </AnimatePresence>

        {/* Bottom story image strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-14 grid grid-cols-3 gap-4 h-40 lg:h-56 rounded-[1.5rem] overflow-hidden"
        >
          {['/story1.jpeg', '/poster.jpeg', '/story3.jpeg'].map((src, i) => (
            <div key={i} className="relative overflow-hidden rounded-[1rem] group cursor-pointer">
              <Image src={src} alt="Event gallery" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#6B2D3E]/20 group-hover:bg-[#6B2D3E]/10 transition-colors" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
