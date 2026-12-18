import React, { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  aspectClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  caption,
  aspectClassName = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative overflow-hidden bg-[#D8E5D9]/60 border border-[#BDD0BF]/40 ${aspectClassName} ${className}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#D8E5D9] to-[#EEF3EE] text-[#1E352B]">
            <Leaf className="w-7 h-7 text-[#6F8F7D] mb-3" strokeWidth={1.5} />
            <p className="text-sm font-medium text-[#1E352B] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#1E352B]/70 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
