import React, { useState, useEffect, useRef } from 'react';
import { Product, ProductCategory } from '../types';
import { CATEGORIES } from '../utils/categories';
import { ScanBarcode, Loader2 } from 'lucide-react';
import { lookupBarcode, BarcodeLookupError } from '../utils/barcode';
import { useTranslation } from '../i18n';

interface ProductFormProps {
  initialProduct?: Product | null;
  onSubmit: (product: Omit<Product, 'id' | 'addedAt'>) => void;
  onCancel: () => void;
  onScan: () => void;
  scannedBarcode?: string | null;
}

export const ProductForm: React.FC<ProductFormProps> = ({ initialProduct, onSubmit, onCancel, onScan, scannedBarcode }) => {
  const { t } = useTranslation();
  const [name, setName] = useState(initialProduct?.name || '');
  const [quantity, setQuantity] = useState(initialProduct?.quantity || 1);
  const [expiryDate, setExpiryDate] = useState(initialProduct?.expiryDate || '');
  const [barcode, setBarcode] = useState(initialProduct?.barcode || '');
  const [imageUrl, setImageUrl] = useState(initialProduct?.imageUrl || '');
  const [category, setCategory] = useState<ProductCategory>(initialProduct?.category || 'other');
  const [notes, setNotes] = useState(initialProduct?.notes || '');
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const processedRef = useRef<string | null>(null);

  useEffect(() => {
    if (scannedBarcode && scannedBarcode !== processedRef.current) {
      processedRef.current = scannedBarcode;
      setBarcode(scannedBarcode);
      doLookup(scannedBarcode);
    }
  }, [scannedBarcode]);

  const doLookup = async (code: string) => {
    if (!code.trim()) return;
    setLookingUp(true); setLookupError('');
    try {
      const result = await lookupBarcode(code.trim());
      if (result) {
        if (result.name) setName(result.name);
        if (result.imageUrl) setImageUrl(result.imageUrl);
        if (result.category) {
          const c = result.category.toLowerCase();
          if (c.includes('water') || c.includes('agua') || c.includes('beverage')) setCategory('water');
          else if (c.includes('food') || c.includes('aliment') || c.includes('snack')) setCategory('food');
          else if (c.includes('medic') || c.includes('pharm')) setCategory('medicine');
          else if (c.includes('hygien') || c.includes('soap')) setCategory('hygiene');
        }
      } else { setLookupError(t('form.notFound')); }
    } catch (error: unknown) {
      if (error instanceof BarcodeLookupError) setLookupError(t(`error.${error.code}`));
      else setLookupError(t('error.connection'));
    } finally { setLookingUp(false); }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), quantity, expiryDate: expiryDate || null, barcode: barcode || null, imageUrl: imageUrl || null, category, notes: notes.trim() });
  };

  const isEditing = !!initialProduct;

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2 block">{t('form.barcode')}</label>
          <div className="flex gap-2">
            <input type="text" inputMode="numeric" value={barcode} onChange={e => setBarcode(e.target.value)} placeholder={t('form.barcodePlaceholder')} className="flex-1 px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 dark:text-white dark:placeholder-slate-400" />
            <button type="button" onClick={onScan} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all"><ScanBarcode size={20} /></button>
          </div>
          {barcode && (
            <button type="button" onClick={() => doLookup(barcode)} disabled={lookingUp} className="mt-2 w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-slate-600 disabled:opacity-50 flex items-center justify-center gap-2">
              {lookingUp ? <><Loader2 size={14} className="animate-spin" />{t('form.searching')}</> : t('form.lookup')}
            </button>
          )}
          {lookupError && <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">{lookupError}</p>}
          {imageUrl && <div className="mt-3 flex justify-center"><img src={imageUrl} alt="" className="h-20 rounded-xl object-cover" /></div>}
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('form.productName')}</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder={t('form.namePlaceholder')} className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 dark:text-white dark:placeholder-slate-400" required />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('form.category')}</label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.entries(CATEGORIES) as [ProductCategory, { emoji: string; color: string }][]).map(([key, cat]) => (
              <button key={key} type="button" onClick={() => setCategory(key)}
                className={`px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 justify-center ${category === key ? `${cat.color} ring-2 ring-offset-1 ring-blue-400 dark:ring-offset-slate-900 shadow-sm` : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                <span>{cat.emoji}</span><span className="truncate">{t(`cat.${key}`)}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('form.quantity')}</label>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-600 active:scale-90 transition-all">−</button>
            <input type="number" value={quantity} onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} min="1" className="w-20 text-center px-3 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 dark:text-white" />
            <button type="button" onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-600 active:scale-90 transition-all">+</button>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('form.expiryDate')}</label>
          <input type="date" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 dark:text-white" />
          {expiryDate && <button type="button" onClick={() => setExpiryDate('')} className="mt-1 text-xs text-slate-400 hover:text-red-500">{t('form.removeExpiry')}</button>}
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('form.notes')}</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder={t('form.notesPlaceholder')} rows={2} className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white dark:bg-slate-800 dark:text-white dark:placeholder-slate-400" />
        </div>

        <div className="flex gap-3 pt-2 pb-6">
          <button type="button" onClick={onCancel} className="flex-1 px-4 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm">{t('common.cancel')}</button>
          <button type="submit" disabled={!name.trim()} className="flex-1 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] text-white font-semibold text-sm disabled:opacity-40">{isEditing ? t('form.saveChanges') : t('form.addProduct')}</button>
        </div>
      </form>
    </div>
  );
};
