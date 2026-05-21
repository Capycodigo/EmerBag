import { ExpiryStatus } from '../types';

export function getExpiryStatus(expiryDate: string | null): ExpiryStatus {
  if (!expiryDate) return 'no-expiry';
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
  if (diffDays < 0) return 'expired';
  if (diffDays <= 30) return 'expiring-soon';
  return 'ok';
}

type TFn = (key: string, params?: Record<string, string | number>) => string;

export function getExpiryLabel(expiryDate: string | null, t: TFn): string {
  if (!expiryDate) return t('expiry.none');
  const diffDays = Math.ceil((new Date(expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const d = Math.abs(diffDays);
    if (d === 1) return t('expiry.yesterday');
    if (d < 30) return t('expiry.daysAgo', { days: d });
    if (d < 365) return t('expiry.monthsAgo', { months: Math.floor(d / 30) });
    return t('expiry.yearsAgo', { years: Math.floor(d / 365) });
  }
  if (diffDays === 0) return t('expiry.today');
  if (diffDays === 1) return t('expiry.tomorrow');
  if (diffDays < 30) return t('expiry.inDays', { days: diffDays });
  if (diffDays < 365) return t('expiry.inMonths', { months: Math.floor(diffDays / 30) });
  return t('expiry.inYears', { years: Math.floor(diffDays / 365) });
}

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString(undefined, { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function getExpiryColor(status: ExpiryStatus): string {
  switch (status) {
    case 'expired': return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/30';
    case 'expiring-soon': return 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/30';
    case 'ok': return 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/30';
    case 'no-expiry': return 'text-slate-500 bg-slate-50 dark:text-slate-400 dark:bg-slate-700/50';
  }
}

export function getExpiryDotColor(status: ExpiryStatus): string {
  switch (status) {
    case 'expired': return 'bg-red-500';
    case 'expiring-soon': return 'bg-amber-500';
    case 'ok': return 'bg-emerald-500';
    case 'no-expiry': return 'bg-slate-300 dark:bg-slate-600';
  }
}
