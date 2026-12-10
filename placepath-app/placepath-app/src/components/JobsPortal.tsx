import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Briefcase, Search, ExternalLink, MapPin, Calendar, DollarSign, Bookmark, BookmarkCheck } from 'lucide-react';

export const JobsPortal: React.FC = () => {
  const { jobs, addApplication, isBookmarked, toggleBookmark } = usePlacePath();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  const types = ['All', 'Job', 'Internship', 'Hackathon', 'Drive'];

  const filteredJobs = jobs.filter(j => {
    const matchesSearch = j.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          j.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || j.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Latest Campus & Off-Campus Opportunities</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Jobs & Opportunities Portal
        </h2>
        <p className="text-xs text-slate-500">
          Curated campus drives, summer internships, hackathons, and off-campus developer postings.
        </p>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search job roles, companies, or keywords (e.g. Infosys, Developer, Intern)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
          />
        </div>

        <div className="flex space-x-1.5 overflow-x-auto">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                selectedType === t
                  ? 'bg-placepath-gradient text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-pink-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => {
          const bookmarked = isBookmarked('jobs', job.id);
          return (
            <div
              key={job.id}
              className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-pink-100" />
                    <div>
                      <span className="text-[10px] font-bold text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-2 py-0.5 rounded-full">{job.type}</span>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mt-0.5 group-hover:text-[#FF4F87] transition-colors">{job.role}</h3>
                      <span className="text-xs text-slate-500 font-semibold">{job.company}</span>
                    </div>
                  </div>

                  <button onClick={() => toggleBookmark('jobs', job.id)} className="p-1.5 text-slate-400 hover:text-[#FF4F87]">
                    {bookmarked ? <BookmarkCheck className="w-5 h-5 text-[#FF4F87] fill-[#FF4F87]" /> : <Bookmark className="w-5 h-5" />}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center space-x-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /><span className="line-clamp-1">{job.location}</span></div>
                  <div className="flex items-center space-x-1.5"><DollarSign className="w-3.5 h-3.5 text-emerald-500" /><span className="font-bold text-emerald-600 dark:text-emerald-400">{job.salary}</span></div>
                  <div className="flex items-center space-x-1.5"><Calendar className="w-3.5 h-3.5 text-amber-500" /><span>Deadline: {job.deadline}</span></div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl text-xs text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-800 dark:text-slate-200">Eligibility:</strong> {job.eligibility}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => {
                    addApplication(job.company, job.role, job.salary);
                    alert(`Added ${job.company} - ${job.role} to your Application Tracker!`);
                  }}
                  className="py-2.5 rounded-xl bg-pink-50 dark:bg-pink-950 text-[#FF4F87] font-bold text-xs hover:bg-pink-100"
                >
                  Track Application
                </button>
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs text-center shadow-md flex items-center justify-center space-x-1"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
