import { useState, useMemo } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import productsData from '../data/products.json';
import siteConfig from '../data/siteconfig.json';
import PageBanner from '../components/PageBanner';
import SeoHead from '../components/SeoHead';
import CTASection from '../components/CTASection';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(productsData.products.map((product) => product.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return productsData.products;
    return productsData.products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead pageKey="products" />
      <PageBanner
        eyebrow="Hardware & Devices"
        title="Our Products"
        description="Explore our range of computers, laptops, mobiles, security cameras, access control, and networking hardware in Sharjah, UAE."
      />

      <section className="bg-surface-light py-14 sm:py-18">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Category Filter */}
          <div className="mb-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Product categories">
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

          {/* Products Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const whatsappHref = `${siteConfig.whatsapp.sales.url}?text=${encodeURIComponent(
                `Hello Dar Al Salam Sales, I would like to enquire about ${product.title}.`
              )}`;

              return (
                <article
                  key={product.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_12px_rgba(7,27,51,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/35 hover:shadow-xl"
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
                      <h2 className="font-heading text-lg font-bold text-navy transition-colors group-hover:text-brand-blue">
                        {product.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100">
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

      <CTASection
        heading="Need Pricing or Bulk Quotes?"
        description="Contact our sales team for product availability, specifications, and business pricing in Sharjah and across the UAE."
        primaryAction={{
          label: 'Contact Sales',
          to: '/contact',
          icon: <ArrowRight className="h-4 w-4" aria-hidden="true" />,
        }}
      />
    </>
  );
}
