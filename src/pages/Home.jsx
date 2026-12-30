import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Layers,
  Headphones,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import siteConfig from '../data/siteconfig.json';
import servicesData from '../data/services.json';
import productsData from '../data/products.json';
import HeroSection from '../components/HeroSection';
import SeoHead from '../components/SeoHead';
import ServiceIcon from '../components/ServiceIcon';
import ContactForm from '../components/ContactForm';
import Button from '../components/Button';

const WHY_CHOOSE_US = [
  {
    num: '01',
    icon: ShieldCheck,
    title: `Established Since ${siteConfig.establishedYear}`,
    description:
      'Dependable technology trading, device repairs, and IT support serving customers in Sharjah, UAE since 2016.',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Complete End-to-End Solutions',
    description:
      'From laptops, mobiles, and repairs to CCTV, structured cabling, Wi-Fi, and hosting — everything in one place.',
  },
  {
    num: '03',
    icon: Building2,
    title: 'Built for Businesses & Homes',
    description:
      'Practical IT setups and ongoing support tailored for offices, retail shops, warehouses, and individual users.',
  },
  {
    num: '04',
    icon: Headphones,
    title: 'Dedicated Sales & Support',
    description:
      'Direct access to our specialized sales and technical support teams by phone, email, or WhatsApp.',
  },
  {
    num: '05',
    icon: MapPin,
    title: 'Accessible Sharjah Store',
    description:
      'Visit us in person at Muwailah Commercial, AL TAIF A2 Building, SHOP #8, Sharjah for quick assistance.',
  },
];

function pickRandomProducts(list, count) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

