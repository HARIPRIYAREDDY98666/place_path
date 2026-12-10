import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { AcademicYear } from '../types';
import { 
  Compass, 
  Search, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  GraduationCap,
  ShieldCheck, 
  User as UserIcon,
  Settings as SettingsIcon,
  LogOut,
  Calendar as CalendarIcon,
  Bookmark
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string, subParam?: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onOpenSearch }) => {
  const { user, userRole, switchAcademicYear, darkMode, toggleDarkMode, logout } = usePlacePath();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const activeYear: AcademicYear = (user?.academicYear as AcademicYear) || '1st Year';
  const isStudent = userRole === 'student' || user?.role === 'student';

  const handleYearSelect = (year: AcademicYear) => {
    switchAcademicYear(year);
    const yearRouteMap: Record<string, string> = {
      '1st Year': 'student/first-year',
      '2nd Year': 'student/second-year',
      '3rd Year': 'student/third-year',
      '4th Year': 'student/fourth-year',
    };
    if (currentTab === 'dashboard' || currentTab.startsWith('student/')) {
      setCurrentTab(yearRouteMap[year] || 'dashboard');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'career-interests', label: 'Career Interests' },
    { id: 'companies', label: 'Companies' },
    { id: 'jobs', label: 'Jobs' },
    { id: 'quiz', label: 'Quizzes' },
    { id: 'coding', label: 'Coding' },
    { id: 'interviews', label: 'Interviews' },
    { id: 'courses', label: 'Courses' },
    { id: 'resources', label: 'Resources' },
    { id: 'resume', label: 'Resume' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'bookmarks', label: 'Bookmarks' },
    { id: 'progress', label: 'Progress' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-card border-b border-pink-100 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* BRAND LOGO */}
        <div className="flex items-center space-x-3 cursor-pointer shrink-0" onClick={() => setCurrentTab('home')}>
          <div className="w-10 h-10 rounded-xl bg-placepath-gradient flex items-center justify-center text-white shadow-md shadow-pink-500/20 transform hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-gradient">PlacePath</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950/60 text-[#FF4F87]">
              SaaS v2.5
            </span>
          </div>
        </div>

        {/* PRIMARY NAVIGATION LINKS */}
        <nav className="hidden xl:flex items-center space-x-1 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                  isActive
                    ? 'bg-[#FF4F87] text-white shadow-sm shadow-pink-500/30'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#FF4F87] dark:hover:text-pink-400 hover:bg-pink-50/50 dark:hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* RIGHT ACTION CONTROLS */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* SEARCH TRIGGER */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-slate-800 transition-colors"
            title="Global Search (Ctrl + K)"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* THEME TOGGLE */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* STUDENT IDENTIFIER & ACADEMIC YEAR SWITCHER (ONLY FOR STUDENTS) */}
          {user && isStudent && (
            <div className="flex items-center space-x-2">
              {/* Student Role Badge */}
              <div 
                className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-pink-100 dark:bg-pink-950/80 text-[#FF4F87] border border-pink-200 dark:border-pink-900/60 shadow-sm"
                title="Logged in as Student"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student</span>
              </div>

              {/* Year Switcher List Bar */}
              <div 
                className="flex items-center bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-inner"
                title="Switch Academic Year View"
              >
                {(['1st Year', '2nd Year', '3rd Year', '4th Year'] as const).map((year) => {
                  const isSelected = activeYear === year;
                  return (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-placepath-gradient text-white shadow-sm shadow-pink-500/25'
                          : 'text-slate-600 dark:text-slate-300 hover:text-[#FF4F87] hover:bg-white/70 dark:hover:bg-slate-700/70'
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ADMINISTRATOR BADGE (WHEN LOGGED IN AS ADMIN) */}
          {user && userRole === 'admin' && (
            <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 shadow-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Administrator</span>
            </div>
          )}

          {/* USER PROFILE DROPDOWN */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="w-9 h-9 rounded-full bg-placepath-gradient text-white flex items-center justify-center font-bold text-sm shadow-md shadow-pink-500/20"
                title={user.name}
              >
                {user.name.charAt(0)}
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 glass-card rounded-2xl shadow-xl py-2 z-50 border border-pink-100 dark:border-slate-800 text-xs animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">{user.name}</span>
                    <span className="text-[10px] text-slate-500 block truncate">{user.email}</span>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                      {isStudent ? `Student • ${activeYear}` : 'Administrator'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setCurrentTab('profile');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-pink-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-slate-700 dark:text-slate-200"
                  >
                    <UserIcon className="w-4 h-4 text-[#FF4F87]" />
                    <span>My Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentTab('calendar');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-pink-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-slate-700 dark:text-slate-200"
                  >
                    <CalendarIcon className="w-4 h-4 text-[#FF4F87]" />
                    <span>Calendar</span>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentTab('bookmarks');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-pink-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-slate-700 dark:text-slate-200"
                  >
                    <Bookmark className="w-4 h-4 text-[#FF4F87]" />
                    <span>Saved Bookmarks</span>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentTab('settings');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-pink-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-slate-700 dark:text-slate-200"
                  >
                    <SettingsIcon className="w-4 h-4 text-[#FF4F87]" />
                    <span>Settings</span>
                  </button>
                  <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 hover:bg-pink-50 dark:hover:bg-slate-800 flex items-center space-x-2 text-rose-600 font-bold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentTab('login')}
                className="px-4 py-2 text-sm font-semibold text-[#FF4F87] hover:text-pink-600 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => setCurrentTab('register')}
                className="px-4 py-2 rounded-xl bg-placepath-gradient text-white text-sm font-semibold shadow-md shadow-pink-500/20 hover:opacity-95 transition-opacity"
              >
                Register
              </button>
            </div>
          )}

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE EXPANDED MENU */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-pink-100 dark:border-slate-800 bg-white/95 dark:bg-[#120F1A]/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3">
          {/* Mobile Year Switcher */}
          {user && isStudent && (
            <div className="p-3 bg-pink-50/50 dark:bg-slate-800/50 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5 text-[#FF4F87]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Student Academic Year</span>
                </span>
                <span className="text-[10px] bg-pink-100 dark:bg-pink-950 text-[#FF4F87] px-2 py-0.5 rounded-full">Active: {activeYear}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {(['1st Year', '2nd Year', '3rd Year', '4th Year'] as const).map((year) => (
                  <button
                    key={year}
                    onClick={() => {
                      handleYearSelect(year);
                      setMobileMenuOpen(false);
                    }}
                    className={`py-1.5 text-xs font-bold rounded-xl transition-all ${
                      activeYear === year
                        ? 'bg-placepath-gradient text-white shadow-sm'
                        : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                  currentTab === item.id
                    ? 'bg-[#FF4F87] text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
