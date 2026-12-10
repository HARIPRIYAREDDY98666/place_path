import React from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { ApplicationItem } from '../types';
import { TrendingUp } from 'lucide-react';

export const ApplicationTracker: React.FC = () => {
  const { applications, updateApplicationStatus } = usePlacePath();

  const columns: ApplicationItem['status'][] = ['Saved', 'Applied', 'Assessment', 'Interview', 'Selected', 'Offer'];

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Kanban Application Workflow</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Placement Application Tracker
        </h2>
        <p className="text-xs text-slate-500">
          Track every step of your campus and off-campus recruitment pipeline from application to job offer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {columns.map((colStatus) => {
          const colApps = applications.filter(a => a.status === colStatus);
          return (
            <div key={colStatus} className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 space-y-3 min-w-[200px]">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs uppercase">{colStatus}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                  {colApps.length}
                </span>
              </div>

              <div className="space-y-2.5 min-h-[180px]">
                {colApps.map((app) => (
                  <div key={app.id} className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2 text-xs">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">{app.company}</h4>
                      <p className="text-[11px] text-slate-500">{app.role}</p>
                    </div>
                    {app.salary && <div className="text-[10px] font-bold text-emerald-600">{app.salary}</div>}
                    
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px]">
                      <select
                        value={app.status}
                        onChange={(e) => updateApplicationStatus(app.id, e.target.value as any)}
                        className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5 text-slate-700 dark:text-slate-300"
                      >
                        {columns.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
                {colApps.length === 0 && (
                  <div className="text-[11px] text-slate-400 text-center py-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                    No applications
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
