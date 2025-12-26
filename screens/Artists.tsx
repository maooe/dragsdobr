
import React, { useState, useMemo, useEffect } from 'react';
import { Artist } from '../types';
import { AIArtistPortrait } from '../Shared';

interface ArtistsProps {
  artists: Artist[];
  onArtistClick: (artist: Artist) => void;
  showDetails?: boolean;
  initialFilterTag?: string | null;
  lang: string;
}

const REGION_MAPPING: Record<string, string[]> = {
  'NORTE': ['AM', 'PA', 'AC', 'RO', 'RR', 'AP', 'TO', 'MANAUS', 'BELÉM'],
  'NORDESTE': ['MA', 'PI', 'CE', 'RN', 'PB', 'PE', 'AL', 'SE', 'BA', 'SALVADOR', 'FORTALEZA', 'RECIFE'],
  'CENTRO-OESTE': ['MT', 'MS', 'GO', 'DF', 'BRASÍLIA', 'GOIÂNIA'],
  'SUDESTE': ['MG', 'ES', 'RJ', 'SP', 'SÃO PAULO', 'RIO DE JANEIRO', 'BH'],
  'SUL': ['PR', 'SC', 'RS', 'PORTO ALEGRE', 'CURITIBA']
};

// Cores em degradê de rosa/magenta para o mapa
const REGIONS_DATA: Record<string, { color: string, path: string, labelPos: {x: number, y: number} }> = {
  'NORTE': { 
    color: '#f20d59', 
    path: 'M40,150 L60,120 L100,80 L140,50 L200,40 L250,50 L280,80 L310,110 L330,150 L310,210 L260,240 L190,230 L160,250 L120,240 L80,250 L50,210 Z', 
    labelPos: {x: 180, y: 140} 
  },
  'NORDESTE': { 
    color: '#d40c4e', 
    path: 'M330,150 L370,120 L420,130 L460,160 L480,210 L460,260 L420,300 L370,290 L345,260 L330,150 Z', 
    labelPos: {x: 410, y: 210} 
  },
  'CENTRO-OESTE': { 
    color: '#ff4d8d', 
    path: 'M190,230 L260,240 L310,210 L345,260 L330,320 L300,380 L250,400 L210,380 L190,320 L190,230 Z', 
    labelPos: {x: 260, y: 310} 
  },
  'SUDESTE': { 
    color: '#b00941', 
    path: 'M345,260 L370,290 L420,300 L410,350 L380,410 L330,420 L300,380 L330,320 L345,260 Z', 
    labelPos: {x: 370, y: 360} 
  },
  'SUL': { 
    color: '#fca5a5', 
    path: 'M250,400 L300,380 L330,420 L310,480 L280,530 L250,490 L240,440 L250,400 Z', 
    labelPos: {x: 280, y: 460} 
  }
};

const BrazilRegionMap: React.FC<{ onRegionClick: (region: string) => void; selectedRegion: string | null }> = ({ onRegionClick, selectedRegion }) => (
  <div className="relative w-full max-w-[500px] aspect-[1/1.1] bg-black/40 rounded-[4rem] p-10 border border-white/10 backdrop-blur-3xl shadow-[0_0_80px_rgba(242,13,89,0.1)] overflow-hidden">
    <div className="absolute top-8 left-10 flex flex-col gap-1">
      <span className="label-tech text-[8px] text-primary/40">SAT_GEOMAP_FINAL_V3</span>
      <span className="label-tech text-[10px] text-white tracking-[0.4em]">SINTONIA REGIONAL</span>
    </div>

    <svg viewBox="0 0 500 550" className="w-full h-full drop-shadow-[0_0_15px_rgba(242,13,89,0.3)]">
      {Object.entries(REGIONS_DATA).map(([key, data]) => (
        <g key={key} onClick={() => onRegionClick(key)} className="cursor-pointer group/reg">
          <path 
            d={data.path} 
            fill={selectedRegion === key ? '#fff' : data.color} 
            className={`state-path transition-all duration-700 ease-in-out hover:brightness-125 ${selectedRegion === key ? 'opacity-100' : 'opacity-40 group-hover/reg:opacity-80'}`}
            stroke={selectedRegion === key ? '#f20d59' : 'rgba(255,255,255,0.05)'}
            strokeWidth={selectedRegion === key ? '3' : '1'}
          />
          <text 
            x={data.labelPos.x} 
            y={data.labelPos.y} 
            className={`label-tech text-[11px] font-black pointer-events-none transition-all duration-500 ${selectedRegion === key ? 'fill-black' : 'fill-white/20 group-hover/reg:fill-white'}`}
            textAnchor="middle"
          >
            {key}
          </text>
        </g>
      ))}
    </svg>

    <div className="absolute bottom-8 right-10 flex items-center gap-3">
        <div className="size-2 rounded-full bg-primary animate-ping" />
        <span className="label-tech text-[8px] text-white/40">SINAL ATIVO</span>
    </div>
  </div>
);

