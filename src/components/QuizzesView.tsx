import { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ALL_QUIZZES } from '../data/catalog';
import { SUBJECTS } from '../data/curriculumMeta';
import { UIStrings, pickList, pickText } from '../i18n/translations';
import { ClassLevel, Language, QuizPack, StudentProgressRecord } from '../types/learning';

interface QuizzesViewProps {
  lang: Language;
  selectedClass: ClassLevel;
  onClassChange: (cls: ClassLevel) => void;
  strings: UIStrings;
  progress: StudentProgressRecord;
  onRecordAttempt: (quiz: QuizPack, score: number, total: number) => void;
}

export function QuizzesView({
  lang,
  selectedClass,
  onClassChange,
  strings,
  progress,
  onRecordAttempt,
}: QuizzesViewProps) {
  const [showAllClasses, setShowAllClasses] = useState(true);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const visibleQuizzes = useMemo(() => {
    return showAllClasses ? ALL_QUIZZES : ALL_QUIZZES.filter((q) => q.classLevel === selectedClass);
  }, [showAllClasses, selectedClass]);

  const activeQuiz = activeQuizId ? ALL_QUIZZES.find((q) => q.id === activeQuizId) || null : null;

  const startQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setQuestionIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (!activeQuiz || selectedOption !== null) return;
    setSelectedOption(optionIdx);
    setAnswers((prev) => [...prev, optionIdx]);
    const currentQ = activeQuiz.questions[questionIdx];
    if (optionIdx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!activeQuiz) return;
    if (questionIdx + 1 < activeQuiz.questions.length) {
      setQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onRecordAttempt(activeQuiz, score, activeQuiz.questions.length);
    }
  };

  const getBestScore = (quizId: string): number | null => {
    const attempts = progress.quizAttempts.filter((a) => a.quizId === quizId);
    if (attempts.length === 0) return null;
    return Math.max(...attempts.map((a) => a.percentage));
  };

  if (activeQuiz && finished) {
    const pct = Math.round((score / activeQuiz.questions.length) * 100);
    const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;

    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-[#D97706] mb-4">
            <Award className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {strings.scoreSummary}
          </h1>
          <p className="mt-2 text-base text-slate-600">{pickText(activeQuiz.title, lang)}</p>

          <p className="mt-5 text-5xl font-bold tabular-nums text-[#0F766E]">
            {score} / {activeQuiz.questions.length}
          </p>
          <p className="mt-2 text-base font-medium text-slate-700 tabular-nums">
            {pct}% · {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => startQuiz(activeQuiz.id)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {strings.retryQuiz}
            </button>
            <button
              type="button"
              onClick={() => setActiveQuizId(null)}
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px] cursor-pointer"
            >
              {strings.backToList}
            </button>
          </div>
        </div>

        {/* Full Correct Answer Review */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">{strings.reviewAnswers}</h2>
          <div className="divide-y divide-slate-100">
            {activeQuiz.questions.map((q, idx) => {
              const opts = pickList(q.options, lang);
              const userChoice = answers[idx];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="py-4 space-y-1.5">
                  <p className="text-sm font-semibold text-slate-900">
                    {idx + 1}. {pickText(q.prompt, lang)}
                  </p>
                  <p className={`text-sm font-medium inline-flex items-center gap-1.5 ${isCorrect ? 'text-emerald-700' : 'text-red-600'}`}>
                    {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    <span>
                      {strings.yourAnswer}: {userChoice !== undefined ? opts[userChoice] : '—'}
                    </span>
                  </p>
                  {!isCorrect && (
                    <p className="text-sm font-medium text-[#0F766E]">
                      {strings.correctAnswer}: {opts[q.correctIndex]}
                    </p>
                  )}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pickText(q.explanation, lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (activeQuiz) {
    const q = activeQuiz.questions[questionIdx];
    const options = pickList(q.options, lang);
    const isAnswered = selectedOption !== null;
    const isCorrect = selectedOption === q.correctIndex;
    const progressPct = Math.round(((questionIdx + (isAnswered ? 1 : 0)) / activeQuiz.questions.length) * 100);

    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex items-center justify-between gap-4 mb-4">
          <button
            type="button"
            onClick={() => setActiveQuizId(null)}
            className="text-sm font-semibold text-[#0F766E] hover:underline min-h-[40px] cursor-pointer"
          >
            ← {strings.backToList}
          </button>
          <p className="text-sm font-medium text-slate-600 tabular-nums">
            {strings.questionOf} {questionIdx + 1} / {activeQuiz.questions.length}
          </p>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 mb-6" aria-hidden="true">
          <div className="h-full bg-[#0F766E] transition-all duration-200" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-medium text-slate-500">
            {strings.classLabel} {activeQuiz.classLevel} · {pickText(activeQuiz.title, lang)}
          </p>
          <h1 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {pickText(q.prompt, lang)}
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-3">
            {options.map((opt, idx) => {
              let style = 'border-slate-200 bg-white text-slate-900 hover:border-[#0F766E] hover:bg-[#F0FDFA]';
              if (isAnswered) {
                if (idx === q.correctIndex) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                } else if (idx === selectedOption) {
                  style = 'border-red-400 bg-red-50 text-red-950';
                } else {
                  style = 'border-slate-200 bg-slate-50 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex items-center justify-between gap-3 rounded-lg border p-4 text-start text-base font-medium transition min-h-[56px] cursor-pointer disabled:cursor-default ${style}`}
                >
                  <span>{opt}</span>
                  {isAnswered && idx === q.correctIndex && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  )}
                  {isAnswered && idx === selectedOption && idx !== q.correctIndex && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`mt-6 rounded-lg border p-4 ${
                isCorrect ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
              role="status"
            >
              <p className="text-sm font-semibold">
                {isCorrect ? strings.correctFeedback : strings.incorrectFeedback}
              </p>
              <p className="mt-1 text-sm leading-relaxed">{pickText(q.explanation, lang)}</p>
            </div>
          )}

          {isAnswered && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
              >
                {questionIdx + 1 < activeQuiz.questions.length ? strings.nextQuestion : strings.finishQuiz}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {strings.quizzesHeading}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">{strings.quizzesSubtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllClasses(true)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold min-h-[42px] whitespace-nowrap cursor-pointer ${
              showAllClasses ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.classLabel} 1–7
          </button>
          <button
            type="button"
            onClick={() => setShowAllClasses(false)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold min-h-[42px] whitespace-nowrap cursor-pointer ${
              !showAllClasses ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.classLabel} {selectedClass}
          </button>
        </div>
      </div>

      {!showAllClasses && (
        <div className="flex flex-wrap gap-1.5">
          {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => onClassChange(cls)}
              className={`h-10 w-10 rounded-lg text-sm font-bold tabular-nums cursor-pointer ${
                selectedClass === cls ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleQuizzes.map((quiz) => {
          const subj = SUBJECTS.find((s) => s.id === quiz.subject);
          const best = getBestScore(quiz.id);

          return (
            <div
              key={quiz.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  {strings.classLabel} {quiz.classLevel} · {subj ? pickText(subj.name, lang) : quiz.subject} · {quiz.questions.length} Qs
                </p>
                <h2 className="mt-2 text-lg font-semibold text-slate-900">
                  {pickText(quiz.title, lang)}
                </h2>
                {best !== null && (
                  <p className="mt-2 text-sm font-medium text-[#0F766E] tabular-nums">
                    {strings.bestScore}: {best}%
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => startQuiz(quiz.id)}
                className="mt-6 w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
              >
                {strings.startQuiz}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
