
import React, { useState, useEffect } from 'react';
import { MinimalCrown, PlayingCardCrown } from '../Shared';

interface House {
  id: string;
  name: string;
  mother: string;
  type: 'Traditional' | 'Ballroom';
  location: string;
  description: string;
  tags: string[];
}

const INITIAL_HOUSES: House[] = [
  // Famílias Tradicionais
  { id: 'f-1', name: 'Vison', mother: 'Laura de Vison', type: 'Traditional', location: 'Rio de Janeiro, RJ', description: 'Uma das linhagens mais históricas e respeitadas do Rio de Janeiro.', tags: ['Histórica', 'Respeito'] },
  { id: 'f-2', name: 'Montilla', mother: 'Silvetty Montilla', type: 'Traditional', location: 'São Paulo, SP', description: 'A maior família de São Paulo, com dezenas de filhas espalhadas pelo Brasil.', tags: ['Comédia', 'Show'] },
  { id: 'f-3', name: 'Di Bourbon', mother: 'Thália Bombinha (Assoc.)', type: 'Traditional', location: 'São Paulo, SP', description: 'Uma das linhagens mais tradicionais da noite paulistana.', tags: ['Tradição', 'Humor'] },
  { id: 'f-4', name: 'Carter', mother: 'Hidra Von Carter', type: 'Traditional', location: 'Brasil', description: 'Linhagem focada em performance e estética impecável.', tags: ['Estética', 'Performance'] },
  { id: 'f-5', name: 'Dellafancy', mother: 'Bianca Dellafancy', type: 'Traditional', location: 'São Paulo, SP', description: 'Focada em moda, maquiagem e presença digital.', tags: ['Moda', 'Digital'] },
  { id: 'f-6', name: 'Von Hunty', mother: 'Rita Von Hunty', type: 'Traditional', location: 'São Paulo, SP', description: 'Linhagem focada em educação, política e arte clássica.', tags: ['Intelectual', 'Arte'] },
  { id: 'f-7', name: 'Bloom', mother: 'Luwi Bloom', type: 'Traditional', location: 'Brasil', description: 'Família em ascensão com foco em novos talentos.', tags: ['New Wave', 'Fashion'] },
  { id: 'f-8', name: 'Close', mother: 'Samira Close', type: 'Traditional', location: 'Brasil', description: 'Pioneiras na cena drag gamer e digital do país.', tags: ['Gamer', 'Streaming'] },
  { id: 'f-9', name: 'Shakespears', mother: 'Victoria Shakespears', type: 'Traditional', location: 'Brasil', description: 'Estética teatral e performática.', tags: ['Teatro', 'Drama'] },
  { id: 'f-10', name: 'Malditta', mother: 'Hellena Malditta', type: 'Traditional', location: 'Brasil', description: 'Linhagem focada em impacto e presença de palco.', tags: ['Impacto', 'Grit'] },
  { id: 'f-11', name: 'Organzza', mother: 'Organzza', type: 'Traditional', location: 'Brasil', description: 'Linhagem vitoriosa focada em excelência artística.', tags: ['Excelência', 'Drag Race'] },
  
  // Houses Ballroom
  { id: 'h-1', name: 'House of Mamba', mother: 'Mamba Negra', type: 'Ballroom', location: 'Brasil', description: 'Focada em Vogue e ativismo político na cena ballroom.', tags: ['Vogue', 'Ativismo'] },
  { id: 'h-2', name: 'House of Zion', mother: 'Zaila Zion', type: 'Ballroom', location: 'Brasil', description: 'Uma das casas mais competitivas e respeitadas da cena.', tags: ['Ballroom', 'Linhagem'] },
  { id: 'h-3', name: 'House of Hands Up', mother: 'Félix Hands Up (Pai)', type: 'Ballroom', location: 'Brasil', description: 'Focada em Hands Performance e Vogue.', tags: ['Hands Performance', 'Hands'] },
  { id: 'h-4', name: 'House of Aura', mother: 'Kona Aura', type: 'Ballroom', location: 'Brasil', description: 'Destaque pela estética etérea e performance.', tags: ['Aura', 'Fashion'] },
  { id: 'h-5', name: 'House of Mutatis', mother: 'Flip Mutatis (Fundador)', type: 'Ballroom', location: 'Brasil', description: 'Inovação e movimento na cena ballroom brasileira.', tags: ['Inovação', 'Coreografia'] },
  { id: 'h-6', name: 'House of Polari', mother: 'Makayla Sabino', type: 'Ballroom', location: 'Brasil', description: 'Focada em performance de alto nível e Face.', tags: ['Performance', 'Face'] },
  { id: 'h-7', name: 'House of Milan', mother: 'Onna Milan', type: 'Ballroom', location: 'Brasil', description: 'Presença marcante em categorias de Runway.', tags: ['Runway', 'Vogue Fem'] },
  { id: 'h-8', name: 'House of Cazul', mother: 'Liderança Coletiva', type: 'Ballroom', location: 'São Paulo, SP', description: 'Referência fundamental da Ballroom em SP.', tags: ['SP', 'Cultura'] },
  { id: 'h-9', name: 'House of Floe', mother: 'Liderança Coletiva', type: 'Ballroom', location: 'Minas Gerais', description: 'Importante pilar da cena mineira e nacional.', tags: ['MG', 'Comunidade'] },
  { id: 'h-10', name: 'House of Raio', mother: 'Liderança Coletiva', type: 'Ballroom', location: 'Brasil', description: 'Estética arrojada e foco em novas categorias.', tags: ['Performance', 'New Style'] },
];

