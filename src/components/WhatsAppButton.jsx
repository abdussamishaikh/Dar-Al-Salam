import { useState } from 'react';
import { MessageCircle, X, ShoppingBag, Wrench } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const { sales, support } = siteConfig.whatsapp;

  const salesHref = `${sales.url}?text=${encodeURIComponent(sales.defaultMessage)}`;
  const supportHref = `${support.url}?text=${encodeURIComponent(support.defaultMessage)}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Floating WhatsApp Modal */}
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp contact options"
          className="animate-fade-up w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-80"
        >
          <div className="flex items-center justify-between bg-[#071B33] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold leading-tight">
                  Chat on WhatsApp
                </p>
                <p className="text-[11px] text-slate-300">
                  Choose a department below
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp options"
              className="rounded-lg p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5 p-4">
            <a
              href={salesHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-light/70 px-4 py-3 transition hover:border-[#25D366] hover:bg-[#25D366]/10"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-heading text-sm font-bold text-navy">
                    {sales.label}
                  </span>
                  <span className="block text-xs text-muted">{sales.display}</span>
                </div>
              </div>
              <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            </a>

            <a
              href={supportHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-light/70 px-4 py-3 transition hover:border-[#25D366] hover:bg-[#25D366]/10"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-heading text-sm font-bold text-navy">
                    {support.label}
                  </span>
                  <span className="block text-xs text-muted">{support.display}</span>
                </div>
              </div>
              <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Chat with us on WhatsApp"
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-[0_12px_28px_rgba(37,211,102,0.48)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        {open ? (
          <X className="h-6 w-6 shrink-0" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6 shrink-0 fill-white/15" aria-hidden="true" />
        )}
        <span className="hidden font-heading text-sm font-bold tracking-wide sm:inline">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
