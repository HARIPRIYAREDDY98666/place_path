import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { ResourceItem } from '../types';
import { BookOpen, Search, ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react';

export const ResourceHub: React.FC = () => {
  const { resources, isBookmarked, toggleBookmark, recordResourceClick } = usePlacePath();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Jobs & Internships',
    'Government / Competitive Exams',
    'Courses & Certifications',
    'Coding',
    'Interview Preparation',
    'Learning / Career'
  ];

  const filteredResources = resources.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenResource = (res: ResourceItem) => {
    recordResourceClick(res);
    window.open(res.officialUrl, '_blank');
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Verified Placement Platforms & Portals</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Career Resources & External Portals
        </h2>
        <p className="text-xs text-slate-500">
          Direct links to official career, coding, job search, government exam, and certification platforms.
        </p>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search platforms, platforms for GATE, LeetCode, SWAYAM, Naukri..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
          />
        </div>

        <div className="flex space-x-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-placepath-gradient text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-pink-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {categories.filter(c => c !== 'All').map((cat) => {
        const catResources = filteredResources.filter(r => r.category === cat);
        if (catResources.length === 0) return null;

        return (
          <div key={cat} className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-pink-100 dark:border-slate-800 pb-2">
              <span className="w-2 h-5 rounded-full bg-[#FF4F87]" />
              <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg">{cat}</h3>
              <span className="text-xs text-slate-400 font-bold">({catResources.length})</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {catResources.map((res) => {
                const bookmarked = isBookmarked('resources', res.id);
                return (
                  <div
                    key={res.id}
                    className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-3">
                          <img src={res.logo} alt={res.title} className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-pink-100" />
                          <div>
                            <span className="text-[10px] font-bold text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-2 py-0.5 rounded-full">{res.provider}</span>
                            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base mt-0.5 group-hover:text-[#FF4F87] transition-colors">{res.title}</h4>
                          </div>
                        </div>

                        <button onClick={() => toggleBookmark('resources', res.id)} className="p-1 text-slate-400 hover:text-[#FF4F87]">
                          {bookmarked ? <BookmarkCheck className="w-5 h-5 text-[#FF4F87] fill-[#FF4F87]" /> : <Bookmark className="w-5 h-5" />}
                        </button>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">{res.description}</p>
                      
                      <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl text-[11px] text-slate-600 dark:text-slate-400">
                        <strong className="text-slate-800 dark:text-slate-200">Useful For:</strong> {res.usefulFor}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {res.tags.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded text-[10px] bg-pink-50 dark:bg-pink-950 text-[#FF4F87] font-semibold">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleOpenResource(res)}
                      className="w-full py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center justify-center space-x-1"
                    >
                      <span>Visit Official Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
