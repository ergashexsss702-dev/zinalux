export interface Product {
  id: string;
  title: string;
  category: 'oshxona' | 'zinapoya' | 'eshik';
  description: string;
  images: string[];
  features: string[];
  featured?: boolean;
}

export interface Order {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  productType: string;
  notes?: string;
  status: 'yangi' | 'bajarilmoqda' | 'bajarildi';
  createdAt: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  agreedToTerms: boolean;
  createdAt: string;
}

export interface InstagramReel {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  instagramUrl: string;
  category: string;
}
