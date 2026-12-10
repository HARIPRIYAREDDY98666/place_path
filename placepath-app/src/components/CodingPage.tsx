import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { Code2, ExternalLink, CheckCircle2, Search } from 'lucide-react';

export const CodingPage: React.FC = () => {
  const { codingProblems, toggleCodingProblemSolved } = usePlacePath();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const categories = ['All', 'DSA', 'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'SQL', 'Python'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const filteredProblems = codingProblems.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesDiff = selectedDifficulty === 'All' || p.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDiff;
  });

  const solvedCount = codingProblems.filter(p => p.solved).length;

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <Code2 className="w-3.5 h-3.5" />
          <span>Algorithmic & Technical Coding Portal</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Coding Practice & SDE Problems
        </h2>
        <p className="text-xs text-slate-500">
          Handpicked LeetCode, GeeksforGeeks, CodeChef, and Codeforces problems categorized by DSA topic and company tags.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Problems</span>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">{codingProblems.length}</div>
        </div>
        <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Problems Solved</span>
          <div className="text-2xl font-black text-[#FF4F87] mt-1">{solvedCount} / {codingProblems.length}</div>
        </div>
        <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Coding Mastery Score</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">{Math.round((solvedCount / (codingProblems.length || 1)) * 100)}%</div>
        </div>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search problems by title, topic, or company tag (e.g. Amazon, Two Sum, Trees)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
        >
          {difficulties.map(d => <option key={d} value={d}>Difficulty: {d}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filteredProblems.map((prob) => (
          <div
            key={prob.id}
            className={`glass-card p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
              prob.solved ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/10' : 'border-pink-100 dark:border-slate-800 hover:border-[#FF4F87]'
            }`}
          >
            <div className="flex items-start space-x-3.5">
              <button
                onClick={() => toggleCodingProblemSolved(prob.id)}
                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  prob.solved ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700 hover:border-[#FF4F87]'
                }`}
              >
                {prob.solved && <CheckCircle2 className="w-4 h-4" />}
              </button>

              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{prob.title}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                    prob.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' :
                    prob.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {prob.difficulty}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold">
                    {prob.platform}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {prob.tags.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded text-[10px] bg-pink-50 dark:bg-pink-950 text-[#FF4F87] font-semibold">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={prob.url}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center space-x-1 shrink-0"
            >
              <span>Solve on {prob.platform}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
