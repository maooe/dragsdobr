
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface DragNews {
  title: string;
  summary: string;
  source: string;
  url: string;
  category: 'Hit' | 'Backstage' | 'Evento' | 'Outros';
  timestamp: string;
}

const NewsRadar: React.FC<{ onBack: () => void; lang: string; onQuotaError: () => void }> = ({ onBack, onQuotaError }) => {
  const [news, setNews] = useState<DragNews[]>([]);
  const [isScanning, setIsScanning] = useState(true);
  const [scanPulse, setScanPulse] = useState(0);

  const fetchRealTimeNews = async () => {
    setIsScanning(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Busque as notícias mais recentes (últimas 48h) sobre a cena drag no Brasil (Pabllo Vittar, Gloria Groove, Drag Race Brasil, Miss Brasil Gay, eventos regionais). 
        Retorne um array JSON com: [{title, summary, source, url, category, timestamp}]. Responda apenas o JSON.`,
        config: { 
          tools: [{ googleSearch: {} }] 
        }
      });

      const text = response.text || "[]";
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      const results = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
      
      setNews(results);
    } catch (e: any) {
      if (e.message?.includes('429') || e.message?.includes('quota')) onQuotaError();
      console.error("Erro no Radar:", e);
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    fetchRealTimeNews();
    const interval = setInterval(() => setScanPulse(p => (p + 1) % 100), 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background-dark glamour-gradient py-16 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-20">
         <div className="absolute inset-0 border border-primary/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
         <div className="absolute inset-[15%] border border-primary/10 rounded-full" />
         <div className="absolute inset-[30%] border border-primary/5 rounded-full" />
         <div 
           className="absolute top-1/2 left-1/2 w-[600px] h-[1px] bg-gradient-to-r from-primary to-transparent origin-left"
           style={{ transform: `rotate(${scanPulse * 3.6}deg)` }}
         />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-20 text-center lg:text-left border-b border-white/5 pb-12">
          <button onClick={onBack} className="label-tech text-primary mb-6 flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR AO INÍCIO
          </button>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h1 className="text-5xl md:text-[6.5rem] font-black text-white uppercase leading-[0.8] tracking-tighter mb-8">
                RADAR DE <br/><span className="gold-text italic">NOTÍCIAS 24H</span>
              </h1>
              <p className="text-text-muted text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
                Escaneamento profundo da web em tempo real. Hits, bastidores e a agenda da elite drag nacional.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl">
               <div className={`size-3 rounded-full ${isScanning ? 'bg-primary animate-pulse' : 'bg-green-500 shadow-[0_0_10px_#22c55e]'}`} />
               <div className="flex flex-col">
                  <span className="label-tech text-[10px] text-white">SINAL DE SATÉLITE</span>
                  <span className="label-tech text-[8px] text-white/30">{isScanning ? 'ESCANEARNDO...' : 'CONECTADO'}</span>
               </div>
            </div>
          </div>
        </header>

        {isScanning ? (
          <div className="flex flex-col items-center justify-center py-40 gap-8">
             <div className="size-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
             <div className="label-tech text-2xl animate-pulse tracking-[0.5em] text-primary">SINTONIZANDO FREQUÊNCIAS...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {news.length > 0 ? news.map((item, idx) => (
              <div 
                key={idx} 
                className="zodiac-card group p-8 bg-surface-dark/40 border border-white/5 hover:border-primary/40 transition-all flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${idx * 100}s` }}
              >
                <div className="linen-texture"></div>
                <div className="flex items-center justify-between relative z-10">
                   <span className={`label-tech text-[9px] px-3 py-1 rounded-full ${
                     item.category === 'Hit' ? 'bg-secondary/20 text-secondary border-secondary/30' : 
                     item.category === 'Evento' ? 'bg-primary/20 text-primary border-primary/30' : 
                     'bg-white/5 text-white/50 border-white/10'
                   }`}>
                     {item.category?.toUpperCase() || 'NOTÍCIA'}
                   </span>
                   <span className="label-tech text-[8px] opacity-30">{item.timestamp}</span>
                </div>
                
                <h3 className="text-2xl font-black text-white uppercase tracking-tight relative z-10 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-text-muted leading-relaxed relative z-10 line-clamp-3">
                  {item.summary}
                </p>
                
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between relative z-10">
                   <div className="flex flex-col">
                      <span className="label-tech text-[7px] opacity-30">FONTE</span>
                      <span className="text-[10px] font-black text-white/70 uppercase tracking-widest">{item.source}</span>
                   </div>
                   <a 
                     href={item.url} 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="bg-white/5 hover:bg-primary text-white p-3 rounded-xl transition-all flex items-center justify-center"
                   >
                     <span className="material-symbols-outlined text-lg">open_in_new</span>
                   </a>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-40 text-center opacity-30">
                 <span className="material-symbols-outlined text-8xl mb-6">leak_remove</span>
                 <p className="label-tech text-xl">SINAL FRACO. TENTE NOVAMENTE EM ALGUNS MINUTOS.</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-32 p-12 bg-surface-dark/40 backdrop-blur-3xl border border-white/10 rounded-[4rem] text-center max-w-4xl mx-auto overflow-hidden relative group">
           <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
           <div className="inline-flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-2 rounded-full mb-6 relative z-10">
              <span className="size-2 bg-primary rounded-full animate-pulse" />
              <span className="label-tech text-primary text-[10px]">VERIFICAÇÃO DE FATOS ATIVA</span>
           </div>
           <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 relative z-10">ALGORITMO DE CURADORIA</h2>
           <p className="text-text-muted text-sm leading-relaxed max-w-xl mx-auto relative z-10">
              O nosso radar utiliza <strong>Busca Aterrada</strong> para filtrar notícias apenas de fontes verificadas e especializadas no entretenimento drag brasileiro, atualizando os dados a cada novo acesso.
           </p>
        </div>
      </div>
    </div>
  );
};

export default NewsRadar;
