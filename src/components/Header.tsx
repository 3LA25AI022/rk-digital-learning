import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { AppView } from '../types/learning';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  strings: UIStrings;
}

export function Header({ currentView, onNavigate, strings }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: strings.navHome },
    { id: 'subjects', label: strings.navSubjects },
    { id: 'quizzes', label: strings.navQuizzes },
    { id: 'games', label: strings.navGames },
    { id: 'teachers', label: strings.navTeachers },
  ];

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {strings.brandName}
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              currentView === item.id ||
              (item.id === 'subjects' && (currentView === 'videos' || currentView === 'notes'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                  active
                    ? 'border-[#0F766E] text-[#0F766E]'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('progress')}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
              currentView === 'progress'
                ? 'bg-[#0D5E58] text-white'
                : 'bg-[#0F766E] text-white hover:bg-[#0D5E58]'
            }`}
          >
            {strings.navProgress}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 min-h-[44px] min-w-[44px] cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {[
              ...navItems,
              { id: 'videos' as AppView, label: strings.navVideos },
              { id: 'notes' as AppView, label: strings.navNotes },
              { id: 'progress' as AppView, label: strings.navProgress },
            ].map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium min-h-[44px] cursor-pointer ${
                    active ? 'bg-[#F0FDFA] text-[#0F766E]' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
