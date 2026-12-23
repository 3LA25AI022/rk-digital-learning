import { useEffect, useState } from 'react';
import { Calculator, CheckCircle2, Grid2X2, Languages, Leaf, RotateCcw, XCircle } from 'lucide-react';
import { UIStrings } from '../i18n/translations';
import { ClassLevel, Language, StudentProgressRecord } from '../types/learning';

interface GamesViewProps {
  lang: Language;
  selectedClass: ClassLevel;
  strings: UIStrings;
  progress: StudentProgressRecord;
  onRecordGameScore: (gameId: string, score: number) => void;
}

type GameMode = 'hub' | 'math' | 'words' | 'sorter' | 'memory';

interface MathProblem {
  prompt: string;
  answer: number;
  options: number[];
}

function makeMathProblem(cls: ClassLevel): MathProblem {
  const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
  let prompt = '';
  let answer = 0;

  if (cls <= 2) {
    const a = rand(1, 12);
    const b = rand(1, 10);
    if (Math.random() > 0.35) {
      prompt = `${a} + ${b} = ?`;
      answer = a + b;
    } else {
      const hi = Math.max(a, b) + 5;
      const lo = Math.min(a, b);
      prompt = `${hi} − ${lo} = ?`;
      answer = hi - lo;
    }
  } else if (cls <= 4) {
    if (Math.random() > 0.45) {
      const a = rand(2, 9);
      const b = rand(2, 10);
      prompt = `${a} × ${b} = ?`;
      answer = a * b;
    } else {
      const a = rand(15, 55);
      const b = rand(12, 35);
      prompt = `${a} + ${b} = ?`;
      answer = a + b;
    }
  } else {
    const mode = rand(1, 3);
    if (mode === 1) {
      const x = rand(3, 14);
      const add = rand(4, 15);
      prompt = `x + ${add} = ${x + add}`;
      answer = x;
    } else if (mode === 2) {
      const div = rand(3, 9);
      const q = rand(4, 12);
      prompt = `${div * q} ÷ ${div} = ?`;
      answer = q;
    } else {
      const a = rand(6, 15);
      const b = rand(3, 9);
      prompt = `${a} × ${b} = ?`;
      answer = a * b;
    }
  }

  const optSet = new Set<number>([answer]);
  while (optSet.size < 4) {
    const delta = rand(-6, 6);
    const candidate = answer + (delta === 0 ? 2 : delta);
    if (candidate >= 0) optSet.add(candidate);
  }
  return { prompt, answer, options: Array.from(optSet).sort(() => Math.random() - 0.5) };
}

const WORD_PAIRS = [
  { id: 'sun', en: 'Sun', kn: 'ಸೂರ್ಯ', hi: 'सूर्य', ur: 'سورج' },
  { id: 'water', en: 'Water', kn: 'ನೀರು', hi: 'पानी', ur: 'پانی' },
  { id: 'tree', en: 'Tree', kn: 'ಮರ', hi: 'पेड़', ur: 'درخت' },
  { id: 'book', en: 'Book', kn: 'ಪುಸ್ತಕ', hi: 'किताब', ur: 'کتاب' },
  { id: 'school', en: 'School', kn: 'ಶಾಲೆ', hi: 'विद्यालय', ur: 'اسکول' },
  { id: 'rain', en: 'Rain', kn: 'ಮಳೆ', hi: 'वर्षा', ur: 'بارش' },
];

const SORTER_ITEMS = [
  { name: { en: 'Mango Tree', kn: 'ಮಾವಿನ ಮರ', hi: 'आम का पेड़', ur: 'آم کا درخت' }, category: 'living' },
  { name: { en: 'Wooden Slate', kn: 'ಮರದ ಸ್ಲೇಟ್', hi: 'लकड़ी की स्लेट', ur: 'لکڑی کی تختی' }, category: 'nonliving' },
  { name: { en: 'Sparrow', kn: 'ಗುಬ್ಬಚ್ಚಿ', hi: 'गौरैया', ur: 'چڑیا' }, category: 'living' },
  { name: { en: 'Chalk Piece', kn: 'ಚಾಕ್ ಪೀಸ್', hi: 'चॉक', ur: 'چاک' }, category: 'nonliving' },
  { name: { en: 'Cow', kn: 'ಹಸು', hi: 'गाय', ur: 'گائے' }, category: 'living' },
  { name: { en: 'Steel Pot', kn: 'ಸ್ಟೀಲ್ ಪಾತ್ರೆ', hi: 'बर्तन', ur: 'برتن' }, category: 'nonliving' },
  { name: { en: 'Honeybee', kn: 'ಜೇನುನೊಣ', hi: 'मधुमक्खी', ur: 'شہد کی مکھی' }, category: 'living' },
  { name: { en: 'River Pebble', kn: 'ನದಿಯ ಕಲ್ಲು', hi: 'कंकड़', ur: 'کنکر' }, category: 'nonliving' },
] as const;

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
}

