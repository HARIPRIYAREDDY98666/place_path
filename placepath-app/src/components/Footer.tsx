import React from 'react';
import { Compass, Heart, Globe, Share2, MessageCircle } from 'lucide-react';

export const Footer: React.FC<{ setCurrentTab: (tab: string) => void }> = ({ setCurrentTab }) => {
  return (
    <footer className="bg-white dark:bg-[#120F1A] border-t border-pink-100 dark:border-slate-800 pt-12 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab('home')}>
              <div className="w-9 h-9 rounded-xl bg-placepath-gradient flex items-center justify-center text-white shadow-md shadow-pink-500/20">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-gradient">PlacePath</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              "Prepare. Practice. Get Placed." <br />
              One centralized placement preparation & career guidance platform for college students.
            </p>
            <div className="flex space-x-3 text-slate-400">
              <a href="#" className="p-2 bg-pink-50 dark:bg-slate-800 rounded-lg hover:text-[#FF4F87] transition-colors"><Globe className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-pink-50 dark:bg-slate-800 rounded-lg hover:text-[#FF4F87] transition-colors"><Share2 className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-pink-50 dark:bg-slate-800 rounded-lg hover:text-[#FF4F87] transition-colors"><MessageCircle className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-4">Platform Features</h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><button onClick={() => setCurrentTab('quiz')} className="hover:text-[#FF4F87]">Adaptive Quiz Engine</button></li>
              <li><button onClick={() => setCurrentTab('companies')} className="hover:text-[#FF4F87]">Company Discovery & Prep</button></li>
              <li><button onClick={() => setCurrentTab('resources')} className="hover:text-[#FF4F87]">Resource Hub (25+ Platforms)</button></li>
              <li><button onClick={() => setCurrentTab('resume')} className="hover:text-[#FF4F87]">ATS Resume Builder</button></li>
              <li><button onClick={() => setCurrentTab('assistant')} className="hover:text-[#FF4F87]">AI Interview Simulator</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-4">Role Portals</h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><button onClick={() => setCurrentTab('dashboard')} className="hover:text-[#FF4F87]">Student Dashboard</button></li>
              <li><button onClick={() => setCurrentTab('tpo-dash')} className="hover:text-[#FF4F87]">Training & Placement Officer (TPO)</button></li>
              <li><button onClick={() => setCurrentTab('recruiter-dash')} className="hover:text-[#FF4F87]">Company Recruiter Portal</button></li>
              <li><button onClick={() => setCurrentTab('admin-dash')} className="hover:text-[#FF4F87]">Platform Admin</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Stay Ahead of Drives</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">Get instant off-campus drive alerts and placement tips.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="college.email@edu" 
                className="px-3 py-2 text-xs bg-slate-100 dark:bg-slate-800 rounded-l-xl border-y border-l border-slate-200 dark:border-slate-700 w-full focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
              />
              <button className="px-4 py-2 bg-placepath-gradient text-white text-xs font-bold rounded-r-xl hover:opacity-90">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-pink-100 dark:border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400">
          <p>© 2026 PlacePath Inc. All rights reserved.</p>
          <div className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#FF4F87] fill-[#FF4F87]" />
            <span>for ambitious students.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
