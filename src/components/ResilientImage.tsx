import { useEffect, useRef, useState } from 'react';
import { Monitor } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-teal-50/60 to-sky-50 text-slate-600 p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-3 text-teal-700">
          <Monitor className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-slate-800 max-w-xs">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`bg-slate-100 ${className}`}
    />
  );
}
