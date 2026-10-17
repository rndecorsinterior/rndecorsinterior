import { useState, useEffect } from 'react';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BrandLogo } from './BrandLogo';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Categories', href: '#categories' },
    { label: 'Products', href: '#products' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Materials', href: '#materials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#17110D]/97 backdrop-blur-lg border-b border-[#C9973E]/25 shadow-2xl shadow-black/60 py-3'
            : 'bg-gradient-to-b from-[#17110D]/90 via-[#17110D]/50 to-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* ── Brand Logo ── */}
            <a
              href="#home"
              className="group flex items-center focus:outline-none"
              aria-label="RN DECORS - Home"
            >
              <BrandLogo size="md" />
            </a>

            {/* ── Desktop Navigation ── */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[13px] font-sans tracking-wide text-[#F5F0E6]/80 hover:text-[#E6C77A] transition-colors duration-200 relative py-1 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9973E] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* ── Desktop CTA ── */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 border border-[#C9973E] bg-[#2B1A12]/60 hover:bg-[#C9973E] text-[#E6C77A] hover:text-[#17110D] text-xs font-bold tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_18px_rgba(201,151,62,0.3)] shrink-0"
              aria-label="Call RN DECORS showroom"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>CALL US</span>
            </a>

            {/* ── Mobile Buttons ── */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="p-2.5 border border-[#C9973E]/50 text-[#E6C77A] bg-[#2B1A12]/70 sm:hidden"
                aria-label="Call RN DECORS"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 text-[#F5F0E6] hover:text-[#E6C77A] border border-[#C9973E]/30 bg-[#2B1A12]/60 focus:outline-none transition-colors"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer Overlay ── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" aria-modal="true" role="dialog">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-[82%] max-w-[340px] bg-[#17110D] border-l border-[#C9973E]/30 flex flex-col z-50">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#C9973E]/20">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#F5F0E6]/70 hover:text-[#E6C77A] transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Nav Links */}
            <nav className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-3 px-2 text-base font-serif text-[#F5F0E6] hover:text-[#E6C77A] border-b border-white/5 transition-colors group"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C9973E]/50 group-hover:text-[#C9973E] transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Drawer Footer CTAs */}
            <div className="px-6 py-5 border-t border-[#C9973E]/20 space-y-3">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#C9973E] to-[#E6C77A] text-[#17110D] font-bold text-sm tracking-wide uppercase shadow-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone className="w-4 h-4" />
                <span>CALL US</span>
              </a>
              <p className="text-center text-[11px] text-[#F5F0E6]/50">
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} — {BUSINESS_INFO.businessType}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
