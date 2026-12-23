import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  FileDown,
  Gamepad2,
  HelpCircle,
  PlaySquare,
} from 'lucide-react';
import { ALL_LESSONS, ALL_NOTES, ALL_QUIZZES, ALL_VIDEOS } from '../data/catalog';
import { SUBJECTS } from '../data/curriculumMeta';
import { UIStrings, pickList, pickText } from '../i18n/translations';
import {
  AppView,
  ClassLevel,
  Language,
  LessonItem,
  StudentProgressRecord,
  SubjectId,
} from '../types/learning';

interface ClassPageViewProps {
  classLevel: ClassLevel;
  lang: Language;
  strings: UIStrings;
  progress: StudentProgressRecord;
  onBackHome: () => void;
  onOpenClass: (cls: ClassLevel) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onNavigate: (view: AppView) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleCacheOffline: (lesson: LessonItem, currentlyCached: boolean) => void;
  onCacheAllForClass: (cls: ClassLevel) => Promise<void>;
  onNoteDownloaded: (noteId: string) => void;
}

const ALL_CLASSES: ClassLevel[] = [1, 2, 3, 4, 5, 6, 7];

export function ClassPageView({
  classLevel,
  lang,
  strings,
  progress,
  onBackHome,
  onOpenClass,
  onOpenSubject,
  onNavigate,
  onToggleComplete,
  onToggleCacheOffline,
  onCacheAllForClass,
  onNoteDownloaded,
}: ClassPageViewProps) {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);

  const classSubjects = SUBJECTS.filter((s) => s.classes.includes(classLevel));
  const classLessons = ALL_LESSONS.filter((l) => l.classLevel === classLevel);
  const classQuizzes = ALL_QUIZZES.filter((q) => q.classLevel === classLevel);
  const classNotes = ALL_NOTES.filter((n) => n.classLevel === classLevel);
  const classVideos = ALL_VIDEOS.filter((v) => v.classLevel === classLevel);

  const completedInClass = classLessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
  const cachedInClass = classLessons.filter((l) => progress.cachedLessonIds.includes(l.id)).length;

  const activeLesson = selectedLessonId
    ? classLessons.find((l) => l.id === selectedLessonId) || null
    : null;

  const handleCacheAll = async () => {
    await onCacheAllForClass(classLevel);
    setCacheNotice(`${strings.savedOffline}: ${classLessons.length} / ${classLessons.length}`);
    window.setTimeout(() => setCacheNotice(null), 3000);
  };

  const handleDownloadNote = (noteId: string, title: string, summary: string, bullets: string[], questions: string[]) => {
    const content = [
      `RK DIGITAL LEARNING — ${strings.classLabel.toUpperCase()} ${classLevel}`,
      title,
      '='.repeat(50),
      '',
      summary,
      '',
      bullets.map((b) => `• ${b}`).join('\n'),
      '',
      questions.map((q, i) => `${i + 1}. ${q}`).join('\n'),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${noteId}-${lang}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onNoteDownloaded(noteId);
  };

  if (activeLesson) {
    const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
    const isCached = progress.cachedLessonIds.includes(activeLesson.id);
    const subj = SUBJECTS.find((s) => s.id === activeLesson.subject);
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
        <button
          type="button"
          onClick={() => setSelectedLessonId(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:underline min-h-[40px] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {strings.classLabel} {classLevel}
        </button>

        <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-6">
            <p className="text-sm text-slate-500">
              {strings.classLabel} {classLevel} · {subj ? pickText(subj.name, lang) : activeLesson.subject} · {activeLesson.durationMinutes} {strings.minutesLabel}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {pickText(activeLesson.title, lang)}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {pickText(activeLesson.summary, lang)}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold min-h-[44px] cursor-pointer ${
                  isCompleted
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-[#0F766E] text-white hover:bg-[#0D5E58]'
                }`}
              >
                {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                {isCompleted ? strings.completed : strings.markComplete}
              </button>
              <button
                type="button"
                onClick={() => onToggleCacheOffline(activeLesson, isCached)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold min-h-[44px] cursor-pointer ${
                  isCached
                    ? 'border border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {isCached ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                {isCached ? strings.savedOffline : strings.saveOffline}
              </button>
            </div>
          </div>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">{strings.objectivesHeading}</h2>
            <ul className="space-y-2 text-base text-slate-700 list-disc list-inside leading-relaxed">
              {pickList(activeLesson.objectives, lang).map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </section>

          {activeLesson.sections.map((sec, idx) => (
            <section key={idx} className="border-t border-slate-100 pt-6">
              <h2 className="text-xl font-semibold text-slate-900">{pickText(sec.heading, lang)}</h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700 max-w-prose">
                {pickText(sec.body, lang)}
              </p>
              {sec.example && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500 mb-1">{strings.exampleLabel}</p>
                  <p className="text-base font-semibold text-slate-900 tabular-nums">
                    {pickText(sec.example, lang)}
                  </p>
                </div>
              )}
            </section>
          ))}

          <section className="rounded-lg border border-teal-200 bg-[#F0FDFA] p-5">
            <h2 className="text-base font-semibold text-[#0F766E]">{strings.tryActivity}</h2>
            <p className="mt-2 text-base leading-relaxed text-slate-800">
              {pickText(activeLesson.activityPrompt, lang)}
            </p>
          </section>
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-10">
      {/* Dedicated Class Header Banner */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            {strings.navHome}
          </button>

          <div className="flex items-center gap-1.5">
            {classLevel > 1 && (
              <button
                type="button"
                onClick={() => onOpenClass((classLevel - 1) as ClassLevel)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                ← {strings.classLabel} {classLevel - 1}
              </button>
            )}
            {classLevel < 7 && (
              <button
                type="button"
                onClick={() => onOpenClass((classLevel + 1) as ClassLevel)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {strings.classLabel} {classLevel + 1} →
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-[#D97706]">
              {classLevel <= 4 ? strings.lowerPrimary : strings.upperPrimary}
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {strings.classLabel} {classLevel}
            </h1>
            <p className="mt-2 max-w-2xl text-base text-slate-600">{strings.classPageSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCacheAll}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
            >
              <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
              {strings.cacheClassLessons}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px] cursor-pointer"
            >
              <Gamepad2 className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
              {strings.navGames}
            </button>
          </div>
        </div>

        {cacheNotice && (
          <p className="mt-3 text-sm font-semibold text-[#0F766E]" role="status">
            {cacheNotice}
          </p>
        )}

        {/* Quick Class Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-slate-100 pt-5 tabular-nums">
          <div>
            <p className="text-xs text-slate-500">{strings.navSubjects}</p>
            <p className="text-xl font-bold text-slate-900">{classSubjects.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{strings.statLessonsDone}</p>
            <p className="text-xl font-bold text-[#0F766E]">{completedInClass} / {classLessons.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{strings.navQuizzes}</p>
            <p className="text-xl font-bold text-slate-900">{classQuizzes.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{strings.statOfflineSaved}</p>
            <p className="text-xl font-bold text-[#B45309]">{cachedInClass} / {classLessons.length}</p>
          </div>
        </div>
      </div>

      {/* Subjects for this Class */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          {strings.classLabel} {classLevel} — {strings.navSubjects}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {classSubjects.map((sub) => {
            const subLessons = classLessons.filter((l) => l.subject === sub.id).length;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onOpenSubject(sub.id)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-start transition hover:border-[#0F766E] cursor-pointer"
              >
                <div>
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-white mb-3"
                    style={{ backgroundColor: sub.accentHex }}
                  >
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#0F766E]">
                    {pickText(sub.name, lang)}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {pickText(sub.description, lang)}
                  </p>
                </div>
                <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] tabular-nums">
                  <span>{subLessons} {subLessons === 1 ? 'lesson' : 'lessons'}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lessons List for this Class */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900">{strings.lessonsHeading}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {classLessons.map((lesson) => {
            const subj = SUBJECTS.find((s) => s.id === lesson.subject);
            const completed = progress.completedLessonIds.includes(lesson.id);
            const cached = progress.cachedLessonIds.includes(lesson.id);
            return (
              <div key={lesson.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {subj ? pickText(subj.name, lang) : lesson.subject} · {lesson.durationMinutes} {strings.minutesLabel}
                    {completed ? ` · ${strings.completed}` : ''}
                    {cached ? ` · ${strings.savedOffline}` : ''}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">
                    {pickText(lesson.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pickText(lesson.summary, lang)}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className="rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[42px] cursor-pointer"
                  >
                    {strings.openLesson}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCacheOffline(lesson, cached)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium min-h-[42px] cursor-pointer ${
                      cached
                        ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cached ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                    {cached ? strings.savedOffline : strings.saveOffline}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quizzes, Videos & Study Notes for this Class */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0284C7]">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900">{strings.navQuizzes}</h2>
          </div>
          {classQuizzes.map((q) => (
            <div key={q.id} className="border-t border-slate-100 pt-3">
              <p className="text-sm font-semibold text-slate-900">{pickText(q.title, lang)}</p>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">{q.questions.length} Qs</p>
              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="mt-2 text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                {strings.startQuiz} →
              </button>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#4338CA]">
            <PlaySquare className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900">{strings.navVideos}</h2>
          </div>
          {classVideos.length === 0 ? (
            <p className="text-sm text-slate-500">Browse all narrated video chapters.</p>
          ) : (
            classVideos.map((v) => (
              <div key={v.id} className="border-t border-slate-100 pt-3">
                <p className="text-sm font-semibold text-slate-900">{pickText(v.title, lang)}</p>
                <p className="text-xs text-slate-500 mt-0.5">{v.durationLabel}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('videos')}
                  className="mt-2 text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
                >
                  {strings.playLesson} →
                </button>
              </div>
            ))
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0D9488]">
            <FileDown className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900">{strings.navNotes}</h2>
          </div>
          {classNotes.map((n) => (
            <div key={n.id} className="border-t border-slate-100 pt-3">
              <p className="text-sm font-semibold text-slate-900">{pickText(n.title, lang)}</p>
              <button
                type="button"
                onClick={() =>
                  handleDownloadNote(
                    n.id,
                    pickText(n.title, lang),
                    pickText(n.summary, lang),
                    pickList(n.bullets, lang),
                    pickList(n.practiceQuestions, lang)
                  )
                }
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {strings.downloadNote}
              </button>
            </div>
          ))}
        </section>
      </div>

      {/* Bottom Class Navigator */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-800">{strings.allClassesLabel}</p>
        <div className="flex flex-wrap gap-2">
          {ALL_CLASSES.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => onOpenClass(cls)}
              className={`rounded-lg px-3.5 py-2 text-sm font-bold tabular-nums min-h-[40px] cursor-pointer ${
                cls === classLevel
                  ? 'bg-[#D97706] text-white'
                  : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {strings.classLabel} {cls}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
