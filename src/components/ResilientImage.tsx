import {useState} from 'react';
import {Cpu} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  dark?: boolean;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Novenix Teknoloji',
  dark = false,
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${
          dark
            ? 'bg-gradient-to-br from-[#121C2F] via-[#0F172A] to-[#0B1220] text-slate-300'
            : 'bg-gradient-to-br from-[#EDF1F6] via-[#E2E8F0] to-[#DCE4EE] text-slate-600'
        }`}
      >
        <Cpu className="h-7 w-7 opacity-70" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
