import {
  ArrowRight,
  BookOpen,
  FileDown,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  PlaySquare,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { APP_IMAGES, SUBJECTS } from '../data/curriculumMeta';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { LANGUAGE_OPTIONS, UIStrings, pickText } from '../i18n/translations';
import { AppView, ClassLevel, Language, StudentProgressRecord } from '../types/learning';
import { PWAInstallButton } from './PWAInstallButton';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  lang: Language;
  selectedClass: ClassLevel;
  onLanguageChange: (lang: Language) => void;
  onClassChange: (cls: ClassLevel) => void;
  onNavigate: (view: AppView) => void;
  onOpenSubject: (subjectId: string) => void;
  onOpenClassPage?: (cls: ClassLevel) => void;
  strings: UIStrings;
  progress: StudentProgressRecord;
}

const ALL_CLASSES: ClassLevel[] = [1, 2, 3, 4, 5, 6, 7];

export function HomeView({
  lang,
  selectedClass,
  onLanguageChange,
  onClassChange,
  onNavigate,
  onOpenSubject,
  onOpenClassPage,
  strings,
  progress,
}: HomeViewProps) {
  const isOnline = useOnlineStatus();

  const quickModules: {
    id: AppView;
    title: string;
    desc: string;
    icon: typeof BookOpen;
    accent: string;
  }[] = [
    { id: 'subjects', title: strings.navSubjects, desc: strings.quickSubjectsDesc, icon: BookOpen, accent: '#0F766E' },
    { id: 'quizzes', title: strings.navQuizzes, desc: strings.quickQuizzesDesc, icon: HelpCircle, accent: '#0284C7' },
    { id: 'games', title: strings.navGames, desc: strings.quickGamesDesc, icon: Gamepad2, accent: '#D97706' },
    { id: 'videos', title: strings.navVideos, desc: strings.quickVideosDesc, icon: PlaySquare, accent: '#4338CA' },
    { id: 'notes', title: strings.navNotes, desc: strings.quickNotesDesc, icon: FileDown, accent: '#0D9488' },
    { id: 'teachers', title: strings.navTeachers, desc: strings.quickTeachersDesc, icon: GraduationCap, accent: '#B45309' },
  ];

  const availableSubjects = SUBJECTS.filter((s) => s.classes.includes(selectedClass));

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Hero Split Section */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#0F766E]">
              {strings.studentCorner} · {strings.classLabel} 1–7
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
              {strings.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              {strings.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('subjects')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#0D5E58] min-h-[48px] whitespace-nowrap cursor-pointer"
              >
                <span>{strings.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('teachers')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-50 min-h-[48px] whitespace-nowrap cursor-pointer"
              >
                <span>{strings.heroSecondaryCta}</span>
              </button>
            </div>

            <p className="mt-5 text-sm text-slate-500">{strings.heroTrustNote}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[240px] sm:min-h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-white">
              <SafeImage
                src={APP_IMAGES.hero}
                alt="Rural school children learning together on a sunlit veranda with books and a tablet"
                className="h-full w-full object-cover"
                fallbackTitle={strings.brandName}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Control Strip: Language & Class 1–7 Selector */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            {/* Language Switcher */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-slate-900 mb-3">{strings.chooseLanguage}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label={strings.chooseLanguage}>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = lang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => onLanguageChange(opt.code)}
                      className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      {opt.nativeName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-1 h-12 border-e border-slate-200 mx-auto" aria-hidden="true" />

            {/* Class 1–7 Selector */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <p className="text-sm font-semibold text-slate-900">{strings.chooseClass}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">
                    {selectedClass <= 4 ? strings.lowerPrimary : strings.upperPrimary}
                  </span>
                  {onOpenClassPage && (
                    <button
                      type="button"
                      onClick={() => onOpenClassPage(selectedClass)}
                      className="text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      {strings.openClassPage} →
                    </button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2" role="group" aria-label={strings.chooseClass}>
                {ALL_CLASSES.map((cls) => {
                  const active = selectedClass === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => onClassChange(cls)}
                      className={`flex flex-col items-center justify-center rounded-lg py-2.5 text-base font-bold tabular-nums transition-colors min-h-[48px] cursor-pointer ${
                        active
                          ? 'bg-[#D97706] text-white'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                      }`}
                      aria-label={`${strings.classLabel} ${cls}`}
                    >
                      {cls}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Modules (6 Clean Cards) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {strings.quickAccessTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {strings.classLabel} {selectedClass} · {progress.completedLessonIds.length} {strings.statLessonsDone.toLowerCase()} · {progress.cachedLessonIds.length} {strings.statOfflineSaved.toLowerCase()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group flex flex-col items-start rounded-xl border border-slate-200 bg-white p-6 text-start transition hover:border-slate-300 hover:bg-slate-50/70 min-h-[148px] cursor-pointer"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-white mb-4"
                  style={{ backgroundColor: mod.accent }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{mod.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Class Subject Highlights */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {strings.classLabel} {selectedClass} — {strings.navSubjects}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('subjects')}
            className="text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap cursor-pointer"
          >
            {strings.allSubjects} →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {availableSubjects.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => onOpenSubject(sub.id)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-start transition hover:border-slate-300 cursor-pointer"
            >
              <div className="h-40 w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                <SafeImage
                  src={sub.image || APP_IMAGES.mathScience}
                  alt={pickText(sub.name, lang)}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  fallbackTitle={pickText(sub.name, lang)}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-slate-500">
                  {strings.classLabel} {sub.classes[0]}–{sub.classes[sub.classes.length - 1]}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900 group-hover:text-[#0F766E] transition-colors">
                  {pickText(sub.name, lang)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pickText(sub.description, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* PWA Install & Offline Readiness Band */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-[#F0FDFA] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-sm font-medium text-[#0F766E] mb-2">
                {isOnline ? <Wifi className="h-4 w-4" aria-hidden="true" /> : <WifiOff className="h-4 w-4" aria-hidden="true" />}
                <span>{isOnline ? strings.onlineReady : strings.offlineBanner}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 text-balance">
                {strings.installTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700">
                {strings.installSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <PWAInstallButton strings={strings} variant="primary" showFallbackWhenUnavailable />
            </div>
          </div>
        </div>
      </section>

      {/* Teacher Section Preview */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-6 min-h-[220px]">
            <SafeImage
              src={APP_IMAGES.teacher}
              alt="Government school teacher explaining plant parts and geometry shapes to young students"
              className="h-full w-full object-cover"
              fallbackTitle={strings.teachersHeading}
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
            <p className="text-sm font-medium text-[#B45309]">{strings.teacherCorner}</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {strings.teachersHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              {strings.teachersSubtitle}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('teachers')}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 min-h-[44px] cursor-pointer"
              >
                <span>{strings.heroSecondaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
