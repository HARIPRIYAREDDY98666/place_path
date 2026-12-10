import { useState, useEffect } from 'react';
import { BrowserRouter, useNavigate, useLocation } from 'react-router-dom';
import { PlacePathProvider, usePlacePath } from './context/PlacePathContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { AuthPages } from './components/AuthPages';
import { OnboardingFlow } from './components/OnboardingFlow';
import { StudentDashboard } from './components/StudentDashboard';
import { CareerInterests } from './components/CareerInterests';
import { CompanyHub } from './components/CompanyHub';
import { PreparationModule } from './components/PreparationModule';
import { JobsPortal } from './components/JobsPortal';
import { AdaptiveQuizEngine } from './components/AdaptiveQuizEngine';
import { CodingPage } from './components/CodingPage';
import { InterviewsPage } from './components/InterviewsPage';
import { CoursesPage } from './components/CoursesPage';
import { ResourceHub } from './components/ResourceHub';
import { ResumeBuilder } from './components/ResumeBuilder';
import { RoadmapPage } from './components/RoadmapPage';
import { CalendarPage } from './components/CalendarPage';
import { BookmarksPage } from './components/BookmarksPage';
import { ProgressPage } from './components/ProgressPage';
import { StudentProfile } from './components/StudentProfile';
import { SettingsPage } from './components/SettingsPage';
import { AdminDashboard } from './components/AdminDashboard';
import { TPODashboard } from './components/TPODashboard';
import { AIAssistant } from './components/AIAssistant';
import { ApplicationTracker } from './components/ApplicationTracker';
import { StudyPlanner } from './components/StudyPlanner';
import { RoleDashboards } from './components/RoleDashboards';
import { GlobalSearchModal } from './components/GlobalSearchModal';

