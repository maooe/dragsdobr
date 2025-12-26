
import React from 'react';

const SHOWS = [
  { name: 'Drag Race Brasil', platform: 'MTV / Paramount+ / WOW', description: 'A versão brasileira do maior reality drag do mundo, apresentada por Grag Queen.' },
  { name: 'Caravana das Drags', platform: 'Prime Video', description: 'Xuxa e Ikaro Kadoshi viajam pelo Brasil em um ônibus para coroar a "Drag Soberana".' },
  { name: 'Queen Stars Brasil', platform: 'HBO Max', description: 'Competição focada em formar um trio musical drag, apresentada por Pabllo Vittar e Luísa Sonza.' },
  { name: 'Drag Me as a Queen', platform: 'E! Entertainment', description: 'Drags transformam mulheres reais, ajudando a elevar sua autoestima.' },
  { name: 'Academia de Drags', platform: 'YouTube', description: 'Um dos primeiros realities brasileiros, comandado por Silvetty Montilla e Alexia Twister.' },
  { name: 'Nasce uma Rainha', platform: 'Netflix', description: 'Gloria Groove e Alexia Twister atuam como madrinhas para artistas iniciantes.' },
  { name: 'Corrida das Blogueiras', platform: 'YouTube (Diva Depressão)', description: 'Plataforma massiva para drags (como a vencedora Dacota Monteiro).' },
];

const YOUTUBERS = [
  { name: 'Lorelay Fox', info: 'Pioneira no YouTube, foco em maquiagem e história LGBTQIA+.', icon: 'brush' },
  { name: 'Tempero Drag (Rita)', info: 'Educação, política, filosofia e estética drag vintage.', icon: 'auto_stories' },
  { name: 'Bianca Dellafancy', info: 'Transformações, vlogs e o quadro "Santíssima Trindade".', icon: 'visibility' },
  { name: 'Draglicious', info: 'O principal portal de notícias e curiosidades do universo drag.', icon: 'newspaper' },
  { name: 'Silvetty Montilla', info: 'Histórias da noite paulista e entrevistas exclusivas.', icon: 'mic' },
  { name: 'Samira Close', info: 'Maior canal de drag gamer do país, lives e muito humor.', icon: 'sports_esports' },
];

const EVENTS = [
  { title: 'Miss Brasil Gay', city: 'Juiz de Fora, MG', desc: 'Patrimônio Imaterial de Juiz de Fora. O concurso mais tradicional do país, realizado há quase 50 anos.', icon: 'military_tech' },
  { title: 'Parada de São Paulo', city: 'São Paulo, SP', desc: 'A maior do mundo. Drags como Pabllo e Gloria comandam trios elétricos na Av. Paulista.', icon: 'flag' },
  { title: 'Circuito Regional', city: 'Recife, BH, RJ', desc: 'Destaque para o frevo em Recife, bate-cabelo em BH e o brilho carioca em Copacabana.', icon: 'map' },
];