export default function Home() {
  const [activeReview, setActiveReview] = useState(0);
  const [featuredProducts] = useState(() => pickRandomProducts(productsData.products, 8));
  const reviews = siteConfig.testimonials;
  const currentReview = reviews[activeReview];

  const stepReview = (delta) => {
    setActiveReview((prev) => (prev + delta + reviews.length) % reviews.length);
  };

  return (
    <>
      <SeoHead pageKey="home" />
      <HeroSection />

      {/* Asymmetric Bento Services Showcase */}
      <section className="bg-surface-light py-16 sm:py-22">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                Our Core Capabilities
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl">
                Solutions for Your Everyday Technology.
              </h2>
            </div>

            <Button to="/services" variant="outlineDark" size="md">
              <span>View All 14 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {servicesData.homePreviews.map((service, index) => {
              // Item 0: Wide Dark Navy Featured Bento Panel
              if (index === 0) {
                return (
                  <Link
                    key={service.id}
                    to="/services"
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-navy-grid p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:col-span-7 sm:p-9"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-blue/25 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-cyan">
                        01 &middot; {service.category}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-brand-red group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-10">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white shadow-md">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                        {service.description}
                      </p>
                    </div>
                  </Link>
                );
              }

              // Item 3: Dark Navy Grid Bento Panel for CCTV (matching 01 & 05)
              if (index === 3) {
                return (
                  <Link
                    key={service.id}
                    to="/services"
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-navy-grid p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:col-span-7 sm:p-9"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-blue/25 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-cyan">
                        0{index + 1} &middot; {service.category}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-brand-red group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-10">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white shadow-md">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                        {service.description}
                      </p>
                    </div>
                  </Link>
                );
              }

              // Item 4 (Networking & Structured Cabling, Row 3 Left): Same Dark Navy Grid as 01 & 04
              if (index === 4) {
                return (
                  <Link
                    key={service.id}
                    to="/services"
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-navy-grid p-7 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:col-span-7 sm:p-9"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-blue/25 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-cyan">
                        05 &middot; {service.category}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-brand-red group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-10">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white shadow-md">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <h3 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                        {service.description}
                      </p>
                    </div>
                  </Link>
                );
              }

              // White Zigzag Panels: Card 2 (Row 1 Right), Card 3 (Row 2 Left), Card 6 (Row 3 Right) = 5 cols
              const colSpanClass = 'lg:col-span-5';

              return (
                <Link
                  key={service.id}
                  to="/services"
                  className={`group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-xl ${colSpanClass}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-light text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                      <ServiceIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <span className="font-heading text-xs font-extrabold text-slate-300 transition-colors group-hover:text-brand-blue">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-8">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                      {service.category}
                    </span>
                    <h3 className="mt-1 font-heading text-xl font-bold text-navy group-hover:text-brand-blue transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section (8 Random Products) */}
      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-22">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
                Hardware &amp; Devices
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 text-sm text-muted sm:text-base">
                Explore laptops, mobiles, security cameras, networking gear, and business hardware available at our Sharjah store.
              </p>
            </div>

            <Button to="/products" variant="primary" size="md">
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => {
              const whatsappHref = `${siteConfig.whatsapp.sales.url}?text=${encodeURIComponent(
                `Hello Dar Al Salam Sales, I would like to enquire about ${product.title}.`
              )}`;

              return (
                <article
                  key={product.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-surface-light/40 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/35 hover:bg-white hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-light">
                    <img
                      src={product.image}
                      alt={`${product.title} - ${product.category} product at Dar Al Salam Sharjah`}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand-cyan backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy transition-colors group-hover:text-brand-blue">
                        {product.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/70">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue/10 px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-brand-blue transition-colors hover:bg-brand-red hover:text-white"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us — Split Storefront Visual + Editorial Numbered List */}
      <section className="bg-white py-16 sm:py-22">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Visual Showcase */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
                Why Choose Us
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-4xl">
                Reliable Technology Backed by Real Experience.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {siteConfig.shortName} combines quality hardware, skilled repair technicians, and business IT expertise under one roof in Sharjah.
              </p>

              <div className="relative mt-7 overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
                <img
                  src="/images/shop-exterior.jpg"
                  alt="Dar Al Salam Mobile & Computer Trading storefront in Sharjah"
                  className="aspect-[16/11] w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/70 to-transparent p-5 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-heading text-sm font-bold">
                        {siteConfig.address.area}, {siteConfig.address.city}
                      </p>
                      <p className="text-xs text-slate-300">
                        {siteConfig.address.building}, {siteConfig.address.shop}
                      </p>
                    </div>
                    <span className="rounded-full bg-brand-red px-3 py-1 font-heading text-xs font-extrabold text-white">
                      Since {siteConfig.establishedYear}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Numbered Rows */}
            <div className="divide-y divide-slate-200/80 border-y border-slate-200/80 lg:col-span-7">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-5 py-6 transition-colors hover:bg-surface-light/50 sm:px-4"
                  >
                    <span className="font-heading text-sm font-extrabold text-brand-red pt-1">
                      {item.num}
                    </span>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What Our Customers Say — Interactive Dark Spotlight Carousel */}
      <section className="bg-navy-grid py-16 text-white sm:py-22">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
                Customer Reviews
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                What Our Customers Say
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepReview(-1)}
                aria-label="Previous customer review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => stepReview(1)}
                aria-label="Next customer review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Featured Spotlight Quote */}
          <div className="mt-10 rounded-3xl border border-white/15 bg-white/8 p-7 backdrop-blur-md sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: currentReview.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  5.0 Verified Customer
                </span>
              </div>
              <Quote className="h-8 w-8 text-brand-cyan/30" aria-hidden="true" />
            </div>

            <blockquote
              key={currentReview.name}
              className="animate-fade-up mt-6 font-heading text-xl font-bold leading-snug text-white sm:text-2xl lg:text-3xl"
            >
              &ldquo;{currentReview.review}&rdquo;
            </blockquote>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red font-heading text-sm font-extrabold text-white">
                {currentReview.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <p className="font-heading text-base font-bold text-white">
                  {currentReview.name}
                </p>
                <p className="text-xs text-slate-300">
                  {siteConfig.shortName} Customer
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Reviewer Selector Pills */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {reviews.map((item, idx) => {
              const isSelected = idx === activeReview;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveReview(idx)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                    isSelected
                      ? 'border-brand-red bg-white/15 text-white shadow-md'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  <p className="truncate font-heading text-xs font-bold sm:text-sm">
                    {item.name}
                  </p>
                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3 w-3 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Home Contact Form Section */}
      <section className="bg-surface-light py-16 sm:py-22">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Dark Gradient Info Panel */}
            <div className="flex flex-col justify-between rounded-3xl bg-navy-grid p-8 text-white shadow-xl lg:col-span-5 sm:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
                  Direct Enquiry
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Request a Quote or Book a Repair.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Whether you need business laptops, mobile device repairs, CCTV surveillance, or complete office IT support, our team in Sharjah is ready to help.
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-7 text-sm">
                <a
                  href={siteConfig.phones.sales.href}
                  className="flex items-center gap-3.5 text-white transition hover:text-brand-cyan"
                >
                  <Phone className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                  <span>
                    <strong className="font-heading">Sales:</strong> {siteConfig.phones.sales.display}
                  </span>
                </a>
                <a
                  href={siteConfig.phones.support.href}
                  className="flex items-center gap-3.5 text-white transition hover:text-brand-cyan"
                >
                  <Phone className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                  <span>
                    <strong className="font-heading">Support:</strong> {siteConfig.phones.support.display}
                  </span>
                </a>
                <a
                  href={`mailto:${siteConfig.emails.sales}`}
                  className="flex items-center gap-3.5 text-slate-200 transition hover:text-brand-cyan break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>{siteConfig.emails.sales}</span>
                </a>
                <div className="flex items-start gap-3.5 text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>
                    {siteConfig.address.area}, {siteConfig.address.building}, {siteConfig.address.shop}, {siteConfig.address.city}, {siteConfig.address.country}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
