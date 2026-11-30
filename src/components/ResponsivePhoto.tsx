import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ResponsivePhotoProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResponsivePhoto({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResponsivePhotoProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-[#171A1F] flex flex-col items-center justify-center p-6 text-center text-neutral-400"
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-7 h-7 text-[#E86A17] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-neutral-300 max-w-[22ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      className={`${className} transition-opacity duration-300 ${
        loaded ? 'opacity-100' : 'opacity-90'
      }`}
    />
  );
}
