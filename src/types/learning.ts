export type Language = 'en' | 'kn' | 'hi' | 'ur';

export type ClassLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type SubjectId = 'math' | 'science' | 'english' | 'regional' | 'social';

export type AppView =
  | 'home'
  | 'class'
  | 'subjects'
  | 'quizzes'
  | 'games'
  | 'videos'
  | 'notes'
  | 'progress'
  | 'teachers';

export interface LocalizedText {
  en: string;
  kn: string;
  hi: string;
  ur: string;
}

export interface LocalizedList {
  en: string[];
  kn: string[];
  hi: string[];
  ur: string[];
}

export interface SubjectMeta {
  id: SubjectId;
  name: LocalizedText;
  description: LocalizedText;
  classes: ClassLevel[];
  accentHex: string;
  softBg: string;
  image?: string;
}

export interface LessonItem {
  id: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  title: LocalizedText;
  summary: LocalizedText;
  durationMinutes: number;
  objectives: LocalizedList;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
    example?: LocalizedText;
  }[];
  activityPrompt: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedList;
  correctIndex: number;
  explanation: LocalizedText;
}

export interface QuizPack {
  id: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  title: LocalizedText;
  questions: QuizQuestion[];
}

export interface VideoChapter {
  title: LocalizedText;
  narration: LocalizedText;
  visualType: 'counting' | 'shapes' | 'plant' | 'water' | 'solar' | 'fraction' | 'story' | 'india' | 'grammar' | 'food';
  keyPoints: LocalizedList;
}

export interface VideoLesson {
  id: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  title: LocalizedText;
  durationLabel: string;
  chapters: VideoChapter[];
}

export interface StudyNote {
  id: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  title: LocalizedText;
  summary: LocalizedText;
  pages: number;
  bullets: LocalizedList;
  practiceQuestions: LocalizedList;
}

export interface TeacherLessonPlan {
  id: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  title: LocalizedText;
  durationMinutes: number;
  learningGoal: LocalizedText;
  materialsNeeded: LocalizedList;
  steps: LocalizedList;
  assessmentTip: LocalizedText;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

export interface StudentProgressRecord {
  studentDisplayName: string;
  preferredLanguage: Language;
  selectedClass: ClassLevel;
  completedLessonIds: string[];
  watchedVideoIds: string[];
  downloadedNoteIds: string[];
  cachedLessonIds: string[];
  quizAttempts: QuizAttempt[];
  gameHighScores: Record<string, number>;
  lastActiveDate: string;
  streakDays: number;
  isSampleData?: boolean;
}
