import { Phone, Mail } from 'lucide-react';

export default function ContactCard({ title, subtitle, phone, email, icon }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-[0_2px_12px_rgba(7,27,51,0.04)]">
      <div className="flex items-center gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-light text-brand-blue">
          {icon}
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-navy">{title}</h2>
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
        </div>
      </div>

      <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
        {phone && (
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-muted">
              Phone
            </span>
            <a
              href={phone.href}
              className="mt-1 inline-flex items-center gap-2.5 text-base font-semibold text-navy transition-colors hover:text-brand-blue"
            >
              <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
              <span>{phone.display}</span>
            </a>
          </div>
        )}

        {email && (
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-muted">
              Email
            </span>
            <a
              href={`mailto:${email}`}
              className="mt-1 inline-flex items-center gap-2.5 text-base font-medium text-brand-blue transition-colors hover:text-brand-blue-hover break-all"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{email}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
