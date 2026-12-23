import { LANGUAGE_OPTIONS, UIStrings } from '../i18n/translations';
import { ClassLevel, Language } from '../types/learning';

interface WorkspaceBarProps {
  lang: Language;
  selectedClass: ClassLevel;
  onLanguageChange: (lang: Language) => void;
  onOpenClassPage: (cls: ClassLevel) => void;
  strings: UIStrings;
}

const ALL_CLASSES: ClassLevel[] = [1, 2, 3, 4, 5, 6, 7];

export function WorkspaceBar({
  lang,
  selectedClass,
  onLanguageChange,
  onOpenClassPage,
  strings,
}: WorkspaceBarProps) {
  return (
    <div className="border-b border-slate-200 bg-slate-50/90 no-print">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Compact Class 1-7 Page Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto" role="group" aria-label={strings.chooseClass}>
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap me-1">
            {strings.classLabel}:
          </span>
          {ALL_CLASSES.map((cls) => {
            const active = selectedClass === cls;
            return (
              <button
                key={cls}
                type="button"
                onClick={() => onOpenClassPage(cls)}
                className={`h-8 w-8 rounded-md text-xs font-bold tabular-nums transition shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#D97706] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
                aria-label={`${strings.classLabel} ${cls}`}
              >
                {cls}
              </button>
            );
          })}
        </div>

        {/* Compact 4-Language Selector */}
        <div className="flex items-center gap-1" role="group" aria-label={strings.chooseLanguage}>
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = lang === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLanguageChange(opt.code)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 min-h-[32px] cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
