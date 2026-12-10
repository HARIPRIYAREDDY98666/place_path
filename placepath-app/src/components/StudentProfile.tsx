import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { AcademicYear } from '../types';
import { Bookmark, Moon, Sun, Bell, Save, ArrowRight, ExternalLink } from 'lucide-react';

export const StudentProfile: React.FC<{ setCurrentTab: (tab: string, param?: string) => void }> = ({ setCurrentTab }) => {
  const { profile, user, updateUser, updateProfile, bookmarks, companies, jobs, resources, darkMode, toggleDarkMode } = usePlacePath();

  const [fullName, setFullName] = useState(user.name || 'Bhagya');
  const [email, setEmail] = useState(user.email || 'bhagya@gmail.com');
  const [phone, setPhone] = useState(user.phone || '+91 98765 43210');
  const [college, setCollege] = useState(user.college || 'National Institute of Technology');
  const [department, setDepartment] = useState(user.branch || 'Computer Science & Engineering');
  const [academicYear, setAcademicYear] = useState<AcademicYear>(user.academicYear || '3rd Year');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const bookmarkedCompanies = companies.filter(c => bookmarks.companies.includes(c.id));
  const bookmarkedJobs = jobs.filter(j => bookmarks.jobs.includes(j.id));
  const bookmarkedResources = resources.filter(r => bookmarks.resources.includes(r.id));
  const totalBookmarks = bookmarkedCompanies.length + bookmarkedJobs.length + bookmarkedResources.length;

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name: fullName, email, phone, college, branch: department, academicYear });
    updateProfile({
      onboarding: {
        ...profile.onboarding,
        academicYear,
        branch: department
      }
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER SECTION MATCHING EXACT SPECIFICATION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Profile</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
              Student Account
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Keep your details current — your dashboard adapts to them</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm hover:border-[#FF4F87]"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="relative p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF4F87] rounded-full animate-ping" />
          </div>
        </div>
      </div>

      {/* TWO-COLUMN LAYOUT CONTAINER MATCHING EXACT SPECIFICATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: STUDENT DETAILS FORM GRID */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-placepath-gradient text-white flex items-center justify-center font-black text-xl shadow-md shadow-pink-500/20">
              {fullName.charAt(0)}
            </div>
            <div>
              <h2 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Student details</h2>
              <p className="text-xs text-slate-500">Update your academic information and profile preferences.</p>
            </div>
          </div>

          <form onSubmit={handleSaveChanges} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">FULL NAME</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">EMAIL</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">PHONE</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">COLLEGE</label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">DEPARTMENT</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">ACADEMIC YEAR</label>
                <select
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value as AcademicYear)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                >
                  <option value="1st Year">First Year</option>
                  <option value="2nd Year">Second Year</option>
                  <option value="3rd Year">Third Year</option>
                  <option value="4th Year">Fourth Year</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              {savedSuccess ? (
                <span className="text-xs font-bold text-emerald-600">✓ Changes saved successfully!</span>
              ) : <span />}

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-placepath-gradient text-white font-extrabold text-xs shadow-md shadow-pink-500/25 hover:opacity-95 transition-opacity flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save changes</span>
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: BOOKMARKS CARD MATCHING EXACT SPECIFICATIONS */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <Bookmark className="w-5 h-5 text-[#FF4F87] fill-[#FF4F87]" />
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Bookmarks</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                {totalBookmarks} saved
              </span>
            </div>

            {totalBookmarks === 0 ? (
              <div className="text-center py-12 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
                <Bookmark className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Nothing saved yet — bookmark companies, jobs and resources to see them here.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto text-xs pr-1">
                {bookmarkedCompanies.map(c => (
                  <div key={c.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex justify-between items-center">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 block">{c.name}</strong>
                      <span className="text-[10px] text-slate-400 font-semibold">{c.industry}</span>
                    </div>
                    <button onClick={() => setCurrentTab('company-prep', c.id)} className="text-[#FF4F87] font-bold text-[11px]">
                      Prep Hub →
                    </button>
                  </div>
                ))}

                {bookmarkedJobs.map(j => (
                  <div key={j.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex justify-between items-center">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 block">{j.role}</strong>
                      <span className="text-[10px] text-slate-400 font-semibold">{j.company}</span>
                    </div>
                    <button onClick={() => setCurrentTab('jobs')} className="text-[#FF4F87] font-bold text-[11px]">
                      View Job →
                    </button>
                  </div>
                ))}

                {bookmarkedResources.map(r => (
                  <div key={r.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex justify-between items-center">
                    <div>
                      <strong className="text-slate-800 dark:text-slate-200 block">{r.title}</strong>
                      <span className="text-[10px] text-slate-400 font-semibold">{r.provider}</span>
                    </div>
                    <a href={r.officialUrl} target="_blank" rel="noreferrer" className="text-[#FF4F87] font-bold text-[11px] flex items-center">
                      <span>Visit</span>
                      <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setCurrentTab('bookmarks')}
            className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-extrabold hover:bg-pink-50 hover:text-[#FF4F87] transition-colors flex items-center justify-center space-x-1"
          >
            <span>Manage All Saved Bookmarks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