function buildMemoryDeck(lang: Language): MemoryCard[] {
  const targetLang: 'kn' | 'hi' | 'ur' = lang === 'en' ? 'kn' : lang;
  const subset = WORD_PAIRS.slice(0, 4);
  const cards: MemoryCard[] = [];
  subset.forEach((p) => {
    cards.push({ uid: `${p.id}-a`, pairId: p.id, label: p.en });
    cards.push({ uid: `${p.id}-b`, pairId: p.id, label: p[targetLang] });
  });
  return cards.sort(() => Math.random() - 0.5);
}

export function GamesView({
  lang,
  selectedClass,
  strings,
  progress,
  onRecordGameScore,
}: GamesViewProps) {
  const [mode, setMode] = useState<GameMode>('hub');
  const [problem, setProblem] = useState<MathProblem>(() => makeMathProblem(selectedClass));
  const [mathScore, setMathScore] = useState(0);
  const [mathStreak, setMathStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [mathActive, setMathActive] = useState(false);
  const [mathFeedback, setMathFeedback] = useState<'ok' | 'no' | null>(null);

  const targetLang: 'kn' | 'hi' | 'ur' = lang === 'en' ? 'kn' : lang;
  const [wordIdx, setWordIdx] = useState(0);
  const [wordScore, setWordScore] = useState(0);
  const [wordDone, setWordDone] = useState(false);
  const [wordFeedback, setWordFeedback] = useState<string | null>(null);

  const [sortIdx, setSortIdx] = useState(0);
  const [sortScore, setSortScore] = useState(0);
  const [sortDone, setSortDone] = useState(false);
  const [sortMsg, setSortMsg] = useState<string | null>(null);

  // Memory Flip state
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildMemoryDeck(lang));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (mode !== 'math' || !mathActive) return;
    if (timeLeft <= 0) {
      setMathActive(false);
      onRecordGameScore('math-sprint', mathScore);
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [mode, mathActive, timeLeft, mathScore, onRecordGameScore]);

  const startMath = () => {
    setMathScore(0);
    setMathStreak(0);
    setTimeLeft(45);
    setMathFeedback(null);
    setProblem(makeMathProblem(selectedClass));
    setMathActive(true);
    setMode('math');
  };

  const handleMathAnswer = (val: number) => {
    if (!mathActive) return;
    if (val === problem.answer) {
      setMathScore((s) => s + 10);
      setMathStreak((st) => st + 1);
      setMathFeedback('ok');
    } else {
      setMathStreak(0);
      setMathFeedback('no');
    }
    window.setTimeout(() => {
      setMathFeedback(null);
      setProblem(makeMathProblem(selectedClass));
    }, 350);
  };

  const startWords = () => {
    setWordIdx(0);
    setWordScore(0);
    setWordDone(false);
    setWordFeedback(null);
    setMode('words');
  };

  const handleWordChoice = (choiceId: string) => {
    const target = WORD_PAIRS[wordIdx];
    const correct = choiceId === target.id;
    const nextScore = correct ? wordScore + 10 : wordScore;
    if (correct) setWordScore(nextScore);
    setWordFeedback(correct ? strings.correctFeedback : `${target.en} = ${target[targetLang]}`);
    window.setTimeout(() => {
      setWordFeedback(null);
      if (wordIdx + 1 < WORD_PAIRS.length) {
        setWordIdx((i) => i + 1);
      } else {
        setWordDone(true);
        onRecordGameScore('word-match', nextScore);
      }
    }, 650);
  };

  const startSorter = () => {
    setSortIdx(0);
    setSortScore(0);
    setSortDone(false);
    setSortMsg(null);
    setMode('sorter');
  };

  const handleSort = (choice: 'living' | 'nonliving') => {
    const item = SORTER_ITEMS[sortIdx];
    const ok = item.category === choice;
    const nextScore = ok ? sortScore + 10 : sortScore;
    if (ok) setSortScore(nextScore);
    setSortMsg(ok ? strings.correctFeedback : strings.incorrectFeedback);
    window.setTimeout(() => {
      setSortMsg(null);
      if (sortIdx + 1 < SORTER_ITEMS.length) {
        setSortIdx((i) => i + 1);
      } else {
        setSortDone(true);
        onRecordGameScore('nature-sorter', nextScore);
      }
    }, 550);
  };

  const startMemory = () => {
    setDeck(buildMemoryDeck(lang));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setMode('memory');
  };

  const handleFlipCard = (card: MemoryCard) => {
    if (flipped.length === 2 || flipped.includes(card.uid) || matched.includes(card.pairId)) return;
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = deck.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matched, first.pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === 4) {
          const finalScore = Math.max(20, 100 - (moves + 1 - 4) * 10);
          onRecordGameScore('memory-flip', finalScore);
        }
      } else {
        window.setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  if (mode === 'math') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <button type="button" onClick={() => setMode('hub')} className="text-sm font-semibold text-[#0F766E] hover:underline mb-6 min-h-[40px] cursor-pointer">
          ← {strings.backToList}
        </button>
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-center">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700 border-b border-slate-100 pb-4 tabular-nums">
            <span>{strings.scoreLabel}: {mathScore}</span>
            <span>{strings.streakLabel}: {mathStreak}</span>
            <span className={timeLeft <= 10 ? 'text-red-600' : 'text-[#0F766E]'}>{strings.timeLeft}: {timeLeft}s</span>
          </div>
          {!mathActive ? (
            <div className="py-8">
              <h2 className="font-display text-2xl font-bold text-slate-900">{strings.gameOver}</h2>
              <p className="mt-3 text-5xl font-bold tabular-nums text-[#0F766E]">{mathScore}</p>
              <button type="button" onClick={startMath} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
                <RotateCcw className="h-4 w-4" />
                {strings.playAgain}
              </button>
            </div>
          ) : (
            <div className="py-6">
              <p className="text-xs font-medium text-slate-500">{strings.classLabel} {selectedClass} Math Sprint</p>
              <p className="mt-3 font-display text-4xl sm:text-5xl font-bold text-slate-900 tabular-nums">{problem.prompt}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {problem.options.map((opt) => (
                  <button key={opt} type="button" onClick={() => handleMathAnswer(opt)} className="rounded-xl border border-slate-200 bg-slate-50 py-5 text-2xl font-bold text-slate-900 tabular-nums transition hover:border-[#0F766E] hover:bg-[#F0FDFA] min-h-[68px] cursor-pointer">
                    {opt}
                  </button>
                ))}
              </div>
              {mathFeedback && (
                <p className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${mathFeedback === 'ok' ? 'text-emerald-700' : 'text-red-600'}`}>
                  {mathFeedback === 'ok' ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  {mathFeedback === 'ok' ? strings.correctFeedback : strings.incorrectFeedback}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'words') {
    const current = WORD_PAIRS[wordIdx];
    const choices = [...WORD_PAIRS].sort(() => (wordIdx % 2 === 0 ? 1 : -1)).slice(0, 4);
    if (!choices.some((c) => c.id === current.id)) choices[0] = current;
    const displayChoices = choices.sort((a, b) => a.en.localeCompare(b.en));

    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <button type="button" onClick={() => setMode('hub')} className="text-sm font-semibold text-[#0F766E] hover:underline mb-6 min-h-[40px] cursor-pointer">
          ← {strings.backToList}
        </button>
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-center">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700 border-b border-slate-100 pb-4 tabular-nums">
            <span>{strings.scoreLabel}: {wordScore}</span>
            <span>{wordIdx + 1} / {WORD_PAIRS.length}</span>
          </div>
          {wordDone ? (
            <div className="py-8">
              <h2 className="font-display text-2xl font-bold text-slate-900">{strings.gameOver}</h2>
              <p className="mt-3 text-5xl font-bold tabular-nums text-[#0F766E]">{wordScore} / {WORD_PAIRS.length * 10}</p>
              <button type="button" onClick={startWords} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
                <RotateCcw className="h-4 w-4" />
                {strings.playAgain}
              </button>
            </div>
          ) : (
            <div className="py-6">
              <p className="text-sm text-slate-500">Match the English word</p>
              <p className="mt-2 font-display text-4xl font-bold text-slate-900">{current.en}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {displayChoices.map((opt) => (
                  <button key={opt.id} type="button" onClick={() => handleWordChoice(opt.id)} className="rounded-xl border border-slate-200 bg-slate-50 py-5 text-xl font-semibold text-slate-900 transition hover:border-[#0F766E] hover:bg-[#F0FDFA] min-h-[68px] cursor-pointer">
                    {opt[targetLang]}
                  </button>
                ))}
              </div>
              {wordFeedback && <p className="mt-5 text-sm font-semibold text-[#0F766E]">{wordFeedback}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'sorter') {
    const item = SORTER_ITEMS[sortIdx];
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <button type="button" onClick={() => setMode('hub')} className="text-sm font-semibold text-[#0F766E] hover:underline mb-6 min-h-[40px] cursor-pointer">
          ← {strings.backToList}
        </button>
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-center">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700 border-b border-slate-100 pb-4 tabular-nums">
            <span>{strings.scoreLabel}: {sortScore}</span>
            <span>{sortIdx + 1} / {SORTER_ITEMS.length}</span>
          </div>
          {sortDone ? (
            <div className="py-8">
              <h2 className="font-display text-2xl font-bold text-slate-900">{strings.gameOver}</h2>
              <p className="mt-3 text-5xl font-bold tabular-nums text-[#0F766E]">{sortScore} / {SORTER_ITEMS.length * 10}</p>
              <button type="button" onClick={startSorter} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
                <RotateCcw className="h-4 w-4" />
                {strings.playAgain}
              </button>
            </div>
          ) : (
            <div className="py-6">
              <p className="text-sm text-slate-500">Living or Non-Living?</p>
              <p className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-900">{item.name[lang]}</p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button type="button" onClick={() => handleSort('living')} className="rounded-xl border border-emerald-300 bg-emerald-50 py-5 text-lg font-bold text-emerald-950 transition hover:bg-emerald-100 min-h-[68px] cursor-pointer">
                  Living Thing
                </button>
                <button type="button" onClick={() => handleSort('nonliving')} className="rounded-xl border border-slate-300 bg-slate-100 py-5 text-lg font-bold text-slate-900 transition hover:bg-slate-200 min-h-[68px] cursor-pointer">
                  Non-Living Thing
                </button>
              </div>
              {sortMsg && <p className="mt-5 text-sm font-semibold text-[#0F766E]">{sortMsg}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'memory') {
    const won = matched.length === 4;
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <button type="button" onClick={() => setMode('hub')} className="text-sm font-semibold text-[#0F766E] hover:underline mb-6 min-h-[40px] cursor-pointer">
          ← {strings.backToList}
        </button>
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between text-sm font-semibold text-slate-700 border-b border-slate-100 pb-4 tabular-nums">
            <span>{strings.pairsFoundLabel}: {matched.length} / 4</span>
            <span>{strings.movesLabel}: {moves}</span>
          </div>

          {won ? (
            <div className="py-8 text-center">
              <h2 className="font-display text-2xl font-bold text-slate-900">{strings.gameOver}</h2>
              <p className="mt-2 text-base text-slate-600 tabular-nums">{strings.movesLabel}: {moves}</p>
              <button type="button" onClick={startMemory} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
                <RotateCcw className="h-4 w-4" />
                {strings.playAgain}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {deck.map((card) => {
                const isUp = flipped.includes(card.uid) || matched.includes(card.pairId);
                const isDone = matched.includes(card.pairId);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleFlipCard(card)}
                    className={`h-24 rounded-xl border text-base font-bold transition min-h-[88px] cursor-pointer ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : isUp
                        ? 'border-[#0F766E] bg-[#F0FDFA] text-slate-900'
                        : 'border-slate-200 bg-slate-800 text-white hover:bg-slate-700'
                    }`}
                  >
                    {isUp ? card.label : '?'}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">{strings.gamesHeading}</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">{strings.gamesSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0284C7] text-white mb-4">
              <Calculator className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Math Sprint</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              45-second challenge adapted for {strings.classLabel} {selectedClass}.
            </p>
            <p className="mt-3 text-sm font-medium text-[#0F766E] tabular-nums">
              {strings.bestScore}: {progress.gameHighScores['math-sprint'] ?? 0}
            </p>
          </div>
          <button type="button" onClick={startMath} className="mt-6 w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
            {strings.playNow}
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D97706] text-white mb-4">
              <Languages className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Word Match</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Match English words with Kannada, Hindi, or Urdu meanings.
            </p>
            <p className="mt-3 text-sm font-medium text-[#0F766E] tabular-nums">
              {strings.bestScore}: {progress.gameHighScores['word-match'] ?? 0}
            </p>
          </div>
          <button type="button" onClick={startWords} className="mt-6 w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
            {strings.playNow}
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0F766E] text-white mb-4">
              <Leaf className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Living vs Non-Living</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sort familiar village objects, animals, and plants.
            </p>
            <p className="mt-3 text-sm font-medium text-[#0F766E] tabular-nums">
              {strings.bestScore}: {progress.gameHighScores['nature-sorter'] ?? 0}
            </p>
          </div>
          <button type="button" onClick={startSorter} className="mt-6 w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
            {strings.playNow}
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#4338CA] text-white mb-4">
              <Grid2X2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">{strings.memoryFlipTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{strings.memoryFlipDesc}</p>
            <p className="mt-3 text-sm font-medium text-[#0F766E] tabular-nums">
              {strings.bestScore}: {progress.gameHighScores['memory-flip'] ?? 0}
            </p>
          </div>
          <button type="button" onClick={startMemory} className="mt-6 w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] cursor-pointer">
            {strings.playNow}
          </button>
        </div>
      </div>
    </div>
  );
}
