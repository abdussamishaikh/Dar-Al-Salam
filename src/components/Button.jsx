import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-brand-blue text-white hover:bg-brand-blue-hover shadow-sm hover:shadow-md border border-transparent',
  red:
    'bg-brand-red text-white hover:bg-brand-red-hover shadow-sm hover:shadow-md border border-transparent',
  secondary:
    'bg-white text-navy hover:bg-surface-light border border-slate-200 shadow-sm',
  outlineLight:
    'bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/50',
  outlineDark:
    'bg-transparent text-navy border border-navy/25 hover:border-brand-blue hover:text-brand-blue hover:bg-brand-blue/5',
  cyan:
    'bg-brand-red text-white hover:bg-brand-red-hover font-semibold shadow-sm border border-transparent',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-[15px]',
  lg: 'px-6 py-3.5 text-[15px]',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
