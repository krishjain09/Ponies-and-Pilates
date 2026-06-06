'use client';
// components/layout/Footer.tsx
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, AtSign, PlayCircle, Mail } from "lucide-react";
import { useState } from 'react';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Events', href: '/#events' },
  { label: 'Classes', href: '/#classes' },
];

const EXPERIENCE_LINKS = [
  'Beginner Flow',
  'Strength Pilates',
  'Sunset Recovery',
  'Private Sessions',
  'Corporate Retreats',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-[#3D1A24] text-white/70">
      {/* Top wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,0 L0,0 Z" fill="#FDF5F7" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20">
                <Image src="/logo.jpeg" alt="Logo" fill className="object-cover" />
              </div>
              <div>
                <div className="font-serif text-white text-sm font-semibold leading-tight">Ponies & Pilates</div>
                <div className="text-[#C4637A] text-[0.58rem] tracking-[0.18em] uppercase">India</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-white/60">
              Where the grace of horses meets the art of Pilates — Mumbai&apos;s most extraordinary wellness experience at Mahalaxmi Racecourse.
            </p>
            <div className="flex gap-3 mb-6">
              {[
                { Icon: AtSign, label: "Instagram", href: '#' },
                { Icon: PlayCircle, label: "YouTube", href: '#' },
                { Icon: Mail, label: 'Email', href: 'mailto:hello@poniespilates.in' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/8 border border-white/12 rounded-xl flex items-center justify-center text-white/60 hover:bg-[#C4637A] hover:border-[#C4637A] hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <div className="flex items-start gap-2.5 text-sm text-white/55">
              <MapPin size={15} className="shrink-0 mt-0.5 text-[#C4637A]" />
              <span>Mahalaxmi Racecourse,<br />Mahalaxmi, Mumbai — 400034</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-white text-base font-semibold mb-5">Navigate</h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/55 hover:text-[#C4637A] transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#C4637A] transition-all duration-300 inline-block" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience */}
          <div>
            <h4 className="font-serif text-white text-base font-semibold mb-5">Experience</h4>
            <ul className="space-y-3">
              {EXPERIENCE_LINKS.map((l) => (
                <li key={l}>
                  <a href="#classes" className="text-sm text-white/55 hover:text-[#C4637A] transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#C4637A] transition-all duration-300 inline-block" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-white text-base font-semibold mb-2">Stay in the Loop</h4>
            <p className="text-sm text-white/55 mb-5 leading-relaxed">
              First access to new events, wellness drops, and community moments.
            </p>
            {subscribed ? (
              <div className="bg-[#C4637A]/20 border border-[#C4637A]/30 rounded-2xl p-4 text-center">
                <div className="text-white text-sm font-medium">You&apos;re in the herd! 🐴</div>
                <div className="text-white/60 text-xs mt-1">Watch your inbox for magic.</div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="bg-white/8 border border-white/15 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#C4637A] transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#C4637A] text-white text-xs font-medium tracking-widest uppercase py-3 rounded-full hover:bg-[#6B2D3E] transition-colors self-start px-6"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/35">© 2025 Ponies & Pilates India. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Use', 'Refund Policy'].map(t => (
              <a key={t} href="#" className="text-xs text-white/35 hover:text-[#C4637A] transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
