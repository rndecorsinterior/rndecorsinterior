import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentRoute?: 'home' | 'shop' | 'about' | 'contact' | 'gallery' | 'services';
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateShop?: () => void;
  onNavigateAbout?: () => void;
  onNavigateContact?: () => void;
  onNavigateGallery?: () => void;
  onNavigateServices?: () => void;
}

export const Navbar = ({
  currentRoute = 'home',
  onNavigateHome,
  onNavigateShop,
  onNavigateAbout,
  onNavigateContact,
  onNavigateGallery,
  onNavigateServices,
}: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open & close on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Centered desktop navigation links
  const navLinks: Array<{
    label: string;
    href: string;
    sectionId?: string;
    isShop?: boolean;
    isAbout?: boolean;
    isContact?: boolean;
    isGallery?: boolean;
    isServices?: boolean;
  }> = [
    { label: 'Collections', href: '/#categories', sectionId: 'categories' },
    { label: 'Shop', href: '/shop', isShop: true },
    { label: 'Services', href: '/services', isServices: true },
    { label: 'Featured Products', href: '/#products', sectionId: 'products' },
    { label: 'Materials', href: '/#materials', sectionId: 'materials' },
    { label: 'Why RN Decors', href: '/#why-choose-us', sectionId: 'why-choose-us' },
    { label: 'Showroom Gallery', href: '/gallery', isGallery: true },
    { label: 'About', href: '/about', isAbout: true },
    { label: 'Contact', href: '/contact', isContact: true },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: {
      href: string;
      sectionId?: string;
      isShop?: boolean;
      isAbout?: boolean;
      isContact?: boolean;
      isGallery?: boolean;
      isServices?: boolean;
    }
  ) => {
    if (link.isShop && onNavigateShop) {
      e.preventDefault();
      onNavigateShop();
      setMobileMenuOpen(false);
      return;
    }
    if (link.isServices && onNavigateServices) {
      e.preventDefault();
      onNavigateServices();
      setMobileMenuOpen(false);
      return;
    }
    if (link.isAbout && onNavigateAbout) {
      e.preventDefault();
      onNavigateAbout();
      setMobileMenuOpen(false);
      return;
    }
    if (link.isContact && onNavigateContact) {
      e.preventDefault();
      onNavigateContact();
      setMobileMenuOpen(false);
      return;
    }
    if (link.isGallery && onNavigateGallery) {
      e.preventDefault();
      onNavigateGallery();
      setMobileMenuOpen(false);
      return;
    }
    if (link.sectionId && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(link.sectionId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/98 backdrop-blur-md border-b border-[#E8E1D5] shadow-xs py-2.5 sm:py-3'
            : 'bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E8E1D5]/70 py-2.5 sm:py-4'
        }`}
        style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top))' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* ── Left: Authentic RN DECORS Logo ── */}
            <a
              href="/#home"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
              className="group flex items-center shrink-0 focus:outline-none"
              aria-label="RN DECORS - Design Your Dream Into Reality"
            >
              <BrandLogo size="md" />
            </a>

            {/* ── Right: Desktop Navigation Links (visible on lg: 1024px+) ── */}
            <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 justify-end flex-1 min-w-0" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = Boolean(
                  (link.isShop && currentRoute === 'shop') ||
                    (link.isServices && currentRoute === 'services') ||
                    (link.isAbout && currentRoute === 'about') ||
                    (link.isContact && currentRoute === 'contact') ||
                    (link.isGallery && currentRoute === 'gallery')
                );
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`text-[10px] xl:text-[11px] uppercase tracking-[0.1em] xl:tracking-[0.12em] font-semibold transition-colors duration-200 relative py-1 group whitespace-nowrap ${
                      isActive
                        ? 'text-[#C49A58]'
                        : 'text-[#4A3E36] hover:text-[#C49A58]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C49A58] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* ── Mobile Menu Toggle (lg:hidden) ── */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171310] hover:text-[#C49A58] border border-[#E8E1D5] bg-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A58] transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Fullscreen Architectural Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#FAF8F5] lg:hidden flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto"
          >
            {/* Top decorative hairline */}
            <div className="absolute top-20 left-6 right-6 h-px bg-gradient-to-r from-[#C49A58]/50 via-[#E8E1D5] to-transparent" />

            <div className="space-y-6 pt-4">
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#C49A58] font-mono font-bold">
                Showroom Navigation
              </div>

              <nav className="flex flex-col space-y-3">
                {navLinks.map((link, idx) => {
                  const isActive = Boolean(
                    (link.isShop && currentRoute === 'shop') ||
                      (link.isServices && currentRoute === 'services') ||
                      (link.isAbout && currentRoute === 'about') ||
                      (link.isContact && currentRoute === 'contact') ||
                      (link.isGallery && currentRoute === 'gallery')
                  );
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`flex items-center justify-between py-3 px-2 text-lg font-serif border-b border-[#E8E1D5] transition-colors ${
                        isActive
                          ? 'text-[#C49A58] font-semibold border-l-2 border-l-[#C49A58] pl-3 bg-[#FFFFFF]/70'
                          : 'text-[#171310] hover:text-[#C49A58]'
                      }`}
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-mono text-[#7A6E63] font-bold">0{idx + 1}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Drawer Bottom Information & Actions */}
            <div className="pt-8 space-y-4 border-t border-[#E8E1D5]">
              <div className="space-y-1">
                <div className="text-xs font-serif text-[#171310] font-semibold">
                  RN DECORS · Sheohar
                </div>
                <div className="text-[11px] text-[#5C4E43] leading-relaxed">
                  Near New Bus Stand, Ward No. 2, Sheohar, Bihar – 843329
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 btn-gold-primary font-extrabold text-xs tracking-wider uppercase"
                  aria-label="Call RN DECORS showroom"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL US</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
