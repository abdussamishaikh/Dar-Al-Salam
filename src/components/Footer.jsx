import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';
import Logo from './Logo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="bg-navy text-slate-300 border-t border-white/10">
      <div className="w-full px-4 py-14 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <Logo variant="white" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300/85">
              {siteConfig.businessDescription}
            </p>
            <p className="mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-brand-cyan">
              Established Since {siteConfig.establishedYear} &middot; {siteConfig.address.city}, {siteConfig.address.country}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300/90 transition-colors hover:text-brand-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="block text-xs uppercase tracking-wider text-slate-400">
                  {siteConfig.phones.sales.label}
                </span>
                <a
                  href={siteConfig.phones.sales.href}
                  className="mt-0.5 inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-brand-cyan"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                  <span>{siteConfig.phones.sales.display}</span>
                </a>
                <div>
                  <a
                    href={`mailto:${siteConfig.emails.sales}`}
                    className="mt-1 inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-brand-cyan break-all"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                    <span>{siteConfig.emails.sales}</span>
                  </a>
                </div>
              </li>

              <li className="pt-1">
                <span className="block text-xs uppercase tracking-wider text-slate-400">
                  {siteConfig.phones.support.label}
                </span>
                <a
                  href={siteConfig.phones.support.href}
                  className="mt-0.5 inline-flex items-center gap-2 font-medium text-white transition-colors hover:text-brand-cyan"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                  <span>{siteConfig.phones.support.display}</span>
                </a>
                <div>
                  <a
                    href={`mailto:${siteConfig.emails.support}`}
                    className="mt-1 inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-brand-cyan break-all"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                    <span>{siteConfig.emails.support}</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Store Address */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Store Location
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-slate-300/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {siteConfig.address.formattedLines.join(' ')}
              </address>
            </div>
            {siteConfig.businessHours && (
              <div className="mt-4 flex items-start gap-2.5 text-sm text-slate-300/90">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{siteConfig.businessHours.hours}</p>
                  <p className="text-xs text-slate-300/80">{siteConfig.businessHours.days}</p>
                </div>
              </div>
            )}
            <a
              href={siteConfig.googleMaps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-brand-cyan transition-colors hover:text-white"
            >
              Get Directions &rarr;
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-2 border-t border-white/10 pt-7 text-center text-xs text-slate-400">
          <p>
            &copy; {CURRENT_YEAR} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>
            Developed by <a href='https://harrisunseen.vercel.app' target='_blank' className="font-semibold text-white hover:text-brand-red">Harsytech</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
