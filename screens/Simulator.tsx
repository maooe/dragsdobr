
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface SimulatorProps {
  onBack: () => void;
  lang: string;
}

const STYLES = [
  { id: 'concurso', label: 'Realeza', tag: 'ROYAL', icon: 'emoji_events', prompt: 'Estilo drag de concurso de alto nível, peruca massiva, maquiagem glamourosa, vestido de paetê.' },
  { id: 'gotica', label: 'Gótica', tag: 'VOID', icon: 'skull', prompt: 'Estilo drag gótica sombria, renda preta, maquiagem dramática em preto e branco.' },
  { id: 'caricata', label: 'Camp / Caricata', tag: 'PLAY', icon: 'theater_comedy', prompt: 'Estilo drag caricata, maquiagem exagerada, cores vibrantes, expressão teatral.' }
];

const ZodiacCardFrame: React.FC<{ 
  image?: string | null; 
  title: string; 
  isLoading?: boolean;
  isCamera?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
}> = ({ image, title, isLoading, isCamera, videoRef }) => (
  <div className="zodiac-card aspect-[3/4] w-full max-w-[420px] mx-auto group">
    <div className="linen-texture"></div>
    <div className="h-10 flex items-center px-4 justify-between relative z-20">
      <div className="label-tech opacity-60 uppercase tracking-widest text-[8px]">VARREDURA_ATIVA // {isCamera ? 'VÍDEO_AO_VIVO' : 'ESTÁTICO'}</div>
      {isCamera && <div className="size-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_red]" />}
    </div>
    <div className="relative flex-1 bg-[#050505] rounded-[2px] overflow-hidden border border-white/5">
      <div className="absolute top-0 right-0 w-16 h-12 bg-black z-20 rounded-bl-[16px] border-b border-l border-white/10 flex items-center justify-center">
         <div className="label-tech label-vertical text-[8px] text-white/80">FASE</div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-black z-20 rounded-t-[16px] border-t border-white/10 flex items-center justify-center">
         <div className="label-tech text-white text-[10px] tracking-[0.3em]">{title}</div>
      </div>
      <div className="w-full h-full">
        {isLoading ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]">
            <div className="size-12 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <p className="label-tech animate-pulse text-primary">SINTETIZANDO...</p>
          </div>
        ) : isCamera ? (
          <video 
            ref={videoRef} autoPlay playsInline 
            className="w-full h-full object-cover mirror scale-x-[-1]" 
          />
        ) : image ? (
          <img src={image} className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-105" alt={title} />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-white/5 opacity-20">
             <span className="material-symbols-outlined text-4xl">photo_library</span>
          </div>
        )}
      </div>
    </div>
    <div className="h-4"></div>
  </div>
);

