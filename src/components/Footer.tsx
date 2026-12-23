import { UIStrings } from '../i18n/translations';
import { AppView } from '../types/learning';

interface FooterProps {
  strings: UIStrings;
  onNavigate: (view: AppView) => void;
}

export function Footer({ strings, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white no-print">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-bold text-slate-900">{strings.brandName}</p>
            <p className="mt-1 text-sm text-slate-600">{strings.footerTagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-600" aria-label="Footer navigation">
            <button type="button" onClick={() => onNavigate('subjects')} className="hover:text-[#0F766E] cursor-pointer">
              {strings.navSubjects}
            </button>
            <button type="button" onClick={() => onNavigate('quizzes')} className="hover:text-[#0F766E] cursor-pointer">
              {strings.navQuizzes}
            </button>
            <button type="button" onClick={() => onNavigate('games')} className="hover:text-[#0F766E] cursor-pointer">
              {strings.navGames}
            </button>
            <button type="button" onClick={() => onNavigate('videos')} className="hover:text-[#0F766E] cursor-pointer">
              {strings.navVideos}
            </button>
            <button type="button" onClick={() => onNavigate('notes')} className="hover:text-[#0F766E] cursor-pointer">
              {strings.navNotes}
            </button>
            <button type="button" onClick={() => onNavigate('teachers')} className="hover:text-[#0F766E] cursor-pointer">
              {strings.navTeachers}
            </button>
          </nav>
        </div>

        <p className="mt-6 border-t border-slate-100 pt-5 text-xs text-slate-500">
          {strings.footerPrivacyNote}
        </p>
      </div>
    </footer>
  );
}
