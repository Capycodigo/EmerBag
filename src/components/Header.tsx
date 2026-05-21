import React from 'react';
import { ArrowLeft, Download, Upload, Menu, Sun, Moon, Monitor, Globe } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { useTranslation, LANGUAGES } from '../i18n';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  onImport?: () => void;
  onExport?: () => void;
  showMenu?: boolean;
  themeMode?: ThemeMode;
  onThemeChange?: (mode: ThemeMode) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title, showBack, onBack, onImport, onExport, showMenu = false, themeMode = 'light', onThemeChange,
}) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const { t, language, setLanguage } = useTranslation();

  const themeOptions: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'light', label: t('theme.light'), icon: <Sun size={16} /> },
    { mode: 'dark', label: t('theme.dark'), icon: <Moon size={16} /> },
    { mode: 'auto', label: t('theme.auto'), icon: <Monitor size={16} /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8e] dark:from-slate-900 dark:to-slate-800 text-white shadow-lg">
      <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
        <div className="flex items-center gap-3 min-w-0">
          {showBack ? (
            <button onClick={onBack} className="p-2 -ml-2 rounded-xl hover:bg-white/10 active:bg-white/20 transition-colors flex-shrink-0" aria-label={t('common.close')}>
              <ArrowLeft size={24} />
            </button>
          ) : (
            <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
              <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="EmerBag" className="w-full h-full object-cover" />
            </div>
          )}
          <h1 className="text-lg font-bold tracking-tight truncate">{title}</h1>
        </div>

        {showMenu && (
          <div className="relative flex-shrink-0">
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 -mr-2 rounded-xl hover:bg-white/10 active:bg-white/20 transition-colors" aria-label="Menu">
              <Menu size={22} />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-full mt-2 z-50 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 py-2 min-w-[230px] animate-in overflow-hidden">
                  {/* Language */}
                  <div className="px-4 py-2">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Globe size={10} /> {t('menu.language')}
                    </span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => setLanguage(l.code)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                            language === l.code
                              ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 ring-1 ring-blue-300 dark:ring-blue-700'
                              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                          }`}
                        >
                          {l.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />

                  {/* Theme */}
                  <div className="px-4 py-2">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t('menu.theme')}</span>
                    <div className="flex gap-1 mt-2">
                      {themeOptions.map(({ mode, label, icon }) => (
                        <button
                          key={mode}
                          onClick={() => onThemeChange?.(mode)}
                          className={`flex-1 flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-[11px] font-medium transition-all ${
                            themeMode === mode
                              ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 ring-1 ring-blue-300 dark:ring-blue-700'
                              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                          }`}
                        >
                          {icon}{label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />

                  <button onClick={() => { setMenuOpen(false); onImport?.(); }}
                    className="flex items-center gap-3 w-full px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-left">
                    <Upload size={18} className="text-blue-500" />
                    <span className="text-sm font-medium">{t('menu.import')}</span>
                  </button>
                  <button onClick={() => { setMenuOpen(false); onExport?.(); }}
                    className="flex items-center gap-3 w-full px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-left">
                    <Download size={18} className="text-emerald-500" />
                    <span className="text-sm font-medium">{t('menu.export')}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
