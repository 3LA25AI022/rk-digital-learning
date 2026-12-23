import { useCallback, useEffect, useState } from 'react';
import { ClassPageView } from './components/ClassPageView';
import { Footer } from './components/Footer';
import { GamesView } from './components/GamesView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { NotesView } from './components/NotesView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProgressView } from './components/ProgressView';
import { QuizzesView } from './components/QuizzesView';
import { SubjectsView } from './components/SubjectsView';
import { TeachersView } from './components/TeachersView';
import { VideosView } from './components/VideosView';
import { WorkspaceBar } from './components/WorkspaceBar';
import { ALL_LESSONS } from './data/catalog';
import { LANGUAGE_OPTIONS, UI_STRINGS } from './i18n/translations';
import { dataService } from './services/dataService';
import {
  AppView,
  ClassLevel,
  Language,
  LessonItem,
  QuizPack,
  StudentProgressRecord,
  SubjectId,
} from './types/learning';

function parseHash(): { view: AppView; cls?: ClassLevel } {
  if (typeof window === 'undefined') return { view: 'home' };
  const raw = window.location.hash.replace(/^#/, '').trim();
  const classMatch = raw.match(/^class\/([1-7])$/);
  if (classMatch) {
    return { view: 'class', cls: Number(classMatch[1]) as ClassLevel };
  }
  const validViews: AppView[] = ['home', 'subjects', 'quizzes', 'games', 'videos', 'notes', 'progress', 'teachers'];
  if (validViews.includes(raw as AppView)) {
    return { view: raw as AppView };
  }
  return { view: 'home' };
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgressRecord>(() => dataService.getProgress());
  const [cachedLessons, setCachedLessons] = useState<LessonItem[]>(() => dataService.getCachedLessons());
  const [currentView, setCurrentView] = useState<AppView>(() => parseHash().view);
  const [initialSubject, setInitialSubject] = useState<SubjectId | 'all'>('all');

  const lang: Language = progress.preferredLanguage;
  const selectedClass: ClassLevel = progress.selectedClass;
  const strings = UI_STRINGS[lang];
  const dir = LANGUAGE_OPTIONS.find((opt) => opt.code === lang)?.dir ?? 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  // Sync browser hash navigation (back/forward buttons work for #class/1 .. #class/7)
  useEffect(() => {
    const initial = parseHash();
    if (initial.cls && initial.cls !== progress.selectedClass) {
      setProgress(dataService.updatePreferences(progress.preferredLanguage, initial.cls));
    }

    const onHashChange = () => {
      const next = parseHash();
      setCurrentView(next.view);
      if (next.cls) {
        setProgress(dataService.updatePreferences(dataService.getProgress().preferredLanguage, next.cls));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Register service worker in production / supported preview environments
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      import('virtual:pwa-register')
        .then(({ registerSW }) => {
          registerSW({ immediate: true });
        })
        .catch(() => {
          // Safe ignore when SW virtual module is unavailable
        });
    }
  }, []);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setProgress(dataService.updatePreferences(nextLang, dataService.getProgress().selectedClass));
  }, []);

  const handleClassChange = useCallback((nextClass: ClassLevel) => {
    setProgress(dataService.updatePreferences(dataService.getProgress().preferredLanguage, nextClass));
  }, []);

  const handleNavigate = useCallback((view: AppView) => {
    if (view === 'subjects') {
      setInitialSubject('all');
    }
    setCurrentView(view);
    const hash = view === 'class' ? `#class/${dataService.getProgress().selectedClass}` : `#${view}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenClassPage = useCallback((cls: ClassLevel) => {
    setProgress(dataService.updatePreferences(dataService.getProgress().preferredLanguage, cls));
    setCurrentView('class');
    const hash = `#class/${cls}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSubject = useCallback((subjectId: string) => {
    setInitialSubject(subjectId as SubjectId);
    setCurrentView('subjects');
    window.location.hash = '#subjects';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleComplete = useCallback((lessonId: string) => {
    setProgress(dataService.toggleLessonComplete(lessonId));
  }, []);

  const handleToggleCacheOffline = useCallback(async (lesson: LessonItem, currentlyCached: boolean) => {
    const updated = currentlyCached
      ? await dataService.removeCachedLesson(lesson.id)
      : await dataService.cacheLessonOffline(lesson);
    setProgress(updated);
    setCachedLessons(dataService.getCachedLessons());
  }, []);

  const handleRecordAttempt = useCallback((quiz: QuizPack, score: number, total: number) => {
    setProgress(
      dataService.recordQuizAttempt({
        quizId: quiz.id,
        classLevel: quiz.classLevel,
        subject: quiz.subject,
        score,
        total,
      })
    );
  }, []);

  const handleRecordGameScore = useCallback((gameId: string, score: number) => {
    setProgress(dataService.recordGameScore(gameId, score));
  }, []);

  const handleMarkWatched = useCallback((videoId: string) => {
    setProgress(dataService.markVideoWatched(videoId));
  }, []);

  const handleNoteDownloaded = useCallback((noteId: string) => {
    setProgress(dataService.markNoteDownloaded(noteId));
  }, []);

  const handleSaveName = useCallback((name: string) => {
    setProgress(dataService.updateStudentName(name));
  }, []);

  const handleRemoveCached = useCallback(async (lessonId: string) => {
    const updated = await dataService.removeCachedLesson(lessonId);
    setProgress(updated);
    setCachedLessons(dataService.getCachedLessons());
  }, []);

  const handleCacheAllForClass = useCallback(async (cls: ClassLevel) => {
    const classLessons = ALL_LESSONS.filter((l) => l.classLevel === cls);
    let updated = dataService.getProgress();
    for (const lesson of classLessons) {
      updated = await dataService.cacheLessonOffline(lesson);
    }
    setProgress(updated);
    setCachedLessons(dataService.getCachedLessons());
  }, []);

  const handleClearAllCache = useCallback(async () => {
    const updated = await dataService.clearAllOfflineCache();
    setProgress(updated);
    setCachedLessons([]);
  }, []);

  const handleLoadSampleData = useCallback(() => {
    setProgress(dataService.loadSampleProgress());
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(dataService.resetProgress());
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]" dir={dir}>
      <Header currentView={currentView} onNavigate={handleNavigate} strings={strings} />

      {/* Persistent compact language & Class 1-7 page bar on all subpages */}
      {currentView !== 'home' && (
        <WorkspaceBar
          lang={lang}
          selectedClass={selectedClass}
          onLanguageChange={handleLanguageChange}
          onOpenClassPage={handleOpenClassPage}
          strings={strings}
        />
      )}

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            lang={lang}
            selectedClass={selectedClass}
            onLanguageChange={handleLanguageChange}
            onClassChange={handleClassChange}
            onNavigate={handleNavigate}
            onOpenSubject={handleOpenSubject}
            onOpenClassPage={handleOpenClassPage}
            strings={strings}
            progress={progress}
          />
        )}

        {currentView === 'class' && (
          <ClassPageView
            key={selectedClass}
            classLevel={selectedClass}
            lang={lang}
            strings={strings}
            progress={progress}
            onBackHome={() => handleNavigate('home')}
            onOpenClass={handleOpenClassPage}
            onOpenSubject={handleOpenSubject}
            onNavigate={handleNavigate}
            onToggleComplete={handleToggleComplete}
            onToggleCacheOffline={handleToggleCacheOffline}
            onCacheAllForClass={handleCacheAllForClass}
            onNoteDownloaded={handleNoteDownloaded}
          />
        )}

        {currentView === 'subjects' && (
          <SubjectsView
            key={initialSubject}
            lang={lang}
            selectedClass={selectedClass}
            initialSubject={initialSubject}
            onClassChange={handleClassChange}
            onNavigate={handleNavigate}
            strings={strings}
            progress={progress}
            onToggleComplete={handleToggleComplete}
            onToggleCacheOffline={handleToggleCacheOffline}
            cachedLessons={cachedLessons}
          />
        )}

        {currentView === 'quizzes' && (
          <QuizzesView
            lang={lang}
            selectedClass={selectedClass}
            onClassChange={handleClassChange}
            strings={strings}
            progress={progress}
            onRecordAttempt={handleRecordAttempt}
          />
        )}

        {currentView === 'games' && (
          <GamesView
            lang={lang}
            selectedClass={selectedClass}
            strings={strings}
            progress={progress}
            onRecordGameScore={handleRecordGameScore}
          />
        )}

        {currentView === 'videos' && (
          <VideosView
            lang={lang}
            strings={strings}
            progress={progress}
            onMarkWatched={handleMarkWatched}
          />
        )}

        {currentView === 'notes' && (
          <NotesView
            lang={lang}
            selectedClass={selectedClass}
            strings={strings}
            onNoteDownloaded={handleNoteDownloaded}
          />
        )}

        {currentView === 'progress' && (
          <ProgressView
            lang={lang}
            strings={strings}
            progress={progress}
            cachedLessons={cachedLessons}
            onSaveName={handleSaveName}
            onRemoveCached={handleRemoveCached}
            onLoadSampleData={handleLoadSampleData}
            onResetProgress={handleResetProgress}
          />
        )}

        {currentView === 'teachers' && (
          <TeachersView
            lang={lang}
            selectedClass={selectedClass}
            onClassChange={handleClassChange}
            onOpenClassPage={handleOpenClassPage}
            strings={strings}
            progress={progress}
            onCacheAllForClass={handleCacheAllForClass}
            onClearAllCache={handleClearAllCache}
          />
        )}
      </main>

      <Footer strings={strings} onNavigate={handleNavigate} />
      <OfflineIndicator strings={strings} />
    </div>
  );
}