const ZodiacCard: React.FC<{ artist: Artist; index: number; onClick: () => void }> = ({ artist, index, onClick }) => {
  return (
    <div onClick={onClick} className="zodiac-card aspect-[3/4.2] group p-[10px] bg-[#1a1508] border-secondary/20 cursor-pointer overflow-hidden rounded-[25px]">
      <div className="h-8 flex items-center justify-between px-3 mb-2">
        <div className="label-tech opacity-30 text-[8px]">#{String(index + 1).padStart(3, '0')}</div>
        {artist.categoryTag && <div className="label-tech text-[6px] text-primary">{artist.categoryTag}</div>}
      </div>
      <div className="relative flex-1 bg-[#050505] rounded-[15px] overflow-hidden border border-white/10">
        <AIArtistPortrait 
          name={artist.name} 
          prompt={artist.aiPrompt || artist.bio} 
          fallbackUrl={artist.image} 
          className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000" 
        />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col items-center justify-end pb-4">
           <div className="label-tech text-white text-[10px] font-black uppercase tracking-widest">{artist.name}</div>
        </div>
      </div>
      <div className="h-8 flex items-center justify-center">
         <div className="label-tech text-[7px] text-white/20 uppercase truncate px-4">{artist.location}</div>
      </div>
    </div>
  );
};

const Artists: React.FC<ArtistsProps> = ({ artists: initialArtists, onArtistClick, initialFilterTag, lang }) => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(initialFilterTag || null);

  useEffect(() => {
    if (initialFilterTag) setSelectedTag(initialFilterTag);
  }, [initialFilterTag]);

  const filteredArtists = useMemo(() => {
    let pool = initialArtists;
    
    if (selectedTag) {
      pool = pool.filter(a => a.categoryTag === selectedTag || a.category === selectedTag);
    }

    if (!selectedRegion) return pool;
    
    return pool.filter(a => {
      const location = (a.location || '').toUpperCase();
      return REGION_MAPPING[selectedRegion].some(st => location.includes(st));
    });
  }, [initialArtists, selectedRegion, selectedTag]);

  return (
    <div className="min-h-screen bg-background-dark pb-32 pt-16 px-6 glamour-gradient">
      <div className="max-w-7xl mx-auto">
        <section className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
             <div className="inline-flex items-center gap-4 bg-primary/10 border border-primary/20 px-8 py-3 rounded-full">
                <span className="material-symbols-outlined text-primary text-xl">explore</span>
                <span className="label-tech text-primary tracking-[0.4em] text-[11px]">VARREDURA CARTOGRÁFICA</span>
             </div>
             <h2 className="text-6xl md:text-8xl font-black uppercase text-white leading-[0.9] tracking-tighter">
                {selectedTag ? `TAG: ${selectedTag}` : 'ESTRELAS DE TODO O BRASIL.'}
             </h2>
             <p className="text-text-muted text-xl max-w-xl font-medium leading-relaxed opacity-80">
               Filtre as artistas navegando pelo mapa interativo ou limpe os parâmetros para restaurar o sinal global.
             </p>
             <div className="flex flex-wrap gap-4">
                {Object.keys(REGIONS_DATA).map(reg => (
                  <button 
                    key={reg} 
                    onClick={() => setSelectedRegion(reg === selectedRegion ? null : reg)} 
                    className={`px-8 py-4 rounded-3xl label-tech text-[11px] font-black border transition-all duration-500 ${selectedRegion === reg ? 'bg-primary border-primary text-white scale-105 shadow-[0_0_40px_rgba(242,13,89,0.3)]' : 'text-text-muted border-white/10 hover:border-white/40 bg-white/5'}`}
                  >
                    {reg}
                  </button>
                ))}
                {(selectedTag || selectedRegion) && (
                  <button onClick={() => {setSelectedTag(null); setSelectedRegion(null);}} className="px-8 py-4 rounded-3xl label-tech text-[11px] font-black bg-white text-black hover:bg-gray-200 transition-all">
                    LIMPAR FILTROS
                  </button>
                )}
             </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <BrazilRegionMap onRegionClick={reg => setSelectedRegion(reg === selectedRegion ? null : reg)} selectedRegion={selectedRegion} />
          </div>
        </section>

        <div className="pt-16 border-t border-white/10">
          <div className="flex items-center justify-between mb-16">
            <h3 className="label-tech text-[14px] tracking-[0.5em] text-white/30 uppercase">
              {selectedRegion ? `SINAL: ${selectedRegion}` : 'SINAL_NACIONAL_ESTÁVEL'}
            </h3>
            <div className="label-tech text-[14px] text-primary font-black">{filteredArtists.length} ARTISTAS IDENTIFICADAS</div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8">
            {filteredArtists.length > 0 ? (
              filteredArtists.map((artist, idx) => (
                <ZodiacCard key={artist.id} artist={artist} index={idx} onClick={() => onArtistClick(artist)} />
              ))
            ) : (
              <div className="col-span-full py-60 text-center opacity-20">
                 <span className="material-symbols-outlined text-9xl mb-6">leak_remove</span>
                 <p className="label-tech text-2xl tracking-[0.5em]">SEM SINAL NESTE QUADRANTE.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Artists;
