
import React, { useState, useEffect } from 'react';
import { Artist, Message } from '../types';
import { GoogleGenAI } from '@google/genai';
import { SafeImage } from '../Shared';

interface ProfileProps {
  artist: Artist;
  onBack: () => void;
  onBookingClick: () => void;
  onUpdateArtist: (artist: Artist) => void;
  lang: string;
}

const Profile: React.FC<ProfileProps> = ({ artist, onBack, onBookingClick, onUpdateArtist, lang }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle');

  const igUrl = `https://instagram.com/${artist.instagram.replace('@', '')}`;

  const handleSendMessage = async () => {
    if (!inputText.trim() || loading) return;
    const userMsg = inputText;
    setInputText('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })), { role: 'user', parts: [{ text: userMsg }] }],
        config: { systemInstruction: `Você é a drag "${artist.name}".` },
      });
      setMessages(prev => [...prev, { role: 'model', text: response.text || "💋" }]);
    } catch (e) { setMessages(prev => [...prev, { role: 'model', text: "Erro no brilho!" }]); } finally { setLoading(false); }
  };

  const handleShare = async () => {
    const shareData = {
      title: `Drags do Brasil | ${artist.name}`,
      text: `Confira o perfil de ${artist.name} no Drags do Brasil!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Erro ao compartilhar:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus('copied');
        setTimeout(() => setShareStatus('idle'), 2000);
      } catch (err) {
        console.error('Erro ao copiar link:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 px-8 py-6 flex items-center justify-between">
        <button onClick={onBack} className="label-tech text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR
        </button>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden border border-white/10 relative bg-[#111]">
              <SafeImage src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-8">
            <h1 className="text-7xl md:text-[6.5rem] font-black leading-[0.85] tracking-tighter mb-8 uppercase">{artist.name}</h1>
            <div className="flex items-center gap-4 mb-16">
              <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
              <span className="text-2xl font-black text-primary uppercase tracking-[0.3em]">{artist.location}</span>
            </div>
            <div className="bg-[#111]/60 border border-white/5 rounded-[3rem] p-12 mb-12 backdrop-blur-sm">
               <p className="text-text-muted text-xl md:text-2xl italic leading-[1.6]">{artist.bio || 'Sem biografia mapeada.'}</p>
               <div className="mt-16 pt-10 border-t border-white/10 flex items-center gap-8">
                  <span className="label-tech text-secondary tracking-[0.5em]">INSTAGRAM:</span>
                  <a 
                    href={igUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-white font-black hover:text-primary transition-all flex items-center gap-2 group"
                  >
                    {artist.instagram}
                    <span className="material-symbols-outlined text-xs opacity-0 group-hover:opacity-100 transition-all">open_in_new</span>
                  </a>
               </div>
            </div>
            <div className="flex flex-wrap gap-4">
               <button onClick={onBookingClick} className="bg-primary text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary-dark transition-colors active:scale-95">CONTRATAR SHOW</button>
               <button onClick={() => setChatOpen(true)} className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-colors active:scale-95">CHAT PRIVADO</button>
               <button 
                  onClick={handleShare} 
                  className="bg-secondary text-black px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white transition-all flex items-center gap-3 active:scale-95"
               >
                 {shareStatus === 'copied' ? (
                   <>LINK COPIADO <span className="material-symbols-outlined text-sm">check</span></>
                 ) : (
                   <>COMPARTILHAR <span className="material-symbols-outlined text-sm">share</span></>
                 )}
               </button>
            </div>
          </div>
        </div>
      </main>
      {chatOpen && (
        <div className="fixed bottom-10 right-10 z-[100] w-[420px] h-[600px] bg-[#0a0a0a] border border-primary/20 rounded-[3rem] shadow-2xl flex flex-col overflow-hidden">
          <header className="p-8 border-b border-white/5 flex items-center justify-between">
            <span className="label-tech text-[10px] text-white font-black">{artist.name}</span>
            <button onClick={() => setChatOpen(false)} className="material-symbols-outlined text-white/40">close</button>
          </header>
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {messages.map((m, i) => <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] p-5 rounded-[2rem] text-[13px] ${m.role === 'user' ? 'bg-primary text-white' : 'bg-white/5 text-text-muted border border-white/10'}`}>{m.text}</div></div>)}
          </div>
          <div className="p-6 border-t border-white/5 flex gap-4">
            <input value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendMessage()} className="flex-1 bg-white/5 border border-white/10 rounded-full px-8 py-4 text-xs text-white" placeholder="Digite..." />
            <button onClick={handleSendMessage} className="bg-primary size-14 rounded-full flex items-center justify-center text-white"><span className="material-symbols-outlined">send</span></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
