
export interface Artist {
  id: string;
  name: string;
  realName: string;
  category: string;
  categoryTag?: string; // Tag para a nova página de categorias (ex: #PopStars)
  location: string;
  state?: string; // Metadado de estado
  status: 'Ativa' | 'Pendente' | 'Suspensa' | 'InMemorian';
  image: string;
  gallery?: string[];
  aiPrompt: string;
  views: string;
  awards: number;
  shows: string;
  followers: string;
  followersRange?: '#Micro' | '#Medium' | '#Macro' | '#Mega'; // Metadado comercial
  instagram: string;
  whatsapp?: string;
  bio: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export type ViewType = 'home' | 'artists' | 'admin' | 'profile' | 'registration' | 'booking' | 'login' | 'simulator' | 'houses' | 'categories' | 'channels' | 'news' | 'gayfm';

export interface BookingRequest {
  id: string;
  artistName: string;
  clientName: string;
  date: string;
  status: 'Pendente' | 'Confirmado' | 'Cancelado';
  value: string;
}
