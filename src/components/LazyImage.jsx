import { useState, useEffect, useRef } from "react";
import { asset } from "../utils/asset";

export default function LazyImage({ 
  src, 
  alt, 
  className = "", 
  containerClassName = "",
  placeholderColor = "bg-neutral-200",
  priority = false,
}) {
  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(priority);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {/* Placeholder avec animation de chargement */}
      {!isLoaded && !priority && (
        <div className={`absolute inset-0 ${placeholderColor} animate-pulse`} />
      )}
      
      {/* Image */}
      {!hasError ? (
        <img
          ref={imgRef}
          src={asset(src)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          onLoad={handleLoad}
          onError={handleError}
          className={`${className} ${isLoaded || priority ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200`}
        />
      ) : (
        <div className={`absolute inset-0 ${placeholderColor} flex items-center justify-center`}>
          <svg 
            className="w-12 h-12 text-neutral-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
            />
          </svg>
        </div>
      )}
    </div>
  );
}
