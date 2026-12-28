import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';
import Logo from './Logo';
import Button from './Button';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-slate-200/70 bg-white'
      }`}
    >
      <div className="flex h-20 w-full items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-16">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label={`${siteConfig.companyName} Home`}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
        >
          <Logo variant="light" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {siteConfig.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'bg-surface-light text-brand-blue'
                    : 'text-ink/80 hover:bg-surface-light/70 hover:text-navy'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="ml-3 pl-3 border-l border-slate-200">
            <Button
              href={siteConfig.phones.sales.href}
              variant="red"
              size="sm"
              aria-label={`Call Sales at ${siteConfig.phones.sales.display}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Sales</span>
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-navy hover:bg-surface-light md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-surface-light text-brand-blue'
                      : 'text-ink/85 hover:bg-surface-light'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-100">
              <Button
                href={siteConfig.phones.sales.href}
                variant="red"
                size="md"
                className="w-full"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Sales: {siteConfig.phones.sales.display}</span>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