const Houses: React.FC<{ onBack: () => void; lang: string }> = ({ onBack, lang }) => {
  const [houses, setHouses] = useState<House[]>(() => {
    const saved = localStorage.getItem('drags_brasil_houses_v1');
    return saved ? JSON.parse(saved) : INITIAL_HOUSES;
  });
  const [activeFilter, setActiveFilter] = useState<'All' | 'Traditional' | 'Ballroom'>('All');
  const [newHouseName, setNewHouseName] = useState('');
  const [newHouseType, setNewHouseType] = useState<'Traditional' | 'Ballroom'>('Traditional');

  const filteredHouses = houses.filter(h => activeFilter === 'All' || h.type === activeFilter);

  const handleAddHouse = () => {
    if (!newHouseName.trim()) return;
    const newHouse: House = {
      id: `custom-${Date.now()}`,
      name: newHouseName,
      mother: 'A informar',
      type: newHouseType,
      location: 'Brasil',
      description: 'Nova casa adicionada pela comunidade.',
      tags: ['Nova', 'Comunidade']
    };
    const updated = [newHouse, ...houses];
    setHouses(updated);
    localStorage.setItem('drags_brasil_houses_v1', JSON.stringify(updated));
    setNewHouseName('');
  };

  return (
    <div className="min-h-screen bg-background-dark glamour-gradient py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center lg:text-left flex flex-col lg:flex-row items-end justify-between gap-8 border-b border-white/5 pb-12">
          <div className="max-w-3xl">
            <button onClick={onBack} className="label-tech text-primary mb-6 flex items-center gap-2 hover:opacity-70 transition-opacity">
              <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR AO INÍCIO
            </button>
            <h1 className="text-5xl md:text-[6.5rem] font-black text-white uppercase leading-[0.8] tracking-tighter mb-8">
              DINASTIAS & <br/><span className="gold-text italic">HOUSES</span>
            </h1>
            <p className="text-text-muted text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
              Diferenciamos as <span className="text-secondary font-bold">Famílias Tradicionais</span> (linhagens de mentoria e sobrenome) das <span className="text-primary font-bold">Houses da Cultura Ballroom</span> (acolhimento e competição política-artística).
            </p>
          </div>
          
          <div className="flex bg-[#050505] border border-white/10 rounded-full p-1 self-center lg:self-end">
             {(['All', 'Traditional', 'Ballroom'] as const).map(f => (
               <button 
                 key={f} 
                 onClick={() => setActiveFilter(f)}
                 className={`px-8 py-3 rounded-full label-tech text-[10px] transition-all ${activeFilter === f ? 'bg-white text-black font-black' : 'text-text-muted hover:text-white'}`}
               >
                 {f === 'All' ? 'TODAS' : f === 'Traditional' ? 'FAMÍLIAS' : 'BALLROOM'}
               </button>
             ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
           {filteredHouses.map((house, idx) => (
             <div key={house.id} className="zodiac-card group min-h-[280px] p-8 border border-white/5 hover:border-secondary/40 transition-all cursor-default">
               <div className="linen-texture"></div>
               <div className="flex items-center justify-between mb-6 relative z-10">
                  <div className={`size-10 rounded-xl flex items-center justify-center ${house.type === 'Traditional' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                     {house.type === 'Traditional' ? <MinimalCrown className="size-6" /> : <span className="material-symbols-outlined">groups</span>}
                  </div>
                  <span className={`label-tech text-[8px] px-3 py-1 rounded-full border ${house.type === 'Traditional' ? 'border-secondary/20 text-secondary' : 'border-primary/20 text-primary'}`}>
                    {house.type === 'Traditional' ? 'DINASTIA' : 'BALLROOM'}
                  </span>
               </div>
               <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2 relative z-10">{house.name}</h3>
               <div className="flex items-center gap-2 mb-4 relative z-10">
                  <span className="label-tech text-[9px] text-text-muted">MÃE/LÍDER:</span>
                  <span className="text-xs font-black text-white/80 uppercase tracking-widest">{house.mother}</span>
               </div>
               <p className="text-sm text-text-muted leading-relaxed mb-6 relative z-10">{house.description}</p>
               <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                  {house.tags.map(tag => (
                    <span key={tag} className="text-[7px] font-black uppercase tracking-widest text-white/20 bg-white/5 px-2 py-1 rounded">#{tag}</span>
                  ))}
               </div>
             </div>
           ))}
        </div>

        <section className="bg-surface-dark/40 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">SUA HOUSE NÃO ESTÁ AQUI?</h2>
            <p className="text-text-muted text-sm mb-10">Colabore com o mapeamento e insira sua linhagem artística em nosso diretório nacional.</p>
            
            <div className="flex flex-col md:flex-row items-center gap-4 bg-[#050505] p-2 rounded-3xl border border-white/5">
                <input 
                  value={newHouseName}
                  onChange={e => setNewHouseName(e.target.value)}
                  className="flex-1 bg-transparent border-none text-white px-6 h-14 text-sm font-black uppercase placeholder:opacity-20"
                  placeholder="NOME DA HOUSE / FAMÍLIA..."
                />
                <select 
                  value={newHouseType}
                  onChange={e => setNewHouseType(e.target.value as any)}
                  className="bg-white/5 border-none text-white h-14 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Traditional">FAMÍLIA DRAG</option>
                  <option value="Ballroom">BALLROOM HOUSE</option>
                </select>
                <button 
                  onClick={handleAddHouse}
                  className="w-full md:w-auto px-12 h-14 bg-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-primary-dark transition-all"
                >
                  REGISTRAR
                </button>
            </div>
            <p className="text-[8px] text-white/20 uppercase tracking-[0.4em] mt-8">SISTEMA DE MAPEAMENTO HISTÓRICO ATIVO</p>
        </section>
      </div>
    </div>
  );
};

export default Houses;