const Simulator: React.FC<SimulatorProps> = ({ onBack }) => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    setShowPermissionDialog(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
        setSourceImage(null);
      }
    } catch (err) {
      alert("Acesso negado ou erro na câmera. Verifique suas permissões.");
    }
  };

  const captureFrame = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, 0, 0);
        setSourceImage(canvas.toDataURL('image/jpeg'));
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const transformToDrag = async () => {
    if (!sourceImage) return;
    setIsProcessing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const base64Data = sourceImage.split(',')[1];
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
            { text: `Apply professional high-glam drag queen makeup and hair. Style: ${selectedStyle.prompt}. Fashion photography, 8k, beauty shot.` }
          ]
        }
      });
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) setResultImage(`data:image/png;base64,${part.inlineData.data}`);
      }
    } catch (error) {
      console.error(error);
      alert("Falha na transformação. Verifique a conexão.");
    } finally { setIsProcessing(false); }
  };

  useEffect(() => { return () => stopCamera(); }, []);

  return (
    <div className="min-h-screen bg-background-dark pb-20 pt-10 px-4 md:px-12 flex flex-col items-center glamour-gradient">
      
      {/* Modal de Permissão Traduzido */}
      {showPermissionDialog && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="max-w-md w-full bg-surface-dark border border-primary/40 rounded-[3rem] p-10 text-center shadow-[0_0_80px_rgba(242,13,89,0.2)]">
            <span className="material-symbols-outlined text-primary text-6xl mb-6">photo_camera</span>
            <h2 className="text-2xl font-black text-white uppercase mb-4 tracking-tighter italic">ACESSO À CÂMERA</h2>
            <p className="text-text-muted text-sm mb-8 leading-relaxed">
              Permitir que este app solicite acesso à sua câmera? O app pode não funcionar corretamente (capturar seu rosto) sem esta permissão.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={startCamera}
                className="w-full bg-primary text-white py-5 rounded-full font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all"
              >
                AUTORIZAR ACESSO
              </button>
              <button 
                onClick={() => setShowPermissionDialog(false)}
                className="w-full bg-white/5 text-white/40 py-4 rounded-full font-black uppercase tracking-widest text-[8px] hover:bg-white/10 transition-all"
              >
                CANCELAR
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-7xl flex flex-col gap-12">
        <header className="flex flex-col md:flex-row items-end justify-between border-b border-white/5 pb-8">
          <div className="flex flex-col gap-2">
            <button onClick={onBack} className="label-tech text-primary mb-2 flex items-center gap-2 hover:opacity-70 transition-opacity">
              <span className="material-symbols-outlined text-sm">arrow_back</span> VOLTAR AO DECK
            </button>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white italic">
              PORTAL DE <span className="text-primary">SIMULAÇÃO</span>
            </h1>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
          <aside className="xl:col-span-3 flex flex-col gap-8">
             <section>
               <p className="label-tech text-primary mb-6 tracking-[0.3em]">01. ESTÉTICA DA MONTAÇÃO</p>
               <div className="flex flex-col gap-2">
                 {STYLES.map(s => (
                   <button key={s.id} onClick={() => { setSelectedStyle(s); setResultImage(null); }} className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${selectedStyle.id === s.id ? 'bg-primary border-primary text-white shadow-lg' : 'bg-surface-dark/40 border-white/5 text-text-muted hover:border-white/20'}`}>
                     <span className="label-tech text-[10px] font-black uppercase">{s.label}</span>
                     <span className="text-[8px] font-black opacity-50">{s.tag}</span>
                   </button>
                 ))}
               </div>
             </section>
             <section className="bg-surface-dark/30 p-6 rounded-[2rem] border border-white/5">
                <p className="label-tech text-[8px] mb-4 opacity-50 uppercase tracking-widest">MÉTODO_ENTRADA</p>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => isCameraActive ? captureFrame() : setShowPermissionDialog(true)}
                    className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all ${isCameraActive ? 'bg-primary text-white animate-pulse' : 'bg-white/5 hover:bg-white/10 text-white'}`}
                  >
                    <span className="material-symbols-outlined text-xl">{isCameraActive ? 'camera' : 'photo_camera'}</span>
                    <span className="label-tech text-[7px]">{isCameraActive ? 'CAPTURAR' : 'CÂMERA'}</span>
                  </button>
                  <button onClick={() => fileInputRef.current?.click()} className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl flex flex-col items-center gap-2 transition-all text-white">
                    <span className="material-symbols-outlined text-xl">upload</span>
                    <span className="label-tech text-[7px]">UPLOAD</span>
                  </button>
                </div>
                <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const r = new FileReader();
                    r.onload = () => { setSourceImage(r.result as string); setResultImage(null); stopCamera(); };
                    r.readAsDataURL(f);
                  }
                }} />
             </section>
          </aside>

          <main className="xl:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-10">
            <ZodiacCardFrame title={isCameraActive ? "VARREDURA_VIVA" : "IDENTIDADE_ORIGEM"} image={sourceImage} isCamera={isCameraActive} videoRef={videoRef} />
            <ZodiacCardFrame title={selectedStyle.label.toUpperCase()} image={resultImage} isLoading={isProcessing} />
            <div className="md:col-span-2 flex justify-center mt-6">
               <button 
                disabled={!sourceImage || isProcessing} onClick={transformToDrag} 
                className="group relative w-full max-w-md h-20 bg-white text-black rounded-full font-black uppercase tracking-[0.4em] overflow-hidden transition-all hover:bg-primary hover:text-white disabled:opacity-20 disabled:cursor-not-allowed"
               >
                 <span className="relative z-10 flex items-center justify-center gap-4 text-xs italic">
                   {isProcessing ? "SINTETIZANDO..." : "ATIVAR TRANSFORMAÇÃO"}
                   <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">bolt</span>
                 </span>
               </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
