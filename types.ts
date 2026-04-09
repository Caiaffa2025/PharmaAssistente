
export enum AppMode {
  STANDARD = 'PADRÃO',
  SALES = 'VENDAS +',
  TRAINING = 'TREINAMENTO'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number; // units in stock
  description: string;
}

export interface ClerkProfile {
  name: string;
  experience: 'iniciante' | 'intermediário' | 'experiente';
  location: string;
  pharmacyType: 'popular' | 'premium' | 'de bairro';
}

export interface ClientProfile {
  symptoms: string;
  ageProfile: string;
  notes?: string;
}

export interface SuggestionItem {
  name: string;
  catalogMatch?: Product;
  reason?: string;
}

export interface SuggestionResult {
  situation: string;
  mainSuggestion: SuggestionItem[];
  additionalSales: SuggestionItem[];
  pitch: string;
  warnings: string;
  explanation?: string;
  errorsToAvoid?: string[];
}
