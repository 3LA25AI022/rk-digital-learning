import { useState } from 'react';
import { BookmarkPlus, Eye, EyeOff, Printer, Trash2 } from 'lucide-react';
import { ALL_LESSONS, ALL_QUIZZES } from '../data/catalog';
import { APP_IMAGES } from '../data/curriculumMeta';
import { TEACHER_LESSON_PLANS } from '../data/mediaAndPlans';
import { SAMPLE_CLASSROOM_ROSTER } from '../data/sampleProgress';
import { UIStrings, pickList, pickText } from '../i18n/translations';
import { ClassLevel, Language, StudentProgressRecord } from '../types/learning';
import { PWAInstallButton } from './PWAInstallButton';
import { SafeImage } from './SafeImage';

interface TeachersViewProps {
  lang: Language;
  selectedClass: ClassLevel;
  onClassChange: (cls: ClassLevel) => void;
  onOpenClassPage?: (cls: ClassLevel) => void;
  strings: UIStrings;
  progress: StudentProgressRecord;
  onCacheAllForClass: (cls: ClassLevel) => Promise<void>;
  onClearAllCache: () => Promise<void>;
}

type TeacherTab = 'overview' | 'plans' | 'worksheet' | 'offline';

export function TeachersView({
  lang,
  selectedClass,
  onClassChange,
  onOpenClassPage,
  strings,
  progress,
  onCacheAllForClass,
  onClearAllCache,
}: TeachersViewProps) {
  const [tab, setTab] = useState<TeacherTab>('overview');
  const [showAnswers, setShowAnswers] = useState(false);
  const [cacheMessage, setCacheMessage] = useState<string | null>(null);

  const selectedQuiz =
    ALL_QUIZZES.find((q) => q.classLevel === selectedClass) || ALL_QUIZZES[0];

  const handleCacheClass = async () => {
    await onCacheAllForClass(selectedClass);
    const count = ALL_LESSONS.filter((l) => l.classLevel === selectedClass).length;
    setCacheMessage(`Cached ${count} lessons for Class ${selectedClass} on this device.`);
    window.setTimeout(() => setCacheMessage(null), 3500);
  };

  const handleClearCache = async () => {
    await onClearAllCache();
    setCacheMessage('Offline lesson cache cleared.');
    window.setTimeout(() => setCacheMessage(null), 3000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      {/* Header Split */}
      <div className="grid grid-cols-1 gap-6 overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch no-print">
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
          <p className="text-sm font-medium text-[#B45309]">{strings.teacherCorner}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {strings.teachersHeading}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 max-w-xl">
            {strings.teachersSubtitle}
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[200px]">
          <SafeImage
            src={APP_IMAGES.teacher}
            alt="Primary school teacher guiding students at a chalkboard"
            className="h-full w-full object-cover"
            fallbackTitle={strings.teachersHeading}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 w-fit no-print" role="tablist">
        {[
          { id: 'overview' as TeacherTab, label: strings.teacherDashboardTitle },
          { id: 'plans' as TeacherTab, label: strings.lessonPlansTab },
          { id: 'worksheet' as TeacherTab, label: strings.worksheetTab },
          { id: 'offline' as TeacherTab, label: strings.classroomTab },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition min-h-[40px] whitespace-nowrap cursor-pointer ${
              tab === item.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab 0: Sample Classroom Overview */}
      {tab === 'overview' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{strings.sampleRosterHeading}</h2>
            <p className="mt-1 text-sm text-slate-600">{strings.sampleRosterNote}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-2.5 pe-4 text-start">{strings.classLabel}</th>
                  <th className="py-2.5 pe-4 text-start">{strings.enrolledLabel}</th>
                  <th className="py-2.5 pe-4 text-start">{strings.activeWeekLabel}</th>
                  <th className="py-2.5 pe-4 text-start">{strings.avgScoreCol}</th>
                  <th className="py-2.5 pe-4 text-start">{strings.topSubjectCol}</th>
                  <th className="py-2.5 pe-4 text-start">{strings.offlineDevicesCol}</th>
                  <th className="py-2.5 text-end" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SAMPLE_CLASSROOM_ROSTER.map((row) => (
                  <tr key={row.classLevel}>
                    <td className="py-3 pe-4 font-semibold text-slate-900 tabular-nums">
                      {strings.classLabel} {row.classLevel}
                    </td>
                    <td className="py-3 pe-4 tabular-nums text-slate-700">{row.enrolled}</td>
                    <td className="py-3 pe-4 tabular-nums text-slate-700">{row.activeThisWeek}</td>
                    <td className="py-3 pe-4 tabular-nums font-semibold text-[#0F766E]">{row.avgQuizPercent}%</td>
                    <td className="py-3 pe-4 text-slate-700">{pickText(row.topSubject, lang)}</td>
                    <td className="py-3 pe-4 tabular-nums text-slate-700">{row.offlineReadyDevices}</td>
                    <td className="py-3 text-end">
                      {onOpenClassPage && (
                        <button
                          type="button"
                          onClick={() => onOpenClassPage(row.classLevel)}
                          className="text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          {strings.openClassPage} →
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Tab 1: Lesson Plans */}
      {tab === 'plans' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {TEACHER_LESSON_PLANS.map((plan) => (
            <article key={plan.id} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="border-b border-slate-100 pb-4">
                <p className="text-xs font-medium text-slate-500">
                  {strings.classLabel} {plan.classLevel} · {plan.durationMinutes} {strings.minutesLabel}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">
                  {pickText(plan.title, lang)}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {pickText(plan.learningGoal, lang)}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{strings.materialsNeeded}</h3>
                <ul className="space-y-1 text-sm text-slate-700 list-disc list-inside">
                  {pickList(plan.materialsNeeded, lang).map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{strings.teachingSteps}</h3>
                <ol className="space-y-1.5 text-sm text-slate-700 list-decimal list-inside">
                  {pickList(plan.steps, lang).map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5">
                <p className="text-xs font-semibold text-amber-900">{strings.assessmentTip}</p>
                <p className="mt-1 text-sm text-amber-950 leading-relaxed">
                  {pickText(plan.assessmentTip, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Printable Worksheet Builder */}
      {tab === 'worksheet' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 no-print">
            <div className="flex flex-wrap items-center gap-1.5">
              {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => onClassChange(cls)}
                  className={`h-10 w-10 rounded-lg text-sm font-bold tabular-nums cursor-pointer ${
                    selectedClass === cls
                      ? 'bg-[#D97706] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowAnswers((a) => !a)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[42px] cursor-pointer"
              >
                {showAnswers ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showAnswers ? strings.hideAnswerKey : strings.showAnswerKey}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[42px] cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                {strings.printWorksheet}
              </button>
            </div>
          </div>

          <div className="print-area rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-300 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {pickText(selectedQuiz.title, lang)}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {strings.brandName} · {strings.classLabel} {selectedQuiz.classLevel}
                </p>
              </div>
              <div className="text-sm text-slate-700 space-y-1">
                <p>Student Name: ______________________</p>
                <p>Date: ____________________________</p>
              </div>
            </div>

            <ol className="space-y-6 list-decimal list-inside">
              {selectedQuiz.questions.map((q) => {
                const options = pickList(q.options, lang);
                return (
                  <li key={q.id} className="text-base font-medium text-slate-900">
                    <span>{pickText(q.prompt, lang)}</span>
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 ps-4 text-sm font-normal text-slate-700">
                      {options.map((opt, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="inline-block h-4 w-4 rounded-sm border border-slate-400 shrink-0" />
                          <span className={showAnswers && idx === q.correctIndex ? 'font-bold text-[#0F766E]' : ''}>
                            {opt} {showAnswers && idx === q.correctIndex ? '✓' : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                    {showAnswers && (
                      <p className="mt-2 ps-4 text-xs text-slate-600">
                        {pickText(q.explanation, lang)}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}

      {/* Tab 3: Offline Pack & Device Readiness */}
      {tab === 'offline' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">{strings.classroomTab}</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Prepare this school tablet or phone before leaving Wi-Fi. Cached lessons stay readable offline in browser storage and the Service Worker cache.
            </p>
            <p className="text-sm font-medium text-slate-800 tabular-nums">
              {strings.statOfflineSaved}: {progress.cachedLessonIds.length} / {ALL_LESSONS.length}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleCacheClass}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
              >
                <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                {strings.cacheClassLessons} ({selectedClass})
              </button>
              <button
                type="button"
                onClick={handleClearCache}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px] cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {strings.clearOfflineCache}
              </button>
            </div>

            {cacheMessage && (
              <p className="text-sm font-medium text-[#0F766E]" role="status">
                {cacheMessage}
              </p>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-[#F0FDFA] p-6 space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">{strings.installTitle}</h2>
            <p className="text-sm leading-relaxed text-slate-700">{strings.installSubtitle}</p>
            <div>
              <PWAInstallButton strings={strings} variant="primary" showFallbackWhenUnavailable />
            </div>
            <p className="text-xs leading-relaxed text-slate-600 pt-2 border-t border-teal-200/70">
              {strings.localNoticeBody}
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
