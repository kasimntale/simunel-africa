import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  darkSurface?: boolean;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'local_shipping',
  fallbackLabel,
  darkSurface = true,
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${
          darkSurface
            ? 'bg-charcoal-surface text-charcoal-muted'
            : 'bg-light-surface-container text-light-on-surface-variant'
        } ${className}`}
      >
        <span
          className="material-symbols-outlined text-4xl text-brand-orange"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        <span className="font-body text-body-sm max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
