import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Building2, Briefcase, HelpCircle, BookOpen, Users, Plus, Trash2, Edit3, BarChart2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { companies, jobs, questions, resources, applications } = usePlacePath();
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'companies' | 'jobs' | 'questions' | 'resources'>('overview');

  const stats = [
    { label: 'Total Students', value: '10,480', icon: Users },
    { label: 'Listed Companies', value: `${companies.length}`, icon: Building2 },
    { label: 'Active Jobs', value: `${jobs.length}`, icon: Briefcase },
    { label: 'Quiz Questions', value: `${questions.length}`, icon: HelpCircle },
    { label: 'Curated Resources', value: `${resources.length}`, icon: BookOpen },
    { label: 'Student Applications', value: `${applications.length}`, icon: BarChart2 }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Super Admin Console</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-950 text-purple-600 border border-purple-200">
              Admin Control Center
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage company recruiters, job postings, quiz question banks, resources, and system analytics.
          </p>
        </div>
      </div>

      {/* SUB TABS */}
      <div className="flex space-x-2 border-b border-pink-100 dark:border-slate-800 pb-2 overflow-x-auto">
        {(['overview', 'companies', 'jobs', 'questions', 'resources'] as const).map(t => (
          <button
            key={t}
            onClick={() => setActiveSubTab(t)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeSubTab === t
                ? 'bg-placepath-gradient text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-pink-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* OVERVIEW STATS */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
                  <Icon className="w-5 h-5 text-[#FF4F87] mx-auto mb-1" />
                  <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{s.value}</div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{s.label}</span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Quick Content Management Actions</h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <button onClick={() => alert('Add Company modal open')} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-slate-800 dark:text-slate-200 hover:bg-pink-50 flex items-center justify-center space-x-1">
                  <Plus className="w-4 h-4 text-[#FF4F87]" />
                  <span>Add New Company</span>
                </button>
                <button onClick={() => alert('Add Job modal open')} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-slate-800 dark:text-slate-200 hover:bg-pink-50 flex items-center justify-center space-x-1">
                  <Plus className="w-4 h-4 text-[#FF4F87]" />
                  <span>Post Job Opening</span>
                </button>
                <button onClick={() => alert('Add Question modal open')} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-slate-800 dark:text-slate-200 hover:bg-pink-50 flex items-center justify-center space-x-1">
                  <Plus className="w-4 h-4 text-[#FF4F87]" />
                  <span>Add Quiz Question</span>
                </button>
                <button onClick={() => alert('Add Resource modal open')} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold text-slate-800 dark:text-slate-200 hover:bg-pink-50 flex items-center justify-center space-x-1">
                  <Plus className="w-4 h-4 text-[#FF4F87]" />
                  <span>Add External Resource</span>
                </button>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">System Performance Averages</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Average Student Quiz Accuracy</span>
                    <span className="text-[#FF4F87]">74.5%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-placepath-gradient h-full rounded-full" style={{ width: '74.5%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>Average ATS Resume Score</span>
                    <span className="text-[#FF4F87]">81.2 / 100</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-placepath-gradient h-full rounded-full" style={{ width: '81.2%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MANAGING COMPANIES */}
      {activeSubTab === 'companies' && (
        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Manage Companies ({companies.length})</h3>
            <button onClick={() => alert('Add Company modal')} className="px-3.5 py-2 rounded-xl bg-placepath-gradient text-white font-bold flex items-center space-x-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Company</span>
            </button>
          </div>
          <div className="space-y-2">
            {companies.map(c => (
              <div key={c.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 dark:text-slate-100 block">{c.name}</strong>
                  <span className="text-[10px] text-slate-500">{c.industry} • {c.packageRange}</span>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => alert(`Edit ${c.name}`)} className="p-1.5 text-slate-500 hover:text-[#FF4F87]"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => alert(`Delete ${c.name}`)} className="p-1.5 text-slate-500 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MANAGING JOBS */}
      {activeSubTab === 'jobs' && (
        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Manage Job Opportunities ({jobs.length})</h3>
            <button onClick={() => alert('Add Job modal')} className="px-3.5 py-2 rounded-xl bg-placepath-gradient text-white font-bold flex items-center space-x-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Post New Job</span>
            </button>
          </div>
          <div className="space-y-2">
            {jobs.map(j => (
              <div key={j.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 dark:text-slate-100 block">{j.role} ({j.company})</strong>
                  <span className="text-[10px] text-slate-500">{j.type} • {j.salary}</span>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => alert(`Edit ${j.role}`)} className="p-1.5 text-slate-500 hover:text-[#FF4F87]"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => alert(`Delete ${j.role}`)} className="p-1.5 text-slate-500 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MANAGING QUIZ QUESTIONS */}
      {activeSubTab === 'questions' && (
        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Quiz Question Bank ({questions.length})</h3>
            <button onClick={() => alert('Add Question modal')} className="px-3.5 py-2 rounded-xl bg-placepath-gradient text-white font-bold flex items-center space-x-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Question</span>
            </button>
          </div>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {questions.map(q => (
              <div key={q.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 dark:text-slate-100 block line-clamp-1">{q.question}</strong>
                  <span className="text-[10px] text-slate-500">{q.topic} • {q.difficulty} • Source: {q.source || 'Original'}</span>
                </div>
                <div className="flex space-x-2 shrink-0">
                  <button onClick={() => alert(`Edit question`)} className="p-1.5 text-slate-500 hover:text-[#FF4F87]"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => alert(`Delete question`)} className="p-1.5 text-slate-500 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MANAGING RESOURCES */}
      {activeSubTab === 'resources' && (
        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">Curated External Resources ({resources.length})</h3>
            <button onClick={() => alert('Add Resource modal')} className="px-3.5 py-2 rounded-xl bg-placepath-gradient text-white font-bold flex items-center space-x-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Resource Card</span>
            </button>
          </div>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {resources.map(r => (
              <div key={r.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
                <div>
                  <strong className="text-slate-900 dark:text-slate-100 block">{r.title}</strong>
                  <span className="text-[10px] text-slate-500">{r.provider} • {r.category}</span>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => alert(`Edit resource`)} className="p-1.5 text-slate-500 hover:text-[#FF4F87]"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => alert(`Delete resource`)} className="p-1.5 text-slate-500 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
