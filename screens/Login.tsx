
import React, { useState } from 'react';

interface LoginProps {
  onBack: () => void;
  onLoginSuccess: () => void;
  onRegisterClick: () => void;
}

const Login: React.FC<LoginProps> = ({ onBack, onLoginSuccess, onRegisterClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true);
    // Simulação do fluxo de autenticação do Google
    setTimeout(() => {
      setIsGoogleLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background-dark flex items-center justify-center p-4 cabaret-pattern relative overflow-hidden">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-[440px] relative z-10">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-text-muted hover:text-white transition-colors group"
        >
          <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="font-bold text-sm uppercase tracking-widest">Voltar para a Galeria</span>
        </button>

        <div className="bg-surface-dark/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl shadow-black/50">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center size-16 bg-gradient-to-tr from-primary to-purple-600 rounded-2xl shadow-lg mb-6 rotate-3">
              <span className="material-symbols-outlined text-white text-4xl">key</span>
            </div>
            <h1 className="text-3xl font-black uppercase font-display tracking-tight text-white mb-2">Acesso Backstage</h1>
            <p className="text-text-muted text-sm">Entre para gerenciar seu brilho e agenda.</p>
          </div>

          <div className="space-y-4 mb-8">
            <button 
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isLoading}
              className="w-full h-14 bg-white hover:bg-gray-100 text-black rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              {isGoogleLoading ? (
                <div className="size-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
              ) : (
                <>
                  <img src="https://www.google.com/favicon.ico" className="size-4" alt="Google" />
                  Continuar com Google
                </>
              )}
            </button>
            
            <div className="flex items-center gap-4 py-2">
              <div className="flex-1 h-[1px] bg-white/10"></div>
              <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">ou e-mail</span>
              <div className="flex-1 h-[1px] bg-white/10"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">E-mail ou Usuário</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">person</span>
                <input 
                  type="text" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 bg-background-dark/50 border border-border-dark rounded-2xl pl-12 pr-4 text-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none"
                  placeholder="sua@arte.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-text-muted uppercase tracking-widest">Senha</label>
                <button type="button" className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Esqueci</button>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">lock</span>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-14 bg-background-dark/50 border border-border-dark rounded-2xl pl-12 pr-4 text-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading || isGoogleLoading}
              className="w-full h-16 bg-primary hover:bg-primary-dark disabled:bg-primary-dark/50 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              {isLoading ? (
                <div className="size-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>ENTRAR NO SHOW <span className="material-symbols-outlined">login</span></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-border-dark/50 text-center">
            <p className="text-text-muted text-xs mb-4">Ainda não faz parte do elenco?</p>
            <button 
              onClick={onRegisterClick}
              className="text-white hover:text-primary font-bold text-sm uppercase tracking-widest flex items-center gap-2 mx-auto transition-colors"
            >
              Criar Perfil de Artista <span className="material-symbols-outlined text-sm">stars</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
