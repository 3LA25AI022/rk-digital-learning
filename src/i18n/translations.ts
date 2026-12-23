import { Language } from '../types/learning';

export const LANGUAGE_OPTIONS: { code: Language; nativeName: string; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', nativeName: 'English', label: 'English', dir: 'ltr' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', label: 'Kannada', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', label: 'Hindi', dir: 'ltr' },
  { code: 'ur', nativeName: 'اردو', label: 'Urdu', dir: 'rtl' },
];

export interface UIStrings {
  brandName: string;
  navHome: string;
  navSubjects: string;
  navQuizzes: string;
  navGames: string;
  navTeachers: string;
  navProgress: string;
  navVideos: string;
  navNotes: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroTrustNote: string;
  chooseLanguage: string;
  chooseClass: string;
  classLabel: string;
  lowerPrimary: string;
  upperPrimary: string;
  quickAccessTitle: string;
  quickSubjectsDesc: string;
  quickQuizzesDesc: string;
  quickGamesDesc: string;
  quickVideosDesc: string;
  quickNotesDesc: string;
  quickTeachersDesc: string;
  installTitle: string;
  installSubtitle: string;
  installButton: string;
  installedLabel: string;
  iosInstallTitle: string;
  iosInstallStep1: string;
  iosInstallStep2: string;
  offlineBanner: string;
  onlineReady: string;
  studentCorner: string;
  teacherCorner: string;
  allSubjects: string;
  lessonsHeading: string;
  minutesLabel: string;
  openLesson: string;
  closeLesson: string;
  markComplete: string;
  completed: string;
  saveOffline: string;
  savedOffline: string;
  removeOffline: string;
  objectivesHeading: string;
  tryActivity: string;
  exampleLabel: string;
  quizzesHeading: string;
  quizzesSubtitle: string;
  startQuiz: string;
  nextQuestion: string;
  finishQuiz: string;
  retryQuiz: string;
  correctFeedback: string;
  incorrectFeedback: string;
  questionOf: string;
  scoreSummary: string;
  bestScore: string;
  noQuizzesForFilter: string;
  gamesHeading: string;
  gamesSubtitle: string;
  playNow: string;
  scoreLabel: string;
  streakLabel: string;
  timeLeft: string;
  gameOver: string;
  playAgain: string;
  videosHeading: string;
  videosSubtitle: string;
  playLesson: string;
  pauseLesson: string;
  readAloud: string;
  stopReading: string;
  chapterLabel: string;
  keyPoints: string;
  markWatched: string;
  watched: string;
  notesHeading: string;
  notesSubtitle: string;
  downloadNote: string;
  printNote: string;
  pagesLabel: string;
  practiceHeading: string;
  progressHeading: string;
  progressSubtitle: string;
  studentNameLabel: string;
  studentNamePlaceholder: string;
  saveName: string;
  localNoticeTitle: string;
  localNoticeBody: string;
  statLessonsDone: string;
  statQuizzesTaken: string;
  statAvgScore: string;
  statOfflineSaved: string;
  statVideosWatched: string;
  statStreak: string;
  recentQuizzes: string;
  noQuizAttempts: string;
  offlineLessonsList: string;
  noCachedLessons: string;
  exportCsv: string;
  resetProgress: string;
  confirmReset: string;
  cancel: string;
  teachersHeading: string;
  teachersSubtitle: string;
  lessonPlansTab: string;
  worksheetTab: string;
  classroomTab: string;
  materialsNeeded: string;
  teachingSteps: string;
  assessmentTip: string;
  showAnswerKey: string;
  hideAnswerKey: string;
  printWorksheet: string;
  cacheClassLessons: string;
  clearOfflineCache: string;
  classMasteryHeading: string;
  footerTagline: string;
  footerPrivacyNote: string;
  backToList: string;
  filterBySubject: string;
  openClassPage: string;
  classPageSubtitle: string;
  reviewAnswers: string;
  yourAnswer: string;
  correctAnswer: string;
  loadSampleData: string;
  sampleDataActive: string;
  sampleRosterHeading: string;
  sampleRosterNote: string;
  downloadHtmlNote: string;
  studentDashboardTitle: string;
  teacherDashboardTitle: string;
  allClassesLabel: string;
  noDataYetSampleHint: string;
  enrolledLabel: string;
  activeWeekLabel: string;
  avgScoreCol: string;
  topSubjectCol: string;
  offlineDevicesCol: string;
  memoryFlipTitle: string;
  memoryFlipDesc: string;
  movesLabel: string;
  pairsFoundLabel: string;
}

