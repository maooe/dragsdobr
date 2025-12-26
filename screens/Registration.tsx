
import React, { useState, useRef } from 'react';
import { Artist } from '../types';
import { GoogleGenAI } from '@google/genai';

interface RegistrationProps {
  onBack: () => void;
  onRegister: (artist: Partial<Artist>) => void;
  lang: string;
}

const Registration: React.FC<RegistrationProps> = ({ onBack, onRegister, lang }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [galleryLinks, setGalleryLinks] = useState<string[]>([]);
  const [newGalleryLink, setNewGalleryLink] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    instagram: '',
    location: 'São Paulo, SP',
    bio: '',
    category: 'Performance',
    lookDescription: ''
  });

  const handleGenerateAIPhoto = async () => {
    if (!formData.lookDescription) {
      alert("Descreva seu look primeiro!");
      return;
    }
    setIsAIGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = `Hyper-realistic glamorous drag queen portrait of ${formData.name || 'a performer'}, look description: ${formData.lookDescription}, studio lighting, high fashion photography, 8k.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setPreviewImage(`data:image/png;base64,${part.inlineData.data}`);
        }
      }
    } catch (error) {
      console.error("Erro IA:", error);
      alert("Falha ao gerar foto.");
    } finally {
      setIsAIGenerating(false);
    }
  };

  const handleAddGalleryLink = () => {
    if (newGalleryLink.trim()) {
      setGalleryLinks([...galleryLinks, newGalleryLink.trim()]);
      setNewGalleryLink('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return alert("Preencha seu nome drag.");
    if (!previewImage) return alert("Por favor, insira uma foto ou gere uma via IA.");

    const newArtist: Partial<Artist> = {
      name: formData.name.trim(),
      realName: formData.name.trim(),
      category: formData.category,
      location: formData.location,
      status: 'Ativa',
      image: previewImage,
      gallery: galleryLinks,
      instagram: formData.instagram.startsWith('@') ? formData.instagram : `@${formData.instagram}`,
      bio: formData.bio,
      views: '0',
      awards: 0,
      shows: '0',
      followers: '0',
      aiPrompt: formData.lookDescription
    };

    onRegister(newArtist);
  };

  return (
    <div className="min-h-screen bg-background-dark py-12 px-4 glamour-gradient">
      <div className="max-w-[800px] mx-auto">
        <button onClick={onBack} className="mb-8 text-text-muted hover:text-primary flex items-center gap-2 font-bold uppercase text-xs tracking-widest transition-colors">
          <span className="material-symbols-outlined">arrow_back</span> Voltar
        </button>

        <div className="bg-surface-dark/40 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-2xl">
          <h1 className="text-4xl font-black text-white mb-2 uppercase text-center tracking-tighter">CADASTRO DE ESTRELA</h1>
          <p className="text-center text-text-muted text-xs label-tech mb-10 opacity-50 tracking-[0.3em]">INSIRA-SE NO MAPEAMENTO NACIONAL</p>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative group size-56 rounded-3xl border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-background-dark cursor-pointer hover:border-primary transition-all shadow-inner shrink-0"
              >
                {previewImage ? (
                  <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                ) : isAIGenerating ? (
                  <div className="animate-spin size-8 border-4 border-primary/20 border-t-primary rounded-full"></div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-4xl text-primary animate-pulse">add_a_photo</span>
                    <span className="label-tech text-[8px] text-white/40">Foto Principal</span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 space-y-4 w-full">
                <label className="text-xs font-black uppercase text-text-muted tracking-widest">Ou Descreva seu Look para a IA</label>
                <textarea 
                  value={formData.lookDescription}
                  onChange={e => setFormData({...formData, lookDescription: e.target.value})}
                  className="w-full bg-background-dark/50 border border-white/10 rounded-2xl p-4 text-sm focus:ring-primary focus:border-primary text-white outline-none"
                  placeholder="Ex: Maquiagem neon, peruca rosa alta, estética clubber..."
                  rows={3}
                />
                <button 
                  type="button"
                  onClick={handleGenerateAIPhoto}
                  disabled={isAIGenerating}
                  className="w-full bg-secondary text-black py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  {isAIGenerating ? "ILUSTRANDO..." : "GERAR LOOK PRINCIPAL COM IA"}
                </button>
              </div>
            </div>

            <div className="space-y-4">
               <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">Galeria de Looks (Opcional)</label>
               <div className="flex gap-2">
                 <input 
                   value={newGalleryLink}
                   onChange={e => setNewGalleryLink(e.target.value)}
                   className="flex-1 bg-background-dark/50 border border-white/10 rounded-2xl h-12 px-6 text-white text-xs outline-none focus:border-white/30"
                   placeholder="Link da imagem (jpg/png)..."
                 />
                 <button type="button" onClick={handleAddGalleryLink} className="bg-white/10 text-white px-6 rounded-2xl font-black text-[10px] hover:bg-white/20 transition-all">ADICIONAR</button>
               </div>
               <div className="flex flex-wrap gap-3">
                 {galleryLinks.map((link, i) => (
                   <div key={i} className="size-16 rounded-xl overflow-hidden border border-white/10 relative group">
                      <img src={link} className="w-full h-full object-cover" />
                      <button onClick={() => setGalleryLinks(galleryLinks.filter((_, idx) => idx !== i))} className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-black uppercase">Remover</button>
                   </div>
                 ))}
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[8px] font-black text-text-muted uppercase ml-2">Nome Drag</label>
                <input 
                  required
                  className="w-full bg-background-dark border border-white/10 rounded-2xl h-14 px-6 text-white outline-none focus:border-primary" 
                  placeholder="Ex: Paola Bracho"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[8px] font-black text-text-muted uppercase ml-2">Instagram</label>
                <input 
                  className="w-full bg-background-dark border border-white/10 rounded-2xl h-14 px-6 text-white outline-none focus:border-primary" 
                  placeholder="@paola"
                  value={formData.instagram}
                  onChange={e => setFormData({...formData, instagram: e.target.value})}
                />
              </div>
            </div>

            <button type="submit" className="w-full h-16 bg-primary text-white rounded-full font-black uppercase tracking-widest shadow-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-3 mt-10 active:scale-95">
              CONFIRMAR REGISTRO <span className="material-symbols-outlined">stars</span>
            </button>
          </form>
        </div>
      </div>
      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
         const f = e.target.files?.[0];
         if (f) {
           const reader = new FileReader();
           reader.onloadend = () => setPreviewImage(reader.result as string);
           reader.readAsDataURL(f);
         }
      }} />
    </div>
  );
};

export default Registration;
