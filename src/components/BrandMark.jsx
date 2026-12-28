export function BrandMark({ variant = 'mark', className = 'h-9 w-auto' }) {
  const src = variant === 'full' ? './logo-light.png' : './logo-mark.png';
  const alt =
    variant === 'full' ? 'Harsha Photography logo' : 'Harsha Photography emblem';

  return (
    <img
      src={src}
      alt={alt}
      className={`select-none object-contain ${className}`}
    />
  );
}
