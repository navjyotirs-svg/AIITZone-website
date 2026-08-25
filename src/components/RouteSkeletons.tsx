/**
 * Shared route skeletons rendered by route-level loading.tsx files during
 * client-side navigation. Pure presentational, server-safe, no JS.
 * Reuses the existing route-skeleton CSS tokens so day/night theming is preserved.
 */

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={`route-skeleton-card ${className ?? ""}`} />;
}

export function DetailPageSkeleton() {
  return (
    <section className="route-skeleton" aria-label="Loading page content" aria-busy="true">
      <div className="section-shell">
        <div className="route-skeleton-eyebrow" />
        <div className="route-skeleton-heading" />
        <div className="route-skeleton-copy">
          <span />
          <span />
        </div>
        <div className="route-skeleton-media" />
        <div className="route-skeleton-grid">
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
        </div>
        <div className="route-skeleton-copy">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

export function ListingPageSkeleton() {
  return (
    <section className="route-skeleton" aria-label="Loading page" aria-busy="true">
      <div className="section-shell">
        <div className="route-skeleton-eyebrow" />
        <div className="route-skeleton-heading" />
        <div className="route-skeleton-copy">
          <span />
          <span />
        </div>
        <div className="route-skeleton-grid">
          {Array.from({ length: 9 }).map((_, index) => (
            <SkeletonBlock key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BookDemoSkeleton() {
  return (
    <section className="route-skeleton" aria-label="Loading page" aria-busy="true">
      <div className="section-shell">
        <div className="route-skeleton-eyebrow" />
        <div className="route-skeleton-heading" />
        <div className="route-skeleton-copy">
          <span />
          <span />
        </div>
        <div className="route-skeleton-demo" />
      </div>
    </section>
  );
}