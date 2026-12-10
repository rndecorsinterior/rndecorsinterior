import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Navigation,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  User,
  Layers,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ContactPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: () => void;
}

const PRODUCT_OPTIONS = [
  'PVC Wall Panels',
  'WPC Wall Panels & Louvers',
  'Charcoal Louvers & Panels',
  'Fluted Panels (Golden Line & Blackline)',
  'UV Marble & Gold Foil Sheets',
  'PU Stone Panels',
  'Acrylic Decorative Sheets',
  'Exterior Louvers',
  'Soffit Panels',
  'LVT Vinyl Flooring',
  'Laminate Wooden Flooring',
  'Decorative Wallpaper',
  'Mosaic Glass Tiles',
  '3D Sculptured Wall Panels',
  'Stone Veneer Sheets (Translucent)',
  '7D Digital Wall Slabs',
];

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  BUSINESS_INFO.address.full
)}`;

export const ContactPage = ({ onNavigateHome, onNavigateShop }: ContactPageProps) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    productInterested: PRODUCT_OPTIONS[0],
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [enquiryPrepared, setEnquiryPrepared] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim().replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile phone number.');
      return;
    }

    setEnquiryPrepared(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      productInterested: PRODUCT_OPTIONS[0],
      message: '',
    });
    setFormError(null);
    setEnquiryPrepared(false);
  };

  const buildPreparedWhatsAppUrl = () => {
    const lines = [
      `Hello RN DECORS, I would like to enquire about ${formData.productInterested}.`,
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
    ];
    if (formData.message.trim()) {
      lines.push(`Details: ${formData.message.trim()}`);
    }
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const buildPreparedMailtoUrl = () => {
    const subject = `Material Enquiry — ${formData.productInterested} (${formData.name.trim()})`;
    const body = [
      `Hello RN DECORS,`,
      ``,
      `I would like to enquire about: ${formData.productInterested}`,
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      formData.message.trim() ? `Project Details: ${formData.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="pt-[72px] sm:pt-24 bg-[#FAF8F5] min-h-screen pb-16 lg:pb-0">
      {/* ── Breadcrumb Strip ── */}
      <div className="w-full bg-[#F4EFE6] border-y border-[#E8E1D5] py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#7A6E63]">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-[#C49A58] transition-colors cursor-pointer font-semibold"
          >
            Home
          </button>
          <ChevronRight className="w-3 h-3 text-[#A49A8D]" />
          <span className="text-[#C49A58] font-bold">Contact Us</span>
        </div>
      </div>

      {/* ── 1. Contact Hero ── */}
      <section className="bg-[#FFFFFF] border-b border-[#E8E1D5] py-7 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-[#C49A58]" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold">
                  SHOWROOM CONSULTATION · SHEOHAR, BIHAR
                </span>
              </div>

              <h1
                className="font-serif text-4xl sm:text-5xl font-normal text-[#171310] tracking-tight leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Contact{' '}
                <span className="text-shining-gold italic font-normal">
                  RN DECORS
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#5C4E43] max-w-2xl leading-relaxed">
                Visit the RN DECORS (RN Decor Interior) showroom in Sheohar, Bihar or connect directly with Proprietor{' '}
                <strong className="text-[#171310]">{BUSINESS_INFO.owner.name}</strong> to discuss interior and exterior wall panel requirements, inspect physical samples, and request material quotations.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-gold-primary font-extrabold text-xs uppercase tracking-[0.18em]"
                aria-label="Call RN DECORS showroom"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>CALL US</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello RN DECORS, I want to enquire about your interior and exterior wall panel materials.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs uppercase tracking-[0.18em] transition-colors shadow-xs"
                aria-label="Chat with RN DECORS on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Main Contact Grid: Verified Details + Enquiry Form + Location Map ── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column (5 cols): Verified Showroom Details & Direct Actions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-6 sm:p-8 space-y-6 shadow-xs">
                {/* Proprietor Header */}
                <div className="border-b border-[#E8E1D5] pb-5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C49A58] font-bold block">
                    Proprietor &amp; Lead Consultant
                  </span>
                  <h2
                    className="font-serif text-2xl font-semibold text-[#171310] mt-1 flex items-center gap-2"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    <User className="w-5 h-5 text-[#C49A58] shrink-0" />
                    <span>{BUSINESS_INFO.owner.name}</span>
                  </h2>
                  <p className="text-xs text-[#5C4E43] mt-1">
                    {BUSINESS_INFO.owner.designation} · {BUSINESS_INFO.name}
                  </p>
                </div>

                {/* Showroom Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 bg-[#FAF8F5] border border-[#C49A58]/50 flex items-center justify-center text-[#C49A58] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C49A58] block font-bold">
                      Showroom Address
                    </span>
                    <p className="text-xs sm:text-sm text-[#171310] mt-1 leading-relaxed">
                      {BUSINESS_INFO.address.line1},<br />
                      {BUSINESS_INFO.address.line2},<br />
                      {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} – {BUSINESS_INFO.address.pincode}
                    </p>
                    <a
                      href={DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 text-xs font-mono uppercase tracking-wider text-[#C49A58] hover:text-[#171310] font-bold transition-colors"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>

                {/* Direct Telephone Line (Strictly No Visible Phone Digits) */}
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#FAF8F5] border border-[#C49A58]/50 flex items-center justify-center text-[#C49A58] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C49A58] block font-bold">
                      Direct Telephone Line
                    </span>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="text-xs sm:text-sm font-bold text-[#171310] hover:text-[#C49A58] transition-colors uppercase tracking-wider"
                      aria-label="Call RN DECORS showroom"
                    >
                      CALL US
                    </a>
                  </div>
                </div>

                {/* Email */}
                {BUSINESS_INFO.email && (
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-[#FAF8F5] border border-[#C49A58]/50 flex items-center justify-center text-[#C49A58] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#C49A58] block font-bold">
                        Email Address
                      </span>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="text-xs sm:text-sm text-[#171310] hover:text-[#C49A58] transition-colors font-medium break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* GSTIN Badge */}
                <div className="p-3.5 bg-[#FAF8F5] border border-[#C49A58]/40 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C49A58] shrink-0" />
                    <span className="text-xs text-[#5C4E43] font-medium">GSTIN</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#171310]">
                    {BUSINESS_INFO.gstin}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="pt-1 grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="flex items-center justify-center gap-2 py-3.5 px-3 btn-gold-primary font-extrabold text-xs uppercase tracking-wider"
                    aria-label="Call RN DECORS showroom"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>CALL US</span>
                  </a>

                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      'Hello RN DECORS, I want to enquire about your interior and exterior wall panel materials.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 px-3 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-xs"
                    aria-label="Chat with RN DECORS on WhatsApp"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Useful Showroom Note */}
              <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C49A58] font-bold">
                  <Layers className="w-4 h-4" />
                  <span>Helpful Details for Your Enquiry</span>
                </div>
                <ul className="text-xs text-[#5C4E43] space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>Approximate wall dimensions (height × width)</li>
                  <li>Preferred material category or model code</li>
                  <li>Interior room or exterior facade application</li>
                </ul>
                <button
                  type="button"
                  onClick={onNavigateShop}
                  className="text-xs font-mono uppercase tracking-wider text-[#C49A58] hover:text-[#171310] font-bold underline underline-offset-4 cursor-pointer pt-1"
                >
                  Browse All 23 Products in Shop
                </button>
              </div>
            </div>

            {/* Right Column (7 cols): Material Enquiry Form + Showroom Map */}
            <div className="lg:col-span-7 space-y-8">
              {/* Enquiry Form Card */}
              <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-6 sm:p-8 shadow-xs">
                <h2
                  className="font-serif text-2xl font-semibold text-[#171310] mb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Material &amp; Showroom Enquiry
                </h2>
                <p className="text-xs text-[#5C4E43] mb-6 leading-relaxed">
                  Complete the fields below to prepare your enquiry for direct handoff via WhatsApp or Email.
                </p>

                {formError && (
                  <div
                    role="alert"
                    className="mb-4 p-3 bg-red-50 border border-red-300 flex items-center gap-2 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                {enquiryPrepared ? (
                  <div className="p-6 bg-[#FAF8F5] border border-[#C49A58]/50 text-center space-y-4">
                    <CheckCircle2 className="w-11 h-11 text-[#C49A58] mx-auto" />
                    <h3
                      className="font-serif text-xl text-[#171310]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Your Enquiry Is Ready to Send
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C4E43] max-w-md mx-auto leading-relaxed">
                      Hello <strong className="text-[#171310]">{formData.name.trim()}</strong>, choose WhatsApp or Email below to send your enquiry for{' '}
                      <strong className="text-[#C49A58]">{formData.productInterested}</strong> directly to RN DECORS.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={buildPreparedWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1E6B42] hover:bg-[#165534] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs"
                        aria-label="Send prepared enquiry on WhatsApp"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-white fill-current" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={buildPreparedMailtoUrl()}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 btn-gold-secondary text-xs font-bold uppercase tracking-wider"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#F5D99A]" />
                        <span className="text-[#F5D99A]">Send via Email</span>
                      </a>
                    </div>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs text-[#C49A58] hover:underline cursor-pointer font-semibold"
                      >
                        Edit or Prepare Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                        >
                          Your Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="e.g. Ramesh Kumar"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (formError) setFormError(null);
                          }}
                          className="w-full min-h-[44px] scroll-mt-24 px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm focus:border-[#C49A58] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                        >
                          Phone Number * (10 Digits)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="10-digit mobile number"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (formError) setFormError(null);
                          }}
                          className="w-full min-h-[44px] scroll-mt-24 px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm focus:border-[#C49A58] focus:bg-[#FFFFFF] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-product"
                        className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                      >
                        Material / Offering Interested In
                      </label>
                      <select
                        id="contact-product"
                        value={formData.productInterested}
                        onChange={(e) =>
                          setFormData({ ...formData, productInterested: e.target.value })
                        }
                        className="w-full min-h-[44px] scroll-mt-24 px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm focus:border-[#C49A58] focus:bg-[#FFFFFF] focus:outline-none transition-colors cursor-pointer"
                      >
                        {PRODUCT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                      >
                        Dimensions / Project Requirements
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        placeholder="Share approximate wall dimensions, room type, or model code..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full scroll-mt-24 px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm focus:border-[#C49A58] focus:bg-[#FFFFFF] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full min-h-[48px] py-4 px-6 btn-gold-primary font-extrabold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Prepare WhatsApp / Email Enquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Showroom Location Map */}
              <div className="bg-[#FFFFFF] border border-[#E8E1D5] p-3 shadow-xs overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-b border-[#E8E1D5]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C49A58]" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#C49A58] font-bold">
                      {BUSINESS_INFO.address.full}
                    </span>
                  </div>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#5C4E43] hover:text-[#C49A58] flex items-center gap-1 transition-colors font-semibold"
                  >
                    <span>Open in Google Maps</span>
                    <Navigation className="w-3 h-3 text-[#C49A58]" />
                  </a>
                </div>
                <div className="relative aspect-16/9 w-full bg-[#FAF8F5]">
                  <iframe
                    title="RN DECORS Showroom Location Map"
                    src={BUSINESS_INFO.mapEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
