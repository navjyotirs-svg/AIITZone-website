type PremiumCardImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

const responsiveWidths = [480, 768, 1080, 1440, 1920];
const defaultSizes = "(min-width: 1280px) 370px, (min-width: 768px) 50vw, 100vw";
const cardImageAssetVersion = "20260729-4k";

function getResponsiveBase(src: string) {
  const match = src.match(/^\/images\/(.+?)(?:-premium)?\.webp$/);
  return match ? `/images/responsive/${match[1]}` : null;
}

function withAssetVersion(src: string) {
  return `${src}?v=${cardImageAssetVersion}`;
}

export function PremiumCardImage({
  src,
  alt,
  priority = false,
  sizes = defaultSizes,
  className,
}: PremiumCardImageProps) {
  const responsiveBase = getResponsiveBase(src);
  const fallbackSrc = responsiveBase ? withAssetVersion(`${responsiveBase}-1920.jpg`) : src;
  const loading = priority ? "eager" : "lazy";
  const fetchPriority = priority ? "high" : "auto";
  const srcSet = (format: "avif" | "webp" | "jpg") =>
    responsiveBase
      ? responsiveWidths
          .map((width) => `${withAssetVersion(`${responsiveBase}-${width}.${format}`)} ${width}w`)
          .join(", ")
      : undefined;

  return (
    <div className={`premium-image-frame relative aspect-[16/10] overflow-hidden rounded-lg bg-[var(--surface-secondary)] dark:bg-slate-800 ${className ?? ""}`}>
      <picture className="absolute inset-0 block">
        {responsiveBase ? (
          <>
            <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
            <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
          </>
        ) : null}
        <img
          src={fallbackSrc}
          srcSet={srcSet("jpg")}
          sizes={sizes}
          width={1920}
          height={1200}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          className="premium-image h-full w-full object-cover"
          alt={alt}
        />
      </picture>
    </div>
  );
}
