'use client';
// components/sections/Gallery.tsx
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const IMAGES = [
  { src: '/story2.jpeg',     alt: 'Morning Sessions at Mahalaxmi',    label: 'Morning Sessions',    tall: true },
  { src: '/horse1.jpg',      alt: 'Horse at the Racecourse Stables',   label: 'Our Stars',           tall: false },
  { src: '/hero-pilates.jpeg', alt: 'Pilates class outdoors',          label: 'Group Flow',          tall: false },
  { src: '/story3.jpeg',     alt: 'Community Pilates',                  label: 'The Community',       tall: true },
  { src: '/poster.jpeg',     alt: 'Premium experience',                 label: 'Exclusive Sessions',  tall: false },
  { src: '/story1.jpeg',     alt: 'Sunrise session',                    label: 'Sunrise Glow',        tall: true },
];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <span className="text-[#C4637A] text-[0.68rem] font-medium tracking-[0.24em] uppercase block mb-3">Gallery</span>
          <h2 className="font-serif text-[#6B2D3E] leading-tight" style={{ fontSize: 'clamp(2.2rem,4vw,3.4rem)', fontWeight: 400 }}>
            A Glimpse of the <em className="italic text-[#C4637A]">Magic</em>
          </h2>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {IMAGES.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1 }}
              className="break-inside-avoid relative overflow-hidden rounded-[1.25rem] group cursor-pointer"
              style={{ aspectRatio: img.tall ? '3/4' : '4/3' }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-600"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D1A24]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                <span className="font-serif italic text-white text-sm">{img.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#C4637A] border border-[#C4637A]/40 rounded-full px-8 py-3.5 text-[0.72rem] font-medium tracking-widest uppercase hover:bg-[#C4637A] hover:text-white hover:border-[#C4637A] transition-all duration-300"
          >
            📸 Follow us on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
