
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

interface GayFMProps {
  onBack: () => void;
  onRadioStateChange: (isOn: boolean) => void;
  lang: string;
}

const PROGRAMS = [
  { time: '08:00', title: 'CAFÉ COM AS LENDÁRIAS', host: 'Miss Biá (Simulação)' },
  { time: '12:00', title: 'GIRO DE HITS', host: 'DJ Pabllo' },
  { time: '16:00', title: 'PAPO FURADO', host: 'Blogueirinha' },
  { time: '20:00', title: 'NOITE DE BATE-CABELO', host: 'Marcia Pantera' },
  { time: '00:00', title: 'VOID ALTERNATIVE', host: 'Alma Negrot' },
];

const GayFM: React.FC<GayFMProps> = ({ onBack, onRadioStateChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [nowPlaying, setNowPlaying] = useState('SINTONIZANDO ESTÚDIO...');
  const [aiMessage, setAiMessage] = useState('BEM-VINDA À GAY FM, A RÁDIO DA MONTAÇÃO.');
  const [isAiTalking, setIsAiTalking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentStreamIdx, setCurrentStreamIdx] = useState(0);
  
  // Streams Diretos Resilientes (MP3)
  const STREAMS = [
    "https://gayfm.pure-stream.net/gayfm.mp3",
    "https://stream.gayfm.de/gayfm/mp3-128/stream.mp3",
    "https://icecast.gayfm.de/gayfm.mp3"
  ];

  const visualizerBars = Array.from({ length: 32 });

  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = "anonymous";
    audio.preload = "none";
    audio.volume = volume / 100;
    audioRef.current = audio;

    const handleCanPlay = () => setNowPlaying('GAY FM - THE BEAT OF PRIDE');
    const handleError = () => {
      console.warn("Stream falhou, tentando fallback...");
      tryNextStream();
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const tryNextStream = () => {
    if (!audioRef.current) return;
    const nextIdx = (currentStreamIdx + 1) % STREAMS.length;
    setCurrentStreamIdx(nextIdx);
    
    audioRef.current.src = STREAMS[nextIdx];
    if (isPlaying) {
      audioRef.current.load();
      audioRef.current.play().catch(() => setNowPlaying('RECONECTANDO...'));
    }
  };

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  const handlePlayToggle = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      onRadioStateChange(false);
      setNowPlaying('RÁDIO EM PAUSA');
    } else {
      setNowPlaying('CONECTANDO AO SINAL...');
      if (!audioRef.current.src) audioRef.current.src = STREAMS[currentStreamIdx];
      
      audioRef.current.load();
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          onRadioStateChange(true);
          setNowPlaying('GAY FM - AO VIVO');
        })
        .catch(() => {
          setNowPlaying('SINAL INSTÁVEL - TENTANDO RECONEXÃO...');
          tryNextStream();
        });
    }
  };

  const askAiDj = async () => {
    setIsAiTalking(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Você é a DJ da rádio GAY FM. Dê um "alô" rápido e engraçado para as drags do Brasil, mencione um "babado" ou dê uma dica de maquiagem rápida. Seja curta e icônica.',
        config: { temperature: 1 }
      });
      setAiMessage(response.text?.toUpperCase() || 'ERRO NA TRANSMISSÃO, MAS O BRILHO CONTINUA!');
    } catch (e) {
      setAiMessage('SINAL FRACO, MAS A MÚSICA NÃO PARA!');
    } finally {
      setIsAiTalking(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-dark glamour-gradient py-16 px-6 md:px-12 flex flex-col relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] border border-white/5 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col">
        <header className="mb-12 flex items-center justify-between border-b border-white/5 pb-8">
           <button onClick={onBack} className="label-tech text-primary flex items-center gap-2 hover:opacity-70 transition-opacity">
              <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR AO DECK
           </button>
           <div className="flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-2 rounded-full">
              <span className={`size-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-white/20'}`} />
              <span className="label-tech text-primary text-[10px] font-black tracking-widest">{isPlaying ? 'AO VIVO' : 'FORA DO AR'}</span>
           </div>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
           <div className="lg:col-span-8 flex flex-col gap-12">
              <div className="relative group">
                 <h1 className="text-6xl md:text-[8rem] font-black text-white uppercase leading-[0.8] tracking-tighter mb-4 italic">
                    GAY <span className="gold-text">FM.</span>
                 </h1>
                 <p className="label-tech text-secondary tracking-[0.5em] text-sm">A RÁDIO OFICIAL DA MONTAÇÃO</p>
              </div>

              {/* Visualizer - Termos Técnicos Traduzidos */}
              <div className="h-48 flex items-end justify-between gap-1.5 px-6 bg-black/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden">
                 <div className="absolute top-4 left-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">graphic_eq</span>
                    <span className="label-tech text-[8px] opacity-40">CONTROLE_SINAL // 128KBPS</span>
                 </div>
                 {visualizerBars.map((_, i) => (
                   <div 
                     key={i} 
                     className={`flex-1 bg-gradient-to-t from-primary/20 via-primary to-secondary rounded-t-full transition-all duration-[400ms] ${isPlaying ? 'opacity-100' : 'h-2 opacity-10'}`}
                     style={{ 
                       height: isPlaying ? `${Math.random() * 85 + 5}%` : '4px',
                       transitionDelay: `${i * 10}ms`
                     }}
                   />
                 ))}
              </div>

              <div className="bg-surface-dark border border-white/5 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                 <button 
                   onClick={handlePlayToggle}
                   className="size-24 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition-all active:scale-95 shadow-[0_0_40px_rgba(242,13,89,0.3)] shrink-0"
                 >
                    <span className="material-symbols-outlined text-5xl">
                      {isPlaying ? 'pause' : 'play_arrow'}
                    </span>
                 </button>
                 <div className="flex-1 text-center md:text-left overflow-hidden">
                    <span className="label-tech text-primary text-[8px] tracking-[0.4em] mb-2 block">FREQUÊNCIA DIGITAL:</span>
                    <h2 className="text-2xl font-black text-white uppercase truncate tracking-tighter mb-4">
                       {nowPlaying}
                    </h2>
                    <div className="flex items-center gap-4">
                       <span className="material-symbols-outlined text-white/20 text-sm">volume_up</span>
                       <input 
                         type="range" min="0" max="100" value={volume} 
                         onChange={(e) => setVolume(Number(e.target.value))}
                         className="flex-1 accent-primary bg-white/5 h-1 rounded-full cursor-pointer" 
                       />
                       <span className="label-tech text-[8px] opacity-30">{volume}%</span>
                    </div>
                 </div>
              </div>

              <div className="bg-secondary/5 border border-secondary/20 rounded-[2rem] p-8 relative group overflow-hidden">
                 <div className="absolute top-0 right-0 p-4">
                    <span className="material-symbols-outlined text-secondary opacity-20 text-6xl rotate-12 group-hover:rotate-0 transition-transform">headset</span>
                 </div>
                 <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                       <div className={`size-3 rounded-full ${isAiTalking ? 'bg-secondary animate-ping' : 'bg-secondary/40'}`} />
                       <span className="label-tech text-secondary text-[10px] font-black">AI DJ // MENSAGEM DO DIA</span>
                    </div>
                    <p className="text-white font-bold text-lg md:text-xl leading-relaxed italic mb-6">
                       "{aiMessage}"
                    </p>
                    <button 
                      onClick={askAiDj}
                      disabled={isAiTalking}
                      className="bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/30 px-6 py-3 rounded-full label-tech text-[9px] font-black transition-all flex items-center gap-3"
                    >
                       {isAiTalking ? 'PROCESSANDO VOZ...' : 'OUVIR DJ VIRTUAL'}
                       <span className="material-symbols-outlined text-sm">bolt</span>
                    </button>
                 </div>
              </div>
           </div>

           <div className="lg:col-span-4 self-start">
              <div className="bg-surface-dark/60 border border-white/5 rounded-[3rem] p-10 backdrop-blur-3xl h-full">
                 <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-10 flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    PROGRAMAÇÃO
                 </h3>
                 <div className="space-y-8">
                    {PROGRAMS.map((prog, i) => (
                      <div key={i} className="flex gap-6 group">
                         <div className="flex flex-col items-center">
                            <span className="label-tech text-primary text-[10px] font-black">{prog.time}</span>
                            <div className="w-px h-full bg-white/5 my-2" />
                         </div>
                         <div className="pb-8">
                            <h4 className="text-white font-black uppercase text-sm group-hover:text-secondary transition-colors">{prog.title}</h4>
                            <p className="text-text-muted text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60">APRESENTAÇÃO: {prog.host}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="mt-12 p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
                    <span className="material-symbols-outlined text-white/20 text-4xl mb-4">chat_bubble</span>
                    <p className="label-tech text-[8px] text-white/40 leading-relaxed">
                       PROMOÇÃO EXCLUSIVA<br/>RADAR DRAG BRASIL
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GayFM;
