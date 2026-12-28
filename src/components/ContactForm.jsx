import { useState } from 'react';
import { Send, CheckCircle2, MessageCircle, Mail } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';

const ENQUIRY_TYPES = [
  'Laptop & Computer Sales',
  'Mobile Phone Sales & Repair',
  'Computer & MacBook Repair',
  'CCTV & Security Systems',
  'Networking & Wi-Fi Solutions',
  'Business IT Support',
  'General Enquiry',
];

export default function ContactForm({
  heading = 'Send Us an Enquiry',
  subheading = 'Tell us what you need and our sales or support team will get back to you promptly.',
  dark = false,
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: ENQUIRY_TYPES[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: ENQUIRY_TYPES[0],
      message: '',
    });
  };

  const mailtoSubject = encodeURIComponent(`[Website Enquiry] ${formData.service} - ${formData.name}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
  );
  const whatsappText = encodeURIComponent(
    `Hello Dar Al Salam,\nName: ${formData.name}\nPhone: ${formData.phone}\nEnquiry: ${formData.service}\nMessage: ${formData.message}`
  );

  const inputClass = dark
    ? 'w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-brand-cyan/30 transition'
    : 'w-full rounded-xl border border-slate-200 bg-surface-light/60 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition';

  const labelClass = dark
    ? 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300'
    : 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted';

  return (
    <div
      className={`rounded-2xl p-6 sm:p-8 ${
        dark
          ? 'border border-white/15 bg-white/5 backdrop-blur-md text-white'
          : 'border border-slate-200/90 bg-white shadow-[0_8px_30px_rgba(7,27,51,0.06)] text-navy'
      }`}
    >
      <h3 className={`font-heading text-xl font-extrabold sm:text-2xl ${dark ? 'text-white' : 'text-navy'}`}>
        {heading}
      </h3>
      <p className={`mt-1.5 text-sm ${dark ? 'text-slate-300' : 'text-muted'}`}>
        {subheading}
      </p>

      {submitted ? (
        <div
          className={`mt-6 rounded-xl border p-6 text-center ${
            dark ? 'border-brand-cyan/30 bg-white/10' : 'border-emerald-200 bg-emerald-50/70'
          }`}
        >
          <CheckCircle2
            className={`mx-auto h-10 w-10 ${dark ? 'text-brand-cyan' : 'text-emerald-600'}`}
            aria-hidden="true"
          />
          <h4 className={`mt-3 font-heading text-lg font-bold ${dark ? 'text-white' : 'text-navy'}`}>
            Enquiry Ready to Send
          </h4>
          <p className={`mt-1.5 text-sm ${dark ? 'text-slate-300' : 'text-muted'}`}>
            Thank you, {formData.name}. Choose how you would like to deliver your message directly to our team:
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`${siteConfig.whatsapp.url}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 font-heading text-sm font-semibold text-white shadow-sm transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>

            <a
              href={`mailto:${siteConfig.emails.sales}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 font-heading text-sm font-semibold text-white shadow-sm transition hover:bg-brand-blue-hover"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send via Email</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className={`mt-4 text-xs font-semibold underline underline-offset-4 ${
              dark ? 'text-slate-300 hover:text-white' : 'text-muted hover:text-navy'
            }`}
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className={labelClass}>
                Phone Number *
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="05X XXX XXXX"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-service" className={labelClass}>
                Service Needed
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`${inputClass} ${dark ? '[&>option]:text-navy' : ''}`}
              >
                {ENQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your device, repair, or business IT requirements..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 font-heading text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-brand-blue-hover hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan sm:text-[15px]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Message</span>
          </button>
        </form>
      )}
    </div>
  );
}
