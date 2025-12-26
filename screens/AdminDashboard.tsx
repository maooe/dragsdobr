
import React, { useState } from 'react';
import { Artist, BookingRequest } from '../types';

interface AdminDashboardProps {
  artists: Artist[];
  onUpdateStatus: (id: string, status: 'Ativa' | 'Pendente' | 'Suspensa') => void;
  onArtistClick: (artist: Artist) => void;
  onBack: () => void;
}

type AdminTab = 'domain' | 'messages' | 'artists' | 'approvals' | 'sales';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ artists, onUpdateStatus, onArtistClick, onBack }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('approvals');
  const [subdomain, setSubdomain] = useState('cabaret-oficial');
  const [isCopied, setIsCopied] = useState(false);

  const pendingArtists = artists.filter(a => a.status === 'Pendente');
  
  const [mockBookings] = useState<BookingRequest[]>([
    { id: '1', artistName: 'Gloria Groove', clientName: 'João Silva', date: '20/12/2023', status: 'Pendente', value: 'R$ 15.000,00' },
    { id: '2', artistName: 'Pabllo Vittar', clientName: 'Club Night SP', date: '31/12/2023', status: 'Confirmado', value: 'R$ 50.000,00' },
  ]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`https://${subdomain}.dragsdobrasil.art.br`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex h-screen w-full bg-[#181113] overflow-hidden">
      <aside className="w-72 h-full bg-[#181113] border-r border-border-dark flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3 cursor-pointer" onClick={onBack}>
          <div className="relative flex items-center justify-center size-10 rounded-full bg-gradient-to-tr from-primary to-purple-600 glow-shadow">
            <span className="material-symbols-outlined text-white text-xl">crown</span>
          </div>
          <h1 className="text-white text-md font-bold uppercase tracking-wider leading-none font-display">
            Drags do<br/><span className="text-primary">Brasil</span>
          </h1>
        </div>
        
        <nav className="flex-1 px-4 mt-6 flex flex-col gap-1">
          <button 
            onClick={() => setActiveTab('artists')}
            className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all ${activeTab === 'artists' ? 'bg-surface-highlight text-white border border-border-dark/30 shadow-md' : 'text-text-muted hover:bg-surface-highlight hover:text-white'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'artists' ? 'text-primary' : ''}`}>theater_comedy</span>
            <span className="font-medium">Artistas Ativas</span>
          </button>

          <button 
            onClick={() => setActiveTab('approvals')}
            className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all ${activeTab === 'approvals' ? 'bg-surface-highlight text-white border border-border-dark/30 shadow-md' : 'text-text-muted hover:bg-surface-highlight hover:text-white'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'approvals' ? 'text-primary' : ''}`}>verified</span>
            <span className="font-medium">Aprovações</span>
            {pendingArtists.length > 0 && (
              <span className="ml-auto bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{pendingArtists.length}</span>
            )}
          </button>

          <button 
            onClick={() => setActiveTab('sales')}
            className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all ${activeTab === 'sales' ? 'bg-surface-highlight text-white border border-border-dark/30 shadow-md' : 'text-text-muted hover:bg-surface-highlight hover:text-white'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'sales' ? 'text-primary' : ''}`}>payments</span>
            <span className="font-medium">Vendas & Booking</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all ${activeTab === 'messages' ? 'bg-surface-highlight text-white border border-border-dark/30 shadow-md' : 'text-text-muted hover:bg-surface-highlight hover:text-white'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'messages' ? 'text-primary' : ''}`}>forum</span>
            <span className="font-medium">Mensagens</span>
          </button>

          <button 
            onClick={() => setActiveTab('domain')}
            className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all ${activeTab === 'domain' ? 'bg-surface-highlight text-white border border-border-dark/30 shadow-md' : 'text-text-muted hover:bg-surface-highlight hover:text-white'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'domain' ? 'text-primary' : ''}`}>language</span>
            <span className="font-medium">Domínio & Acesso</span>
          </button>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="px-8 py-5 border-b border-border-dark flex items-center justify-between bg-[#181113]/80 backdrop-blur-md shrink-0">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
             {activeTab === 'approvals' && <><span className="material-symbols-outlined text-primary">verified</span> Pendentes de Aprovação</>}
             {activeTab === 'artists' && <><span className="material-symbols-outlined text-primary">group</span> Catálogo de Artistas</>}
             {activeTab === 'domain' && <><span className="material-symbols-outlined text-primary">public</span> Configuração de Domínio</>}
             {activeTab === 'messages' && <><span className="material-symbols-outlined text-primary">mail</span> Mensagens Recentes</>}
             {activeTab === 'sales' && <><span className="material-symbols-outlined text-primary">payments</span> Histórico de Reservas</>}
          </h2>
          <button onClick={onBack} className="px-4 py-2 rounded-full bg-surface-highlight text-white text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">arrow_back</span> SAIR DO PAINEL
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeTab === 'sales' && (
            <div className="bg-surface-dark border border-border-dark rounded-3xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-background-dark border-b border-border-dark text-[10px] font-black uppercase tracking-widest text-text-muted">
                    <th className="px-6 py-4">Artista</th>
                    <th className="px-6 py-4">Cliente</th>
                    <th className="px-6 py-4">Data</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Valor Est.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark/50">
                  {mockBookings.map(booking => (
                    <tr key={booking.id} className="hover:bg-surface-highlight/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white">{booking.artistName}</td>
                      <td className="px-6 py-4 text-sm text-text-muted">{booking.clientName}</td>
                      <td className="px-6 py-4 text-sm">{booking.date}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase ${booking.status === 'Confirmado' ? 'bg-green-500/10 text-green-500' : 'bg-primary/10 text-primary'}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-sm font-bold text-secondary">{booking.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'approvals' && (
            <div className="space-y-4 max-w-5xl">
              {pendingArtists.length === 0 ? (
                <div className="bg-surface-dark/50 border border-dashed border-border-dark p-12 text-center rounded-3xl">
                  <span className="material-symbols-outlined text-6xl text-text-muted mb-4 opacity-20">inventory_2</span>
                  <p className="text-text-muted">Nenhuma artista aguardando aprovação no momento.</p>
                </div>
              ) : (
                pendingArtists.map(artist => (
                  <div key={artist.id} className="bg-surface-dark border border-border-dark rounded-2xl p-6 flex items-center gap-6 animate-in fade-in slide-in-from-left-4">
                    <img src={artist.image} className="size-20 rounded-xl object-cover border-2 border-border-dark" />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{artist.name}</h3>
                      <p className="text-sm text-text-muted">{artist.category} • {artist.location}</p>
                      <p className="text-xs text-primary font-bold mt-1 uppercase tracking-widest">{artist.instagram}</p>
                    </div>
                    <div className="flex gap-2">
                       <button 
                         onClick={() => onUpdateStatus(artist.id, 'Ativa')}
                         className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all"
                       >
                         <span className="material-symbols-outlined">check_circle</span> Aprovar
                       </button>
                       <button className="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-xl font-bold flex items-center gap-2 border border-red-500/20 transition-all">
                         <span className="material-symbols-outlined">cancel</span> Rejeitar
                       </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'artists' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artists.filter(a => a.status === 'Ativa').map(artist => (
                <div key={artist.id} className="bg-surface-dark p-4 rounded-2xl border border-border-dark flex items-center gap-4 hover:border-primary transition-all cursor-pointer" onClick={() => onArtistClick(artist)}>
                   <img src={artist.image} className="size-16 rounded-xl object-cover" />
                   <div>
                     <p className="font-bold">{artist.name}</p>
                     <p className="text-xs text-text-muted">{artist.category}</p>
                   </div>
                   <span className="ml-auto material-symbols-outlined text-text-muted">chevron_right</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'domain' && (
            <div className="max-w-4xl bg-surface-dark/40 border border-border-dark rounded-3xl p-8">
               <div className="p-6 bg-background-dark rounded-2xl border border-border-dark flex items-center gap-6">
                  <div className="flex-1">
                     <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 block">Subdomínio (Simulação)</label>
                     <div className="flex items-center gap-2">
                        <input value={subdomain} onChange={(e) => setSubdomain(e.target.value)} className="bg-surface-highlight border-none rounded-xl px-4 py-3 text-white font-mono text-sm w-full" />
                        <span className="text-text-muted font-mono">.dragsdobrasil.art.br</span>
                     </div>
                  </div>
                  <button onClick={copyToClipboard} className={`px-6 py-3 rounded-xl font-bold transition-all ${isCopied ? 'bg-green-600' : 'bg-primary'}`}>
                     {isCopied ? 'Copiado' : 'Copiar'}
                  </button>
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
