
import React from 'react';

interface CategoryInfo {
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  icon: string;
  color: string;
}

const CATEGORIES: CategoryInfo[] = [
  { 
    tag: '#PopStars', 
    title: 'Música & Hits', 
    description: 'Artistas com carreira fonográfica sólida, clipes e turnês musicais nacionais.', 
    highlights: ['Pabllo Vittar', 'Gloria Groove', 'Lia Clark', 'Grag Queen'],
    icon: 'mic_external_on',
    color: '#f20d59'
  },
  { 
    tag: '#Lendárias', 
    title: 'História & Legado', 
    description: 'Nomes que pavimentaram o caminho desde as décadas de 60, 70 e 80.', 
    highlights: ['Miss Biá', 'Rogéria', 'Silvetty Montilla', 'Marcia Pantera'],
    icon: 'history_edu',
    color: '#FFD700'
  },
  { 
    tag: '#RealityStars', 
    title: 'Fama & Competição', 
    description: 'Drags projetadas por programas como Drag Race Brasil e Caravana das Drags.', 
    highlights: ['Organzza', 'Hellena Malditta', 'Miranda Lebrão', 'Naza'],
    icon: 'verified',
    color: '#ff4d8d'
  },
  { 
    tag: '#DigitalInfluencers', 
    title: 'Content Creators', 
    description: 'Focadas em YouTube, TikTok, Podcasts, Beleza e Streaming.', 
    highlights: ['Blogueirinha', 'Lorelay Fox', 'Bianca Dellafancy', 'Duda Dello Russo'],
    icon: 'podcasts',
    color: '#b00941'
  },
  { 
    tag: '#ComedyDrag', 
    title: 'Humor & Hostess', 
    description: 'Especialistas em mestre de cerimônias, stand-up e improviso teatral.', 
    highlights: ['Suzy Brasil', 'Thália Bombinha', 'TchaKa', 'Deydianne Piaf'],
    icon: 'theater_comedy',
    color: '#8c0734'
  },
  { 
    tag: '#Performers', 
    title: 'Bate-Cabelo & Dança', 
    description: 'Elite da performance, alta energia, acrobacias e técnica de dublagem.', 
    highlights: ['Alexia Twister', 'Marcia Pantera', 'Ikaro Kadoshi', 'Chloe Van Damme'],
    icon: 'bolt',
    color: '#fca5a5'
  },
  { 
    tag: '#FashionDrag', 
    title: 'Estética & Editorial', 
    description: 'Visuais "high fashion", conceitos visuais complexos e modelagem de elite.', 
    highlights: ['Halessia', 'Mahalo', 'Athena Leto', 'Melusine Sparkle'],
    icon: 'auto_awesome_motion',
    color: '#fff'
  },
  { 
    tag: '#Artivistas', 
    title: 'Política & Educação', 
    description: 'Ocupação institucional, educação política, ambiental e social.', 
    highlights: ['Rita von Hunty', 'Uýra Sodoma', 'Ruth Venceremos', 'Dimitra Vulcana'],
    icon: 'school',
    color: '#FFD700'
  },
  { 
    tag: '#PageantQueens', 
    title: 'Misses & Concursos', 
    description: 'Estética clássica de concursos de beleza, gala e alta costura.', 
    highlights: ['Ava Simões', 'Allexa Dantas', 'Letícia Valentini', 'Raika Bittencourt'],
    icon: 'emoji_events',
    color: '#f20d59'
  },
  { 
    tag: '#Ballroom', 
    title: 'Cultura & Vogue', 
    description: 'Membros ativos da cena Ballroom brasileira e Houses de performance.', 
    highlights: ['Mamba Negra', 'Kona Aura', 'Zaila Zion', 'Makayla Sabino'],
    icon: 'groups',
    color: '#ff4d8d'
  },
  { 
    tag: '#Alternative', 
    title: 'Experimental Art', 
    description: 'Estética fora do padrão feminino clássico, explorando o abstrato e visual art.', 
    highlights: ['Alma Negrot', 'Tristan Soledade', 'Morgante', 'Thelores'],
    icon: 'skull',
    color: '#444'
  },
  { 
    tag: '#KingsEAfab', 
    title: 'Diversidade Drag', 
    description: 'Drag Kings, Bio Queens e Drags AFAB que expandem as fronteiras do gênero.', 
    highlights: ['Femmenino', 'The King', 'Manoon Topins', 'Mackaylla Maria'],
    icon: 'transgender',
    color: '#b00941'
  },
];

const Categories: React.FC<{ onCategorySelect: (tag: string) => void; onBack: () => void; lang: string }> = ({ onCategorySelect, onBack }) => {
  return (
    <div className="min-h-screen bg-background-dark glamour-gradient py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center lg:text-left border-b border-white/5 pb-12">
          <button onClick={onBack} className="label-tech text-primary mb-6 flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR AO INÍCIO
          </button>
          <h1 className="text-5xl md:text-[6.5rem] font-black text-white uppercase leading-[0.8] tracking-tighter mb-8">
            ARQUIVO POR <br/><span className="gold-text italic">CATEGORIAS</span>
          </h1>
          <p className="text-text-muted text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
            Organizamos os 500 nomes do nosso catálogo nas 12 vertentes fundamentais que movem o mercado drag no Brasil hoje.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <div 
              key={cat.tag} 
              onClick={() => onCategorySelect(cat.tag)}
              className="zodiac-card group relative min-h-[400px] p-10 border border-white/5 hover:border-primary/40 transition-all cursor-pointer flex flex-col justify-between overflow-hidden"
            >
              <div className="linen-texture"></div>
              
              <div className="relative z-10">
                 <div className="flex items-center justify-between mb-8">
                    <span className="label-tech text-primary font-black text-[12px] tracking-[0.4em]">{cat.tag}</span>
                    <span className="material-symbols-outlined text-white/20 group-hover:text-primary transition-colors text-3xl">{cat.icon}</span>
                 </div>
                 <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 group-hover:translate-x-2 transition-transform">{cat.title}</h3>
                 <p className="text-text-muted text-sm leading-relaxed mb-8">{cat.description}</p>
              </div>

              <div className="relative z-10 pt-8 border-t border-white/5 mt-auto">
                 <span className="label-tech text-[8px] opacity-30 block mb-4">DESTAQUES DO NICHO:</span>
                 <div className="flex flex-wrap gap-2">
                    {cat.highlights.map(h => (
                      <span key={h} className="text-[9px] font-black uppercase tracking-wider text-white/70 bg-white/5 px-2 py-1 rounded border border-white/10">{h}</span>
                    ))}
                 </div>
              </div>

              {/* Decorative Background Icon */}
              <span className="material-symbols-outlined absolute -bottom-10 -right-10 text-[12rem] opacity-5 pointer-events-none group-hover:rotate-12 group-hover:scale-110 transition-all duration-[2s]">
                {cat.icon}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-surface-dark/40 backdrop-blur-3xl border border-white/10 rounded-[4rem] text-center max-w-4xl mx-auto">
           <div className="inline-flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-2 rounded-full mb-6">
              <span className="size-2 bg-primary rounded-full animate-pulse" />
              <span className="label-tech text-primary text-[10px]">INTELIGÊNCIA DE MERCADO</span>
           </div>
           <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">SISTEMA DE METADADOS ATIVO</h2>
           <p className="text-text-muted text-sm leading-relaxed max-w-xl mx-auto">
              Cada perfil no nosso deck é tagueado por <strong>Estado</strong>, <strong>Status</strong> e <strong>Faixa de Seguidores</strong>, facilitando a contratação e o mapeamento estatístico da cena.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Categories;
