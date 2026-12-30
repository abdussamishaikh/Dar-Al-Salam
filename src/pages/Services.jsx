import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import servicesData from '../data/services.json';
import PageBanner from '../components/PageBanner';
import SeoHead from '../components/SeoHead';
import ServiceGrid from '../components/ServiceGrid';
import CTASection from '../components/CTASection';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(servicesData.services.map((service) => service.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, []);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return servicesData.services;
    return servicesData.services.filter((service) => service.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead pageKey="services" />
      <PageBanner
        eyebrow="What We Offer"
        title="Complete Technology and IT Solutions."
        description="Explore our device sales, repair, security, networking and business IT services for offices, shops and warehouses."
      />

      <section className="bg-surface-light py-14 sm:py-18">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Category Filter */}
          <div className="mb-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Service categories">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                    isActive
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-muted hover:border-brand-blue/40 hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <h2 className="sr-only">Available Technology Services</h2>
          <ServiceGrid services={filteredServices} />
        </div>
      </section>

      <CTASection
        heading="Looking for the Right IT Solution?"
        description="Get in touch with our team for tailored advice, equipment supply, installation, or ongoing IT support."
        primaryAction={{
          label: 'Contact Our Team',
          to: '/contact',
          icon: <ArrowRight className="h-4 w-4" aria-hidden="true" />,
        }}
      />
    </>
  );
}
