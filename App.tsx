
import React, { useState, useEffect, useCallback } from 'react';
import Home from './screens/Home';
import Artists from './screens/Artists';
import Profile from './screens/Profile';
import Registration from './screens/Registration';
import Booking from './screens/Booking';
import Simulator from './screens/Simulator';
import Houses from './screens/Houses';
import Categories from './screens/Categories';
import Channels from './screens/Channels';
import NewsRadar from './screens/NewsRadar';
import GayFM from './screens/GayFM';
import { ViewType, Artist } from './types';
import { ARTISTS as INITIAL_ARTISTS } from './constants';
import { GoogleGenAI } from '@google/genai';
import { MinimalCrown } from './Shared';

type WeatherEffect = 'none' | 'rain' | 'heat' | 'fog' | 'stars';
type Language = 'pt' | 'en';

const TRANSLATIONS = {
  pt: { 
    nav_home: 'Início', 
    nav_artists: 'Artistas', 
    nav_houses: 'Houses', 
    nav_categories: 'Categorias', 
    nav_channels: 'Canais', 
    nav_news: 'Radar 24h', 
    nav_gayfm: 'Gay FM', 
    nav_register: 'Cadastro', 
    nav_sim: 'Simulador' 
  },
  en: { 
    nav_home: 'Home', 
    nav_artists: 'Artists', 
    nav_houses: 'Houses', 
    nav_categories: 'Categories', 
    nav_channels: 'Channels', 
    nav_news: 'Radar 24h', 
    nav_gayfm: 'Gay FM', 
    nav_register: 'Join Us', 
    nav_sim: 'Simulator' 
  }
};

