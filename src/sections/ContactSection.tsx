import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, ShieldCheck, CheckCircle2, Navigation, AlertCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/businessInfo';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    productInterested: 'PVC Wall Panels',
    message: '',
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const productOptions = [
    'PVC Wall Panels',
    'WPC Wall Panels',
    'Charcoal Louvers',
    'Fluted Panels',
    'UV Marble Sheets',
    'PU Stone',
    'Acrylic Sheets',
    'Exterior Louvers',
    'Soffit Panels',
    'LVT Vinyl Flooring',
    'Laminate Wooden Flooring',
    'Wallpaper & Others',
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

    // Direct frontend submission acknowledge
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
    <section id="contact" className="py-24 bg-[#17110D] relative border-t border-[#C9973E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="GET IN TOUCH"
          title="Visit Our Showroom &"
          titleHighlight="Connect With Us"
          subtitle="Speak directly with Proprietor Rahul Kumar for product catalogs, sample inspection, and competitive quotation for your architectural needs."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact & Showroom Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 bg-[#221813] border border-[#C9973E]/40 shadow-xl space-y-6">
              {/* Owner Profile */}
              <div className="border-b border-[#2B1A12] pb-5">
                <span className="text-[11px] uppercase tracking-widest text-[#C9973E] font-medium block">
                  Proprietor
                </span>
                <h3
                  className="font-serif text-2xl font-bold text-[#F5F0E6] mt-0.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {BUSINESS_INFO.owner.name}
                </h3>
                <p className="text-xs text-[#E6C77A] mt-0.5">
                  {BUSINESS_INFO.owner.designation} • {BUSINESS_INFO.name}
                </p>
              </div>

              {/* Showroom Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#2B1A12] border border-[#C9973E]/50 flex items-center justify-center text-[#E6C77A] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#C9973E] font-medium block">
                    Showroom Address
                  </span>
                  <p className="text-sm text-[#F5F0E6]/90 mt-1 leading-relaxed">
                    {BUSINESS_INFO.address.line1},<br />
                    {BUSINESS_INFO.address.line2},<br />
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} – {BUSINESS_INFO.address.pincode}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 bg-[#2B1A12] border border-[#C9973E]/50 flex items-center justify-center text-[#E6C77A] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#C9973E] font-medium block">
                    Direct Phone Line
                  </span>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="text-base font-semibold text-[#F5F0E6] hover:text-[#E6C77A] transition-colors"
                  >
                    CALL US
                  </a>
                </div>
              </div>

              {/* Email (Shown only when configured) */}
              {BUSINESS_INFO.email && (
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 bg-[#2B1A12] border border-[#C9973E]/50 flex items-center justify-center text-[#E6C77A] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#C9973E] font-medium block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-sm text-[#F5F0E6] hover:text-[#E6C77A] transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              )}

              {/* GSTIN Badge */}
              <div className="p-3 bg-[#17110D] border border-[#C9973E]/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9973E]" />
                  <span className="text-xs text-[#ECE4D4]">GST Registered Business</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#E6C77A]">
                  {BUSINESS_INFO.gstin}
                </span>
              </div>

              {/* Direct Instant Action Buttons */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-2 py-3 px-3 bg-gradient-to-r from-[#C9973E] to-[#E6C77A] text-[#17110D] font-bold text-xs uppercase tracking-wider shadow-md hover:brightness-105 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL US</span>
                </a>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-3 bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#20ba59] transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form & Google Maps */}
          <div className="lg:col-span-7 space-y-8">
            {/* Contact Form */}
            <div className="p-6 sm:p-8 bg-[#221813] border border-[#C9973E]/40 shadow-xl relative">
              <h3
                className="font-serif text-2xl font-bold text-[#F5F0E6] mb-1"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Send an Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F0E6]/70 mb-6">
                Fill in your details below and we will get back to you with product options and estimates.
              </p>

              {/* Validation Error Banner */}
              {formError && (
                <div className="mb-4 p-3 bg-red-950/80 border border-red-500/50 flex items-center gap-2 text-xs text-red-200">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {submitted ? (
                <div className="p-6 bg-[#17110D] border border-[#C9973E] text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#E6C77A] mx-auto" />
                  <h4
                    className="font-serif text-xl text-[#F5F0E6] font-semibold"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Thank You for Your Enquiry!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F5F0E6]/85 max-w-md mx-auto leading-relaxed">
                    Hello <strong>{formData.name}</strong>, we have noted your interest in{' '}
                    <strong className="text-[#E6C77A]">{formData.productInterested}</strong>.
                    You can also connect immediately on WhatsApp to discuss your wall measurements.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppLink(formData.productInterested)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#20ba59] transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs text-[#E6C77A] hover:underline cursor-pointer py-2"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs uppercase tracking-wider text-[#C9973E] font-medium mb-1.5"
                    >
                      Your Name *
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
                      className="w-full px-4 py-3 bg-[#17110D] border border-[#C9973E]/30 focus:border-[#E6C77A] text-[#F5F0E6] text-sm focus:outline-hidden transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs uppercase tracking-wider text-[#C9973E] font-medium mb-1.5"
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
                      className="w-full px-4 py-3 bg-[#17110D] border border-[#C9973E]/30 focus:border-[#E6C77A] text-[#F5F0E6] text-sm focus:outline-hidden transition-colors"
                    />
                  </div>

                  {/* Product Interested In */}
                  <div>
                    <label
                      htmlFor="client-product"
                      className="block text-xs uppercase tracking-wider text-[#C9973E] font-medium mb-1.5"
                    >
                      Product Interested In
                    </label>
                    <select
                      id="client-product"
                      value={formData.productInterested}
                      onChange={(e) => setFormData({ ...formData, productInterested: e.target.value })}
                      className="w-full px-4 py-3 bg-[#17110D] border border-[#C9973E]/30 focus:border-[#E6C77A] text-[#F5F0E6] text-sm focus:outline-hidden transition-colors"
                    >
                      {productOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#17110D] text-[#F5F0E6]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="client-message"
                      className="block text-xs uppercase tracking-wider text-[#C9973E] font-medium mb-1.5"
                    >
                      Message / Project Details
                    </label>
                    <textarea
                      id="client-message"
                      rows={4}
                      placeholder="Describe your space, approximate wall area or query..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#17110D] border border-[#C9973E]/30 focus:border-[#E6C77A] text-[#F5F0E6] text-sm focus:outline-hidden transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 bg-gradient-to-r from-[#C9973E] via-[#E6C77A] to-[#C9973E] text-[#17110D] font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:brightness-105 shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Enquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Google Maps Section */}
            <div className="p-3 bg-[#221813] border border-[#C9973E]/40 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between p-3 border-b border-[#2B1A12]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C9973E]" />
                  <span className="text-xs uppercase tracking-wider text-[#E6C77A] font-semibold">
                    Showroom Map • Sheohar, Bihar
                  </span>
                </div>
                <a
                  href="https://maps.google.com/?q=Near+New+Bus+Stand+Sheohar+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#C9973E] hover:underline flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <Navigation className="w-3 h-3" />
                </a>
              </div>
              <div className="relative aspect-16/9 w-full bg-[#17110D]">
                <iframe
                  title="RN DECORS Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.6120516629983!2d85.2912444!3d26.5164921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed45b98f24419b%3A0x633d735071df970f!2sSheohar%2C%20Bihar%20843329!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter grayscale-[25%] contrast-[1.1]"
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
