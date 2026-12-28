export default function PageBanner({ title, description, eyebrow }) {
  return (
    <section className="bg-navy-grid border-b border-white/10 text-white">
      <div className="w-full px-4 py-14 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
