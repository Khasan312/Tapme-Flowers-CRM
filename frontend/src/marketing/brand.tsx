import { siteUrl } from "./routes";

export function BrandBadge({
  size,
  className,
}: {
  size: number;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={siteUrl(size < 20 ? "favicon.svg" : "brand/tapme-icon.svg")}
      width={size}
      height={size}
      alt=""
    />
  );
}
