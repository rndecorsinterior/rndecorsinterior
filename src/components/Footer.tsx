import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { BrandLogo } from './BrandLogo';

export const Footer = () => {
  const currentYear = 2026;

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About RN DECORS', href: '#about' },
    { label: 'Product Categories', href: '#categories' },
    { label: 'Featured Products', href: '#products' },
    { label: 'Showcase Gallery', href: '#gallery' },
    { label: 'Materials', href: '#materials' },
    { label: 'Contact & Location', href: '#contact' },
  ];

  const productCategories = [
    '3D Wall Panels',
    'PU Stone Panels',
    'WPC Panels & Louvers',
    'Fluted Panels',
    'WPC Designer Moulds',
    'Stone Veneer Sheets',
    'UV Marble & Gold-Foil',
    '7D Digital Sheets',
    'Charcoal Panels & Louvers',
    'Texture & Water-Ripple',
    'Mosaic Glass Tiles',
    'PVC Wall Panels',
  ];

  return (
    <footer className="bg-[#120D0A] border-t border-[#C9973E]/35 text-[#F5F0E6] pt-16 pb-28 lg:pb-16 relative">
      {/* Gold Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9973E] to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6 pb-12 border-b border-[#2B1A12]">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" showSubtitle={false} />
            <p className="text-[10px] tracking-[0.2em] text-[#C9973E] uppercase font-sans -mt-2">
              {BUSINESS_INFO.tagline}
            </p>

            <p className="text-[13px] text-[#F5F0E6]/70 leading-relaxed max-w-sm">
              Premier destination for modern interior and exterior decorative wall panel materials in Sheohar, Bihar. Transforming residential and commercial spaces across the region.
            </p>

            <div className="space-y-2 pt-1">
              <div className="text-xs text-[#E6C77A] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C9973E] rotate-45 flex-shrink-0" />
                <span>Proprietor: <strong className="text-[#F5F0E6]">{BUSINESS_INFO.owner.name}</strong></span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#17110D] border border-[#C9973E]/35 text-xs text-[#E6C77A] font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9973E] flex-shrink-0" />
                <span>GSTIN: {BUSINESS_INFO.gstin}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4
              className="text-sm text-[#E6C77A] uppercase tracking-wider font-semibold border-b border-[#C9973E]/25 pb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-[#F5F0E6]/70 hover:text-[#E6C77A] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-[#C9973E]/0 group-hover:text-[#C9973E] transition-colors text-xs">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className="text-sm text-[#E6C77A] uppercase tracking-wider font-semibold border-b border-[#C9973E]/25 pb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Materials We Supply
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
              {productCategories.map((cat) => (
                <div key={cat} className="flex items-center gap-1.5 text-[12px] text-[#F5F0E6]/65 hover:text-[#E6C77A] transition-colors cursor-default">
                  <span className="w-1 h-1 bg-[#C9973E]/65 rotate-45 flex-shrink-0" />
                  <span className="leading-tight">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className="text-sm text-[#E6C77A] uppercase tracking-wider font-semibold border-b border-[#C9973E]/25 pb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Showroom Location
            </h4>
            <div className="space-y-3.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9973E] flex-shrink-0 mt-0.5" />
                <address className="not-italic text-[12px] leading-relaxed text-[#F5F0E6]/80">
                  {BUSINESS_INFO.address.line1},<br />
                  {BUSINESS_INFO.address.line2},<br />
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} – {BUSINESS_INFO.address.pincode}
                </address>
              </div>

              <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-2.5 group">
                <Phone className="w-4 h-4 text-[#C9973E] flex-shrink-0" />
                <span className="text-[13px] text-[#F5F0E6]/80 group-hover:text-[#E6C77A] transition-colors font-medium">
                  CALL US
                </span>
              </a>

              {BUSINESS_INFO.email && (
                <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-center gap-2.5 group">
                  <Mail className="w-4 h-4 text-[#C9973E] flex-shrink-0" />
                  <span className="text-[12px] text-[#F5F0E6]/80 group-hover:text-[#E6C77A] transition-colors">
                    {BUSINESS_INFO.email}
                  </span>
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs text-[#E6C77A] hover:underline"
              >
                <span>View Map & Directions</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#F5F0E6]/55">
          <div>
            © {currentYear} <strong className="text-[#F5F0E6]/80">RN DECORS</strong>. All Rights Reserved.
            <span className="mx-2">·</span>
            Sheohar, Bihar
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#C9973E]/70">Interior & Exterior Wall Panels</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
