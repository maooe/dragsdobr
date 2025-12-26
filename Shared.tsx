
import React, { useState, useEffect, useRef } from 'react';

export const MinimalCrown: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 19L3 10L8 13L12 5L16 13L21 10L19 19H5Z" />
    <circle cx="12" cy="5" r="0.5" fill="currentColor" />
    <circle cx="3" cy="10" r="0.5" fill="currentColor" />
    <circle cx="21" cy="10" r="0.5" fill="currentColor" />
  </svg>
);

export const PlayingCardCrown: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor">
    <path d="M20 80 L10 40 L35 60 L50 20 L65 60 L90 40 L80 80 Z" />
    <circle cx="10" cy="40" r="4" />
    <circle cx="50" cy="20" r="4" />
    <circle cx="90" cy="40" r="4" />
    <rect x="20" y="82" width="60" height="4" rx="2" />
  </svg>
);

/**
 * Ícone de Diamante Prismático para substituição de imagens não encontradas
 */
export const GlamDiamond: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`${className} flex items-center justify-center relative group`}>
    <div className="absolute inset-0 bg-primary/10 blur-[40px] rounded-full animate-pulse group-hover:bg-primary/20 transition-all"></div>
    <svg viewBox="0 0 100 100" className="w-2/3 h-2/3 relative z-10 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
      <defs>
        <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#f20d59', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#b00941', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path 
        d="M50 10 L85 40 L50 90 L15 40 Z" 
        fill="url(#diamondGrad)" 
        stroke="rgba(255,255,255,0.4)" 
        strokeWidth="1"
      />
      <path d="M50 10 L50 90" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      <path d="M15 40 L85 40" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
      <path d="M50 10 L25 40 M50 10 L75 40 M25 40 L50 90 M75 40 L50 90" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center opacity-30">
       <div className="w-1 h-full bg-white/20 skew-x-12 animate-[shimmer_3s_infinite] pointer-events-none"></div>
    </div>
    <style>{`
      @keyframes shimmer {
        0% { transform: translateX(-200%) skewX(-20deg); }
        100% { transform: translateX(200%) skewX(-20deg); }
      }
    `}</style>
  </div>
);

/**
 * ArtistPortrait: Exibe a imagem real da artista. 
 * Se a imagem falhar ou for um placeholder genérico, exibe o Diamante Prismático.
 * Removida a geração de rostos por IA para preservar a identidade real das artistas.
 */
export const AIArtistPortrait: React.FC<{ 
  name: string, 
  prompt?: string, 
  fallbackUrl?: string, 
  className?: string,
  forceAI?: boolean 
}> = ({ name, fallbackUrl, className }) => {
  const [isRealImageLoading, setIsRealImageLoading] = useState(true);
  const [realImageFailed, setRealImageFailed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isPlaceholder = (url?: string) => 
    !url || url.trim() === '' || url.includes('ui-avatars.com') || url.includes('placeholder');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const showDiamond = realImageFailed || isPlaceholder(fallbackUrl);

  return (
    <div ref={containerRef} className={`${className} bg-[#050505] relative overflow-hidden flex items-center justify-center`}>
      {/* Imagem Real (Wikipedia / Instagram) */}
      {!showDiamond && (
        <img 
          src={fallbackUrl} 
          alt={name} 
          className={`w-full h-full object-cover transition-opacity duration-700 ${isRealImageLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setIsRealImageLoading(false)}
          onError={() => {
            setRealImageFailed(true);
            setIsRealImageLoading(false);
          }}
        />
      )}

      {/* Ícone de Diamante Prismático (Substitui a geração por IA) */}
      {showDiamond && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]">
          <GlamDiamond className="w-full h-full" />
          <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center">
             <span className="label-tech text-[8px] text-white/40 tracking-[0.4em] uppercase">Identidade Protegida</span>
             <div className="w-8 h-px bg-primary/30 mt-2"></div>
          </div>
        </div>
      )}

      {/* Overlay de Carregamento */}
      {isRealImageLoading && !showDiamond ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-10">
          <div className="size-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-2" />
          <span className="label-tech text-[7px] text-primary animate-pulse uppercase tracking-[0.2em]">
            Mapeando...
          </span>
        </div>
      ) : null}
    </div>
  );
};

export const SafeImage: React.FC<{ src: string, alt: string, className?: string, isDrawing?: boolean }> = ({ src, alt, className, isDrawing }) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const isInvalid = !src || src.trim() === '';

  useEffect(() => {
    setError(false);
    setLoading(true);
  }, [src]);

  if (error || isInvalid) {
    return (
      <div className={`${className} flex flex-col items-center justify-center bg-[#0a0a0a] border border-white/5 relative overflow-hidden flex-shrink-0`}>
        <GlamDiamond className="w-1/2 h-1/2 opacity-50" />
        <span className="relative z-10 text-[8px] font-black text-white/20 uppercase tracking-[0.4em] text-center px-4 mt-2">
          {isDrawing ? 'SINTETIZANDO...' : 'SINAL_FRACO'}
        </span>
      </div>
    );
  }

  return (
    <div className={`${className} relative bg-[#0a0a0a] overflow-hidden flex-shrink-0`}>
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10">
          <span className="label-tech text-[10px] text-primary animate-pulse">
            {isDrawing ? 'ILUSTRANDO...' : 'MAPEANDO...'}
          </span>
        </div>
      )}
      <img 
        src={src} 
        alt={alt} 
        className={`${className} transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'} w-full h-full object-cover`} 
        onLoad={() => setLoading(false)}
        onError={() => setError(true)} 
      />
    </div>
  );
};
