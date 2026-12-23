import { SAMPLE_STUDENT_PROGRESS } from '../data/sampleProgress';
import { ClassLevel, Language, LessonItem, QuizAttempt, StudentProgressRecord } from '../types/learning';

const STORAGE_KEY = 'rk_digital_learning_progress_v1';
const OFFLINE_CACHE_KEY = 'rk_digital_learning_cached_lessons_v1';
const CACHE_BUCKET_NAME = 'rk-digital-lessons-v1';

/**
 * Repository contract designed for seamless future migration to Firebase Firestore.
 * Swap `localDataRepository` with a Firestore-backed implementation once Firebase
 * Authentication and Firestore are provisioned for the project.
 */
export interface LearningDataRepository {
  getProgress(): StudentProgressRecord;
  saveProgress(record: StudentProgressRecord): StudentProgressRecord;
  updatePreferences(lang: Language, classLevel: ClassLevel): StudentProgressRecord;
  updateStudentName(name: string): StudentProgressRecord;
  toggleLessonComplete(lessonId: string): StudentProgressRecord;
  markVideoWatched(videoId: string): StudentProgressRecord;
  markNoteDownloaded(noteId: string): StudentProgressRecord;
  recordQuizAttempt(attempt: Omit<QuizAttempt, 'id' | 'completedAt' | 'percentage'>): StudentProgressRecord;
  recordGameScore(gameId: string, score: number): StudentProgressRecord;
  cacheLessonOffline(lesson: LessonItem): Promise<StudentProgressRecord>;
  removeCachedLesson(lessonId: string): Promise<StudentProgressRecord>;
  getCachedLessons(): LessonItem[];
  clearAllOfflineCache(): Promise<StudentProgressRecord>;
  loadSampleProgress(): StudentProgressRecord;
  resetProgress(): StudentProgressRecord;
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function createDefaultProgress(): StudentProgressRecord {
  return {
    studentDisplayName: '',
    preferredLanguage: 'en',
    selectedClass: 3,
    completedLessonIds: [],
    watchedVideoIds: [],
    downloadedNoteIds: [],
    cachedLessonIds: [],
    quizAttempts: [],
    gameHighScores: {},
    lastActiveDate: getTodayIso(),
    streakDays: 1,
  };
}

function updateStreak(record: StudentProgressRecord): StudentProgressRecord {
  const today = getTodayIso();
  if (record.lastActiveDate === today) {
    return record;
  }
  const previous = new Date(record.lastActiveDate);
  const now = new Date(today);
  const diffDays = Math.round((now.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24));
  return {
    ...record,
    lastActiveDate: today,
    streakDays: diffDays === 1 ? record.streakDays + 1 : 1,
  };
}

function readStoredLessons(): Record<string, LessonItem> {
  try {
    const raw = localStorage.getItem(OFFLINE_CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, LessonItem>;
  } catch {
    return {};
  }
}

function writeStoredLessons(map: Record<string, LessonItem>): void {
  try {
    localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(map));
  } catch {
    // Storage quota exceeded — ignore gracefully
  }
}

export const localDataRepository: LearningDataRepository = {
  getProgress(): StudentProgressRecord {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultProgress();
      const parsed = JSON.parse(raw) as Partial<StudentProgressRecord>;
      return {
        ...createDefaultProgress(),
        ...parsed,
      };
    } catch {
      return createDefaultProgress();
    }
  },

