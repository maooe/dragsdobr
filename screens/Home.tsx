
import React, { useMemo, useState, useEffect } from 'react';
import { Artist } from '../types';
import { GoogleGenAI, Type } from '@google/genai';
import { PlayingCardCrown, MinimalCrown, AIArtistPortrait } from '../Shared';

interface HomeProps {
  onExploreClick: () => void;
  onRegisterClick: () => void;
  onArtistClick: (artist: Artist) => void;
  onSaveFoundArtist?: (artist: Artist) => void;
  lang: string;
  artists: Artist[];
  onGlobalQuotaError?: () => void;
}

const ZodiacArtistCard: React.FC<{ artist: Artist, index: number, onClick: () => void }> = ({ artist, index, onClick }) => {
  const rank = index + 1;
  const isTop10 = rank <= 10;
  const rankNumberStr = String(rank).padStart(3, '0');
  
  return (
    <div 
      onClick={onClick} 
      className={`zodiac-card aspect-[3/4.2] group p-[6px] bg-[#1a1508] transition-all duration-500 cursor-pointer 
        ${isTop10 ? 'border-secondary shadow-[0_0_35px_rgba(255,215,0,0.15)] scale-[1.02] z-10' : 'border-white/5 opacity-80 hover:opacity-100'}`}
    >
      <div className="linen-texture"></div>
      <div className="absolute top-2 left-1.5 flex flex-col items-center z-30 pointer-events-none">
        <PlayingCardCrown className={`size-3 ${isTop10 ? 'text-secondary' : 'text-white/20'}`} />
        <span className={`label-tech text-[9px] font-black leading-none mt-0.5 ${isTop10 ? 'text-secondary' : 'text-white/20'}`}>
          {rankNumberStr}
        </span>
      </div>
      <div className="relative flex-1 bg-[#050505] rounded-[3px] overflow-hidden border border-white/10 mx-1">
        <AIArtistPortrait 
          name={artist.name} 
          fallbackUrl={artist.image}
          className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute bottom-0 left-0 right-0 h-14 bg-black/95 backdrop-blur-md z-20 border-t border-white/10 flex flex-col items-center justify-center px-2">
           <div className="label-tech text-white text-[8px] font-black uppercase text-center leading-tight truncate w-full">{artist.name}</div>
           <span className="text-[7px] text-secondary font-black mt-0.5">{artist.instagram}</span>
        </div>
      </div>
      <div className="h-8 flex items-center justify-center relative z-10">
         <div className="label-tech text-[5.5px] text-white/10 tracking-[0.1em] uppercase truncate px-2">{artist.location}</div>
      </div>
    </div>
  );
};

const Home: React.FC<HomeProps> = ({ onArtistClick, artists, onGlobalQuotaError }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  // O Radar Nacional agora usa o banco de dados curado como base
  const sortedArtists = useMemo(() => {
    return [...artists].sort((a, b) => {
      const followersA = a.followers?.includes('M') ? parseFloat(a.followers) * 1000000 : parseFloat(a.followers) || 0;
      const followersB = b.followers?.includes('M') ? parseFloat(b.followers) * 1000000 : parseFloat(b.followers) || 0;
      return followersB - followersA;
    });
  }, [artists]);

  const handleAiSearch = async () => {
    if (!searchQuery.trim() || isSearching) return;
    setIsSearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Localize a drag queen brasileira no banco de dados ou web: "${searchQuery}". Retorne JSON: [{name, instagram, followers, location, bio}].`,
        config: { tools: [{ googleSearch: {} }] }
      });

      const text = response.text || "[]";
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      const results = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
      
      // Se a IA encontrar alguém novo, ele aparece no topo temporariamente
      if (results.length > 0) {
        onArtistClick({
           id: `search-${Date.now()}`,
           name: results[0].name?.toUpperCase() || searchQuery.toUpperCase(),
           realName: results[0].name,
           category: 'BUSCA AI',
           location: results[0].location || 'BRASIL',
           status: 'Ativa',
           image: '',
           followers: results[0].followers || '...',
           instagram: results[0].instagram || '@instagram',
           bio: results[0].bio || '',
           aiPrompt: '', views: '0', awards: 0, shows: '0'
        });
      }
    } catch (e: any) { 
      if (e.message?.includes('429') || e.message?.includes('quota')) onGlobalQuotaError?.();
    } finally { setIsSearching(false); }
  };

  return (
    <div className="flex flex-col min-h-screen glamour-gradient">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 relative">
        <div className="text-center max-w-5xl relative z-10">
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-10">
            <MinimalCrown className="text-secondary size-4" />
            <span className="label-tech text-white/70 tracking-[0.4em]">RANKING NACIONAL DE INFLUÊNCIA</span>
          </div>
          <h1 className="text-5xl md:text-[6.5rem] font-black mb-8 text-white uppercase leading-[0.8] tracking-tighter">ELITE DRAG<br/><span className="gold-text italic">DO BRASIL</span></h1>
          
          <div className="mb-12 max-w-3xl mx-auto w-full flex items-center bg-[#050505] border border-white/20 rounded-full p-1 shadow-2xl">
            <input 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
              onKeyDown={e => e.key === 'Enter' && handleAiSearch()} 
              className="flex-1 bg-transparent border-none text-white px-8 focus:ring-0 text-[12px] uppercase font-black placeholder:opacity-30" 
              placeholder="PESQUISAR NO ACERVO NACIONAL..." 
            />
            <button onClick={handleAiSearch} disabled={isSearching} className="bg-primary hover:bg-primary-dark transition-colors text-white rounded-full px-12 py-4 label-tech text-[10px] font-black">
              {isSearching ? 'BUSCANDO...' : 'BUSCAR'}
            </button>
          </div>
        </div>
      </main>

      <section className="py-20 px-4 md:px-10 max-w-[1920px] mx-auto w-full">
        <div className="mb-10 flex items-center justify-between border-b border-white/5 pb-6">
           <h2 className="label-tech text-secondary tracking-[0.6em]">DECK DE ELITE // TOP 500</h2>
           <span className="label-tech opacity-30 text-[8px]">SINCRONIZADO EM TEMPO REAL</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-3 md:gap-5">
          {sortedArtists.map((artist, idx) => (
            <ZodiacArtistCard key={artist.id} artist={artist} index={idx} onClick={() => onArtistClick(artist)} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
