import React, { useEffect, useRef, useState } from 'react';
import { X, Camera, AlertCircle, Keyboard } from 'lucide-react';
import { useTranslation } from '../i18n';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose: () => void;
}

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, onClose }) => {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const onScanRef = useRef(onScan);
  onScanRef.current = onScan;
  const scannerRef = useRef<any>(null);
  const mountedRef = useRef(true);
  const hasScannedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    hasScannedRef.current = false;
    let scanner: any = null;

    const start = async () => {
      await new Promise(r => setTimeout(r, 100));
      if (!mountedRef.current) return;
      try {
        const { Html5Qrcode } = await import('html5-qrcode');
        if (!mountedRef.current) return;
        if (!document.getElementById('barcode-reader-container')) { if (mountedRef.current) { setError(t('scanner.genericError')); setManualMode(true); } return; }
        scanner = new Html5Qrcode('barcode-reader-container', false);
        scannerRef.current = scanner;
        await scanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 260, height: 140 }, aspectRatio: 1.333, disableFlip: false },
          (text: string) => { if (hasScannedRef.current) return; hasScannedRef.current = true; try { scanner?.stop().catch(() => {}); } catch {} onScanRef.current(text); }, () => {});
        if (mountedRef.current) setScanning(true);
      } catch (err: unknown) {
        if (!mountedRef.current) return;
        const msg = String(err);
        if (msg.includes('NotAllowedError') || msg.includes('Permission')) setError(t('scanner.permissionError'));
        else if (msg.includes('NotFoundError') || msg.includes('Requested device not found')) { setError(t('scanner.notFoundError')); setManualMode(true); }
        else if (msg.includes('NotReadableError') || msg.includes('Could not start video source')) setError(t('scanner.busyError'));
        else { setError(t('scanner.genericError')); setManualMode(true); }
      }
    };
    start();
    return () => { mountedRef.current = false; const s = scannerRef.current; if (s) { try { const st = s.getState?.(); if (st === 2 || st === 3) s.stop().catch(() => {}); } catch { try { s.stop().catch(() => {}); } catch {} } scannerRef.current = null; } };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      <div className="bg-black/90 pt-safe flex-shrink-0">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="text-white font-bold text-base">{t('scanner.title')}</h2>
          <button onClick={onClose} className="p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 active:scale-90 transition-all" aria-label={t('common.close')}><X size={20} /></button>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {!error && <div id="barcode-reader-container" className="w-full max-w-md" style={{ minHeight: '300px' }} />}
        {scanning && !error && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-[280px] h-[160px] relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-3 border-l-3 border-white rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-3 border-r-3 border-white rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-3 border-l-3 border-white rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-3 border-r-3 border-white rounded-br-lg" />
              <div className="absolute left-2 right-2 h-0.5 bg-red-500/80 animate-pulse top-1/2" />
            </div>
          </div>
        )}
        {error && !manualMode && <div className="flex items-center justify-center p-6"><div className="text-center"><AlertCircle size={40} className="text-amber-400 mx-auto mb-3" /><p className="text-white/90 text-sm whitespace-pre-line leading-relaxed">{error}</p></div></div>}
      </div>
      <div className="bg-black/90 pb-safe flex-shrink-0">
        <div className="px-6 py-5 max-w-md mx-auto">
          {scanning && !error && !manualMode && (
            <div className="text-center mb-4">
              <div className="flex items-center justify-center gap-2 text-white/90 mb-1"><Camera size={16} /><span className="text-sm font-medium">{t('scanner.point')}</span></div>
              <p className="text-white/50 text-xs">{t('scanner.auto')}</p>
            </div>
          )}
          {manualMode ? (
            <div className="space-y-3">
              {error && <div className="flex items-center gap-2 justify-center mb-2"><AlertCircle size={16} className="text-amber-400 flex-shrink-0" /><p className="text-white/70 text-xs whitespace-pre-line">{error}</p></div>}
              <p className="text-white/70 text-xs text-center font-medium">{t('scanner.manualLabel')}</p>
              <div className="flex gap-2">
                <input type="text" inputMode="numeric" value={manualCode} onChange={e => setManualCode(e.target.value)} placeholder={t('scanner.placeholder')} className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400" autoFocus onKeyDown={e => { if (e.key === 'Enter' && manualCode.trim()) onScan(manualCode.trim()); }} />
                <button onClick={() => { if (manualCode.trim()) onScan(manualCode.trim()); }} disabled={!manualCode.trim()} className="px-5 py-3 bg-blue-600 text-white rounded-xl font-medium text-sm disabled:opacity-40 active:scale-95 transition-all">OK</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setManualMode(true)} className="w-full py-3 flex items-center justify-center gap-2 text-white/60 hover:text-white/90 text-sm transition-colors"><Keyboard size={16} />{t('scanner.manual')}</button>
          )}
        </div>
      </div>
    </div>
  );
};