export const UI_STRINGS: Record<Language, UIStrings> = {
  en: {
    brandName: 'RK Digital Learning',
    navHome: 'Home',
    navSubjects: 'Subjects',
    navQuizzes: 'Quizzes',
    navGames: 'Games',
    navTeachers: 'Teachers',
    navProgress: 'Progress',
    navVideos: 'Videos',
    navNotes: 'Notes',
    heroTitle: 'Joyful digital learning for every village classroom',
    heroSubtitle:
      'Simple, colorful lessons, interactive quizzes, games, videos, and printable notes for Classes 1 to 7 in Kannada, Hindi, Urdu, and English.',
    heroPrimaryCta: 'Start Learning',
    heroSecondaryCta: 'Teacher Tools',
    heroTrustNote: 'Free for Classes 1–7 · Works offline after caching · No login needed',
    chooseLanguage: 'Language',
    chooseClass: 'Select Class',
    classLabel: 'Class',
    lowerPrimary: 'Lower Primary (1–4)',
    upperPrimary: 'Upper Primary (5–7)',
    quickAccessTitle: 'Everything students and teachers need',
    quickSubjectsDesc: 'Illustrated lessons organized by class and subject.',
    quickQuizzesDesc: 'Practice questions with instant answers and scores.',
    quickGamesDesc: 'Fun math, word matching, and science sorting activities.',
    quickVideosDesc: 'Step-by-step animated visual lessons with read-aloud.',
    quickNotesDesc: 'Downloadable study sheets and printable revision notes.',
    quickTeachersDesc: 'Lesson plans, printable worksheets, and offline packs.',
    installTitle: 'Install RK Digital Learning on this device',
    installSubtitle: 'Add to your Android phone, tablet, or computer home screen to open cached lessons even without internet.',
    installButton: 'Install App',
    installedLabel: 'App Installed',
    iosInstallTitle: 'Add to Home Screen on iPhone or iPad',
    iosInstallStep1: 'Tap the Share button in Safari toolbar.',
    iosInstallStep2: 'Scroll down and choose Add to Home Screen.',
    offlineBanner: 'Offline mode — showing saved and cached lessons on this device.',
    onlineReady: 'Online — lessons can be cached for offline study.',
    studentCorner: 'For Students',
    teacherCorner: 'For Teachers',
    allSubjects: 'All Subjects',
    lessonsHeading: 'Subject-wise Learning Materials',
    minutesLabel: 'min',
    openLesson: 'Open Lesson',
    closeLesson: 'Close',
    markComplete: 'Mark Complete',
    completed: 'Completed',
    saveOffline: 'Save Offline',
    savedOffline: 'Saved Offline',
    removeOffline: 'Remove',
    objectivesHeading: 'What you will learn',
    tryActivity: 'Try this classroom activity',
    exampleLabel: 'Example',
    quizzesHeading: 'Interactive Quizzes',
    quizzesSubtitle: 'Pick a quiz for your class. Get immediate feedback, explanations, and save your best score locally.',
    startQuiz: 'Start Quiz',
    nextQuestion: 'Next Question',
    finishQuiz: 'Finish Quiz',
    retryQuiz: 'Try Again',
    correctFeedback: 'Correct!',
    incorrectFeedback: 'Not quite — see the explanation below.',
    questionOf: 'Question',
    scoreSummary: 'Your Score',
    bestScore: 'Best',
    noQuizzesForFilter: 'No quiz matches this filter yet. Try another subject or class.',
    gamesHeading: 'Educational Games & Activities',
    gamesSubtitle: 'Play friendly, touch-ready learning games that automatically adjust to your selected class level.',
    playNow: 'Play Now',
    scoreLabel: 'Score',
    streakLabel: 'Streak',
    timeLeft: 'Time',
    gameOver: 'Round Complete',
    playAgain: 'Play Again',
    videosHeading: 'Visual Video Lessons',
    videosSubtitle: 'Interactive narrated lesson reels designed for low-bandwidth rural schools with optional voice read-aloud.',
    playLesson: 'Auto Play',
    pauseLesson: 'Pause',
    readAloud: 'Read Aloud',
    stopReading: 'Stop Audio',
    chapterLabel: 'Chapter',
    keyPoints: 'Key Takeaways',
    markWatched: 'Mark Watched',
    watched: 'Watched',
    notesHeading: 'Downloadable Study Notes',
    notesSubtitle: 'Save clean revision summaries and practice worksheets for home study or classroom printing.',
    downloadNote: 'Download Note',
    printNote: 'Print Sheet',
    pagesLabel: 'pages',
    practiceHeading: 'Practice Questions',
    progressHeading: 'Student Progress Dashboard',
    progressSubtitle: 'Track lessons finished, quizzes practiced, videos watched, and lessons saved for offline reading.',
    studentNameLabel: 'Student Name (stored locally)',
    studentNamePlaceholder: 'Enter your name',
    saveName: 'Save Name',
    localNoticeTitle: 'Stored on this device only',
    localNoticeBody: 'This app does not use fake logins or claim a cloud database is connected. Progress is saved in browser storage and structured for future Firebase integration.',
    statLessonsDone: 'Lessons Done',
    statQuizzesTaken: 'Quizzes Taken',
    statAvgScore: 'Average Score',
    statOfflineSaved: 'Saved Offline',
    statVideosWatched: 'Videos Watched',
    statStreak: 'Day Streak',
    recentQuizzes: 'Recent Quiz Attempts',
    noQuizAttempts: 'Complete a quiz to see your scores here.',
    offlineLessonsList: 'Cached Offline Lessons',
    noCachedLessons: 'No lessons saved offline yet. Tap "Save Offline" on any lesson.',
    exportCsv: 'Export CSV Report',
    resetProgress: 'Reset Local Data',
    confirmReset: 'Confirm Reset',
    cancel: 'Cancel',
    teachersHeading: 'Teacher Resource Desk',
    teachersSubtitle: 'Structured lesson plans, printable worksheets with answer keys, and offline class packs for government school classrooms.',
    lessonPlansTab: 'Lesson Plans',
    worksheetTab: 'Worksheet Builder',
    classroomTab: 'Device & Offline Pack',
    materialsNeeded: 'Materials Needed',
    teachingSteps: 'Classroom Steps',
    assessmentTip: 'Quick Assessment Tip',
    showAnswerKey: 'Show Answer Key',
    hideAnswerKey: 'Hide Answer Key',
    printWorksheet: 'Print Worksheet',
    cacheClassLessons: 'Cache Class Lessons Offline',
    clearOfflineCache: 'Clear Offline Cache',
    classMasteryHeading: 'Local Progress Overview',
    footerTagline: 'Built for rural government primary & upper primary schools across India.',
    footerPrivacyNote: 'Offline-first · Multilingual · Local storage ready for future Firebase sync.',
    backToList: 'Back to all',
    filterBySubject: 'Subject',
    openClassPage: 'Open Class Page',
    classPageSubtitle: 'All subjects, lessons, quizzes, videos, and downloadable notes for this class.',
    reviewAnswers: 'Review Correct Answers',
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    loadSampleData: 'Load Sample Progress',
    sampleDataActive: 'Showing sample progress data stored locally on this device.',
    sampleRosterHeading: 'Sample Classroom Overview (Classes 1–7)',
    sampleRosterNote: 'Sample reference figures for demonstration only — no cloud database is connected.',
    downloadHtmlNote: 'Printable HTML',
    studentDashboardTitle: 'Student Dashboard',
    teacherDashboardTitle: 'Teacher Dashboard',
    allClassesLabel: 'All Classes',
    noDataYetSampleHint: 'Complete lessons or load sample data to explore charts and progress tracking.',
    enrolledLabel: 'Enrolled',
    activeWeekLabel: 'Active',
    avgScoreCol: 'Avg Quiz',
    topSubjectCol: 'Top Subject',
    offlineDevicesCol: 'Offline Devices',
    memoryFlipTitle: 'Memory Match Cards',
    memoryFlipDesc: 'Flip cards to pair matching words, numbers, and concepts.',
    movesLabel: 'Moves',
    pairsFoundLabel: 'Pairs',
  },
  kn: {
    brandName: 'RK ಡಿಜಿಟಲ್ ಲರ್ನಿಂಗ್',
    navHome: 'ಮುಖಪುಟ',
    navSubjects: 'ವಿಷಯಗಳು',
    navQuizzes: 'ರಸಪ್ರಶ್ನೆ',
    navGames: 'ಆಟಗಳು',
    navTeachers: 'ಶಿಕ್ಷಕರು',
    navProgress: 'ಪ್ರಗತಿ',
    navVideos: 'ವೀಡಿಯೊಗಳು',
    navNotes: 'ಟಿಪ್ಪಣಿಗಳು',
    heroTitle: 'ಪ್ರತಿ ಗ್ರಾಮೀಣ ಶಾಲೆಯ ಮಕ್ಕಳಿಗೂ ಸಂತೋಷದ ಡಿಜಿಟಲ್ ಕಲಿಕೆ',
    heroSubtitle:
      '1 ರಿಂದ 7ನೇ ತರಗತಿಯವರೆಗೆ ಕನ್ನಡ, ಹಿಂದಿ, ಉರ್ದು ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಪಾಠಗಳು, ರಸಪ್ರಶ್ನೆಗಳು, ಶೈಕ್ಷಣಿಕ ಆಟಗಳು, ವೀಡಿಯೊ ಪಾಠಗಳು ಮತ್ತು ಮುದ್ರಿಸಬಹುದಾದ ಟಿಪ್ಪಣಿಗಳು.',
    heroPrimaryCta: 'ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಿ',
    heroSecondaryCta: 'ಶಿಕ್ಷಕರ ವಿಭಾಗ',
    heroTrustNote: '1–7ನೇ ತರಗತಿಗೆ ಉಚಿತ · ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯ · ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ',
    chooseLanguage: 'ಭಾಷೆ',
    chooseClass: 'ತರಗತಿ ಆಯ್ಕೆಮಾಡಿ',
    classLabel: 'ತರಗತಿ',
    lowerPrimary: 'ಕಿರಿಯ ಪ್ರಾಥಮಿಕ (1–4)',
    upperPrimary: 'ಹಿರಿಯ ಪ್ರಾಥಮಿಕ (5–7)',
    quickAccessTitle: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಶಿಕ್ಷಕರಿಗೆ ಬೇಕಾದುದೆಲ್ಲವೂ',
    quickSubjectsDesc: 'ತರಗತಿ ಮತ್ತು ವಿಷಯವಾರು ಚಿತ್ರಸಹಿತ ಪಾಠಗಳು.',
    quickQuizzesDesc: 'ತಕ್ಷಣದ ಉತ್ತರ ಮತ್ತು ಅಂಕಗಳೊಂದಿಗೆ ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು.',
    quickGamesDesc: 'ಗಣಿತ, ಪದ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ವಿಜ್ಞಾನ ಚಟುವಟಿಕೆಗಳು.',
    quickVideosDesc: 'ಧ್ವನಿ ವಾಚನದೊಂದಿಗೆ ಹಂತ-ಹಂತದ ದೃಶ್ಯ ಪಾಠಗಳು.',
    quickNotesDesc: 'ಮನೆ ಅಧ್ಯಯನ ಮತ್ತು ಮುದ್ರಣಕ್ಕೆ ಡೌನ್‌ಲೋಡ್ ಟಿಪ್ಪಣಿಗಳು.',
    quickTeachersDesc: 'ಪಾಠ ಯೋಜನೆಗಳು, ಅಭ್ಯಾಸ ಪತ್ರಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪ್ಯಾಕ್‌ಗಳು.',
    installTitle: 'ಈ ಸಾಧನದಲ್ಲಿ RK ಡಿಜಿಟಲ್ ಲರ್ನಿಂಗ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
    installSubtitle: 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿದ್ದರೂ ಉಳಿಸಿದ ಪಾಠಗಳನ್ನು ಓದಲು ನಿಮ್ಮ Android ಫೋನ್ ಅಥವಾ ಟ್ಯಾಬ್ಲೆಟ್ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ.',
    installButton: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
    installedLabel: 'ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ',
    iosInstallTitle: 'iPhone / iPad ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ',
    iosInstallStep1: 'Safari ಟೂಲ್‌ಬಾರ್‌ನಲ್ಲಿ Share ಬಟನ್ ಒತ್ತಿ.',
    iosInstallStep2: 'ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ Add to Home Screen ಆಯ್ಕೆಮಾಡಿ.',
    offlineBanner: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ ಪಾಠಗಳು ತೋರಿಸಲಾಗುತ್ತಿವೆ.',
    onlineReady: 'ಆನ್‌ಲೈನ್ — ಪಾಠಗಳನ್ನು ಆಫ್‌ಲೈನ್ ಓದಿಗೆ ಉಳಿಸಬಹುದು.',
    studentCorner: 'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ',
    teacherCorner: 'ಶಿಕ್ಷಕರಿಗೆ',
    allSubjects: 'ಎಲ್ಲಾ ವಿಷಯಗಳು',
    lessonsHeading: 'ವಿಷಯವಾರು ಕಲಿಕಾ ಸಾಮಗ್ರಿಗಳು',
    minutesLabel: 'ನಿಮಿಷ',
    openLesson: 'ಪಾಠ ತೆರೆಯಿರಿ',
    closeLesson: 'ಮುಚ್ಚಿ',
    markComplete: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ',
    completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    saveOffline: 'ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ',
    savedOffline: 'ಉಳಿಸಲಾಗಿದೆ',
    removeOffline: 'ತೆಗೆದುಹಾಕಿ',
    objectivesHeading: 'ನೀವು ಕಲಿಯುವ ವಿಷಯಗಳು',
    tryActivity: 'ಈ ಚಟುವಟಿಕೆ ಮಾಡಿ ನೋಡಿ',
    exampleLabel: 'ಉದಾಹರಣೆ',
    quizzesHeading: 'ಸಂವಾದಾತ್ಮಕ ರಸಪ್ರಶ್ನೆಗಳು',
    quizzesSubtitle: 'ನಿಮ್ಮ ತರಗತಿಗೆ ಸೂಕ್ತವಾದ ರಸಪ್ರಶ್ನೆ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಉತ್ತಮ ಅಂಕಗಳನ್ನು ಉಳಿಸಿ.',
    startQuiz: 'ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ',
    nextQuestion: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ',
    finishQuiz: 'ಮುಗಿಸಿ',
    retryQuiz: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    correctFeedback: 'ಸರಿಯಾದ ಉತ್ತರ!',
    incorrectFeedback: 'ಸರಿಯಾಗಿಲ್ಲ — ಕೆಳಗಿನ ವಿವರಣೆ ಓದಿ.',
    questionOf: 'ಪ್ರಶ್ನೆ',
    scoreSummary: 'ನಿಮ್ಮ ಅಂಕಗಳು',
    bestScore: 'ಅತ್ಯುತ್ತಮ',
    noQuizzesForFilter: 'ಈ ಆಯ್ಕೆಗೆ ರಸಪ್ರಶ್ನೆ ಲಭ್ಯವಿಲ್ಲ. ಬೇರೆ ವಿಷಯ ಆಯ್ಕೆಮಾಡಿ.',
    gamesHeading: 'ಶೈಕ್ಷಣಿಕ ಆಟಗಳು ಮತ್ತು ಚಟುವಟಿಕೆಗಳು',
    gamesSubtitle: 'ನಿಮ್ಮ ತರಗತಿಗೆ ತಕ್ಕಂತೆ ಬದಲಾಗುವ ಸರಳ ಮತ್ತು ಮೋಜಿನ ಕಲಿಕಾ ಆಟಗಳು.',
    playNow: 'ಆಟ ಆಡಿ',
    scoreLabel: 'ಅಂಕ',
    streakLabel: 'ಸತತ ಸರಿ',
    timeLeft: 'ಸಮಯ',
    gameOver: 'ಸುತ್ತು ಮುಗಿಯಿತು',
    playAgain: 'ಮತ್ತೆ ಆಡಿ',
    videosHeading: 'ದೃಶ್ಯ ವೀಡಿಯೊ ಪಾಠಗಳು',
    videosSubtitle: 'ಕಡಿಮೆ ಇಂಟರ್ನೆಟ್‌ನಲ್ಲೂ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುವ ಧ್ವನಿ ಸಹಿತ ಪಾಠಗಳು.',
    playLesson: 'ಸ್ವಯಂ ಪ್ಲೇ',
    pauseLesson: 'ನಿಲ್ಲಿಸಿ',
    readAloud: 'ಓದಿ ಕೇಳಿಸಿ',
    stopReading: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    chapterLabel: 'ಅಧ್ಯಾಯ',
    keyPoints: 'ಮುಖ್ಯ ಅಂಶಗಳು',
    markWatched: 'ನೋಡಲಾಗಿದೆ',
    watched: 'ನೋಡಲಾಗಿದೆ',
    notesHeading: 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದಾದ ಟಿಪ್ಪಣಿಗಳು',
    notesSubtitle: 'ಮನೆ ಅಧ್ಯಯನ ಮತ್ತು ತರಗತಿ ಮುದ್ರಣಕ್ಕಾಗಿ ಸರಳ ಸಾರಾಂಶಗಳು.',
    downloadNote: 'ಟಿಪ್ಪಣಿ ಡೌನ್‌ಲೋಡ್',
    printNote: 'ಮುದ್ರಿಸಿ',
    pagesLabel: 'ಪುಟಗಳು',
    practiceHeading: 'ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು',
    progressHeading: 'ವಿದ್ಯಾರ್ಥಿ ಪ್ರಗತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    progressSubtitle: 'ಪೂರ್ಣಗೊಂಡ ಪಾಠಗಳು, ರಸಪ್ರಶ್ನೆ ಅಂಕಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪಾಠಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ.',
    studentNameLabel: 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು (ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ)',
    studentNamePlaceholder: 'ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ',
    saveName: 'ಹೆಸರು ಉಳಿಸಿ',
    localNoticeTitle: 'ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ',
    localNoticeBody: 'ಈ ಆ್ಯಪ್‌ನಲ್ಲಿ ನಕಲಿ ಲಾಗಿನ್ ಅಥವಾ ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕವಿಲ್ಲ. ಮುಂದಿನ ದಿನಗಳಲ್ಲಿ Firebase ಜೋಡಣೆಗೆ ಅನುಕೂಲವಾಗುವಂತೆ ಪ್ರಗತಿ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
    statLessonsDone: 'ಪೂರ್ಣ ಪಾಠಗಳು',
    statQuizzesTaken: 'ರಸಪ್ರಶ್ನೆಗಳು',
    statAvgScore: 'ಸರಾಸರಿ ಅಂಕ',
    statOfflineSaved: 'ಆಫ್‌ಲೈನ್ ಪಾಠ',
    statVideosWatched: 'ನೋಡಿದ ವೀಡಿಯೊ',
    statStreak: 'ದಿನದ ಸರಣಿ',
    recentQuizzes: 'ಇತ್ತೀಚಿನ ರಸಪ್ರಶ್ನೆಗಳು',
    noQuizAttempts: 'ನಿಮ್ಮ ಅಂಕಗಳನ್ನು ನೋಡಲು ಒಂದು ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
    offlineLessonsList: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ಪಾಠಗಳು',
    noCachedLessons: 'ಇನ್ನೂ ಯಾವ ಪಾಠವನ್ನೂ ಆಫ್‌ಲೈನ್‌ಗೆ ಉಳಿಸಿಲ್ಲ.',
    exportCsv: 'CSV ವರದಿ ಡೌನ್‌ಲೋಡ್',
    resetProgress: 'ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
    confirmReset: 'ಖಚಿತಪಡಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    teachersHeading: 'ಶಿಕ್ಷಕರ ಸಂಪನ್ಮೂಲ ವಿಭಾಗ',
    teachersSubtitle: 'ಪಾಠ ಯೋಜನೆಗಳು, ಉತ್ತರ ಸಹಿತ ಅಭ್ಯಾಸ ಪತ್ರಗಳು ಮತ್ತು ಆಫ್‌ಲೈನ್ ಪಾಠ ಪ್ಯಾಕ್‌ಗಳು.',
    lessonPlansTab: 'ಪಾಠ ಯೋಜನೆಗಳು',
    worksheetTab: 'ಅಭ್ಯಾಸ ಪತ್ರ',
    classroomTab: 'ಆಫ್‌ಲೈನ್ ಪ್ಯಾಕ್',
    materialsNeeded: 'ಬೇಕಾದ ಸಾಮಗ್ರಿಗಳು',
    teachingSteps: 'ತರಗತಿ ಹಂತಗಳು',
    assessmentTip: 'ಮೌಲ್ಯಮಾಪನ ಸಲಹೆ',
    showAnswerKey: 'ಉತ್ತರ ಕೀ ತೋರಿಸಿ',
    hideAnswerKey: 'ಉತ್ತರ ಕೀ ಮರೆಮಾಡಿ',
    printWorksheet: 'ಮುದ್ರಿಸಿ',
    cacheClassLessons: 'ತರಗತಿಯ ಪಾಠಗಳನ್ನು ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ',
    clearOfflineCache: 'ಕ್ಯಾಶ್ ತೆರವುಗೊಳಿಸಿ',
    classMasteryHeading: 'ಸ್ಥಳೀಯ ಪ್ರಗತಿ ವಿವರ',
    footerTagline: 'ಭಾರತದ ಗ್ರಾಮೀಣ ಸರ್ಕಾರಿ ಪ್ರಾಥಮಿಕ ಮತ್ತು ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆಗಳಿಗಾಗಿ.',
    footerPrivacyNote: 'ಆಫ್‌ಲೈನ್ ಪ್ರಥಮ · ಬಹುಭಾಷೆ · ಭವಿಷ್ಯದ Firebase ಜೋಡಣೆಗೆ ಸಿದ್ಧ.',
    backToList: 'ಹಿಂದೆ ಹೋಗಿ',
    filterBySubject: 'ವಿಷಯ',
    openClassPage: 'ತರಗತಿ ಪುಟ ತೆರೆಯಿರಿ',
    classPageSubtitle: 'ಈ ತರಗತಿಯ ಎಲ್ಲಾ ವಿಷಯಗಳು, ಪಾಠಗಳು, ರಸಪ್ರಶ್ನೆ, ವೀಡಿಯೊ ಮತ್ತು ಟಿಪ್ಪಣಿಗಳು.',
    reviewAnswers: 'ಸರಿಯಾದ ಉತ್ತರಗಳನ್ನು ನೋಡಿ',
    yourAnswer: 'ನಿಮ್ಮ ಉತ್ತರ',
    correctAnswer: 'ಸರಿಯಾದ ಉತ್ತರ',
    loadSampleData: 'ಮಾದರಿ ಪ್ರಗತಿ ಲೋಡ್ ಮಾಡಿ',
    sampleDataActive: 'ಈ ಸಾಧನದಲ್ಲಿ ಮಾದರಿ ಪ್ರಗತಿ ಡೇಟಾ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    sampleRosterHeading: 'ಮಾದರಿ ತರಗತಿ ವಿವರ (1–7)',
    sampleRosterNote: 'ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾದರಿ ಅಂಕಿಅಂಶಗಳು — ಯಾವುದೇ ಕ್ಲೌಡ್ ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕವಿಲ್ಲ.',
    downloadHtmlNote: 'ಮುದ್ರಣ HTML',
    studentDashboardTitle: 'ವಿದ್ಯಾರ್ಥಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    teacherDashboardTitle: 'ಶಿಕ್ಷಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    allClassesLabel: 'ಎಲ್ಲಾ ತರಗತಿಗಳು',
    noDataYetSampleHint: 'ಪ್ರಗತಿ ನೋಡಲು ಪಾಠ ಪೂರ್ಣಗೊಳಿಸಿ ಅಥವಾ ಮಾದರಿ ಡೇಟಾ ಲೋಡ್ ಮಾಡಿ.',
    enrolledLabel: 'ದಾಖಲಾದವರು',
    activeWeekLabel: 'ಸಕ್ರಿಯ',
    avgScoreCol: 'ಸರಾಸರಿ',
    topSubjectCol: 'ಉತ್ತಮ ವಿಷಯ',
    offlineDevicesCol: 'ಆಫ್‌ಲೈನ್ ಸಾಧನ',
    memoryFlipTitle: 'ನೆನಪಿನ ಕಾರ್ಡ್ ಆಟ',
    memoryFlipDesc: 'ಹೊಂದಾಣಿಕೆಯಾಗುವ ಪದ ಮತ್ತು ಅರ್ಥಗಳ ಕಾರ್ಡ್ ಜೋಡಿಸಿ.',
    movesLabel: 'ನಡೆಗಳು',
    pairsFoundLabel: 'ಜೋಡಿಗಳು',
  },
  hi: {
    brandName: 'RK डिजिटल लर्निंग',
    navHome: 'होम',
    navSubjects: 'विषय',
    navQuizzes: 'क्विज़',
    navGames: 'खेल',
    navTeachers: 'शिक्षक',
    navProgress: 'प्रगति',
    navVideos: 'वीडियो',
    navNotes: 'नोट्स',
    heroTitle: 'हर गाँव की कक्षा के लिए सरल और रोचक डिजिटल पढ़ाई',
    heroSubtitle:
      'कक्षा 1 से 7 के लिए कन्नड़, हिन्दी, उर्दू और अंग्रेज़ी में चित्र सहित पाठ, क्विज़, शैक्षिक खेल, वीडियो पाठ और प्रिंट करने योग्य नोट्स।',
    heroPrimaryCta: 'पढ़ाई शुरू करें',
    heroSecondaryCta: 'शिक्षक अनुभाग',
    heroTrustNote: 'कक्षा 1–7 के लिए निःशुल्क · ऑफ़लाइन उपलब्ध · लॉगिन ज़रूरी नहीं',
    chooseLanguage: 'भाषा',
    chooseClass: 'कक्षा चुनें',
    classLabel: 'कक्षा',
    lowerPrimary: 'प्राथमिक (1–4)',
    upperPrimary: 'उच्च प्राथमिक (5–7)',
    quickAccessTitle: 'विद्यार्थियों और शिक्षकों के लिए सब कुछ',
    quickSubjectsDesc: 'कक्षा और विषय के अनुसार आसान पाठ।',
    quickQuizzesDesc: 'तुरंत सही उत्तर और स्कोर के साथ अभ्यास क्विज़।',
    quickGamesDesc: 'गणित, शब्द मिलान और विज्ञान छँटाई के मज़ेदार खेल।',
    quickVideosDesc: 'बोलकर सुनाने वाले चरण-दर-चरण वीडियो पाठ।',
    quickNotesDesc: 'घर की पढ़ाई और प्रिंट के लिए नोट्स डाउनलोड करें।',
    quickTeachersDesc: 'पाठ योजनाएँ, वर्कशीट और ऑफ़लाइन पैक।',
    installTitle: 'इस डिवाइस पर RK डिजिटल लर्निंग इंस्टॉल करें',
    installSubtitle: 'बिना इंटरनेट के भी सेव किए गए पाठ पढ़ने के लिए इसे अपने Android फ़ोन या टैबलेट के होम स्क्रीन पर जोड़ें।',
    installButton: 'ऐप इंस्टॉल करें',
    installedLabel: 'इंस्टॉल है',
    iosInstallTitle: 'iPhone / iPad होम स्क्रीन पर जोड़ें',
    iosInstallStep1: 'Safari में Share बटन दबाएँ।',
    iosInstallStep2: 'नीचे स्क्रॉल करके Add to Home Screen चुनें।',
    offlineBanner: 'ऑफ़लाइन मोड — इस डिवाइस पर सेव किए गए पाठ दिखाए जा रहे हैं।',
    onlineReady: 'ऑनलाइन — पाठों को ऑफ़लाइन पढ़ाई के लिए सेव किया जा सकता है।',
    studentCorner: 'विद्यार्थियों के लिए',
    teacherCorner: 'शिक्षकों के लिए',
    allSubjects: 'सभी विषय',
    lessonsHeading: 'विषयवार अध्ययन सामग्री',
    minutesLabel: 'मिनट',
    openLesson: 'पाठ खोलें',
    closeLesson: 'बंद करें',
    markComplete: 'पूरा हुआ लिखें',
    completed: 'पूरा हुआ',
    saveOffline: 'ऑफ़लाइन सेव करें',
    savedOffline: 'सेव हो गया',
    removeOffline: 'हटाएँ',
    objectivesHeading: 'आप क्या सीखेंगे',
    tryActivity: 'यह गतिविधि करके देखें',
    exampleLabel: 'उदाहरण',
    quizzesHeading: 'इंटरैक्टिव क्विज़',
    quizzesSubtitle: 'अपनी कक्षा की क्विज़ चुनें, तुरंत समझें और अपना सबसे अच्छा स्कोर सहेजें।',
    startQuiz: 'क्विज़ शुरू करें',
    nextQuestion: 'अगला प्रश्न',
    finishQuiz: 'समाप्त करें',
    retryQuiz: 'फिर प्रयास करें',
    correctFeedback: 'सही उत्तर!',
    incorrectFeedback: 'कोई बात नहीं — नीचे व्याख्या देखें।',
    questionOf: 'प्रश्न',
    scoreSummary: 'आपका स्कोर',
    bestScore: 'सर्वश्रेष्ठ',
    noQuizzesForFilter: 'इस चयन के लिए क्विज़ नहीं मिली। दूसरा विषय चुनें।',
    gamesHeading: 'शैक्षिक खेल और गतिविधियाँ',
    gamesSubtitle: 'आपकी चुनी हुई कक्षा के अनुसार बदलने वाले आसान और मज़ेदार खेल।',
    playNow: 'अभी खेलें',
    scoreLabel: 'स्कोर',
    streakLabel: 'लगातार सही',
    timeLeft: 'समय',
    gameOver: 'राउंड पूरा हुआ',
    playAgain: 'फिर खेलें',
    videosHeading: 'विज़ुअल वीडियो पाठ',
    videosSubtitle: 'कम इंटरनेट वाले ग्रामीण स्कूलों के लिए बोलने वाले चरण-दर-चरण पाठ।',
    playLesson: 'ऑटो प्ले',
    pauseLesson: 'रोकें',
    readAloud: 'पढ़कर सुनाएँ',
    stopReading: 'आवाज़ रोकें',
    chapterLabel: 'अध्याय',
    keyPoints: 'मुख्य बिंदु',
    markWatched: 'देखा गया लिखें',
    watched: 'देखा गया',
    notesHeading: 'डाउनलोड करने योग्य नोट्स',
    notesSubtitle: 'घर की पढ़ाई और कक्षा में प्रिंट करने के लिए आसान सारांश।',
    downloadNote: 'नोट डाउनलोड करें',
    printNote: 'प्रिंट करें',
    pagesLabel: 'पृष्ठ',
    practiceHeading: 'अभ्यास प्रश्न',
    progressHeading: 'छात्र प्रगति डैशबोर्ड',
    progressSubtitle: 'पूरे पाठ, क्विज़ स्कोर और ऑफ़लाइन सेव की गई सामग्री देखें।',
    studentNameLabel: 'छात्र का नाम (केवल इस डिवाइस पर)',
    studentNamePlaceholder: 'अपना नाम लिखें',
    saveName: 'नाम सेव करें',
    localNoticeTitle: 'केवल इस डिवाइस पर सुरक्षित',
    localNoticeBody: 'इस ऐप में कोई नकली लॉगिन या डेटाबेस कनेक्शन नहीं है। प्रगति ब्राउज़र में सहेजी जाती है और भविष्य में Firebase के लिए तैयार है।',
    statLessonsDone: 'पूरे पाठ',
    statQuizzesTaken: 'कुल क्विज़',
    statAvgScore: 'औसत स्कोर',
    statOfflineSaved: 'ऑफ़लाइन पाठ',
    statVideosWatched: 'देखे गए वीडियो',
    statStreak: 'दिन की निरंतरता',
    recentQuizzes: 'हाल की क्विज़',
    noQuizAttempts: 'स्कोर देखने के लिए कोई क्विज़ पूरी करें।',
    offlineLessonsList: 'ऑफ़लाइन सेव किए गए पाठ',
    noCachedLessons: 'अभी कोई पाठ ऑफ़लाइन सेव नहीं है।',
    exportCsv: 'CSV रिपोर्ट डाउनलोड',
    resetProgress: 'डेटा रीसेट करें',
    confirmReset: 'रीसेट पक्का करें',
    cancel: 'रद्द करें',
    teachersHeading: 'शिक्षक संसाधन डेस्क',
    teachersSubtitle: 'पाठ योजनाएँ, उत्तर कुंजी के साथ वर्कशीट और कक्षा के लिए ऑफ़लाइन पैक।',
    lessonPlansTab: 'पाठ योजनाएँ',
    worksheetTab: 'वर्कशीट बिल्डर',
    classroomTab: 'ऑफ़लाइन पैक',
    materialsNeeded: 'आवश्यक सामग्री',
    teachingSteps: 'पढ़ाने के चरण',
    assessmentTip: 'मूल्यांकन सुझाव',
    showAnswerKey: 'उत्तर कुंजी दिखाएँ',
    hideAnswerKey: 'उत्तर कुंजी छिपाएँ',
    printWorksheet: 'वर्कशीट प्रिंट करें',
    cacheClassLessons: 'कक्षा के पाठ ऑफ़लाइन सेव करें',
    clearOfflineCache: 'कैश साफ़ करें',
    classMasteryHeading: 'स्थानीय प्रगति सारांश',
    footerTagline: 'भारत के ग्रामीण सरकारी प्राथमिक और उच्च प्राथमिक विद्यालयों के लिए।',
    footerPrivacyNote: 'ऑफ़लाइन प्रथम · बहुभाषी · भविष्य में Firebase के लिए तैयार।',
    backToList: 'वापस जाएँ',
    filterBySubject: 'विषय',
    openClassPage: 'कक्षा पेज खोलें',
    classPageSubtitle: 'इस कक्षा के सभी विषय, पाठ, क्विज़, वीडियो और डाउनलोड करने योग्य नोट्स।',
    reviewAnswers: 'सही उत्तर देखें',
    yourAnswer: 'आपका उत्तर',
    correctAnswer: 'सही उत्तर',
    loadSampleData: 'सैंपल प्रगति लोड करें',
    sampleDataActive: 'इस डिवाइस पर सैंपल प्रगति डेटा दिखाया जा रहा है।',
    sampleRosterHeading: 'सैंपल कक्षा सारांश (1–7)',
    sampleRosterNote: 'प्रदर्शन के लिए सैंपल आँकड़े — कोई क्लाउड डेटाबेस जुड़ा नहीं है।',
    downloadHtmlNote: 'प्रिंट HTML',
    studentDashboardTitle: 'छात्र डैशबोर्ड',
    teacherDashboardTitle: 'शिक्षक डैशबोर्ड',
    allClassesLabel: 'सभी कक्षाएँ',
    noDataYetSampleHint: 'चार्ट देखने के लिए पाठ पूरा करें या सैंपल डेटा लोड करें।',
    enrolledLabel: 'छात्र',
    activeWeekLabel: 'सक्रिय',
    avgScoreCol: 'औसत स्कोर',
    topSubjectCol: 'प्रमुख विषय',
    offlineDevicesCol: 'ऑफ़लाइन डिवाइस',
    memoryFlipTitle: 'मेमोरी कार्ड मिलान',
    memoryFlipDesc: 'सही शब्द और अर्थ के कार्ड पलटकर जोड़ी बनाएँ।',
    movesLabel: 'चालें',
    pairsFoundLabel: 'जोड़ियाँ',
  },
  ur: {
    brandName: 'RK ڈیجیٹل لرننگ',
    navHome: 'ہوم',
    navSubjects: 'مضامین',
    navQuizzes: 'کوئز',
    navGames: 'کھیل',
    navTeachers: 'اساتذہ',
    navProgress: 'کارکردگی',
    navVideos: 'ویڈیوز',
    navNotes: 'نوٹس',
    heroTitle: 'ہر دیہی اسکول کے بچوں کے لیے آسان اور خوشگوار ڈیجیٹل تعلیم',
    heroSubtitle:
      'جماعت 1 سے 7 تک کنڑا، ہندی، اردو اور انگریزی میں آسان اسباق، کوئز، تعلیمی کھیل، ویڈیو اسباق اور پرنٹ کے قابل نوٹس۔',
    heroPrimaryCta: 'پڑھائی شروع کریں',
    heroSecondaryCta: 'اساتذہ کا حصہ',
    heroTrustNote: 'جماعت 1–7 کے لیے مفت · آف لائن دستیاب · لاگ ان کی ضرورت نہیں',
    chooseLanguage: 'زبان',
    chooseClass: 'جماعت منتخب کریں',
    classLabel: 'جماعت',
    lowerPrimary: 'ابتدائی (1–4)',
    upperPrimary: 'اعلیٰ ابتدائی (5–7)',
    quickAccessTitle: 'طلبہ اور اساتذہ کے لیے سب کچھ ایک جگہ',
    quickSubjectsDesc: 'جماعت اور مضمون کے لحاظ سے آسان اسباق۔',
    quickQuizzesDesc: 'فوری جوابات اور نمبروں کے ساتھ مشقی کوئز۔',
    quickGamesDesc: 'حساب، الفاظ ملانے اور سائنس کے دلچسپ کھیل۔',
    quickVideosDesc: 'آواز کے ساتھ قدم بہ قدم تعلیمی ویڈیو اسباق۔',
    quickNotesDesc: 'گھر کے مطالعے اور پرنٹ کے لیے نوٹس ڈاؤن لوڈ کریں۔',
    quickTeachersDesc: 'سبق کے منصوبے، ورک شیٹس اور آف لائن پیک۔',
    installTitle: 'اس ڈیوائس پر RK ڈیجیٹل لرننگ انسٹال کریں',
    installSubtitle: 'انٹرنیٹ کے بغیر محفوظ اسباق پڑھنے کے لیے اسے اپنے Android فون یا ٹیبلٹ کی ہوم اسکرین پر شامل کریں۔',
    installButton: 'ایپ انسٹال کریں',
    installedLabel: 'انسٹال شدہ',
    iosInstallTitle: 'iPhone / iPad ہوم اسکرین پر شامل کریں',
    iosInstallStep1: 'Safari میں Share بٹن دبائیں۔',
    iosInstallStep2: 'نیچے جا کر Add to Home Screen منتخب کریں۔',
    offlineBanner: 'آف لائن موڈ — اس ڈیوائس پر محفوظ اسباق دکھائے جا رہے ہیں۔',
    onlineReady: 'آن لائن — اسباق آف لائن مطالعے کے لیے محفوظ کیے جا سکتے ہیں۔',
    studentCorner: 'طلبہ کے لیے',
    teacherCorner: 'اساتذہ کے لیے',
    allSubjects: 'تمام مضامین',
    lessonsHeading: 'مضمون وار تعلیمی مواد',
    minutesLabel: 'منٹ',
    openLesson: 'سبق کھولیں',
    closeLesson: 'بند کریں',
    markComplete: 'مکمل نشان لگائیں',
    completed: 'مکمل',
    saveOffline: 'آف لائن محفوظ کریں',
    savedOffline: 'محفوظ ہے',
    removeOffline: 'ہٹائیں',
    objectivesHeading: 'آپ کیا سیکھیں گے',
    tryActivity: 'یہ سرگرمی کرکے دیکھیں',
    exampleLabel: 'مثال',
    quizzesHeading: 'انٹرایکٹو کوئز',
    quizzesSubtitle: 'اپنی جماعت کا کوئز منتخب کریں اور فوری وضاحت کے ساتھ بہترین اسکور محفوظ کریں۔',
    startQuiz: 'کوئز شروع کریں',
    nextQuestion: 'اگلا سوال',
    finishQuiz: 'مکمل کریں',
    retryQuiz: 'دوبارہ کوشش کریں',
    correctFeedback: 'درست جواب!',
    incorrectFeedback: 'درست نہیں — نیچے وضاحت پڑھیں۔',
    questionOf: 'سوال',
    scoreSummary: 'آپ کا اسکور',
    bestScore: 'بہترین',
    noQuizzesForFilter: 'اس انتخاب کے لیے کوئز دستیاب نہیں۔ دوسرا مضمون منتخب کریں۔',
    gamesHeading: 'تعلیمی کھیل اور سرگرمیاں',
    gamesSubtitle: 'آپ کی منتخب جماعت کے مطابق آسان اور دلچسپ تعلیمی کھیل۔',
    playNow: 'کھیلیں',
    scoreLabel: 'اسکور',
    streakLabel: 'لگاتار درست',
    timeLeft: 'وقت',
    gameOver: 'راؤنڈ مکمل',
    playAgain: 'دوبارہ کھیلیں',
    videosHeading: 'بصری ویڈیو اسباق',
    videosSubtitle: 'کم انٹرنیٹ والے دیہی اسکولوں کے لیے آواز کے ساتھ قدم بہ قدم اسباق۔',
    playLesson: 'خودکار چلائیں',
    pauseLesson: 'روکیں',
    readAloud: 'پڑھ کر سنائیں',
    stopReading: 'آواز بند کریں',
    chapterLabel: 'باب',
    keyPoints: 'اہم نکات',
    markWatched: 'دیکھا گیا',
    watched: 'دیکھا گیا',
    notesHeading: 'ڈاؤن لوڈ کے قابل نوٹس',
    notesSubtitle: 'گھر کے مطالعے اور پرنٹنگ کے لیے آسان خلاصہ نوٹس۔',
    downloadNote: 'نوٹ ڈاؤن لوڈ کریں',
    printNote: 'پرنٹ کریں',
    pagesLabel: 'صفحات',
    practiceHeading: 'مشقی سوالات',
    progressHeading: 'طالب علم کی کارکردگی',
    progressSubtitle: 'مکمل اسباق، کوئز اسکور اور آف لائن محفوظ اسباق یہاں دیکھیں۔',
    studentNameLabel: 'طالب علم کا نام (صرف اس ڈیوائس پر)',
    studentNamePlaceholder: 'اپنا نام لکھیں',
    saveName: 'نام محفوظ کریں',
    localNoticeTitle: 'صرف اس ڈیوائس پر محفوظ',
    localNoticeBody: 'اس ایپ میں کوئی جعلی لاگ ان یا ڈیٹا بیس کنکشن نہیں ہے۔ کارکردگی براؤزر میں محفوظ ہوتی ہے اور مستقبل میں Firebase کے لیے تیار ہے۔',
    statLessonsDone: 'مکمل اسباق',
    statQuizzesTaken: 'کل کوئز',
    statAvgScore: 'اوسط اسکور',
    statOfflineSaved: 'آف لائن اسباق',
    statVideosWatched: 'دیکھی گئی ویڈیوز',
    statStreak: 'روزانہ تسلسل',
    recentQuizzes: 'حالیہ کوئز نتائج',
    noQuizAttempts: 'اسکور دیکھنے کے لیے کوئی کوئز مکمل کریں۔',
    offlineLessonsList: 'آف لائن محفوظ اسباق',
    noCachedLessons: 'ابھی کوئی سبق آف لائن محفوظ نہیں ہے۔',
    exportCsv: 'CSV رپورٹ ڈاؤن لوڈ',
    resetProgress: 'ڈیٹا صاف کریں',
    confirmReset: 'تصدیق کریں',
    cancel: 'منسوخ کریں',
    teachersHeading: 'اساتذہ کے وسائل',
    teachersSubtitle: 'سبق کے منصوبے، جوابی کنجی کے ساتھ ورک شیٹس اور آف لائن پیک۔',
    lessonPlansTab: 'سبق کے منصوبے',
    worksheetTab: 'ورک شیٹ',
    classroomTab: 'آف لائن پیک',
    materialsNeeded: 'درکار سامان',
    teachingSteps: 'تدریس کے مراحل',
    assessmentTip: 'جائزہ مشورہ',
    showAnswerKey: 'جواب دکھائیں',
    hideAnswerKey: 'جواب چھپائیں',
    printWorksheet: 'ورک شیٹ پرنٹ کریں',
    cacheClassLessons: 'جماعت کے اسباق آف لائن محفوظ کریں',
    clearOfflineCache: 'کیش صاف کریں',
    classMasteryHeading: 'مقامی کارکردگی کا خلاصہ',
    footerTagline: 'بھارت کے دیہی سرکاری پرائمری اسکولوں کے لیے تیار کیا گیا۔',
    footerPrivacyNote: 'آف لائن فرسٹ · کثیر لسانی · مستقبل کے Firebase کے لیے تیار۔',
    backToList: 'واپس جائیں',
    filterBySubject: 'مضمون',
    openClassPage: 'جماعت کا صفحہ کھولیں',
    classPageSubtitle: 'اس جماعت کے تمام مضامین، اسباق، کوئز، ویڈیوز اور ڈاؤن لوڈ کے قابل نوٹس۔',
    reviewAnswers: 'درست جوابات دیکھیں',
    yourAnswer: 'آپ کا جواب',
    correctAnswer: 'درست جواب',
    loadSampleData: 'نمونہ کارکردگی لوڈ کریں',
    sampleDataActive: 'اس ڈیوائس پر نمونہ ڈیٹا دکھایا جا رہا ہے۔',
    sampleRosterHeading: 'نمونہ کلاس خلاصہ (1–7)',
    sampleRosterNote: 'صرف مظاہرے کے لیے نمونہ اعداد و شمار — کوئی کلاؤڈ ڈیٹا بیس منسلک نہیں ہے۔',
    downloadHtmlNote: 'پرنٹ HTML',
    studentDashboardTitle: 'طالب علم ڈیش بورڈ',
    teacherDashboardTitle: 'اساتذہ ڈیش بورڈ',
    allClassesLabel: 'تمام جماعتیں',
    noDataYetSampleHint: 'چارٹس دیکھنے کے لیے اسباق مکمل کریں یا نمونہ ڈیٹا لوڈ کریں۔',
    enrolledLabel: 'طلبہ',
    activeWeekLabel: 'فعال',
    avgScoreCol: 'اوسط کوئز',
    topSubjectCol: 'نمایاں مضمون',
    offlineDevicesCol: 'آف لائن ڈیوائس',
    memoryFlipTitle: 'میموری کارڈ میچ',
    memoryFlipDesc: 'درست الفاظ اور معانی کے کارڈ پلٹ کر جوڑیاں بنائیں۔',
    movesLabel: 'چالیں',
    pairsFoundLabel: 'جوڑیاں',
  },
};

export function pickText(text: { en: string; kn: string; hi: string; ur: string }, lang: Language): string {
  return text[lang] || text.en;
}

export function pickList(list: { en: string[]; kn: string[]; hi: string[]; ur: string[] }, lang: Language): string[] {
  return list[lang] || list.en;
}
