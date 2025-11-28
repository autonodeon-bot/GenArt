export enum AppTab {
  GENERATE = 'GENERATE',
  HISTORY = 'HISTORY',
  SHOP = 'SHOP'
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  imageUrl: string;
  timestamp: number;
}

export interface ShopItem {
  id: string;
  tokenAmount: number;
  priceLabel: string; // e.g., "50 Stars"
  priceValue: number;
}

export interface UserState {
  tokens: number;
  history: GeneratedImage[];
}