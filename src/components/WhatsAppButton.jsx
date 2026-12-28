import { MessageCircle } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';

export default function WhatsAppButton() {
  const { whatsapp } = siteConfig;
  const href = `${whatsapp.url}?text=${encodeURIComponent(whatsapp.defaultMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_12px_28px_rgba(37,211,102,0.48)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6 shrink-0 fill-white/15" aria-hidden="true" />
      <span className="hidden font-heading text-sm font-bold tracking-wide sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
