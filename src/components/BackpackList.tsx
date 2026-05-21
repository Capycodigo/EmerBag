import React, { useState } from 'react';
import { Backpack } from '../types';
import { Plus, Package, AlertTriangle, Trash2, Edit3, Check, X } from 'lucide-react';
import { getExpiryStatus } from '../utils/expiry';
import { BACKPACK_EMOJIS, BACKPACK_COLORS } from '../utils/categories';
import { useTranslation } from '../i18n';

interface BackpackListProps {
  backpacks: Backpack[];
  onSelect: (id: string) => void;
  onAdd: (name: string, icon: string, color: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: { name?: string }) => void;
}

export const BackpackList: React.FC<BackpackListProps> = ({ backpacks, onSelect, onAdd, onDelete, onUpdate }) => {
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('🎒');
  const [newColor, setNewColor] = useState(BACKPACK_COLORS[0].value);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleAdd = () => { if (!newName.trim()) return; onAdd(newName.trim(), newIcon, newColor); setNewName(''); setNewIcon('🎒'); setNewColor(BACKPACK_COLORS[0].value); setShowForm(false); };

  const stats = (bp: Backpack) => ({
    total: bp.products.length,
    expired: bp.products.filter(p => getExpiryStatus(p.expiryDate) === 'expired').length,
    expiringSoon: bp.products.filter(p => getExpiryStatus(p.expiryDate) === 'expiring-soon').length,
  });

  const productCountLabel = (count: number) =>
    count === 0 ? t('backpack.products_zero') : count === 1 ? t('backpack.products_one') : t('backpack.products_other', { count });

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {backpacks.length === 0 && !showForm && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎒</div>
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">{t('welcome.title')}</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed max-w-xs mx-auto">{t('welcome.desc')}</p>
          <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl active:scale-95 transition-all">
            <Plus size={20} />{t('welcome.cta')}
          </button>
        </div>
      )}

      {backpacks.length > 0 && (
        <div className="space-y-3 mb-6">
          {backpacks.map(bp => {
            const s = stats(bp);
            if (editingId === bp.id) {
              return (
                <div key={bp.id} className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{bp.icon}</span>
                    <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 dark:text-white" autoFocus onKeyDown={e => { if (e.key === 'Enter' && editName.trim()) { onUpdate(bp.id, { name: editName.trim() }); setEditingId(null); } if (e.key === 'Escape') setEditingId(null); }} />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button onClick={() => setEditingId(null)} className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><X size={16} /></button>
                    <button onClick={() => { if (editName.trim()) onUpdate(bp.id, { name: editName.trim() }); setEditingId(null); }} className="p-2 rounded-xl text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30"><Check size={16} /></button>
                  </div>
                </div>
              );
            }
            return (
              <div key={bp.id} className="relative">
                <button onClick={() => onSelect(bp.id)} className="w-full bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md active:scale-[0.98] transition-all text-left">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${bp.color} flex items-center justify-center text-2xl shadow-sm flex-shrink-0`}>{bp.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base truncate">{bp.name}</h3>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><Package size={12} />{productCountLabel(s.total)}</span>
                        {s.expired > 0 && <span className="text-xs text-red-500 flex items-center gap-1 font-medium"><AlertTriangle size={12} />{s.expired === 1 ? t('backpack.expired_one', { count: s.expired }) : t('backpack.expired_other', { count: s.expired })}</span>}
                        {s.expiringSoon > 0 && <span className="text-xs text-amber-500 font-medium">⚠️ {t('backpack.expiringSoon', { count: s.expiringSoon })}</span>}
                      </div>
                    </div>
                    {(s.expired > 0 || s.expiringSoon > 0) && <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse flex-shrink-0" />}
                  </div>
                </button>
                <div className="absolute top-2 right-2 flex gap-1">
                  <button onClick={e => { e.stopPropagation(); setEditingId(bp.id); setEditName(bp.name); }} className="p-2 rounded-xl text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors" aria-label="Edit"><Edit3 size={14} /></button>
                  <button onClick={e => { e.stopPropagation(); setConfirmDeleteId(bp.id); }} className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors" aria-label="Delete"><Trash2 size={14} /></button>
                </div>
                {confirmDeleteId === bp.id && (
                  <div className="absolute inset-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
                    <div className="text-center px-4">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-3">{t('backpack.deleteConfirm', { name: bp.name })}</p>
                      <div className="flex gap-2 justify-center">
                        <button onClick={() => setConfirmDeleteId(null)} className="px-4 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">{t('common.cancel')}</button>
                        <button onClick={() => { onDelete(bp.id); setConfirmDeleteId(null); }} className="px-4 py-2 text-sm rounded-xl bg-red-500 text-white font-medium">{t('common.delete')}</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg border border-slate-200 dark:border-slate-700 mb-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-4 text-base">{t('backpack.new')}</h3>
          <div className="mb-4">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('common.name')}</label>
            <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder={t('backpack.namePlaceholder')} className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 dark:text-white dark:placeholder-slate-400" autoFocus onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }} />
          </div>
          <div className="mb-4">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('backpack.icon')}</label>
            <div className="flex flex-wrap gap-2">
              {BACKPACK_EMOJIS.map(emoji => (
                <button key={emoji} onClick={() => setNewIcon(emoji)} className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${newIcon === emoji ? 'bg-blue-100 dark:bg-blue-900/40 ring-2 ring-blue-500 scale-110' : 'bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600'}`}>{emoji}</button>
              ))}
            </div>
          </div>
          <div className="mb-5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 block">{t('backpack.color')}</label>
            <div className="flex flex-wrap gap-2">
              {BACKPACK_COLORS.map(c => (
                <button key={c.value} onClick={() => setNewColor(c.value)} className={`w-10 h-10 rounded-xl ${c.bg} transition-all ${newColor === c.value ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-800 scale-110' : 'hover:scale-105'}`} title={c.name} />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm">{t('common.cancel')}</button>
            <button onClick={handleAdd} disabled={!newName.trim()} className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] text-white font-semibold text-sm disabled:opacity-40">{t('common.create')}</button>
          </div>
        </div>
      )}

      {backpacks.length > 0 && !showForm && (
        <button onClick={() => setShowForm(true)} className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-2xl text-slate-400 dark:text-slate-500 hover:text-blue-500 hover:border-blue-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm font-semibold">
          <Plus size={20} />{t('backpack.add')}
        </button>
      )}
    </div>
  );
};
