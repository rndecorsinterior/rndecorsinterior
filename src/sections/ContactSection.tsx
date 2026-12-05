import { useState } from 'react';
import { Phone, Mail, MapPin, Send, ShieldCheck, CheckCircle2, Navigation, AlertCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    productInterested: 'PVC Wall Panels',
    message: '',
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // All 16 original offerings available for enquiry
  const productOptions = [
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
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

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      productInterested: 'PVC Wall Panels',
      message: '',
    });
    setFormError(null);
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F7F4EE] relative border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PRIVATE CONSULTATION SUITE"
          title="Visit Our Showroom &"
          titleHighlight="Connect With Us"
          subtitle="Consult directly with Proprietor Rahul Kumar for architectural material selection, catalogue access, and customized project quotations in Sheohar."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-12">

          {/* Left Column: Direct Contact & Showroom Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-9 bg-[#FFFFFF] border border-[#E8E1D5] space-y-6 shadow-sm">

              {/* Owner Profile Header */}
              <div className="border-b border-[#E8E1D5] pb-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C49A58] block font-bold">
                  Proprietor &amp; Lead Consultant
                </span>
                <h3
                  className="font-serif text-2xl font-semibold text-[#171310] mt-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {BUSINESS_INFO.owner.name}
                </h3>
                <p className="text-xs text-[#5C4E43] mt-0.5">
                  {BUSINESS_INFO.owner.designation} · {BUSINESS_INFO.name}
                </p>
              </div>

              {/* Showroom Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-[#FAF8F5] border border-[#C49A58]/50 flex items-center justify-center text-[#C49A58] shrink-0 shadow-2xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C49A58] block font-bold">
                    Showroom Location
                  </span>
                  <p className="text-xs sm:text-sm text-[#171310] mt-1 leading-relaxed">
                    {BUSINESS_INFO.address.line1},<br />
                    {BUSINESS_INFO.address.line2},<br />
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} – {BUSINESS_INFO.address.pincode}
                  </p>
                </div>
              </div>

              {/* Direct Telephone Line Trigger (Strictly No Visible Phone Digits) */}
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-[#FAF8F5] border border-[#C49A58]/50 flex items-center justify-center text-[#C49A58] shrink-0 shadow-2xs">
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

              {/* Email Address */}
              {BUSINESS_INFO.email && (
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 bg-[#FAF8F5] border border-[#C49A58]/50 flex items-center justify-center text-[#C49A58] shrink-0 shadow-2xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C49A58] block font-bold">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-xs sm:text-sm text-[#171310] hover:text-[#C49A58] transition-colors font-medium"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              )}

              {/* GSTIN Registered Business Badge */}
              <div className="p-3.5 bg-[#FAF8F5] border border-[#C49A58]/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C49A58]" />
                  <span className="text-xs text-[#5C4E43] font-medium">GST Registered Business</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#C49A58]">
                  {BUSINESS_INFO.gstin}
                </span>
              </div>

              {/* Instant Action Triggers: Gold CALL US + DARK GREEN WhatsApp */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-2 py-3.5 px-3 btn-gold-primary font-extrabold text-xs uppercase tracking-wider shrink-0"
                  aria-label="Call RN DECORS showroom"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL US</span>
                </a>

                {/* Strictly DARK GREEN with white text & white WhatsApp icon */}
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 px-3 bg-[#1E6B42] hover:bg-[#165534] text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-xs"
                  aria-label="Chat with RN DECORS on WhatsApp"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form & Google Maps */}
          <div className="lg:col-span-7 space-y-6">

            {/* Consultation Form */}
            <div className="p-7 sm:p-9 bg-[#FFFFFF] border border-[#E8E1D5] shadow-sm relative">
              <h3
                className="font-serif text-2xl font-semibold text-[#171310] mb-1"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Request Material Consultation
              </h3>
              <p className="text-xs text-[#5C4E43] mb-6 font-sans leading-relaxed">
                Share your room specifications, surface area, or product interest to receive personalized guidance and quotations.
              </p>

              {/* Validation Error Banner */}
              {formError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-300 flex items-center gap-2 text-xs text-red-800">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {submitted ? (
                <div className="p-6 bg-[#FAF8F5] border border-[#C49A58]/50 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#C49A58] mx-auto" />
                  <h4
                    className="font-serif text-xl text-[#171310] font-normal"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Thank You for Your Consultation Request
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5C4E43] max-w-md mx-auto leading-relaxed">
                    Hello <strong className="text-[#171310]">{formData.name}</strong>, we have noted your interest in{' '}
                    <strong className="text-[#C49A58]">{formData.productInterested}</strong>.
                    You can also continue immediately on WhatsApp to discuss your wall measurements.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppLink(formData.productInterested)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1E6B42] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#165534] transition-colors shadow-xs"
                      aria-label="Continue consultation on WhatsApp"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-white fill-current" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs text-[#C49A58] hover:underline cursor-pointer py-2 font-semibold"
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (formError) setFormError(null);
                      }}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm transition-colors focus:bg-white"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                    >
                      Phone Number * (10 Digits)
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (formError) setFormError(null);
                      }}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm transition-colors focus:bg-white"
                    />
                  </div>

                  {/* Product Interested In */}
                  <div>
                    <label
                      htmlFor="client-product"
                      className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                    >
                      Material / Category Interested In
                    </label>
                    <select
                      id="client-product"
                      value={formData.productInterested}
                      onChange={(e) => setFormData({ ...formData, productInterested: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm transition-colors cursor-pointer focus:bg-white"
                    >
                      {productOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-white text-[#171310]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="client-message"
                      className="block text-[10px] font-mono uppercase tracking-wider text-[#C49A58] mb-1.5 font-bold"
                    >
                      Approximate Dimensions / Project Query
                    </label>
                    <textarea
                      id="client-message"
                      rows={3}
                      placeholder="Describe your space (e.g., Living room TV backdrop, 12ft × 10ft, interested in Gilded Marble & Fluted Louvers)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E8E1D5] text-[#171310] text-sm transition-colors resize-none focus:bg-white"
                    />
                  </div>

                  {/* Submit Button with shining champagne gold */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 btn-gold-primary font-extrabold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Consultation Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Google Maps Section */}
            <div className="p-3 bg-[#FFFFFF] border border-[#E8E1D5] shadow-sm overflow-hidden">
              <div className="flex items-center justify-between p-3 border-b border-[#E8E1D5]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C49A58]" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#C49A58] font-bold">
                    Showroom Map · Sheohar, Bihar
                  </span>
                </div>
                <a
                  href="https://maps.google.com/?q=Near+New+Bus+Stand+Sheohar+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#5C4E43] hover:text-[#C49A58] flex items-center gap-1 transition-colors font-medium"
                >
                  <span>Open in Google Maps</span>
                  <Navigation className="w-3 h-3 text-[#C49A58]" />
                </a>
              </div>
              <div className="relative aspect-16/9 w-full bg-[#FAF8F5]">
                <iframe
                  title="RN DECORS Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.6120516629983!2d85.2912444!3d26.5164921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed45b98f24419b%3A0x633d735071df970f!2sSheohar%2C%20Bihar%20843329!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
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
  );
};
