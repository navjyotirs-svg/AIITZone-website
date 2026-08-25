export default function Loading() {
  return (
    <section className="route-skeleton" aria-label="Loading page content">
      <div className="section-shell">
        <div className="route-skeleton-eyebrow" />
        <div className="route-skeleton-heading" />
        <div className="route-skeleton-copy">
          <span />
          <span />
        </div>
        <div className="route-skeleton-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="route-skeleton-card" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
