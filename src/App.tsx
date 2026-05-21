import React, { useState, useRef, useCallback } from 'react';
import { useApp } from './hooks/useApp';
import { useTheme } from './hooks/useTheme';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useTranslation } from './i18n';
import { Header } from './components/Header';
import { BackpackList } from './components/BackpackList';
import { BackpackView } from './components/BackpackView';
import { ProductForm } from './components/ProductForm';
import { BarcodeScanner } from './components/BarcodeScanner';
import { Toast, ToastType } from './components/Toast';
import { OfflineBanner } from './components/OfflineBanner';
import { exportData, importData } from './utils/storage';
import { Product } from './types';

function App() {
  const { backpacks, selectedBackpack, editingProduct, viewMode, addBackpack, updateBackpack, deleteBackpack, addProduct, updateProduct, deleteProduct, setView, setBackpacks } = useApp();
  const { themeMode, setThemeMode } = useTheme();
  const isOnline = useOnlineStatus();
  const { t } = useTranslation();

  const [showScanner, setShowScanner] = useState(false);
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((message: string, type: ToastType = 'info') => { setToast({ message, type }); }, []);

  const handleExport = () => {
    if (backpacks.length === 0) { showToast(t('toast.noData'), 'info'); return; }
    exportData(backpacks);
    showToast(t('toast.exported'), 'success');
  };

  const handleImport = () => { fileInputRef.current?.click(); };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importData(file, t);
      const existingIds = new Set(backpacks.map(b => b.id));
      const newBps = imported.filter(b => !existingIds.has(b.id));
      const updated = backpacks.map(b => {
        const imp = imported.find(ib => ib.id === b.id);
        if (imp) { const ids = new Set(b.products.map(p => p.id)); return { ...b, products: [...b.products, ...imp.products.filter(p => !ids.has(p.id))] }; }
        return b;
      });
      setBackpacks([...updated, ...newBps]);
      showToast(t('toast.imported', { count: newBps.length }), 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : t('error.readFile'), 'error');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleScan = useCallback((barcode: string) => {
    setShowScanner(false);
    setScannedBarcode(barcode);
    showToast(t('toast.scanned', { code: barcode }), 'success');
    if (viewMode !== 'add-product' && viewMode !== 'edit-product' && selectedBackpack) setView('add-product', selectedBackpack.id);
  }, [viewMode, selectedBackpack, setView, showToast, t]);

  const handleAddProduct = (product: Omit<Product, 'id' | 'addedAt'>) => {
    if (selectedBackpack) { addProduct(selectedBackpack.id, product); setScannedBarcode(null); showToast(t('toast.productAdded'), 'success'); }
  };
  const handleUpdateProduct = (product: Omit<Product, 'id' | 'addedAt'>) => {
    if (selectedBackpack && editingProduct) { updateProduct(selectedBackpack.id, editingProduct.id, product); setScannedBarcode(null); showToast(t('toast.productUpdated'), 'success'); }
  };

  const headerConfig = (() => {
    switch (viewMode) {
      case 'list': return { title: 'EmerBag', showBack: false, showMenu: true };
      case 'backpack': return { title: selectedBackpack?.name || '', showBack: true, showMenu: false };
      case 'add-product': return { title: t('nav.addProduct'), showBack: true, showMenu: false };
      case 'edit-product': return { title: t('nav.editProduct'), showBack: true, showMenu: false };
      default: return { title: 'EmerBag', showBack: false, showMenu: true };
    }
  })();

  const handleBack = () => {
    if (viewMode === 'backpack') setView('list');
    else if (viewMode === 'add-product' || viewMode === 'edit-product') { setView('backpack'); setScannedBarcode(null); }
    else setView('list');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Header title={headerConfig.title} showBack={headerConfig.showBack} onBack={handleBack} showMenu={headerConfig.showMenu} onImport={handleImport} onExport={handleExport} themeMode={themeMode} onThemeChange={setThemeMode} />
      <input ref={fileInputRef} type="file" accept=".emerbag,.json" onChange={handleFileImport} className="hidden" />

      {viewMode === 'list' && <BackpackList backpacks={backpacks} onSelect={id => setView('backpack', id)}
        onAdd={(name, icon, color) => { addBackpack(name, icon, color); showToast(t('toast.backpackCreated'), 'success'); }}
        onDelete={id => { deleteBackpack(id); showToast(t('toast.backpackDeleted'), 'info'); }}
        onUpdate={(id, updates) => { updateBackpack(id, updates); showToast(t('toast.backpackUpdated'), 'success'); }} />}

      {viewMode === 'backpack' && selectedBackpack && <BackpackView backpack={selectedBackpack}
        onAddProduct={() => setView('add-product')}
        onEditProduct={pid => setView('edit-product', selectedBackpack.id, pid)}
        onDeleteProduct={pid => { deleteProduct(selectedBackpack.id, pid); showToast(t('toast.productDeleted'), 'info'); }}
        onScan={() => setShowScanner(true)} />}

      {viewMode === 'add-product' && selectedBackpack && <ProductForm onSubmit={handleAddProduct} onCancel={() => { setView('backpack'); setScannedBarcode(null); }} onScan={() => setShowScanner(true)} scannedBarcode={scannedBarcode} />}

      {viewMode === 'edit-product' && selectedBackpack && editingProduct && <ProductForm initialProduct={editingProduct} onSubmit={handleUpdateProduct} onCancel={() => { setView('backpack'); setScannedBarcode(null); }} onScan={() => setShowScanner(true)} scannedBarcode={scannedBarcode} />}

      {showScanner && <BarcodeScanner onScan={handleScan} onClose={() => setShowScanner(false)} />}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <OfflineBanner show={!isOnline} />
    </div>
  );
}

export default App;
