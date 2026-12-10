import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { MessageSquareCode, CheckCircle2, ChevronDown, ChevronUp, Search, Sparkles } from 'lucide-react';

export const InterviewsPage: React.FC = () => {
  const { interviewQuestions, toggleInterviewQuestionCompleted } = usePlacePath();

  const [activeTab, setActiveTab] = useState<'All' | 'HR' | 'Technical' | 'Behavioral'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQuestions = interviewQuestions.filter(q => {
    const matchesTab = activeTab === 'All' || q.type === activeTab;
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          q.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (q.companyTag && q.companyTag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <MessageSquareCode className="w-3.5 h-3.5" />
          <span>HR & Technical Interview Question Archive</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Placement Interview Q&A Bank
        </h2>
        <p className="text-xs text-slate-500">
          Master real technical, HR, and behavioral interview questions asked by top recruiter firms like TCS, Infosys, and Google.
        </p>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-3">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {(['All', 'HR', 'Technical', 'Behavioral'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === t ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t} Questions
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search questions or company tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const isExpanded = expandedId === q.id;
          return (
            <div
              key={q.id}
              className={`glass-card p-5 rounded-3xl border transition-all ${
                q.completed ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/10' : 'border-pink-100 dark:border-slate-800 hover:border-pink-300'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start space-x-3">
                  <button
                    onClick={() => toggleInterviewQuestionCompleted(q.id)}
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      q.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700 hover:border-[#FF4F87]'
                    }`}
                  >
                    {q.completed && <CheckCircle2 className="w-4 h-4" />}
                  </button>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                        {q.type}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">{q.category}</span>
                      {q.companyTag && (
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                          Tag: {q.companyTag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">{q.question}</h3>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="p-2 text-slate-400 hover:text-[#FF4F87]"
                >
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 animate-in fade-in duration-150 text-xs">
                  <div className="flex items-center space-x-1.5 text-[#FF4F87] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Model Answer Guide & Key Talking Points:</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700">
                    {q.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
