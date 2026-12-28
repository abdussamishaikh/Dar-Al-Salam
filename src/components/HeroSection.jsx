import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Laptop,
  MapPin,
  Server,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import siteConfig from '../data/siteconfig.json';
import Button from './Button';

const SLIDES = [
  {
    id: 'laptop',
    tabLabel: 'Laptop & Computer',
    eyebrow: 'Laptop & Computer Solutions',
    title: 'Technology That Keeps You Moving.',
    description:
      'From business laptops and desktops to MacBook and iMac repairs — trusted hardware from Dell, HP, Lenovo, Toshiba, Huawei, and Apple.',
    image: '/images/shop-interior-2.jpg',
    imageAlt: 'Dar Al Salam Mobile & Computer Trading accessories and computer counter',
    objectPosition: 'object-center',
    icon: Laptop,
    highlights: ['Dell, HP, Lenovo & Apple', 'MacBook & iMac Repair', 'Workstation Setup'],
    cardTitle: 'Enterprise & Personal Computing',
    cardImage: '/images/shop-interior-2.jpg',
    primaryCta: { label: 'Explore Our Services', to: '/services' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
  },
  {
    id: 'mobile',
    tabLabel: 'Mobile Devices',
    eyebrow: 'Mobile Phone Sales & Services',
    title: 'Smartphones, Tablets & Precision Repair.',
    description:
      'New mobile devices, genuine accessories, fast diagnostics, and reliable repair services for smartphones and tablets in Sharjah.',
    image: '/images/shop-display.jpg',
    imageAlt: 'Dar Al Salam smartphone and mobile accessories display',
    objectPosition: 'object-center',
    icon: Smartphone,
    highlights: ['Mobile Phone Sales', 'Smartphone & Tablet Repair', 'Genuine Accessories'],
    cardTitle: 'Mobile Sales & Express Repair',
    cardImage: '/images/shop-interior-1.jpg',
    primaryCta: { label: 'Explore Mobile Services', to: '/services' },
    secondaryCta: { label: 'Call Support', href: siteConfig.phones.support.href },
  },
  {
    id: 'it-services',
    tabLabel: 'IT Services',
    eyebrow: 'Business IT, CCTV & Networking',
    title: 'Complete IT Solutions for Your Business.',
    description:
      'CCTV surveillance, NVR systems, structured cabling, Wi-Fi, telephone systems, hosting, and endpoint security for offices, shops, and warehouses.',
    image: '/images/shop-exterior.jpg',
    imageAlt: 'Dar Al Salam Mobile & Computer Trading storefront in Muwailah Commercial, Sharjah',
    objectPosition: 'object-center',
    icon: Server,
    highlights: ['Hikvision, CP Plus & UNV', 'Structured Cabling & Wi-Fi', 'Microsoft 365 & Kaspersky'],
    cardTitle: 'Offices, Shops & Warehouses',
    cardImage: '/images/shop-exterior.jpg',
    primaryCta: { label: 'View IT Solutions', to: '/services' },
    secondaryCta: { label: 'Request a Quote', to: '/contact' },
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (index) => {
    setActiveIndex((index + SLIDES.length) % SLIDES.length);
  };

  const current = SLIDES[activeIndex];

  return (
    <section
      className="relative min-h-[600px] w-full overflow-hidden bg-navy text-white sm:min-h-[640px] lg:min-h-[680px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured technology solutions"
    >
      {/* Full-bleed Background Slides with subtle Ken Burns motion */}
      {SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className={`h-full w-full object-cover ${slide.objectPosition} ${
                isActive ? 'animate-ken-burns' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041224]/95 via-navy/85 to-navy/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
          </div>
        );
      })}

      {/* Ambient Glow Accents */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-blue/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-brand-cyan/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-[600px] w-full flex-col justify-between px-4 py-10 sm:min-h-[640px] sm:px-8 sm:py-14 lg:min-h-[680px] lg:px-12 xl:px-16">
        {/* Top Bar: Trust Pill + Slide Arrows */}
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Established Since {siteConfig.establishedYear}
            </span>
            <span className="text-white/30" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
              {siteConfig.address.city}, {siteConfig.address.country}
            </span>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:border-brand-red hover:bg-brand-red hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:border-brand-red hover:bg-brand-red hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Center Split: Headline Left + Glassmorphic Preview Frame Right */}
        <div
          key={current.id}
          className="my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12"
        >
          <div className="animate-fade-up lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm">
              <current.icon className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span>{current.eyebrow}</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[70px] lg:leading-[1.08]">
              {current.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {current.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to={current.primaryCta.to} variant="cyan" size="lg">
                <span>{current.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to={current.secondaryCta.to}
                href={current.secondaryCta.href}
                variant="outlineLight"
                size="lg"
              >
                <span>{current.secondaryCta.label}</span>
              </Button>
            </div>
          </div>

          {/* Right Glassmorphic Visual Card */}
          <div className="animate-fade-up-delay hidden lg:col-span-5 lg:block">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={current.cardImage}
                  alt={current.imageAlt}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
              <div className="mt-3 px-2 pb-1">
                <p className="font-heading text-sm font-bold text-white">
                  {current.cardTitle}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {current.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full bg-navy/70 px-3 py-1 text-xs font-medium text-slate-200 border border-white/10"
                    >
                      <CheckCircle2 className="h-3 w-3 text-brand-cyan" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

  
      </div>
    </section>
  );
}
