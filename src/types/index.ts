export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  modelCode: string;
  dimensions: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  realPhotoUrl?: string;
  catalogPageUrl?: string;
  applications: string[];
  finishes: string[];
  features: string[];
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  materialType: string;
  highlights: string[];
  verifiedSeries?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Living Room' | 'TV Wall' | 'Bedroom' | 'Office' | 'Exterior & Facade' | 'Ceiling & Louvers' | 'Showroom Samples';
  description: string;
  image: string;
  materialsUsed: string[];
  modelCode?: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  subtitle: string;
  textureImage: string;
  keyFeatures: string[];
  idealFor: string;
  durability: string;
  waterproof: boolean;
  catalogRef?: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  businessType: string;
  owner: {
    name: string;
    designation: string;
  };
  phone: string;
  email?: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  gstin: string;
  whatsappNumber: string;
  mapEmbedUrl: string;
}