const Channels: React.FC<{ onBack: () => void; lang: string }> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background-dark glamour-gradient py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center lg:text-left border-b border-white/5 pb-12">
          <button onClick={onBack} className="label-tech text-primary mb-6 flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR AO INÍCIO
          </button>
          <h1 className="text-5xl md:text-[6.5rem] font-black text-white uppercase leading-[0.8] tracking-tighter mb-8">
            CENTRAL DE <br/><span className="gold-text italic">CANAIS DRAG</span>
          </h1>
          <p className="text-text-muted text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
            Mapeamos os maiores palcos digitais e presenciais. Saiba onde assistir, quem seguir e quais eventos transformam a arte em movimento.
          </p>
        </header>

        {/* TV & STREAMING */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
             <span className="material-symbols-outlined text-primary text-3xl">live_tv</span>
             <h2 className="text-2xl font-black text-white uppercase tracking-tighter">TV & REALITY SHOWS</h2>
          </div>
          <div className="bg-surface-dark/40 backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-white/5 border-b border-white/10">
                   <th className="px-8 py-6 label-tech text-[10px] text-white">PROGRAMA</th>
                   <th className="px-8 py-6 label-tech text-[10px] text-secondary">PLATAFORMA</th>
                   <th className="px-8 py-6 label-tech text-[10px] text-text-muted">DESCRIÇÃO</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                 {SHOWS.map((show, i) => (
                   <tr key={i} className="hover:bg-white/5 transition-colors">
                     <td className="px-8 py-6 font-black text-white text-sm uppercase">{show.name}</td>
                     <td className="px-8 py-6 text-xs font-bold text-secondary/80">{show.platform}</td>
                     <td className="px-8 py-6 text-xs text-text-muted leading-relaxed">{show.description}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </section>

        {/* YOUTUBE & PORTAIS */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
             <span className="material-symbols-outlined text-primary text-3xl">podcasts</span>
             <h2 className="text-2xl font-black text-white uppercase tracking-tighter">YOUTUBE & PORTAIS</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {YOUTUBERS.map((yt, i) => (
              <div key={i} className="zodiac-card group p-8 border border-white/5 hover:border-secondary/40 transition-all flex flex-col gap-4">
                 <div className="linen-texture"></div>
                 <div className="flex items-center justify-between relative z-10">
                    <span className="material-symbols-outlined text-primary text-2xl group-hover:rotate-12 transition-transform">{yt.icon}</span>
                    <span className="label-tech text-[7px] text-white/20 uppercase tracking-widest">DIGITAL FEED</span>
                 </div>
                 <h3 className="text-xl font-black text-white uppercase tracking-tight relative z-10">{yt.name}</h3>
                 <p className="text-xs text-text-muted leading-relaxed relative z-10">{yt.info}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EVENTOS & CONCURSOS */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
             <span className="material-symbols-outlined text-primary text-3xl">stars</span>
             <h2 className="text-2xl font-black text-white uppercase tracking-tighter">PALCOS & REALEZA</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {EVENTS.map((ev, i) => (
              <div key={i} className="bg-surface-dark/40 border border-white/10 rounded-[2.5rem] p-10 flex flex-col gap-6 relative overflow-hidden group">
                 <span className="material-symbols-outlined absolute -bottom-10 -right-10 text-[10rem] opacity-5 group-hover:opacity-10 transition-opacity">
                   {ev.icon}
                 </span>
                 <div className="flex flex-col gap-1">
                    <span className="label-tech text-secondary text-[8px] tracking-[0.4em]">{ev.city}</span>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{ev.title}</h3>
                 </div>
                 <p className="text-sm text-text-muted leading-relaxed max-w-xs">{ev.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AGENDA GLOBAL */}
        <section className="mt-32 p-12 bg-surface-dark/40 backdrop-blur-3xl border border-white/10 rounded-[4rem] flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-3 bg-secondary/10 border border-secondary/20 px-6 py-2 rounded-full mb-8">
               <span className="size-2 bg-secondary rounded-full animate-pulse" />
               <span className="label-tech text-secondary text-[10px]">AGENDA GLOBAL ATIVA</span>
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-10">AGENDA DE EVENTOS</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl">
               <div className="flex flex-col gap-2">
                  <span className="text-primary font-black text-xl">AGOSTO</span>
                  <span className="text-xs text-white/50 uppercase tracking-widest">MISS BRASIL GAY</span>
               </div>
               <div className="flex flex-col gap-2">
                  <span className="text-primary font-black text-xl">JUNHO</span>
                  <span className="text-xs text-white/50 uppercase tracking-widest">PARADA LGBT+ SP</span>
               </div>
               <div className="flex flex-col gap-2">
                  <span className="text-primary font-black text-xl">Sazonal</span>
                  <span className="text-xs text-white/50 uppercase tracking-widest">REALEZA UNIVERSO</span>
               </div>
            </div>
        </section>
      </div>
    </div>
  );
};

export default Channels;
