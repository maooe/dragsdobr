
import React, { useState } from 'react';
import { Artist } from '../types';

interface BookingProps {
  artist: Artist;
  onBack: () => void;
  onConfirm: () => void;
  lang: string;
}

const Booking: React.FC<BookingProps> = ({ artist, onBack, onConfirm, lang }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    eventType: 'Privado',
    duration: '2 horas',
    details: ''
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else onConfirm();
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col">
      <header className="px-10 py-6 flex items-center justify-between border-b border-white/5 bg-background-dark/50 backdrop-blur-xl">
        <div className="flex items-center gap-3 cursor-pointer" onClick={onBack}>
          <span className="material-symbols-outlined text-primary text-3xl">crown</span>
          <h2 className="text-xl font-bold uppercase font-display tracking-tighter">Reservar Data</h2>
        </div>
        <button onClick={onBack} className="text-text-muted hover:text-white flex items-center gap-2 font-bold text-sm">
           <span className="material-symbols-outlined text-sm">close</span> CANCELAR
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-6">
            <div className="bg-surface-dark border border-white/10 p-6 rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-primary/40">RESERVA_VIP</span>
              </div>
              <div className="size-32 bg-background-dark rounded-2xl mb-6 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
                <img src={artist.image} className="w-full h-full object-cover" alt={artist.name} />
              </div>
              <h1 className="text-3xl font-black mb-1 uppercase font-display">{artist.name}</h1>
              <p className="text-primary font-bold flex items-center gap-2 mb-4 text-sm">
                <span className="material-symbols-outlined text-sm">verified</span> Performance Certificada
              </p>
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Cachê Base</span>
                  <span className="font-bold">Sob Consulta</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Taxa de Manutenção</span>
                  <span className="font-bold text-secondary">R$ 50,00</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
              <p className="text-xs text-primary/80 leading-relaxed font-medium">
                * Todas as reservas passam por uma curadoria da produção da artista para garantir a segurança e qualidade do show.
              </p>
            </div>
          </div>

          <div className="md:col-span-7 bg-surface-dark/40 border border-white/10 p-8 md:p-10 rounded-[3rem] shadow-2xl backdrop-blur-md">
            {step === 1 ? (
              <form onSubmit={handleNext} className="space-y-6">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Detalhes do Evento</h3>
                  <p className="text-text-muted text-sm">Preencha quando e onde a mágica vai acontecer.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-widest">Data do Evento</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      required
                      className="w-full bg-[#0a0a0a] border-none rounded-2xl h-14 px-12 text-white focus:ring-2 focus:ring-primary/50 transition-all"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">calendar_today</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-widest">Tipo de Show</label>
                    <select 
                      className="w-full bg-[#0a0a0a] border-none rounded-2xl h-14 px-4 text-sm text-white focus:ring-2 focus:ring-primary/50"
                      value={formData.eventType}
                      onChange={e => setFormData({...formData, eventType: e.target.value})}
                    >
                      <option>Privado / Aniversário</option>
                      <option>Corporativo</option>
                      <option>Club / Boate</option>
                      <option>Casamento</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-muted uppercase tracking-widest">Duração</label>
                    <select 
                      className="w-full bg-[#0a0a0a] border-none rounded-2xl h-14 px-4 text-sm text-white focus:ring-2 focus:ring-primary/50"
                      value={formData.duration}
                      onChange={e => setFormData({...formData, duration: e.target.value})}
                    >
                      <option>1 hora (Pocket)</option>
                      <option>2 horas (Full)</option>
                      <option>A noite toda</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-muted uppercase tracking-widest">Observações Especiais</label>
                  <textarea 
                    className="w-full bg-[#0a0a0a] border-none rounded-2xl p-4 h-24 text-sm text-white focus:ring-2 focus:ring-primary/50 resize-none"
                    placeholder="Ex: Surpresa para o aniversariante, música específica..."
                    value={formData.details}
                    onChange={e => setFormData({...formData, details: e.target.value})}
                  />
                </div>

                <button type="submit" className="w-full h-16 bg-primary hover:bg-primary-dark text-white rounded-full font-bold uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 transition-all group">
                  CONTINUAR <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </form>
            ) : (
              <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
                <div className="text-center">
                  <div className="size-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-4xl text-green-500">lock</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Quase lá!</h3>
                  <p className="text-text-muted text-sm">Sua solicitação de reserva está pronta para ser enviada.</p>
                </div>

                <div className="bg-background-dark/50 border border-white/10 p-6 rounded-2xl space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Data:</span>
                    <span className="font-bold text-white">{formData.date || 'Não informada'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Serviço:</span>
                    <span className="font-bold text-white">{formData.eventType} ({formData.duration})</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button onClick={onConfirm} className="w-full h-16 bg-white text-black hover:bg-gray-200 rounded-full font-black uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3">
                    SOLICITAR RESERVA <span className="material-symbols-outlined">send</span>
                  </button>
                  <button onClick={() => setStep(1)} className="w-full py-4 text-text-muted hover:text-white font-bold text-sm transition-all">
                    VOLTAR E EDITAR
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Booking;
