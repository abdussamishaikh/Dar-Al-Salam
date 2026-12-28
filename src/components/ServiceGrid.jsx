import ServiceCard from './ServiceCard';

export default function ServiceGrid({ services, compact = false, columns = 3 }) {
  const gridCols =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} compact={compact} />
      ))}
    </div>
  );
}
