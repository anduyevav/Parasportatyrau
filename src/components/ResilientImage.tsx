import { useState } from 'react';
import { Award } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-sky-950 flex flex-col items-center justify-center p-6 text-center text-slate-200">
        <Award className="w-10 h-10 text-sky-400 mb-3" aria-hidden="true" />
        <span className="font-display text-lg font-semibold tracking-tight text-white">
          {fallbackTitle}
        </span>
        <span className="text-xs text-slate-400 mt-1">Атырау Параспорт · Байжигитова, 61</span>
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
