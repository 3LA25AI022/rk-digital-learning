import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0FDFA] via-[#F8FAFC] to-[#FEF3C7] text-[#0F766E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-10 w-10 mb-2 opacity-80" aria-hidden="true" />
        <span className="text-sm font-semibold text-slate-800">{fallbackTitle || alt}</span>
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