const WeatherOverlay: React.FC<{ effect: WeatherEffect }> = ({ effect }) => {
  if (effect === 'none') return null;
  return (
    <div className="weather-overlay">
      {effect === 'rain' && Array.from({ length: 60 }).map((_, i) => (
        <div key={i} className="rain-drop" style={{ left: `${Math.random() * 100}%`, animationDuration: `${0.4 + Math.random() * 0.6}s` }} />
      ))}
      {effect === 'heat' && <div className="absolute inset-0 heat-haze" />}
      {effect === 'fog' && <div className="absolute inset-0 fog-layer opacity-40"><div className="w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent blur-3xl" /></div>}
      {effect === 'stars' && Array.from({ length: 40 }).map((_, i) => (
        <div key={i} className="absolute bg-white rounded-full animate-pulse" style={{ width: '2px', height: '2px', top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }} />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [artists, setArtists] = useState<Artist[]>(() => {
    const saved = localStorage.getItem('drags_brasil_deck_v7');
    return saved ? JSON.parse(saved) : INITIAL_ARTISTS;
  });
  const [lang] = useState<Language>('pt');
  const [weatherEffect, setWeatherEffect] = useState<WeatherEffect>('none');
  const [temperature, setTemperature] = useState<string | null>(null);
  const [location, setLocation] = useState<string>('CONECTANDO...');
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [isRadioOn, setIsRadioOn] = useState(false);
  const [showLocationDialog, setShowLocationDialog] = useState(false);

  const handleOpenKeySelector = async () => {
    if (typeof window.aistudio !== 'undefined') {
      try {
        await window.aistudio.openSelectKey();
        setQuotaExceeded(false);
        setTimeout(() => window.location.reload(), 500);
      } catch (e) { console.error(e); }
    }
  };

  const fetchRealWeather = async (coords?: {lat: number, lng: number}) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = coords 
        ? `Determine o clima atual em JSON {temperatura: number, cidade: string, condicao: string} para lat ${coords.lat} lng ${coords.lng}. Responda apenas o JSON.`
        : `Determine o clima atual no Brasil em JSON {temperatura: number, cidade: string, condicao: string}. Responda apenas o JSON.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      const data = JSON.parse(response.text || '{}');
      setTemperature(`${data.temperatura || '25'}°C`);
      setLocation(data.cidade?.toUpperCase() || 'BRASIL');
      setWeatherEffect(data.condicao?.includes('chuva') ? 'rain' : 'stars');
    } catch (e: any) {
      if (e.message?.includes('429')) setQuotaExceeded(true);
      setTemperature('22°C');
      setLocation('SÃO PAULO');
    }
  };

  const requestLocation = () => {
    setShowLocationDialog(false);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchRealWeather({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => fetchRealWeather()
      );
    }
  };

  useEffect(() => { fetchRealWeather(); }, []);

  const navigateTo = (view: ViewType, artist?: Artist) => {
    setCurrentView(view);
    if (artist) setSelectedArtist(artist);
    if (view !== 'artists') setFilterCategory(null);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleUpdateArtist = (updated: Artist) => {
    setArtists(prev => prev.map(a => a.id === updated.id ? updated : a));
    if (selectedArtist?.id === updated.id) setSelectedArtist(updated);
  };

  const handleRegister = (newArtist: Partial<Artist>) => {
    const fullArtist = { ...newArtist, id: `reg-${Date.now()}` } as Artist;
    setArtists(prev => [fullArtist, ...prev]);
    setCurrentView('artists');
  };

  const navItems = [
    { id: 'home', label: TRANSLATIONS[lang].nav_home, icon: 'home' },
    { id: 'artists', label: TRANSLATIONS[lang].nav_artists, icon: 'theater_comedy' },
    { id: 'news', label: TRANSLATIONS[lang].nav_news, icon: 'radar' },
    { id: 'gayfm', label: TRANSLATIONS[lang].nav_gayfm, icon: 'radio' },
    { id: 'categories', label: TRANSLATIONS[lang].nav_categories, icon: 'label' },
    { id: 'channels', label: TRANSLATIONS[lang].nav_channels, icon: 'live_tv' },
    { id: 'houses', label: TRANSLATIONS[lang].nav_houses, icon: 'fort' },
    { id: 'registration', label: TRANSLATIONS[lang].nav_register, icon: 'person_add' },
    { id: 'simulator', label: TRANSLATIONS[lang].nav_sim, icon: 'bolt' }
  ];

  return (
    <div className="min-h-screen bg-background-dark font-body transition-colors duration-500 overflow-x-hidden relative">
      <WeatherOverlay effect={weatherEffect} />
      
      {/* Modal de Localização Traduzido */}
      {showLocationDialog && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="max-w-md w-full bg-surface-dark border border-secondary/40 rounded-[3rem] p-10 text-center shadow-[0_0_80px_rgba(255,215,0,0.1)]">
            <span className="material-symbols-outlined text-secondary text-6xl mb-6">explore</span>
            <h2 className="text-2xl font-black text-white uppercase mb-4 tracking-tighter italic">SINCRONIZAR POSIÇÃO</h2>
            <p className="text-text-muted text-sm mb-8 leading-relaxed">
              Permitir que este app solicite acesso à sua localização? O app pode não exibir o clima e as artistas locais corretamente sem esta permissão.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={requestLocation}
                className="w-full bg-secondary text-black py-5 rounded-full font-black uppercase tracking-widest text-[10px] shadow-xl shadow-secondary/20 hover:scale-[1.02] transition-all"
              >
                AUTORIZAR ACESSO
              </button>
              <button 
                onClick={() => setShowLocationDialog(false)}
                className="w-full bg-white/5 text-white/40 py-4 rounded-full font-black uppercase tracking-widest text-[8px] hover:bg-white/10 transition-all"
              >
                CONTINUAR SEM LOCALIZAÇÃO
              </button>
            </div>
          </div>
        </div>
      )}

      {quotaExceeded && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/90 backdrop-blur-3xl">
          <div className="max-w-md w-full bg-surface-dark border border-primary/40 rounded-[3rem] p-10 text-center">
            <MinimalCrown className="text-primary size-16 mx-auto mb-6" />
            <h2 className="text-2xl font-black text-white uppercase mb-4 tracking-tighter italic">CONEXÃO LIMITADA</h2>
            <p className="text-text-muted text-sm mb-8">Escolha sua própria chave API para manter o brilho em alta definição e sem esperas.</p>
            <button onClick={handleOpenKeySelector} className="w-full bg-primary text-white py-5 rounded-full font-black uppercase text-[10px] tracking-widest shadow-xl">ATIVAR MINHA CHAVE</button>
          </div>
        </div>
      )}

      {/* Widget de Rádio Flutuante */}
      <div className={`fixed bottom-8 right-8 z-[200] transition-all duration-500 ${currentView === 'gayfm' ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-100 scale-100'}`}>
         <button onClick={() => navigateTo('gayfm')} className="size-16 bg-primary rounded-full shadow-[0_0_30px_rgba(242,13,89,0.5)] flex items-center justify-center group overflow-hidden">
            <div className={`absolute inset-0 bg-white/20 animate-ping ${isRadioOn ? 'block' : 'hidden'}`} />
            <span className="material-symbols-outlined text-white text-3xl group-hover:scale-110 transition-transform">radio</span>
            <div className="absolute top-0 right-0 size-4 bg-secondary rounded-full border-2 border-background-dark" />
         </button>
      </div>

      <div className="flex flex-col min-h-screen">
        <nav className={`fixed inset-0 z-[110] bg-background-dark/95 backdrop-blur-2xl transition-all duration-500 flex flex-col items-center justify-center p-8 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-10 right-10 text-white/50 hover:text-primary"><span className="material-symbols-outlined text-4xl">close</span></button>
          <div className="flex flex-col gap-6 w-full max-w-xs text-center">
            {navItems.map(item => (
              <button key={item.id} onClick={() => navigateTo(item.id as ViewType)} className="flex items-center gap-6 py-6 border-b border-white/5 group text-left">
                <span className={`material-symbols-outlined text-3xl ${currentView === item.id ? 'text-primary' : 'text-white/20 group-hover:text-white'}`}>{item.icon}</span>
                <span className={`text-xl font-black uppercase tracking-[0.2em] transition-all ${currentView === item.id ? 'text-primary translate-x-2' : 'text-white/40 group-hover:text-white'}`}>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        <nav className="sticky top-0 z-[100] bg-background-dark/80 backdrop-blur-2xl border-b border-white/5 px-6 md:px-12 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigateTo('home')}>
            <MinimalCrown className="text-primary size-8 md:size-10 group-hover:scale-110 transition-transform" />
            <h2 className="text-xs md:text-lg font-black tracking-tighter text-white uppercase font-display leading-none italic">
              DRAGS DO<br/><span className="text-primary">BRASIL</span>
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map(item => (
              <button key={item.id} onClick={() => navigateTo(item.id as ViewType)} className={`text-[10px] font-black uppercase tracking-[0.3em] transition-all relative py-2 ${currentView === item.id ? 'text-primary' : 'text-text-muted hover:text-white'}`}>{item.label}</button>
            ))}
          </div>
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-3 text-white/70 hover:text-primary transition-colors"><span className="material-symbols-outlined text-3xl">menu</span></button>
        </nav>

        <div className="relative z-10 pb-24 lg:pb-0 flex-1">
          {currentView === 'home' && <Home onExploreClick={() => navigateTo('artists')} onRegisterClick={() => navigateTo('registration')} onArtistClick={(a) => navigateTo('profile', a)} lang={lang} artists={artists} onGlobalQuotaError={() => setQuotaExceeded(true)} />}
          {currentView === 'artists' && <Artists artists={artists.filter(a => a.status === 'Ativa')} initialFilterTag={filterCategory} onArtistClick={(a) => navigateTo('profile', a)} lang={lang} />}
          {currentView === 'categories' && <Categories onCategorySelect={(tag) => { setFilterCategory(tag); navigateTo('artists'); }} onBack={() => navigateTo('home')} lang={lang} />}
          {currentView === 'news' && <NewsRadar onBack={() => navigateTo('home')} lang={lang} onQuotaError={() => setQuotaExceeded(true)} />}
          {currentView === 'gayfm' && <GayFM onBack={() => navigateTo('home')} onRadioStateChange={setIsRadioOn} lang={lang} />}
          {currentView === 'channels' && <Channels onBack={() => navigateTo('home')} lang={lang} />}
          {currentView === 'houses' && <Houses onBack={() => navigateTo('home')} lang={lang} />}
          {currentView === 'profile' && <Profile artist={selectedArtist || artists[0]} onBack={() => navigateTo('artists')} onBookingClick={() => navigateTo('booking', selectedArtist || artists[0])} onUpdateArtist={handleUpdateArtist} lang={lang} />}
          {currentView === 'booking' && <Booking artist={selectedArtist || artists[0]} onBack={() => navigateTo('profile', selectedArtist || artists[0])} onConfirm={() => navigateTo('home')} lang={lang} />}
          {currentView === 'registration' && <Registration onBack={() => navigateTo('home')} onRegister={handleRegister} lang={lang} />}
          {currentView === 'simulator' && <Simulator onBack={() => navigateTo('home')} lang={lang} />}
        </div>

        <footer className="p-10 border-t border-white/5 flex flex-col items-center gap-4 pb-32 lg:pb-10">
           <div className="flex items-center gap-6">
             <button onClick={() => setShowLocationDialog(true)} className="flex items-center gap-2 group">
                <span className="material-symbols-outlined text-secondary text-xs group-hover:animate-bounce">location_on</span>
                <span className="label-tech text-[8px] opacity-30 group-hover:opacity-100 transition-all">{location} // {temperature || '--'}</span>
             </button>
             <button onClick={() => setQuotaExceeded(true)} className="label-tech text-[8px] opacity-40 hover:text-primary transition-all">SISTEMA STATUS: {quotaExceeded ? 'LIMITADO' : 'ATIVO'}</button>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
