import { useState, useEffect } from 'react';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  title?: string;
  ariaHidden?: boolean;
}

export function Icon({ name, className = '', filled = false, title, ariaHidden }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${filled ? 'icon-filled' : ''} ${className}`}
      title={title}
      aria-hidden={ariaHidden ?? (title ? undefined : true)}
    >
      {name}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackName?: string;
}

export function SafeImage({ src, alt, className = '', fallbackName }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    const initials = (fallbackName || alt || 'L')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() || '')
      .join('');

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blush-tint via-soft-pink/70 to-light-surface-container-low text-light-primary ${className}`}
      >
        <span className="font-headline text-2xl tracking-tight text-light-primary">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface BrandMarkProps {
  onClick?: () => void;
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandMark({ onClick, size = 'md', className = '' }: BrandMarkProps) {
  const content = (
    <>
      <Icon
        name="favorite"
        filled
        className={size === 'sm' ? 'text-title-lg text-light-primary' : 'text-headline-sm text-light-primary'}
      />
      <span
        className={`font-headline text-light-on-surface tracking-tight whitespace-nowrap shrink-0 ${
          size === 'sm' ? 'text-title-lg' : 'text-headline-sm'
        }`}
      >
        LOVORA
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-gutter-sm text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer ${className}`}
      >
        {content}
      </button>
    );
  }

  return <span className={`inline-flex items-center gap-gutter-sm text-light-primary ${className}`}>{content}</span>;
}