  saveProgress(record: StudentProgressRecord): StudentProgressRecord {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write failures in private browsing
    }
    return record;
  },

  updatePreferences(lang: Language, classLevel: ClassLevel): StudentProgressRecord {
    const current = this.getProgress();
    const updated: StudentProgressRecord = {
      ...current,
      preferredLanguage: lang,
      selectedClass: classLevel,
    };
    return this.saveProgress(updated);
  },

  updateStudentName(name: string): StudentProgressRecord {
    const current = this.getProgress();
    return this.saveProgress({
      ...current,
      studentDisplayName: name.trim().slice(0, 40),
    });
  },

  toggleLessonComplete(lessonId: string): StudentProgressRecord {
    const current = updateStreak(this.getProgress());
    const exists = current.completedLessonIds.includes(lessonId);
    const completedLessonIds = exists
      ? current.completedLessonIds.filter((id) => id !== lessonId)
      : [...current.completedLessonIds, lessonId];
    return this.saveProgress({ ...current, completedLessonIds });
  },

  markVideoWatched(videoId: string): StudentProgressRecord {
    const current = updateStreak(this.getProgress());
    if (current.watchedVideoIds.includes(videoId)) return current;
    return this.saveProgress({
      ...current,
      watchedVideoIds: [...current.watchedVideoIds, videoId],
    });
  },

  markNoteDownloaded(noteId: string): StudentProgressRecord {
    const current = updateStreak(this.getProgress());
    if (current.downloadedNoteIds.includes(noteId)) return current;
    return this.saveProgress({
      ...current,
      downloadedNoteIds: [...current.downloadedNoteIds, noteId],
    });
  },

  recordQuizAttempt(attempt): StudentProgressRecord {
    const current = updateStreak(this.getProgress());
    const percentage = attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `attempt_${Date.now()}`,
      percentage,
      completedAt: new Date().toISOString(),
    };
    const quizAttempts = [newAttempt, ...current.quizAttempts].slice(0, 100);
    return this.saveProgress({ ...current, quizAttempts });
  },

  recordGameScore(gameId: string, score: number): StudentProgressRecord {
    const current = updateStreak(this.getProgress());
    const prev = current.gameHighScores[gameId] ?? 0;
    if (score <= prev) return current;
    return this.saveProgress({
      ...current,
      gameHighScores: {
        ...current.gameHighScores,
        [gameId]: score,
      },
    });
  },

  async cacheLessonOffline(lesson: LessonItem): Promise<StudentProgressRecord> {
    const map = readStoredLessons();
    map[lesson.id] = lesson;
    writeStoredLessons(map);

    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(CACHE_BUCKET_NAME);
        await cache.put(
          `/offline-lesson/${lesson.id}`,
          new Response(JSON.stringify(lesson), {
            headers: { 'Content-Type': 'application/json' },
          })
        );
      } catch {
        // Fallback to localStorage only when Cache API is unavailable
      }
    }

    const current = this.getProgress();
    const cachedLessonIds = current.cachedLessonIds.includes(lesson.id)
      ? current.cachedLessonIds
      : [...current.cachedLessonIds, lesson.id];
    return this.saveProgress({ ...current, cachedLessonIds });
  },

  async removeCachedLesson(lessonId: string): Promise<StudentProgressRecord> {
    const map = readStoredLessons();
    delete map[lessonId];
    writeStoredLessons(map);

    if (typeof caches !== 'undefined') {
      try {
        const cache = await caches.open(CACHE_BUCKET_NAME);
        await cache.delete(`/offline-lesson/${lessonId}`);
      } catch {
        // Ignore cache delete failure
      }
    }

    const current = this.getProgress();
    const cachedLessonIds = current.cachedLessonIds.filter((id) => id !== lessonId);
    return this.saveProgress({ ...current, cachedLessonIds });
  },

  getCachedLessons(): LessonItem[] {
    return Object.values(readStoredLessons());
  },

  async clearAllOfflineCache(): Promise<StudentProgressRecord> {
    try {
      localStorage.removeItem(OFFLINE_CACHE_KEY);
    } catch {
      // Ignore
    }
    if (typeof caches !== 'undefined') {
      try {
        await caches.delete(CACHE_BUCKET_NAME);
      } catch {
        // Ignore
      }
    }
    const current = this.getProgress();
    return this.saveProgress({ ...current, cachedLessonIds: [] });
  },

  loadSampleProgress(): StudentProgressRecord {
    const current = this.getProgress();
    const sample: StudentProgressRecord = {
      ...SAMPLE_STUDENT_PROGRESS,
      preferredLanguage: current.preferredLanguage,
      selectedClass: current.selectedClass,
      isSampleData: true,
    };
    return this.saveProgress(sample);
  },

  resetProgress(): StudentProgressRecord {
    const current = this.getProgress();
    const fresh: StudentProgressRecord = {
      ...createDefaultProgress(),
      preferredLanguage: current.preferredLanguage,
      selectedClass: current.selectedClass,
      isSampleData: false,
    };
    return this.saveProgress(fresh);
  },
};

export const dataService = localDataRepository;

export function exportProgressCsv(record: StudentProgressRecord): string {
  const header = ['Student', 'Class', 'Language', 'Completed Lessons', 'Videos Watched', 'Cached Offline Lessons', 'Quiz Attempts', 'Best Quiz %', 'Streak Days'];
  const bestQuiz = record.quizAttempts.reduce((max, a) => Math.max(max, a.percentage), 0);
  const row = [
    record.studentDisplayName || 'Local Student',
    `Class ${record.selectedClass}`,
    record.preferredLanguage.toUpperCase(),
    String(record.completedLessonIds.length),
    String(record.watchedVideoIds.length),
    String(record.cachedLessonIds.length),
    String(record.quizAttempts.length),
    `${bestQuiz}%`,
    String(record.streakDays),
  ];
  const quizRows = record.quizAttempts.map((q) => [
    q.completedAt.slice(0, 10),
    `Class ${q.classLevel}`,
    q.subject,
    `${q.score}/${q.total}`,
    `${q.percentage}%`,
  ]);
  const lines = [
    header.map((c) => `"${c}"`).join(','),
    row.map((c) => `"${c.replace(/"/g, '""')}"`).join(','),
    '',
    '"Date","Class","Subject","Score","Percentage"',
    ...quizRows.map((r) => r.map((c) => `"${c}"`).join(',')),
  ];
  return lines.join('\n');
}
