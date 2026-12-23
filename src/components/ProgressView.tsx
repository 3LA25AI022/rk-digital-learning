import { useState } from 'react';
import { Download, RotateCcw, Trash2 } from 'lucide-react';
import { ALL_LESSONS, ALL_VIDEOS } from '../data/catalog';
import { SUBJECTS } from '../data/curriculumMeta';
import { UIStrings, pickText } from '../i18n/translations';
import { exportProgressCsv } from '../services/dataService';
import { Language, LessonItem, StudentProgressRecord } from '../types/learning';

interface ProgressViewProps {
  lang: Language;
  strings: UIStrings;
  progress: StudentProgressRecord;
  cachedLessons: LessonItem[];
  onSaveName: (name: string) => void;
  onRemoveCached: (lessonId: string) => void;
  onLoadSampleData: () => void;
  onResetProgress: () => void;
}

export function ProgressView({
  lang,
  strings,
  progress,
  cachedLessons,
  onSaveName,
  onRemoveCached,
  onLoadSampleData,
  onResetProgress,
}: ProgressViewProps) {
  const [nameDraft, setNameDraft] = useState(progress.studentDisplayName);
  const [nameSaved, setNameSaved] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const avgQuizScore =
    progress.quizAttempts.length > 0
      ? Math.round(
          progress.quizAttempts.reduce((sum, a) => sum + a.percentage, 0) / progress.quizAttempts.length
        )
      : 0;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveName(nameDraft);
    setNameSaved(true);
    window.setTimeout(() => setNameSaved(false), 1800);
  };

  const handleExportCsv = () => {
    const csv = exportProgressCsv(progress);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rk-digital-learning-progress.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const subjectCompletion = SUBJECTS.map((sub) => {
    const total = ALL_LESSONS.filter((l) => l.subject === sub.id).length;
    const done = ALL_LESSONS.filter(
      (l) => l.subject === sub.id && progress.completedLessonIds.includes(l.id)
    ).length;
    return {
      id: sub.id,
      name: pickText(sub.name, lang),
      done,
      total,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
      color: sub.accentHex,
    };
  });

  const statItems = [
    { label: strings.statLessonsDone, value: `${progress.completedLessonIds.length} / ${ALL_LESSONS.length}` },
    { label: strings.statQuizzesTaken, value: String(progress.quizAttempts.length) },
    { label: strings.statAvgScore, value: `${avgQuizScore}%` },
    { label: strings.statVideosWatched, value: `${progress.watchedVideoIds.length} / ${ALL_VIDEOS.length}` },
    { label: strings.statOfflineSaved, value: String(progress.cachedLessonIds.length) },
    { label: strings.statStreak, value: `${progress.streakDays}` },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {strings.studentDashboardTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">{strings.progressSubtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onLoadSampleData}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
          >
            {strings.loadSampleData}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px] cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {strings.exportCsv}
          </button>

          {confirmingReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 min-h-[44px] cursor-pointer"
              >
                {strings.confirmReset}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px] cursor-pointer"
              >
                {strings.cancel}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {strings.resetProgress}
            </button>
          )}
        </div>
      </div>

      {/* Clear local-storage transparency note (no fake auth / DB claim) */}
      <div className={`rounded-xl border p-5 ${progress.isSampleData ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-slate-50'}`}>
        <p className="text-sm font-semibold text-slate-900">
          {progress.isSampleData ? strings.sampleDataActive : strings.localNoticeTitle}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 max-w-3xl">
          {progress.isSampleData ? strings.localNoticeBody : strings.noDataYetSampleHint}
        </p>
      </div>

      {/* Local Student Name Form */}
      <form onSubmit={handleSaveName} className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="student-name-input" className="block text-sm font-semibold text-slate-900 mb-1.5">
            {strings.studentNameLabel}
          </label>
          <input
            id="student-name-input"
            type="text"
            maxLength={40}
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            placeholder={strings.studentNamePlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-[#0F766E] min-h-[44px]"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] whitespace-nowrap cursor-pointer"
        >
          {nameSaved ? strings.completed : strings.saveName}
        </button>
      </form>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {statItems.map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">{item.label}</p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Subject Completion Progress Bars */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-5">{strings.classMasteryHeading}</h2>
        <div className="space-y-4">
          {subjectCompletion.map((row) => (
            <div key={row.id}>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-800">{row.name}</span>
                <span className="text-slate-600 tabular-nums">
                  {row.done} / {row.total} · {row.pct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Quiz Attempts */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">{strings.recentQuizzes}</h2>
          {progress.quizAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 py-6">{strings.noQuizAttempts}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-2 pe-3">{strings.classLabel}</th>
                    <th className="py-2 pe-3">{strings.filterBySubject}</th>
                    <th className="py-2 pe-3">{strings.scoreLabel}</th>
                    <th className="py-2 text-end">%</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {progress.quizAttempts.slice(0, 8).map((attempt) => (
                    <tr key={attempt.id}>
                      <td className="py-3 pe-3 tabular-nums text-slate-700">{attempt.classLevel}</td>
                      <td className="py-3 pe-3 capitalize text-slate-800">{attempt.subject}</td>
                      <td className="py-3 pe-3 tabular-nums text-slate-700">{attempt.score}/{attempt.total}</td>
                      <td className="py-3 text-end tabular-nums font-semibold text-[#0F766E]">{attempt.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Cached Offline Lessons */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">{strings.offlineLessonsList}</h2>
          {cachedLessons.length === 0 ? (
            <p className="text-sm text-slate-500 py-6">{strings.noCachedLessons}</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {cachedLessons.map((lesson) => (
                <li key={lesson.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {pickText(lesson.title, lang)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {strings.classLabel} {lesson.classLevel} · {lesson.durationMinutes} {strings.minutesLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveCached(lesson.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 shrink-0 min-h-[38px] cursor-pointer"
                    aria-label={`${strings.removeOffline} ${pickText(lesson.title, lang)}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {strings.removeOffline}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
