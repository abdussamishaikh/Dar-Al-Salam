import { PhoneCall, Wrench, MapPin, Navigation } from 'lucide-react';
import siteConfig from '../data/siteconfig.json';
import PageBanner from '../components/PageBanner';
import SeoHead from '../components/SeoHead';
import ContactCard from '../components/ContactCard';
import ContactForm from '../components/ContactForm';
import Button from '../components/Button';

export default function Contact() {
  return (
    <>
      <SeoHead pageKey="contact" />
      <PageBanner
        eyebrow="Get in Touch"
        title="Let's Talk Technology."
        description="For product enquiries, repairs or business IT support, get in touch with our team or visit our Sharjah store."
      />

      <section className="bg-surface-light py-14 sm:py-18">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ContactCard
              title="Sales"
              subtitle="Product enquiries & business quotes"
              phone={siteConfig.phones.sales}
              email={siteConfig.emails.sales}
              icon={<PhoneCall className="h-6 w-6" aria-hidden="true" />}
            />

            <ContactCard
              title="Support"
              subtitle="Repairs, setup & IT assistance"
              phone={siteConfig.phones.support}
              email={siteConfig.emails.support}
              icon={<Wrench className="h-6 w-6" aria-hidden="true" />}
            />

            {/* Store Address Card */}
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-[0_2px_12px_rgba(7,27,51,0.04)] md:col-span-2 lg:col-span-1">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-light text-brand-blue">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-bold text-navy">
                      Store Address
                    </h2>
                    <p className="text-sm text-muted">
                      {siteConfig.address.city}, {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <address className="mt-6 border-t border-slate-100 pt-5 not-italic text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                  {siteConfig.address.formattedLines.map((line, index) => (
                    <span
                      key={index}
                      className={`block ${index === 0 ? 'font-heading font-bold text-navy' : ''}`}
                    >
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="mt-6">
                <Button
                  href={siteConfig.googleMaps.directionsUrl}
                  external
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form & Google Maps Side-by-Side */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ContactForm
                heading="Send Us a Message"
                subheading="Fill out the form below for sales quotes, repair bookings, or IT support."
              />
            </div>

            <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(7,27,51,0.06)] lg:col-span-6">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-heading text-lg font-bold text-navy">
                    Find Us in {siteConfig.address.area}, {siteConfig.address.city}
                  </h2>
                  <p className="text-sm text-muted">
                    {siteConfig.address.building}, {siteConfig.address.shop}
                  </p>
                </div>
                <Button
                  href={siteConfig.googleMaps.directionsUrl}
                  external
                  variant="outlineDark"
                  size="sm"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Open Maps</span>
                </Button>
              </div>

              <div className="min-h-[340px] flex-1 bg-slate-100">
                <iframe
                  title={`${siteConfig.companyName} Location Map`}
                  src={siteConfig.googleMaps.embedUrl}
                  className="h-full min-h-[340px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
