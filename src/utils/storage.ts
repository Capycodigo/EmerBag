import { AppData, Backpack } from '../types';

const STORAGE_KEY = 'emerbag_data';

export function loadBackpacks(): Backpack[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Backpack[];
  } catch { return []; }
}

export function saveBackpacks(backpacks: Backpack[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(backpacks));
}

export function exportData(backpacks: Backpack[]): void {
  const data: AppData = { version: 1, backpacks, exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `emerbag_backup_${new Date().toISOString().split('T')[0]}.emerbag`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

type TFn = (key: string) => string;

export function importData(file: File, t: TFn): Promise<Backpack[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as AppData;
        if (!data.backpacks || !Array.isArray(data.backpacks)) {
          reject(new Error(t('error.invalidFile')));
          return;
        }
        resolve(data.backpacks);
      } catch { reject(new Error(t('error.readFile'))); }
    };
    reader.onerror = () => reject(new Error(t('error.readFile')));
    reader.readAsText(file);
  });
}
