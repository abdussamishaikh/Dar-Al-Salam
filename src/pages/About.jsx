import { ShoppingBag, Wrench, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';
import PageBanner from '../components/PageBanner';
import SeoHead from '../components/SeoHead';
import CTASection from '../components/CTASection';

const KEY_AREAS = [
  {
    icon: ShoppingBag,
    title: 'Sales',
    description: 'Technology products for personal and business use.',
  },
  {
    icon: Wrench,
    title: 'Service',
    description: 'Repair, setup and installation support.',
  },
  {
    icon: ShieldCheck,
    title: 'IT Solutions',
    description: 'Connected and protected business environments.',
  },
];

const ENVIRONMENTS = ['Offices', 'Shops', 'Warehouses'];

const SHOP_GALLERY = [
  {
    src: '/images/shop-interior-1.jpg',
    alt: 'Dar Al Salam Mobile & Computer Trading shop interior with customers and accessory wall',
    caption: 'In-Store Customer Service & Accessories',
  },
  {
    src: '/images/shop-interior-2.jpg',
    alt: 'Dar Al Salam store entrance and mobile and computer accessories counter',
    caption: 'Mobile & Computer Accessories Counter',
  },
  {
    src: '/images/shop-display.jpg',
    alt: 'Dar Al Salam display shelves featuring Nokia, Samsung, audio, and smart devices',
    caption: 'Smart Devices, Audio & Branded Accessories',
  },
];

export default function About() {
  return (
    <>
      <SeoHead pageKey="about" />
      <PageBanner
        eyebrow={`Since ${siteConfig.establishedYear} · ${siteConfig.address.city}, ${siteConfig.address.country}`}
        title="Technology Support, Built Around Your Needs."
        description={`Established in ${siteConfig.establishedYear}, Dar Al Salam Mobile & Computer Trading provides technology products, repair services and IT solutions in ${siteConfig.address.city}, ${siteConfig.address.country}.`}
      />

      {/* Company Overview & Visual */}
      <section className="bg-white py-16 sm:py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                About {siteConfig.shortName}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                Dependable IT &amp; Device Solutions in {siteConfig.address.city}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Dar Al Salam Mobile &amp; Computer Trading serves individuals and businesses with laptop and computer sales, mobile devices, repairs and a broad range of IT services.
                </p>
                <p>
                  We also provide technology solutions for offices, shops and warehouses, including CCTV, networking, structured cabling, communication systems, hosting and endpoint protection.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {ENVIRONMENTS.map((env) => (
                  <span
                    key={env}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface-light px-4 py-1.5 text-sm font-semibold text-navy"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                    <span>{env}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface-light shadow-lg">
                <img
                  src="/images/shop-exterior.jpg"
                  alt="Dar Al Salam Mobile & Computer Trading storefront in Muwailah Commercial, Sharjah"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Our Sharjah Store Gallery */}
      <section className="border-t border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              Our Sharjah Store
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Inside {siteConfig.shortName}
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Visit us at {siteConfig.address.area}, {siteConfig.address.building}, {siteConfig.address.shop}, {siteConfig.address.city}, {siteConfig.address.country}.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SHOP_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-surface-light shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/3] w-full object-cover object-center"
                />
                <figcaption className="px-4 py-3 font-heading text-sm font-semibold text-navy">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Three Key Areas */}
      <section className="bg-surface-light py-16 sm:py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
              How We Help
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Three Pillars of Our Service
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {KEY_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_2px_12px_rgba(7,27,51,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready to Upgrade or Support Your Technology?"
        description="Speak with our team in Sharjah for product recommendations, repairs, or complete business IT setups."
        primaryAction={{
          label: 'Contact Us',
          to: '/contact',
          icon: <ArrowRight className="h-4 w-4" aria-hidden="true" />,
        }}
        secondaryAction={{
          label: 'Explore Services',
          to: '/services',
        }}
      />
    </>
  );
}
