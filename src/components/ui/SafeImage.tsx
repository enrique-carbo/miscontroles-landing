import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  aspectClass?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
}

export function SafeImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  aspectClass = 'aspect-video',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex ${aspectClass} w-full flex-col items-center justify-center gap-3 rounded-xl border border-mc-border bg-mc-surface-muted p-6 text-center text-mc-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shield className="h-8 w-8 text-mc-primary" aria-hidden="true" />
        <p className="max-w-xs text-sm">{fallbackLabel ?? alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      onError={() => setFailed(true)}
      className={`block w-full object-cover ${className}`}
    />
  );
}
