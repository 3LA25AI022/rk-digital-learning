import { ClassLevel, StudentProgressRecord } from '../types/learning';

export interface SampleClassRosterRow {
  classLevel: ClassLevel;
  enrolled: number;
  activeThisWeek: number;
  avgQuizPercent: number;
  lessonsCompletedAvg: number;
  offlineReadyDevices: number;
  topSubject: {
    en: string;
    kn: string;
    hi: string;
    ur: string;
  };
}

/**
 * Clearly-labeled sample dataset for demonstrating student progress tracking
 * and the teacher classroom overview without any connected cloud database.
 */
export const SAMPLE_STUDENT_PROGRESS: StudentProgressRecord = {
  studentDisplayName: 'Ananya K. (Sample Student)',
  preferredLanguage: 'en',
  selectedClass: 4,
  completedLessonIds: [
    'c1-math-counting',
    'c2-math-addsub',
    'c3-science-plants',
    'c3-math-mult',
    'c4-math-fractions',
    'c4-science-water',
    'c4-english-stories',
    'c5-social-india',
  ],
  watchedVideoIds: ['vid-c1-counting', 'vid-c3-plants', 'vid-c4-fractions'],
  downloadedNoteIds: ['note-c3-sci', 'note-c4-math', 'note-c4-eng'],
  cachedLessonIds: ['c4-math-fractions', 'c4-science-water', 'c4-english-stories', 'c3-science-plants'],
  quizAttempts: [
    {
      id: 'sample_q1',
      quizId: 'quiz-c4-water-frac',
      classLevel: 4,
      subject: 'science',
      score: 4,
      total: 4,
      percentage: 100,
      completedAt: '2026-12-22T09:15:00.000Z',
    },
    {
      id: 'sample_q2',
      quizId: 'quiz-c4-math-lang',
      classLevel: 4,
      subject: 'math',
      score: 3,
      total: 4,
      percentage: 75,
      completedAt: '2026-12-21T10:30:00.000Z',
    },
    {
      id: 'sample_q3',
      quizId: 'quiz-c3-plants-mult',
      classLevel: 3,
      subject: 'science',
      score: 3,
      total: 3,
      percentage: 100,
      completedAt: '2026-12-19T14:20:00.000Z',
    },
    {
      id: 'sample_q4',
      quizId: 'quiz-c5-india-eng',
      classLevel: 5,
      subject: 'social',
      score: 2,
      total: 3,
      percentage: 67,
      completedAt: '2026-12-18T11:05:00.000Z',
    },
    {
      id: 'sample_q5',
      quizId: 'quiz-c2-addsub',
      classLevel: 2,
      subject: 'math',
      score: 3,
      total: 3,
      percentage: 100,
      completedAt: '2026-12-16T09:50:00.000Z',
    },
  ],
  gameHighScores: {
    'math-sprint': 110,
    'word-match': 60,
    'nature-sorter': 80,
    'memory-flip': 60,
  },
  lastActiveDate: new Date().toISOString().slice(0, 10),
  streakDays: 6,
};

export const SAMPLE_CLASSROOM_ROSTER: SampleClassRosterRow[] = [
  {
    classLevel: 1,
    enrolled: 24,
    activeThisWeek: 21,
    avgQuizPercent: 84,
    lessonsCompletedAvg: 3.1,
    offlineReadyDevices: 4,
    topSubject: { en: 'Mathematics', kn: 'ಗಣಿತ', hi: 'गणित', ur: 'ریاضی' },
  },
  {
    classLevel: 2,
    enrolled: 26,
    activeThisWeek: 23,
    avgQuizPercent: 81,
    lessonsCompletedAvg: 3.4,
    offlineReadyDevices: 5,
    topSubject: { en: 'Regional Language', kn: 'ಕನ್ನಡ', hi: 'हिन्दी', ur: 'اردو' },
  },
  {
    classLevel: 3,
    enrolled: 29,
    activeThisWeek: 26,
    avgQuizPercent: 78,
    lessonsCompletedAvg: 3.8,
    offlineReadyDevices: 6,
    topSubject: { en: 'Science & EVS', kn: 'ವಿಜ್ಞಾನ', hi: 'विज्ञान', ur: 'سائنس' },
  },
  {
    classLevel: 4,
    enrolled: 28,
    activeThisWeek: 25,
    avgQuizPercent: 86,
    lessonsCompletedAvg: 4.0,
    offlineReadyDevices: 6,
    topSubject: { en: 'Mathematics', kn: 'ಗಣಿತ', hi: 'गणित', ur: 'ریاضی' },
  },
  {
    classLevel: 5,
    enrolled: 31,
    activeThisWeek: 27,
    avgQuizPercent: 74,
    lessonsCompletedAvg: 3.2,
    offlineReadyDevices: 5,
    topSubject: { en: 'Social Studies', kn: 'ಸಮಾಜ ವಿಜ್ಞಾನ', hi: 'सामाजिक अध्ययन', ur: 'سماجی علوم' },
  },
  {
    classLevel: 6,
    enrolled: 27,
    activeThisWeek: 22,
    avgQuizPercent: 79,
    lessonsCompletedAvg: 3.5,
    offlineReadyDevices: 4,
    topSubject: { en: 'Science & EVS', kn: 'ವಿಜ್ಞಾನ', hi: 'विज्ञान', ur: 'سائنس' },
  },
  {
    classLevel: 7,
    enrolled: 25,
    activeThisWeek: 21,
    avgQuizPercent: 76,
    lessonsCompletedAvg: 3.7,
    offlineReadyDevices: 5,
    topSubject: { en: 'Mathematics', kn: 'ಗಣಿತ', hi: 'गणित', ur: 'ریاضی' },
  },
];
