import Button from './Button';

export default function CTASection({
  heading,
  description,
  primaryAction,
  secondaryAction,
  variant = 'dark',
}) {
  const isDark = variant === 'dark';

  return (
    <section className={isDark ? 'bg-white py-16 sm:py-20' : 'bg-surface-light py-16 sm:py-20'}>
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div
          className={`relative overflow-hidden rounded-2xl px-6 py-12 sm:px-12 sm:py-14 ${
            isDark
              ? 'bg-navy-grid text-white shadow-xl'
              : 'border border-slate-200 bg-white text-navy shadow-sm'
          }`}
        >
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                className={`font-heading text-2xl font-extrabold tracking-tight sm:text-3xl ${
                  isDark ? 'text-white' : 'text-navy'
                }`}
              >
                {heading}
              </h2>
              {description && (
                <p
                  className={`mt-3 text-base leading-relaxed sm:text-lg ${
                    isDark ? 'text-slate-300' : 'text-muted'
                  }`}
                >
                  {description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              {primaryAction && (
                <Button
                  to={primaryAction.to}
                  href={primaryAction.href}
                  variant={isDark ? 'cyan' : 'primary'}
                  size="lg"
                >
                  {primaryAction.icon}
                  <span>{primaryAction.label}</span>
                </Button>
              )}
              {secondaryAction && (
                <Button
                  to={secondaryAction.to}
                  href={secondaryAction.href}
                  variant={isDark ? 'outlineLight' : 'outlineDark'}
                  size="lg"
                >
                  {secondaryAction.icon}
                  <span>{secondaryAction.label}</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
