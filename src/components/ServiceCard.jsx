import { CheckCircle2 } from 'lucide-react';
import ServiceIcon from './ServiceIcon';

export default function ServiceCard({ service, compact = false }) {
  const hasBrands = Array.isArray(service.brands) && service.brands.length > 0;
  const hasItems = Array.isArray(service.items) && service.items.length > 0;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(7,27,51,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-[0_12px_28px_rgba(7,27,51,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors duration-200 group-hover:bg-brand-red group-hover:text-white">
          <ServiceIcon name={service.icon} className="h-6 w-6" />
        </div>
        {service.category && (
          <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-blue">
            {service.category}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-heading text-lg font-bold text-navy group-hover:text-brand-blue transition-colors">
        {service.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        {service.description}
      </p>

      {!compact && (hasItems || hasBrands) && (
        <div className="mt-5 flex-1 space-y-4 border-t border-slate-100 pt-4">
          {hasItems && (
            <ul className="space-y-2">
              {service.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-ink/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {hasBrands && (
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                {service.brandsLabel || 'Brands'}
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {service.brands.map((brand) => (
                  <span
                    key={brand}
                    className="inline-flex items-center rounded-md border border-slate-200 bg-surface-light px-2.5 py-1 text-xs font-semibold text-navy"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
