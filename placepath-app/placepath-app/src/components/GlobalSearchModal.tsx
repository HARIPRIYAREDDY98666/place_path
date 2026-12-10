import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Search, X, Building2, BookOpen, Briefcase, ArrowRight } from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  setCurrentTab: (tab: string, subParam?: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose, setCurrentTab }) => {
  const { companies, resources, jobs } = usePlacePath();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matchedCompanies = query.length > 1 ? companies.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))) : [];
  const matchedResources = query.length > 1 ? resources.filter(r => r.title.toLowerCase().includes(query.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))) : [];
  const matchedJobs = query.length > 1 ? jobs.filter(j => j.company.toLowerCase().includes(query.toLowerCase()) || j.role.toLowerCase().includes(query.toLowerCase())) : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150">
      <div className="glass-card w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-pink-200 dark:border-slate-800 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2 flex-grow">
            <Search className="w-5 h-5 text-[#FF4F87]" />
            <input
              type="text"
              autoFocus
              placeholder="Search companies, learning resources, jobs, or quiz topics (e.g. Python, Infosys, SQL)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full text-sm bg-transparent border-none text-slate-900 dark:text-slate-100 focus:outline-none placeholder:text-slate-400"
            />
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto space-y-4 text-xs">
          {query.length <= 1 && (
            <div className="text-slate-400 text-center py-8">
              Type at least 2 characters to search across PlacePath.
            </div>
          )}

          {matchedCompanies.length > 0 && (
            <div className="space-y-2">
              <span className="font-bold text-[#FF4F87] uppercase tracking-wider block text-[10px]">Companies</span>
              {matchedCompanies.map(c => (
                <div
                  key={c.id}
                  onClick={() => {
                    setCurrentTab('company-prep', c.id);
                    onClose();
                  }}
                  className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl hover:bg-pink-50 cursor-pointer flex justify-between items-center"
                >
                  <div className="flex items-center space-x-3">
                    <Building2 className="w-4 h-4 text-[#FF4F87]" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{c.name}</span>
                    <span className="text-[10px] text-slate-500">{c.industry}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          )}

          {matchedResources.length > 0 && (
            <div className="space-y-2">
              <span className="font-bold text-[#FF4F87] uppercase tracking-wider block text-[10px]">Resources</span>
              {matchedResources.map(r => (
                <div
                  key={r.id}
                  onClick={() => {
                    setCurrentTab('resources');
                    onClose();
                  }}
                  className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl hover:bg-pink-50 cursor-pointer flex justify-between items-center"
                >
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-4 h-4 text-[#FF4F87]" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{r.title}</span>
                    <span className="text-[10px] text-slate-500">({r.provider})</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          )}

          {matchedJobs.length > 0 && (
            <div className="space-y-2">
              <span className="font-bold text-[#FF4F87] uppercase tracking-wider block text-[10px]">Jobs & Opportunities</span>
              {matchedJobs.map(j => (
                <div
                  key={j.id}
                  onClick={() => {
                    setCurrentTab('jobs');
                    onClose();
                  }}
                  className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl hover:bg-pink-50 cursor-pointer flex justify-between items-center"
                >
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-4 h-4 text-[#FF4F87]" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">{j.role}</span>
                    <span className="text-[10px] text-slate-500">({j.company})</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          )}

          {query.length > 1 && matchedCompanies.length === 0 && matchedResources.length === 0 && matchedJobs.length === 0 && (
            <div className="text-slate-400 text-center py-8">
              No results found for "{query}". Try searching for 'Python', 'Infosys', or 'DSA'.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
