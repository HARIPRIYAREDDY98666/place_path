import React from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Bookmark, Building2, Briefcase, BookOpen, ExternalLink } from 'lucide-react';

export const BookmarksPage: React.FC<{ setCurrentTab: (tab: string, param?: string) => void }> = ({ setCurrentTab }) => {
  const { bookmarks, companies, jobs, resources, toggleBookmark } = usePlacePath();

  const savedCompanies = companies.filter(c => bookmarks.companies.includes(c.id));
  const savedJobs = jobs.filter(j => bookmarks.jobs.includes(j.id));
  const savedResources = resources.filter(r => bookmarks.resources.includes(r.id));
  const totalCount = savedCompanies.length + savedJobs.length + savedResources.length;

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <Bookmark className="w-3.5 h-3.5 fill-[#FF4F87]" />
          <span>Your Saved Placement Collections</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Saved Bookmarks ({totalCount})
        </h2>
        <p className="text-xs text-slate-500">
          Quick access to your saved companies, target jobs, learning platforms, and practice materials.
        </p>
      </div>

      {totalCount === 0 ? (
        <div className="max-w-md mx-auto text-center py-16 px-6 glass-card rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 space-y-4">
          <div className="w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto shadow-md">
            <Bookmark className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-800 dark:text-slate-200 text-base">No Bookmarks Saved</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Nothing saved yet — bookmark companies, jobs and resources to see them here.
            </p>
          </div>
          <button
            onClick={() => setCurrentTab('companies')}
            className="px-5 py-2.5 rounded-xl bg-placepath-gradient text-white text-xs font-bold shadow-md shadow-pink-500/20"
          >
            Explore Companies & Save
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {savedCompanies.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2 border-b border-pink-100 dark:border-slate-800 pb-2">
                <Building2 className="w-5 h-5 text-[#FF4F87]" />
                <span>Saved Companies ({savedCompanies.length})</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {savedCompanies.map(c => (
                  <div key={c.id} className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col justify-between space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{c.name}</h4>
                        <span className="text-[10px] text-slate-500">{c.industry}</span>
                      </div>
                      <button onClick={() => toggleBookmark('companies', c.id)} className="text-[#FF4F87] font-bold text-xs">Remove</button>
                    </div>
                    <button
                      onClick={() => setCurrentTab('company-prep', c.id)}
                      className="w-full py-2 rounded-xl bg-placepath-gradient text-white text-xs font-bold"
                    >
                      Prepare Hub →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {savedJobs.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2 border-b border-pink-100 dark:border-slate-800 pb-2">
                <Briefcase className="w-5 h-5 text-[#FF4F87]" />
                <span>Saved Job Opportunities ({savedJobs.length})</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedJobs.map(j => (
                  <div key={j.id} className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{j.role}</h4>
                      <span className="text-xs text-slate-500">{j.company} • {j.salary}</span>
                    </div>
                    <a href={j.applyUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-placepath-gradient text-white text-xs font-bold flex items-center space-x-1">
                      <span>Apply</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {savedResources.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2 border-b border-pink-100 dark:border-slate-800 pb-2">
                <BookOpen className="w-5 h-5 text-[#FF4F87]" />
                <span>Saved Resources ({savedResources.length})</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {savedResources.map(r => (
                  <div key={r.id} className="glass-card p-5 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{r.title}</h4>
                      <span className="text-[10px] text-slate-500">{r.provider}</span>
                    </div>
                    <a href={r.officialUrl} target="_blank" rel="noreferrer" className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold text-center flex items-center justify-center space-x-1">
                      <span>Visit Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
