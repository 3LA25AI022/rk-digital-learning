import { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { ALL_VIDEOS } from '../data/catalog';
import { SUBJECTS } from '../data/curriculumMeta';
import { UIStrings, pickList, pickText } from '../i18n/translations';
import { Language, StudentProgressRecord, VideoChapter } from '../types/learning';

interface VideosViewProps {
  lang: Language;
  strings: UIStrings;
  progress: StudentProgressRecord;
  onMarkWatched: (videoId: string) => void;
}

function VisualStage({ type }: { type: VideoChapter['visualType'] }) {
  if (type === 'counting') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Counting marigold flowers from 1 to 10">
        <rect width="420" height="200" fill="#F0FDFA" rx="12" />
        {Array.from({ length: 10 }).map((_, idx) => {
          const x = 60 + (idx % 5) * 75;
          const y = idx < 5 ? 65 : 135;
          return (
            <g key={idx} transform={`translate(${x}, ${y})`}>
              <circle r="22" fill="#F59E0B" />
              <circle r="10" fill="#FEF3C7" />
              <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#78350F">{idx + 1}</text>
            </g>
          );
        })}
      </svg>
    );
  }
  if (type === 'shapes') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Circle, Triangle, Square and Rectangle shapes">
        <rect width="420" height="200" fill="#FFFBEB" rx="12" />
        <circle cx="75" cy="100" r="38" fill="#0F766E" />
        <polygon points="175,58 135,138 215,138" fill="#D97706" />
        <rect x="242" y="65" width="70" height="70" fill="#0284C7" rx="4" />
        <rect x="332" y="75" width="66" height="50" fill="#4338CA" rx="4" />
      </svg>
    );
  }
  if (type === 'plant') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Diagram of roots, stem, leaves, and sun">
        <rect width="420" height="200" fill="#F0F9FF" rx="12" />
        <circle cx="350" cy="48" r="24" fill="#F59E0B" />
        <rect x="0" y="142" width="420" height="58" fill="#92400E" opacity="0.22" />
        <path d="M210 142 L210 72" stroke="#0F766E" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="182" cy="96" rx="28" ry="12" transform="rotate(-24 182 96)" fill="#059669" />
        <ellipse cx="238" cy="84" rx="28" ry="12" transform="rotate(24 238 84)" fill="#10B981" />
        <path d="M210 142 C195 162 175 168 160 176 M210 142 C222 162 242 170 258 178 M210 142 L210 180" stroke="#78350F" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'water') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Water cycle with sun, cloud, rain, and pond">
        <rect width="420" height="200" fill="#F0F9FF" rx="12" />
        <circle cx="70" cy="48" r="22" fill="#F59E0B" />
        <path d="M230 62 C230 44 258 38 272 52 C292 40 318 54 316 74 L232 74 Z" fill="#64748B" opacity="0.65" />
        {[248, 270, 292].map((rx) => (
          <line key={rx} x1={rx} y1="86" x2={rx - 6} y2="118" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        ))}
        <ellipse cx="210" cy="164" rx="150" ry="20" fill="#0EA5E9" opacity="0.55" />
        <path d="M125 135 Q138 98 165 78" stroke="#0F766E" strokeWidth="3" strokeDasharray="6 6" fill="none" />
      </svg>
    );
  }
  if (type === 'fraction') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Fraction circle showing one half and one quarter">
        <rect width="420" height="200" fill="#F0FDFA" rx="12" />
        <g transform="translate(130, 100)">
          <circle r="56" fill="#E2E8F0" />
          <path d="M0,0 L0,-56 A56,56 0 0,1 0,56 Z" fill="#0F766E" />
          <text y="76" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0F172A">1 / 2</text>
        </g>
        <g transform="translate(290, 100)">
          <circle r="56" fill="#E2E8F0" />
          <path d="M0,0 L0,-56 A56,56 0 0,1 56,0 Z" fill="#D97706" />
          <line x1="-56" y1="0" x2="56" y2="0" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="0" y1="-56" x2="0" y2="56" stroke="#FFFFFF" strokeWidth="3" />
          <text y="76" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0F172A">1 / 4</text>
        </g>
      </svg>
    );
  }
  if (type === 'story') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Summer sun, monsoon cloud, and winter hills">
        <rect width="420" height="200" fill="#FFFBEB" rx="12" />
        <circle cx="85" cy="70" r="28" fill="#F59E0B" />
        <path d="M180 78 C180 56 212 52 226 66 C248 54 274 70 272 90 L182 90 Z" fill="#0284C7" opacity="0.75" />
        <line x1="205" y1="100" x2="198" y2="128" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <line x1="238" y1="100" x2="231" y2="128" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        <polygon points="295,152 342,76 392,152" fill="#0F766E" opacity="0.7" />
        <polygon points="326,101 342,76 359,101" fill="#FFFFFF" />
      </svg>
    );
  }
  if (type === 'india') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Compass rose showing North, South, East, and West">
        <rect width="420" height="200" fill="#EEF2FF" rx="12" />
        <circle cx="210" cy="100" r="62" fill="#FFFFFF" stroke="#4338CA" strokeWidth="3" />
        <polygon points="210,44 222,100 198,100" fill="#DC2626" />
        <polygon points="210,156 222,100 198,100" fill="#64748B" />
        <text x="210" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E293B">N</text>
        <text x="210" y="182" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E293B">S</text>
        <text x="292" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E293B">E</text>
        <text x="128" y="105" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E293B">W</text>
      </svg>
    );
  }
  if (type === 'food') {
    return (
      <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Balanced meal plate with greens, grains, and pulses">
        <rect width="420" height="200" fill="#F0FDFA" rx="12" />
        <circle cx="210" cy="100" r="68" fill="#FFFFFF" stroke="#0F766E" strokeWidth="4" />
        <path d="M210,100 L210,40 A60,60 0 0,1 268,118 Z" fill="#10B981" />
        <path d="M210,100 L268,118 A60,60 0 0,1 160,134 Z" fill="#F59E0B" />
        <path d="M210,100 L160,134 A60,60 0 0,1 210,40 Z" fill="#0284C7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 420 200" className="w-full h-full" role="img" aria-label="Solar system planets orbiting the Sun">
      <rect width="420" height="200" fill="#0F172A" rx="12" />
      <circle cx="58" cy="100" r="28" fill="#F59E0B" />
      {[75, 115, 160, 205, 260, 310].map((r, i) => (
        <circle key={r} cx="58" cy="100" r={r} fill="none" stroke="#334155" strokeWidth="1.5" opacity={i % 2 === 0 ? 0.9 : 0.6} />
      ))}
      <circle cx="133" cy="100" r="5" fill="#94A3B8" />
      <circle cx="173" cy="100" r="8" fill="#FCD34D" />
      <circle cx="218" cy="100" r="10" fill="#0EA5E9" />
      <circle cx="263" cy="100" r="7" fill="#EF4444" />
      <circle cx="318" cy="100" r="18" fill="#D97706" />
      <ellipse cx="368" cy="100" rx="22" ry="6" fill="none" stroke="#FDE68A" strokeWidth="3" />
      <circle cx="368" cy="100" r="12" fill="#EAB308" />
    </svg>
  );
}

