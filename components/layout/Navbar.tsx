'use client';
// components/layout/Navbar.tsx
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import AuthModal from '@/components/ui/AuthModal';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Events', href: '/#events' },
  { label: 'Classes', href: '/#classes' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'login' | 'signup'>('login');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openLogin = () => { setModalTab('login'); setModalOpen(true); setMobileOpen(false); };
  const openSignup = () => { setModalTab('signup'); setModalOpen(true); setMobileOpen(false); };

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F2D9E3]/95 backdrop-blur-xl shadow-[0_4px_40px_rgba(180,100,130,0.12)] h-16'
            : 'bg-[#F2D9E3]/80 backdrop-blur-md h-20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#C4637A]/30 group-hover:border-[#C4637A]/60 transition-all">
              <Image src="/logo.jpeg" alt="Ponies & Pilates India" fill className="object-cover" />
            </div>
            <div>
              <div className="font-serif text-[#6B2D3E] text-sm font-semibold leading-tight tracking-wide">
                Ponies & Pilates
              </div>
              <div className="text-[#C4637A] text-[0.6rem] tracking-[0.18em] uppercase font-light">
                India · Mumbai
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative text-[0.72rem] font-medium tracking-[0.14em] uppercase text-[#C4637A] hover:text-[#6B2D3E] transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#6B2D3E] group-hover:w-full transition-all duration-300" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-white/60 hover:bg-white/90 border border-[#E8C8D4] rounded-full px-4 py-2 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-[#C4637A] flex items-center justify-center text-white text-[0.6rem] font-bold">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[#6B2D3E] text-xs font-medium">
                    {user.fullName.split(' ')[0]}
                  </span>
                  <ChevronDown size={12} className={`text-[#C4637A] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#F0D8E4] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-[#F5E8EE]">
                        <div className="text-[#6B2D3E] font-semibold text-sm">{user.fullName}</div>
                        <div className="text-[#C4A0AE] text-xs mt-0.5">+91 {user.mobile}</div>
                      </div>
                      <Link
                        href="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-[#6B2D3E] text-sm hover:bg-[#FDF5F7] transition-colors"
                      >
                        <User size={14} /> My Account
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-3 text-red-500 text-sm hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <button
                  onClick={openLogin}
                  className="text-[0.7rem] font-medium tracking-widest uppercase text-[#C4637A] hover:text-[#6B2D3E] transition-colors px-3 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={openSignup}
                  className="text-[0.7rem] font-medium tracking-widest uppercase bg-[#6B2D3E] text-white px-6 py-2.5 rounded-full hover:bg-[#C4637A] hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-[#C4637A]/30 hover:shadow-lg"
                >
                  Join Us
                </button>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center text-[#6B2D3E]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden bg-[#F2D9E3]/97 backdrop-blur-xl border-t border-[#E8C8D4]/50"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-[#6B2D3E] font-medium text-sm tracking-widest uppercase py-2 border-b border-[#E8C8D4]/50"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 pt-2">
                  {isAuthenticated ? (
                    <button onClick={handleLogout} className="text-red-500 text-sm tracking-widest uppercase py-2 text-left">
                      Sign Out
                    </button>
                  ) : (
                    <>
                      <button onClick={openLogin} className="text-[#6B2D3E] font-medium text-sm tracking-widest uppercase py-2 text-left">
                        Sign In
                      </button>
                      <button
                        onClick={openSignup}
                        className="bg-[#6B2D3E] text-white text-sm font-medium tracking-widest uppercase py-3 rounded-full text-center hover:bg-[#C4637A] transition-colors"
                      >
                        Join the Club
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AuthModal isOpen={modalOpen} onClose={() => setModalOpen(false)} defaultTab={modalTab} />

      {/* Click outside to close user menu */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </>
  );
}