export function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userRole, isAuthenticated, authLoading } = usePlacePath();

  const [currentTab, setCurrentTabState] = useState<string>('home');
  const [subParam, setSubParam] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Sync React Router pathname with currentTab state and enforce authorization
  useEffect(() => {
    if (authLoading) return; // Wait until session token verification completes

    const path = location.pathname;

    const publicPaths = ['/', '/login', '/register', '/forgot-password', '/reset-password'];

    // Protected routes check
    if (!isAuthenticated && !publicPaths.includes(path)) {
      setCurrentTabState('login');
      navigate('/login', { replace: true });
      return;
    }

    // Role-based protection: Student trying to access Admin pages
    if (isAuthenticated && userRole !== 'admin' && (path.startsWith('/admin') || path.startsWith('/tpo'))) {
      setCurrentTabState('dashboard');
      navigate('/dashboard', { replace: true });
      return;
    }

    if (path === '/') setCurrentTabState('home');
    else if (path === '/login') setCurrentTabState('login');
    else if (path === '/register') setCurrentTabState('register');
    else if (path === '/forgot-password') setCurrentTabState('forgot-password');
    else if (path === '/reset-password') setCurrentTabState('reset-password');
    else if (path === '/dashboard' || path.startsWith('/student/')) {
      setCurrentTabState('dashboard');
    }
    else if (path === '/admin' || path === '/admin/dashboard') {
      setCurrentTabState('admin');
    }
    else if (path === '/tpo' || path === '/tpo/dashboard') {
      setCurrentTabState('tpo');
    }
    else if (path.startsWith('/companies')) {
      setCurrentTabState('companies');
      const parts = path.split('/');
      if (parts.length > 2 && parts[2]) setSubParam(parts[2]);
    }
    else if (path === '/preparation') setCurrentTabState('preparation');
    else if (path === '/resources') setCurrentTabState('resources');
    else if (path === '/jobs') setCurrentTabState('jobs');
    else if (path === '/quiz') setCurrentTabState('quiz');
    else if (path === '/quiz/history') setCurrentTabState('quiz-history');
    else if (path === '/resume') setCurrentTabState('resume');
    else if (path === '/calendar') setCurrentTabState('calendar');
    else if (path === '/profile') setCurrentTabState('profile');
    else if (path === '/coding') setCurrentTabState('coding');
    else if (path === '/interviews') setCurrentTabState('interviews');
    else if (path === '/courses') setCurrentTabState('courses');
    else if (path === '/roadmap') setCurrentTabState('roadmap');
    else if (path === '/bookmarks') setCurrentTabState('bookmarks');
    else if (path === '/progress') setCurrentTabState('progress');
    else if (path === '/settings') setCurrentTabState('settings');
  }, [location.pathname, isAuthenticated, userRole, authLoading, navigate]);

  const setCurrentTab = (tab: string, param?: string) => {
    setCurrentTabState(tab);
    setSubParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Map tab to URL route
    let route = '/';
    if (tab === 'home') route = '/';
    else if (tab === 'login') route = '/login';
    else if (tab === 'register') route = '/register';
    else if (tab === 'forgot-password') route = '/forgot-password';
    else if (tab === 'reset-password') route = '/reset-password';
    else if (tab === 'dashboard') route = '/dashboard';
    else if (tab === 'student/first-year') route = '/student/first-year';
    else if (tab === 'student/second-year') route = '/student/second-year';
    else if (tab === 'student/third-year') route = '/student/third-year';
    else if (tab === 'student/fourth-year') route = '/student/fourth-year';
    else if (tab === 'admin') route = '/admin/dashboard';
    else if (tab === 'admin-dash') route = '/admin/dashboard';
    else if (tab === 'tpo') route = '/tpo';
    else if (tab === 'companies') route = param ? `/companies/${param}` : '/companies';
    else if (tab === 'company-prep') route = param ? `/companies/${param}` : '/companies';
    else if (tab === 'preparation') route = '/preparation';
    else if (tab === 'resources') route = '/resources';
    else if (tab === 'jobs') route = '/jobs';
    else if (tab === 'quiz') route = '/quiz';
    else if (tab === 'quiz-history') route = '/quiz/history';
    else if (tab === 'resume') route = '/resume';
    else if (tab === 'calendar') route = '/calendar';
    else if (tab === 'profile') route = '/profile';
    else if (tab === 'coding') route = '/coding';
    else if (tab === 'interviews') route = '/interviews';
    else if (tab === 'courses') route = '/courses';
    else if (tab === 'roadmap') route = '/roadmap';
    else if (tab === 'bookmarks') route = '/bookmarks';
    else if (tab === 'progress') route = '/progress';
    else if (tab === 'settings') route = '/settings';

    if (location.pathname !== route) {
      navigate(route);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isPublicPage = ['home', 'login', 'register', 'forgot-password', 'reset-password', 'onboarding'].includes(currentTab);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF8FB] dark:bg-[#120F1A]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#FF4F87] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-semibold text-slate-500">Loading PlacePath...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8FB] dark:bg-[#120F1A] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {isPublicPage ? (
        <Navbar
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          onOpenSearch={() => setIsSearchOpen(true)}
        />
      ) : (
        <div className="flex min-h-screen">
          <Sidebar
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            isOpenMobile={isMobileSidebarOpen}
            setIsOpenMobile={setIsMobileSidebarOpen}
          />
          <div className="flex-grow lg:pl-64 flex flex-col">
            <Navbar
              currentTab={currentTab}
              setCurrentTab={setCurrentTab}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
            <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {currentTab === 'dashboard' && <StudentDashboard setCurrentTab={setCurrentTab} />}
              {currentTab === 'career-interests' && <CareerInterests setCurrentTab={setCurrentTab} />}
              {(currentTab === 'companies' || currentTab === 'company-prep') && (
                <CompanyHub initialCompanyId={subParam} setCurrentTab={setCurrentTab} />
              )}
              {currentTab === 'preparation' && <PreparationModule setCurrentTab={setCurrentTab} />}
              {currentTab === 'jobs' && <JobsPortal />}
              {currentTab === 'quiz' && <AdaptiveQuizEngine initialTopic={subParam} setCurrentTab={setCurrentTab} />}
              {currentTab === 'quiz-history' && <AdaptiveQuizEngine initialSubTab="history" setCurrentTab={setCurrentTab} />}
              {currentTab === 'coding' && <CodingPage />}
              {currentTab === 'interviews' && <InterviewsPage />}
              {currentTab === 'courses' && <CoursesPage setCurrentTab={setCurrentTab} />}
              {currentTab === 'resources' && <ResourceHub />}
              {currentTab === 'resume' && <ResumeBuilder />}
              {currentTab === 'roadmap' && <RoadmapPage setCurrentTab={setCurrentTab} />}
              {currentTab === 'calendar' && <CalendarPage />}
              {currentTab === 'bookmarks' && <BookmarksPage setCurrentTab={setCurrentTab} />}
              {currentTab === 'progress' && <ProgressPage />}
              {currentTab === 'profile' && <StudentProfile setCurrentTab={setCurrentTab} />}
              {currentTab === 'settings' && <SettingsPage />}
              {currentTab === 'assistant' && <AIAssistant />}
              {currentTab === 'tracker' && <ApplicationTracker />}
              {currentTab === 'planner' && <StudyPlanner />}
              {currentTab === 'admin' && <AdminDashboard />}
              {currentTab === 'tpo' && <TPODashboard />}
              {currentTab === 'tpo-dash' && <TPODashboard />}
              {currentTab === 'admin-dash' && <AdminDashboard />}
              {currentTab === 'recruiter-dash' && <RoleDashboards mode="recruiter" />}
            </main>
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        </div>
      )}

      {isPublicPage && (
        <>
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {currentTab === 'home' && <LandingPage setCurrentTab={setCurrentTab} />}
            {currentTab === 'login' && <AuthPages mode="login" setCurrentTab={setCurrentTab} />}
            {currentTab === 'register' && <AuthPages mode="register" setCurrentTab={setCurrentTab} />}
            {currentTab === 'forgot-password' && <AuthPages mode="forgot-password" setCurrentTab={setCurrentTab} />}
            {currentTab === 'reset-password' && <AuthPages mode="reset-password" setCurrentTab={setCurrentTab} />}
            {currentTab === 'onboarding' && <OnboardingFlow setCurrentTab={setCurrentTab} />}
          </main>
          <Footer setCurrentTab={setCurrentTab} />
        </>
      )}

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        setCurrentTab={setCurrentTab}
      />
    </div>
  );
}

export default function App() {
  return (
    <PlacePathProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </PlacePathProvider>
  );
}
