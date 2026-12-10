import React from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { 
  GraduationCap, 
  LayoutGrid, 
  Building2, 
  Target, 
  BookOpen, 
  Briefcase, 
  Trophy, 
  FileText, 
  Calendar as CalendarIcon, 
  User, 
  Bookmark, 
  Compass, 
  Award, 
  ShieldCheck, 
  LogOut,
  X
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string, param?: string) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, isOpenMobile, setIsOpenMobile }) => {
  const { user, userRole, logout } = usePlacePath();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'preparation', label: 'Preparation', icon: Target },
    { id: 'resources', label: 'Resources', icon: BookOpen },
    { id: 'jobs', label: 'Jobs & Internships', icon: Briefcase },
    { id: 'quiz', label: 'Quiz', icon: Trophy },
    { id: 'resume', label: 'Resume ATS', icon: FileText },
    { id: 'courses', label: 'Courses', icon: Award },
    { id: 'roadmap', label: 'Roadmap', icon: Compass },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  if (userRole === 'admin') {
    navItems.push({ id: 'admin-dash', label: 'Admin Console', icon: ShieldCheck });
  }

  if (userRole === 'tpo') {
    navItems.push({ id: 'tpo-dash', label: 'TPO Console', icon: ShieldCheck });
  }

  return (
    <>
      {/* MOBILE OVERLAY BACKDROP */}
      {isOpenMobile && (
        <div
          onClick={() => setIsOpenMobile(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR CONTAINER */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 glass-card border-r border-pink-100 dark:border-slate-800 flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* LOGO */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab('home')}>
              <div className="w-10 h-10 rounded-2xl bg-placepath-gradient text-white flex items-center justify-center shadow-lg shadow-pink-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-gradient">PlacePath</span>
                <span className="block text-[10px] font-bold text-slate-400">Career Platform</span>
              </div>
            </div>

            <button onClick={() => setIsOpenMobile(false)} className="lg:hidden p-1 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* NAVIGATION LINKS */}
          <nav className="space-y-1 text-xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    setIsOpenMobile(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl font-extrabold transition-all flex items-center space-x-3 ${
                    isActive
                      ? 'bg-placepath-gradient text-white shadow-md shadow-pink-500/25 scale-[1.02]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-pink-50 dark:hover:bg-slate-800 hover:text-[#FF4F87]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM USER PROFILE CARD */}
        <div className="p-4 border-t border-pink-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab('profile')}>
              <div className="w-10 h-10 rounded-full bg-placepath-gradient text-white flex items-center justify-center font-black text-sm shadow-md">
                {user.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-xs">{user.name}</h4>
                <p className="text-[10px] text-slate-400 font-semibold">{user.academicYear || 'Third Year'}</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
