export interface Product {
  id: string;
  name: string;
  quantity: number;
  expiryDate: string | null; // ISO date string or null if no expiry
  barcode: string | null;
  imageUrl: string | null;
  category: ProductCategory;
  notes: string;
  addedAt: string; // ISO date string
}

export type ProductCategory =
  | 'water'
  | 'food'
  | 'medicine'
  | 'hygiene'
  | 'tools'
  | 'documents'
  | 'clothing'
  | 'electronics'
  | 'other';

export interface Backpack {
  id: string;
  name: string;
  icon: string; // emoji
  color: string; // tailwind color class
  products: Product[];
  createdAt: string;
  updatedAt: string;
}

export interface AppData {
  version: number;
  backpacks: Backpack[];
  exportedAt: string;
}

export type ExpiryStatus = 'expired' | 'expiring-soon' | 'ok' | 'no-expiry';

export type ViewMode = 'list' | 'backpack' | 'add-product' | 'edit-product' | 'scan';
