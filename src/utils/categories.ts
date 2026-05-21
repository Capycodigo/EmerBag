import { ProductCategory } from '../types';

interface CategoryInfo {
  label: string;
  emoji: string;
  color: string;
}

export const CATEGORIES: Record<ProductCategory, CategoryInfo> = {
  water: { label: 'Agua', emoji: '💧', color: 'bg-blue-100 text-blue-700' },
  food: { label: 'Alimentación', emoji: '🥫', color: 'bg-orange-100 text-orange-700' },
  medicine: { label: 'Medicinas', emoji: '💊', color: 'bg-red-100 text-red-700' },
  hygiene: { label: 'Higiene', emoji: '🧼', color: 'bg-purple-100 text-purple-700' },
  tools: { label: 'Herramientas', emoji: '🔧', color: 'bg-gray-100 text-gray-700' },
  documents: { label: 'Documentos', emoji: '📄', color: 'bg-yellow-100 text-yellow-700' },
  clothing: { label: 'Ropa', emoji: '👕', color: 'bg-indigo-100 text-indigo-700' },
  electronics: { label: 'Electrónica', emoji: '🔋', color: 'bg-teal-100 text-teal-700' },
  other: { label: 'Otros', emoji: '📦', color: 'bg-slate-100 text-slate-700' },
};

export const BACKPACK_EMOJIS = ['🎒', '🧳', '💼', '👝', '🏔️', '⛺', '🚗', '🏠', '🏢', '✈️', '🚑', '🔴', '🟢', '🔵'];

export const BACKPACK_COLORS = [
  { name: 'Azul', value: 'from-blue-500 to-blue-700', bg: 'bg-blue-500' },
  { name: 'Verde', value: 'from-emerald-500 to-emerald-700', bg: 'bg-emerald-500' },
  { name: 'Rojo', value: 'from-red-500 to-red-700', bg: 'bg-red-500' },
  { name: 'Naranja', value: 'from-orange-500 to-orange-700', bg: 'bg-orange-500' },
  { name: 'Morado', value: 'from-purple-500 to-purple-700', bg: 'bg-purple-500' },
  { name: 'Rosa', value: 'from-pink-500 to-pink-700', bg: 'bg-pink-500' },
  { name: 'Gris', value: 'from-slate-500 to-slate-700', bg: 'bg-slate-500' },
  { name: 'Turquesa', value: 'from-teal-500 to-teal-700', bg: 'bg-teal-500' },
];
