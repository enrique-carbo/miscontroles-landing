import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-video',
  fallbackLabel,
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
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block w-full object-cover ${className}`}
    />
  );
}
