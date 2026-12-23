import { useMemo, useState } from 'react';
import { ArrowLeft, BookmarkCheck, BookmarkPlus, CheckCircle2, Circle, FileDown, PlaySquare } from 'lucide-react';
import { ALL_LESSONS } from '../data/catalog';
import { SUBJECTS } from '../data/curriculumMeta';
import { UIStrings, pickList, pickText } from '../i18n/translations';
import { AppView, ClassLevel, Language, LessonItem, StudentProgressRecord, SubjectId } from '../types/learning';

interface SubjectsViewProps {
  lang: Language;
  selectedClass: ClassLevel;
  initialSubject?: SubjectId | 'all';
  onClassChange: (cls: ClassLevel) => void;
  onNavigate: (view: AppView) => void;
  strings: UIStrings;
  progress: StudentProgressRecord;
  onToggleComplete: (lessonId: string) => void;
  onToggleCacheOffline: (lesson: LessonItem, currentlyCached: boolean) => void;
  cachedLessons: LessonItem[];
}

export function SubjectsView({
  lang,
  selectedClass,
  initialSubject = 'all',
  onClassChange,
  onNavigate,
  strings,
  progress,
  onToggleComplete,
  onToggleCacheOffline,
  cachedLessons,
}: SubjectsViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(initialSubject);
  const [showAllClasses, setShowAllClasses] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const allLessonsMerged = useMemo(() => {
    const map = new Map<string, LessonItem>();
    ALL_LESSONS.forEach((l) => map.set(l.id, l));
    cachedLessons.forEach((l) => {
      if (!map.has(l.id)) map.set(l.id, l);
    });
    return Array.from(map.values());
  }, [cachedLessons]);

  const filteredLessons = useMemo(() => {
    return allLessonsMerged.filter((lesson) => {
      const classMatch = showAllClasses || lesson.classLevel === selectedClass;
      const subjectMatch = subjectFilter === 'all' || lesson.subject === subjectFilter;
      return classMatch && subjectMatch;
    });
  }, [allLessonsMerged, selectedClass, showAllClasses, subjectFilter]);

  const activeLesson = activeLessonId ? allLessonsMerged.find((l) => l.id === activeLessonId) || null : null;

  if (activeLesson) {
    const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
    const isCached = progress.cachedLessonIds.includes(activeLesson.id);
    const subjMeta = SUBJECTS.find((s) => s.id === activeLesson.subject);

    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <button
          type="button"
          onClick={() => setActiveLessonId(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:underline mb-6 min-h-[40px] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {strings.backToList}
        </button>

        <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-6">
            <p className="text-sm text-slate-500">
              {strings.classLabel} {activeLesson.classLevel} · {subjMeta ? pickText(subjMeta.name, lang) : activeLesson.subject} · {activeLesson.durationMinutes} {strings.minutesLabel}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              {pickText(activeLesson.title, lang)}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {pickText(activeLesson.summary, lang)}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition min-h-[44px] cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-[#0F766E] text-white hover:bg-[#0D5E58]'
                }`}
              >
                {isCompleted ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <Circle className="h-4 w-4" aria-hidden="true" />}
                {isCompleted ? strings.completed : strings.markComplete}
              </button>

              <button
                type="button"
                onClick={() => onToggleCacheOffline(activeLesson, isCached)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition min-h-[44px] cursor-pointer ${
                  isCached
                    ? 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {isCached ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <BookmarkPlus className="h-4 w-4" aria-hidden="true" />}
                {isCached ? strings.savedOffline : strings.saveOffline}
              </button>
            </div>
          </div>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">{strings.objectivesHeading}</h2>
            <ul className="space-y-2 text-base text-slate-700 list-disc list-inside leading-relaxed">
              {pickList(activeLesson.objectives, lang).map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </section>

          {activeLesson.sections.map((section, idx) => (
            <section key={idx} className="border-t border-slate-100 pt-6">
              <h2 className="text-xl font-semibold text-slate-900">
                {pickText(section.heading, lang)}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700 max-w-prose">
                {pickText(section.body, lang)}
              </p>
              {section.example && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500 mb-1">{strings.exampleLabel}</p>
                  <p className="text-base font-semibold text-slate-900 tabular-nums">
                    {pickText(section.example, lang)}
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {strings.lessonsHeading}
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {strings.classLabel} {showAllClasses ? '1–7' : selectedClass} · {filteredLessons.length} lessons
          </p>
        </div>

        {/* Secondary sub-links to Videos & Notes */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('videos')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[42px] whitespace-nowrap cursor-pointer"
          >
            <PlaySquare className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            {strings.navVideos}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[42px] whitespace-nowrap cursor-pointer"
          >
            <FileDown className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            {strings.navNotes}
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllClasses(false)}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold min-h-[40px] cursor-pointer ${
              !showAllClasses ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.classLabel} {selectedClass}
          </button>
          <button
            type="button"
            onClick={() => setShowAllClasses(true)}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold min-h-[40px] cursor-pointer ${
              showAllClasses ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.classLabel} 1–7
          </button>
          <div className="flex flex-wrap gap-1.5 ms-auto">
            {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => {
                  onClassChange(cls);
                  setShowAllClasses(false);
                }}
                className={`h-10 w-10 rounded-lg text-sm font-bold tabular-nums transition cursor-pointer ${
                  !showAllClasses && selectedClass === cls
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                aria-label={`${strings.classLabel} ${cls}`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium min-h-[40px] cursor-pointer ${
              subjectFilter === 'all' ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.allSubjects}
          </button>
          {SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSubjectFilter(sub.id)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium min-h-[40px] cursor-pointer ${
                subjectFilter === sub.id ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {pickText(sub.name, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base text-slate-600">
            No lessons match this subject for Class {selectedClass}. Switch to Class 1–7 or choose All Subjects.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('all');
              setShowAllClasses(true);
            }}
            className="mt-4 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
          >
            Show All Classes & Subjects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredLessons.map((lesson) => {
            const subj = SUBJECTS.find((s) => s.id === lesson.subject);
            const completed = progress.completedLessonIds.includes(lesson.id);
            const cached = progress.cachedLessonIds.includes(lesson.id);

            return (
              <article
                key={lesson.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {strings.classLabel} {lesson.classLevel} · {subj ? pickText(subj.name, lang) : lesson.subject} · {lesson.durationMinutes} {strings.minutesLabel}
                    {completed ? ` · ${strings.completed}` : ''}
                    {cached ? ` · ${strings.savedOffline}` : ''}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-900">
                    {pickText(lesson.title, lang)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pickText(lesson.summary, lang)}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveLessonId(lesson.id)}
                    className="rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
                  >
                    {strings.openLesson}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCacheOffline(lesson, cached)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition min-h-[44px] cursor-pointer ${
                      cached
                        ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cached ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <BookmarkPlus className="h-4 w-4" aria-hidden="true" />}
                    {cached ? strings.savedOffline : strings.saveOffline}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