export function VideosView({ lang, strings, progress, onMarkWatched }: VideosViewProps) {
  const [selectedVideoId, setSelectedVideoId] = useState(ALL_VIDEOS[0].id);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const video = ALL_VIDEOS.find((v) => v.id === selectedVideoId) || ALL_VIDEOS[0];
  const chapter = video.chapters[chapterIdx] || video.chapters[0];
  const isWatched = progress.watchedVideoIds.includes(video.id);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      if (chapterIdx + 1 < video.chapters.length) {
        setChapterIdx((c) => c + 1);
      } else {
        setIsPlaying(false);
        onMarkWatched(video.id);
      }
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [isPlaying, chapterIdx, video, onMarkWatched]);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const toggleReadAloud = () => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(pickText(chapter.narration, lang));
    const localeMap: Record<Language, string> = {
      en: 'en-IN',
      kn: 'kn-IN',
      hi: 'hi-IN',
      ur: 'ur-PK',
    };
    utterance.lang = localeMap[lang];
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          {strings.videosHeading}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">{strings.videosSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Interactive Player Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
            <div className="aspect-[21/10] w-full overflow-hidden rounded-xl">
              <VisualStage type={chapter.visualType} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {strings.classLabel} {video.classLevel} · {strings.chapterLabel} {chapterIdx + 1}/{video.chapters.length}
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-1">
                  {pickText(chapter.title, lang)}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[42px] cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isPlaying ? strings.pauseLesson : strings.playLesson}
                </button>
                <button
                  type="button"
                  onClick={toggleReadAloud}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[42px] cursor-pointer"
                >
                  {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  {isSpeaking ? strings.stopReading : strings.readAloud}
                </button>
                <button
                  type="button"
                  onClick={() => onMarkWatched(video.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium min-h-[42px] cursor-pointer ${
                    isWatched
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {isWatched ? strings.watched : strings.markWatched}
                </button>
              </div>
            </div>

            <p className="text-base leading-relaxed text-slate-700 max-w-prose">
              {pickText(chapter.narration, lang)}
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-500 mb-2">{strings.keyPoints}</p>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc list-inside">
                {pickList(chapter.keyPoints, lang).map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>

            {video.chapters.length > 1 && (
              <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {video.chapters.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setChapterIdx(idx);
                    }}
                    className={`rounded-lg px-3.5 py-2 text-sm font-medium min-h-[40px] cursor-pointer ${
                      chapterIdx === idx ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {idx + 1}. {pickText(ch.title, lang)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Playlist Column */}
        <aside className="lg:col-span-4 space-y-3">
          {ALL_VIDEOS.map((v) => {
            const subj = SUBJECTS.find((s) => s.id === v.subject);
            const active = v.id === video.id;
            const watched = progress.watchedVideoIds.includes(v.id);
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  stopSpeech();
                  setIsPlaying(false);
                  setSelectedVideoId(v.id);
                  setChapterIdx(0);
                }}
                className={`w-full rounded-xl border p-4 text-start transition cursor-pointer ${
                  active
                    ? 'border-[#0F766E] bg-[#F0FDFA]'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <p className="text-xs font-medium text-slate-500">
                  {strings.classLabel} {v.classLevel} · {subj ? pickText(subj.name, lang) : v.subject} · {v.durationLabel}
                  {watched ? ` · ${strings.watched}` : ''}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  {pickText(v.title, lang)}
                </h3>
              </button>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
