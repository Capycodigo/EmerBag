import React from 'react';
import { WifiOff } from 'lucide-react';
import { useTranslation } from '../i18n';

export const OfflineBanner: React.FC<{ show: boolean }> = ({ show }) => {
  const { t } = useTranslation();
  if (!show) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[150] animate-in">
      <div className="bg-amber-500 dark:bg-amber-600 text-white px-4 py-2.5 flex items-center justify-center gap-2 shadow-lg">
        <WifiOff size={16} className="flex-shrink-0" />
        <span className="text-sm font-medium">{t('offline.message')}</span>
      </div>
    </div>
  );
};
