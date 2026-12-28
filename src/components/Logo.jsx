import siteConfig from '../data/siteconfig.json';

export default function Logo({ variant = 'light', className = '' }) {
  const isDarkBg = variant === 'dark';
  const logoSrc = isDarkBg ? '/images/logo_white.png' : '/images/logo.png';

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoSrc}
        alt={siteConfig.companyName}
        className="h-10 w-auto object-contain sm:h-12"
      />
    </div>
  );
}
