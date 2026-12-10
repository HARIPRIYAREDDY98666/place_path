import React from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Settings, Sun, Moon, Lock } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { darkMode, toggleDarkMode, user } = usePlacePath();

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <Settings className="w-3.5 h-3.5" />
          <span>Platform & Account Preferences</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Settings & Preferences
        </h2>
      </div>

      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 text-xs">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Theme Appearance</h4>
            <p className="text-slate-500">Toggle between Light mode and Dark mode theme interface.</p>
          </div>

          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold flex items-center space-x-2"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            <span>{darkMode ? 'Dark Mode Active' : 'Light Mode Active'}</span>
          </button>
        </div>

        <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Notification Alerts</h4>
            <p className="text-slate-500">Receive placement drive notifications & quiz performance alerts.</p>
          </div>

          <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#FF4F87] rounded" />
        </div>

        <div className="space-y-3 pt-2">
          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center space-x-2">
            <Lock className="w-4 h-4 text-[#FF4F87]" />
            <span>Account Security</span>
          </h4>

          <div className="space-y-3 max-w-md">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Registered Email</label>
              <input
                type="email"
                disabled
                value={user.email}
                className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500"
              />
            </div>
            <button
              onClick={() => alert('Password reset link sent to your registered email!')}
              className="px-4 py-2 rounded-xl bg-pink-50 dark:bg-pink-950 text-[#FF4F87] font-bold"
            >
              Reset Account Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
