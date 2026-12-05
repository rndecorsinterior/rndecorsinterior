import { ShieldCheck, Phone } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigateHome?: (sectionId?: string) => void;
  onNavigateShop?: () => void;
  onNavigateAbout?: () => void;
  onNavigateContact?: () => void;
  onNavigateGallery?: () => void;
  onNavigateServices?: () => void;
}

export const Footer = ({ onNavigateHome, onNavigateShop, onNavigateAbout, onNavigateContact, onNavigateGallery, onNavigateServices }: FooterProps = {}) => {
  const currentYear = 2026;

  const quickLinks: Array<{
    label: string;
    href: string;
    sectionId?: string;
    isShop?: boolean;
    isAbout?: boolean;
    isContact?: boolean;
    isGallery?: boolean;
    isServices?: boolean;
  }> = [
    { label: 'Overview', href: '/#home', sectionId: 'home' },
    { label: 'Shop / All Products', href: '/shop', isShop: true },
    { label: 'Services & Solutions', href: '/services', isServices: true },
    { label: 'Showroom Gallery', href: '/gallery', isGallery: true },
    { label: 'About RN DECORS', href: '/about', isAbout: true },
    { label: 'Contact Us', href: '/contact', isContact: true },
    { label: 'Architectural Collections', href: '/#categories', sectionId: 'categories' },
    { label: 'Featured Products', href: '/#products', sectionId: 'products' },
    { label: 'Material Science', href: '/#materials', sectionId: 'materials' },
  ];

  // All 16 original offerings represented
  const productCategories = [
    '3D Sculptured Panels',
    'PU Mountain Stone',
    'WPC Panels & Louvers',
    'Golden Line Fluted Panels',
    'WPC Designer Moulds',
    'Stone Veneer Sheets',
    'UV Marble & Gold Foil',
    '7D Digital Wall Slabs',
    'Charcoal Slat Panels',
    'Water-Ripple Metal Sheets',
    'Mosaic Glass Tiles',
    'PVC Wall Panels',
    'Acrylic Decorative Sheets',
    'Exterior Elevation Louvers',
    'Architectural Soffit Panels',
    'LVT Vinyl & Wooden Flooring',
  ];

  return (
    <footer className="bg-[#1D1713] border-t border-[#C49A58]/35 text-[#FAF8F5] pt-16 pb-28 lg:pb-16 relative">
      {/* Hairline Top Gold Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C49A58]/70 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#3E322A]">

          {/* Brand & Proprietor Accreditation */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" showSubtitle={true} inverted={true} />

            <p className="text-xs text-[#C2B8AC] leading-relaxed max-w-sm font-sans pt-1">
              Premier destination for modern architectural wall panels, acoustic charcoal slats, fluted louvers, and authentic PU stone surfaces in Sheohar, Bihar.
            </p>

            <div className="space-y-2 pt-2">
              <div className="text-xs text-[#FAF8F5] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C49A58] rotate-45 shrink-0" />
                <span>Proprietor: <strong className="text-[#FAF8F5] font-serif">{BUSINESS_INFO.owner.name}</strong></span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#171310] border border-[#C49A58]/40 text-xs text-[#C49A58] font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C49A58] shrink-0" />
                <span>GSTIN: {BUSINESS_INFO.gstin}</span>
              </div>
            </div>

            {/* Footer WhatsApp Action: Strictly DARK GREEN with white text & white icon */}
            <div className="pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E6B42] hover:bg-[#165534] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs"
                aria-label="Enquire on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className="text-xs font-mono uppercase tracking-[0.2em] text-[#C49A58] border-b border-[#3E322A] pb-2 font-bold"
            >
              Navigation Index
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.isShop && onNavigateShop) {
                        e.preventDefault();
                        onNavigateShop();
                      } else if (link.isAbout && onNavigateAbout) {
                        e.preventDefault();
                        onNavigateAbout();
                      } else if (link.isContact && onNavigateContact) {
                        e.preventDefault();
                        onNavigateContact();
                      } else if (link.isGallery && onNavigateGallery) {
                        e.preventDefault();
                        onNavigateGallery();
                      } else if (link.isServices && onNavigateServices) {
                        e.preventDefault();
                        onNavigateServices();
                      } else if (link.sectionId && onNavigateHome) {
                        e.preventDefault();
                        onNavigateHome(link.sectionId === 'home' ? undefined : link.sectionId);
                      }
                    }}
                    className="text-xs text-[#C2B8AC] hover:text-[#C49A58] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-[#C49A58] text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All 16 Business-Card Offerings */}
          <div className="lg:col-span-5 space-y-4">
            <h4
              className="text-xs font-mono uppercase tracking-[0.2em] text-[#C49A58] border-b border-[#3E322A] pb-2 font-bold"
            >
              Business Offerings
            </h4>
            <p className="text-[10px] text-[#8A7D74] font-sans leading-relaxed">
              16 original business-card materials &amp; installation services — separate from our 12 browsable product categories.
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
              {productCategories.map((cat) => (
                <div key={cat} className="flex items-center gap-1.5 text-xs text-[#C2B8AC] hover:text-[#FAF8F5] transition-colors cursor-default">
                  <span className="w-1 h-1 bg-[#C49A58] rotate-45 shrink-0" />
                  <span className="truncate">{cat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Legal & Attribution */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#C2B8AC]">
          <p className="font-mono text-[11px] text-center md:text-left">
            &copy; {currentYear} RN DECORS · Proprietor: {BUSINESS_INFO.owner.name} · GSTIN: {BUSINESS_INFO.gstin} · Near New Bus Stand, Sheohar, Bihar 843329
          </p>
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="text-[#C2B8AC] hover:text-[#C49A58] uppercase transition-colors flex items-center gap-1 font-semibold"
              aria-label="Call RN DECORS showroom"
            >
              <Phone className="w-3 h-3 text-[#C49A58]" />
              <span>CALL US</span>
            </a>
            <span>·</span>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C2B8AC] hover:text-[#C49A58] uppercase transition-colors"
            >
              WhatsApp
            </a>
            <span>·</span>
            <a
              href="#home"
              className="text-[#C2B8AC] hover:text-[#C49A58] uppercase transition-colors"
            >
              Top ↑
            </a>
            <span>·</span>
            {/* Discreet administrator-only access — not part of public customer navigation */}
            <a
              href="/admin/login"
              className="text-[#5C5048] hover:text-[#8A7D74] transition-colors text-[10px] opacity-50 hover:opacity-80"
              aria-label="Administrator login"
              tabIndex={0}
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
