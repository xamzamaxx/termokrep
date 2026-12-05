import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#ECECE9] text-[#5C6068] p-6 text-center ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8E939D]"
        >
          <circle cx="14" cy="24" r="10" stroke="currentColor" strokeWidth="2" />
          <line x1="24" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="20" x2="32" y2="28" stroke="currentColor" strokeWidth="2" />
          <line x1="38" y1="20" x2="38" y2="28" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="text-xs font-medium text-[#4A4E56] max-w-[22ch]">
          {fallbackTitle || alt}
        </span>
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
