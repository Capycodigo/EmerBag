import React, { useState } from 'react';
import { Backpack, ProductCategory } from '../types';
import { Plus, Trash2, Edit3, Search, ScanBarcode } from 'lucide-react';
import { getExpiryStatus, getExpiryLabel, formatDate, getExpiryColor, getExpiryDotColor } from '../utils/expiry';
import { CATEGORIES } from '../utils/categories';
import { useTranslation } from '../i18n';

interface BackpackViewProps {
  backpack: Backpack;
  onAddProduct: () => void;
  onEditProduct: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onScan: () => void;
}

type SortMode = 'name' | 'expiry' | 'category' | 'added';
type FilterMode = 'all' | 'expired' | 'expiring-soon' | 'ok';

export const BackpackView: React.FC<BackpackViewProps> = ({ backpack, onAddProduct, onEditProduct, onDeleteProduct, onScan }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('expiry');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);

  const filteredProducts = backpack.products
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
    .filter(p => filterMode === 'all' || getExpiryStatus(p.expiryDate) === filterMode)
    .sort((a, b) => {
      switch (sortMode) {
        case 'name': return a.name.localeCompare(b.name);
        case 'expiry': if (!a.expiryDate && !b.expiryDate) return 0; if (!a.expiryDate) return 1; if (!b.expiryDate) return -1; return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
        case 'category': return a.category.localeCompare(b.category);
        case 'added': return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
        default: return 0;
      }
    });

  const s = {
    total: backpack.products.length,
    expired: backpack.products.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length,
    expiringSoon: backpack.products.filter(p => getExpiryStatus(p.expiryDate) === 'expiring-soon').length,
    ok: backpack.products.filter(p => getExpiryStatus(p.expiryDate) === 'ok').length,
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className={`bg-gradient-to-br ${backpack.color} px-4 py-5 text-white`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{backpack.icon}</span>
          <div>
            <h2 className="font-bold text-lg">{backpack.name}</h2>
            <p className="text-white/70 text-xs">{s.total === 1 ? t('backpack.products_one') : t('backpack.products_other', { count: s.total })}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(['expired', 'expiring-soon', 'ok'] as FilterMode[]).map(fm => (
            <button key={fm} onClick={() => setFilterMode(filterMode === fm ? 'all' : fm)}
              className={`rounded-xl p-2.5 text-center transition-all ${filterMode === fm ? 'bg-white/30 ring-2 ring-white' : 'bg-white/10 hover:bg-white/20'}`}>
              <div className="text-xl font-bold">{fm === 'expired' ? s.expired : fm === 'expiring-soon' ? s.expiringSoon : s.ok}</div>
              <div className="text-[10px] uppercase tracking-wider font-medium opacity-80">{fm === 'expired' ? t('stats.expired') : fm === 'expiring-soon' ? t('stats.expiring') : t('stats.valid')}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="sticky top-[52px] z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-100 dark:border-slate-700 px-4 py-2.5">
        <div className="flex items-center gap-2">
          {showSearch ? (
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder={t('search.placeholder')} className="w-full pl-9 pr-8 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 dark:text-white" autoFocus />
              <button onClick={() => { setShowSearch(false); setSearch(''); }} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-medium p-1">✕</button>
            </div>
          ) : (
            <>
              <button onClick={() => setShowSearch(true)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400" aria-label="Search"><Search size={18} /></button>
              <div className="flex-1">
                <select value={sortMode} onChange={e => setSortMode(e.target.value as SortMode)} className="w-full px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800">
                  <option value="expiry">{t('sort.expiry')}</option>
                  <option value="name">{t('sort.name')}</option>
                  <option value="category">{t('sort.category')}</option>
                  <option value="added">{t('sort.added')}</option>
                </select>
              </div>
            </>
          )}
          {filterMode !== 'all' && <button onClick={() => setFilterMode('all')} className="px-2 py-1 text-[10px] font-semibold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg whitespace-nowrap">{t('filter.clear')}</button>}
        </div>
      </div>

      <div className="px-4 py-4 space-y-2">
        {filteredProducts.length === 0 && backpack.products.length > 0 && (
          <div className="text-center py-12 text-slate-400"><Search size={40} className="mx-auto mb-3 opacity-30" /><p className="text-sm">{t('search.noResults')}</p></div>
        )}
        {backpack.products.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">📦</div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-1">{t('empty.title')}</p>
            <p className="text-slate-400 dark:text-slate-500 text-xs">{t('empty.subtitle')}</p>
          </div>
        )}
        {filteredProducts.map(product => {
          const status = getExpiryStatus(product.expiryDate);
          const cat = CATEGORIES[product.category as ProductCategory] || CATEGORIES.other;
          const isConfirming = confirmDeleteId === product.id;
          return (
            <div key={product.id} className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow">
              <button onClick={() => onEditProduct(product.id)} className="w-full p-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-700 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {product.imageUrl ? <img src={product.imageUrl} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).parentElement!.textContent = cat.emoji; }} /> : <span className="text-2xl">{cat.emoji}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-sm truncate">{product.name}</h4>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${cat.color}`}>{cat.emoji} {t(`cat.${product.category}`)}</span>
                      {product.quantity > 1 && <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-600 text-slate-600 dark:text-slate-300">×{product.quantity}</span>}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${getExpiryDotColor(status)} flex-shrink-0`} />
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-lg ${getExpiryColor(status)}`}>{getExpiryLabel(product.expiryDate, t)}</span>
                    </div>
                    {product.expiryDate && <p className="text-[10px] text-slate-400 mt-1">{formatDate(product.expiryDate)}</p>}
                    {product.notes && <p className="text-xs text-slate-400 mt-1 truncate">{product.notes}</p>}
                  </div>
                </div>
              </button>
              <div className="absolute top-2 right-2 flex gap-1">
                <button onClick={() => onEditProduct(product.id)} className="p-1.5 rounded-lg text-slate-300 dark:text-slate-500 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"><Edit3 size={13} /></button>
                <button onClick={() => setConfirmDeleteId(product.id)} className="p-1.5 rounded-lg text-slate-300 dark:text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"><Trash2 size={13} /></button>
              </div>
              {isConfirming && (
                <div className="absolute inset-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl">
                  <div className="text-center px-4">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-3">{t('product.deleteConfirm')}</p>
                    <div className="flex gap-2 justify-center">
                      <button onClick={() => setConfirmDeleteId(null)} className="px-4 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">{t('common.cancel')}</button>
                      <button onClick={() => { onDeleteProduct(product.id); setConfirmDeleteId(null); }} className="px-4 py-2 text-sm rounded-xl bg-red-500 text-white font-medium">{t('common.delete')}</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-6 right-4 flex flex-col gap-3 z-30">
        <button onClick={onScan} className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-700 shadow-lg border border-slate-200 dark:border-slate-600 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-600 active:scale-90 transition-all" aria-label="Scan"><ScanBarcode size={24} /></button>
        <button onClick={onAddProduct} className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8e] shadow-lg shadow-blue-500/30 flex items-center justify-center text-white active:scale-90 transition-all" aria-label="Add"><Plus size={28} /></button>
      </div>
    </div>
  );
};
