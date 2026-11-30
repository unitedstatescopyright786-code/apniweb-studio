import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2EC] via-[#F7F6F2] to-[#FCEEE5] p-6 text-center text-[#374151] ${className}`}
      >
        <ImageOff className="mb-2 h-6 w-6 text-[#15803D]" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-[#141A17]">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-[#6B7280]">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
