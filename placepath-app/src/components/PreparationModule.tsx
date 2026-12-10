import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { AcademicYear } from '../types';
import { 
  Sparkles, 
  CheckCircle2,
  Circle,
  GraduationCap,
  ArrowRight
} from 'lucide-react';

export const PreparationModule: React.FC<{ setCurrentTab: (tab: string, param?: string) => void }> = ({ setCurrentTab }) => {
  const { profile, completedPrepTasks, togglePrepTaskCompleted, getPrepProgressPercentage } = usePlacePath();
  const [selectedYear, setSelectedYear] = useState<AcademicYear>(profile.user.academicYear || '3rd Year');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const years: AcademicYear[] = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

  const prepItems = [
    // APTITUDE
    { id: 'apt_quant', category: 'Aptitude', year: '1st Year', title: 'Quantitative Aptitude', topics: ['Percentages', 'Profit & Loss', 'Speed & Distance', 'Time & Work'], difficulty: 'Beginner', targetTab: 'quiz', param: 'Aptitude' },
    { id: 'apt_logical', category: 'Aptitude', year: '1st Year', title: 'Logical Reasoning', topics: ['Seating Arrangement', 'Blood Relations', 'Syllogisms', 'Coding-Decoding'], difficulty: 'Beginner', targetTab: 'quiz', param: 'Aptitude' },
    { id: 'apt_verbal', category: 'Aptitude', year: '2nd Year', title: 'Verbal Ability & Reading Comprehension', topics: ['Grammar Correction', 'Synonyms & Antonyms', 'Para Jumbles'], difficulty: 'Intermediate', targetTab: 'quiz', param: 'English' },
    { id: 'apt_di', category: 'Aptitude', year: '2nd Year', title: 'Data Interpretation', topics: ['Bar Charts', 'Pie Graphs', 'Data Tables', 'Line Graphs'], difficulty: 'Intermediate', targetTab: 'quiz', param: 'Aptitude' },

    // TECHNICAL
    { id: 'tech_c', category: 'Technical', year: '1st Year', title: 'C & C++ Programming', topics: ['Pointers', 'Memory Stack/Heap', 'Structs', 'STL Vectors'], difficulty: 'Beginner', targetTab: 'quiz', param: 'C++' },
    { id: 'tech_java', category: 'Technical', year: '2nd Year', title: 'Java Core & OOP', topics: ['Abstract Classes', 'Interfaces', 'Exception Handling', 'Collections API'], difficulty: 'Intermediate', targetTab: 'quiz', param: 'Java' },
    { id: 'tech_py', category: 'Technical', year: '2nd Year', title: 'Python Programming', topics: ['List Comprehensions', 'Decorators', 'Pandas & NumPy Basics'], difficulty: 'Intermediate', targetTab: 'quiz', param: 'Python' },
    { id: 'tech_dsa', category: 'Technical', year: '3rd Year', title: 'Data Structures & Algorithms', topics: ['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming'], difficulty: 'Advanced', targetTab: 'coding' },
    { id: 'tech_dbms', category: 'Technical', year: '2nd Year', title: 'DBMS & SQL', topics: ['ACID Properties', 'Normalization (1NF-3NF)', 'SQL JOINs', 'Subqueries'], difficulty: 'Intermediate', targetTab: 'quiz', param: 'SQL' },
    { id: 'tech_os', category: 'Technical', year: '3rd Year', title: 'Operating Systems', topics: ['Process vs Thread', 'CPU Scheduling', 'Deadlocks', 'Paging & Virtual Memory'], difficulty: 'Advanced', targetTab: 'quiz', param: 'Operating Systems' },
    { id: 'tech_cn', category: 'Technical', year: '3rd Year', title: 'Computer Networks', topics: ['OSI 7-Layer Model', 'TCP/IP', 'DNS & HTTP/HTTPS', 'IP Subnetting'], difficulty: 'Advanced', targetTab: 'quiz', param: 'Computer Networks' },

    // ADVANCED
    { id: 'adv_da', category: 'Advanced', year: '3rd Year', title: 'Data Analytics & Power BI', topics: ['Exploratory Data Analysis', 'SQL Dashboards', 'Power BI Reporting'], difficulty: 'Advanced', targetTab: 'resources' },
    { id: 'adv_ba', category: 'Advanced', year: '3rd Year', title: 'Business Analytics', topics: ['KPI Analytics', 'Customer Churn Analysis', 'Excel Pivot Tables'], difficulty: 'Advanced', targetTab: 'quiz', param: 'Business Analytics' },
    { id: 'adv_aiml', category: 'Advanced', year: '4th Year', title: 'AI/ML & Generative AI', topics: ['Supervised Learning', 'Scikit-Learn', 'LLM Prompt Engineering', 'RAG Architecture'], difficulty: 'Advanced', targetTab: 'quiz', param: 'AI/ML' },
    { id: 'adv_cloud', category: 'Advanced', year: '4th Year', title: 'Cloud Computing & AWS', topics: ['AWS EC2 & S3', 'Serverless Lambda', 'Docker Containers', 'CI/CD Pipelines'], difficulty: 'Advanced', targetTab: 'quiz', param: 'Cloud Computing' },

    // SOFT SKILLS
    { id: 'soft_comm', category: 'Soft Skills', year: '1st Year', title: 'English & Communication', topics: ['Public Speaking', 'Email Etiquette', 'Verbal Fluency'], difficulty: 'Beginner', targetTab: 'resources' },
    { id: 'soft_gd', category: 'Soft Skills', year: '3rd Year', title: 'Group Discussion (GD)', topics: ['Current Tech Topics', 'Case Study GDs', 'Body Language & Articulation'], difficulty: 'Intermediate', targetTab: 'interviews' },
    { id: 'soft_hr', category: 'Soft Skills', year: '4th Year', title: 'HR & Behavioral Interview', topics: ['STAR Method Answers', 'Strengths & Weaknesses', 'Company Fit'], difficulty: 'Intermediate', targetTab: 'interviews' }
  ];

  const categories = ['All', 'Aptitude', 'Technical', 'Advanced', 'Soft Skills'];

  const filteredItems = prepItems.filter(item => {
    const matchesYear = selectedYear === item.year || selectedYear === '4th Year';
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesYear && matchesCategory;
  });

  const yearProgressPercent = getPrepProgressPercentage(selectedYear);

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Placement Preparation Roadmap</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
              {selectedYear} Mode
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tailored preparation roadmap structured by Academic Year — Aptitude, Technical CS, Advanced AI/Cloud, and Soft Skills.
          </p>
        </div>

        <button
          onClick={() => setCurrentTab('quiz')}
          className="px-5 py-3 rounded-2xl bg-placepath-gradient text-white text-xs font-black shadow-md shadow-pink-500/20 flex items-center space-x-1"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch Adaptive Quiz Engine</span>
        </button>
      </div>

      {/* ACADEMIC YEAR SELECTOR CHIPS */}
      <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Select Your Academic Year</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {years.map(yr => (
                <button
                  key={yr}
                  onClick={() => setSelectedYear(yr)}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all flex items-center space-x-1.5 ${
                    selectedYear === yr
                      ? 'bg-placepath-gradient text-white shadow-md shadow-pink-500/25 scale-105'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-pink-50'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{yr}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-pink-50 dark:bg-pink-950/40 p-4 rounded-2xl border border-pink-100 dark:border-pink-900 min-w-[200px]">
            <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-200">
              <span>Overall Roadmap Completion</span>
              <span className="text-[#FF4F87] font-black">{yearProgressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div className="bg-placepath-gradient h-full transition-all duration-500" style={{ width: `${yearProgressPercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY FILTER */}
      <div className="flex space-x-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold shrink-0 transition-all ${
              activeCategory === cat
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-pink-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PREPARATION TOPIC CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => {
          const isDone = completedPrepTasks.includes(item.id);
          return (
            <div
              key={item.id}
              className={`glass-card p-6 rounded-3xl border transition-all flex flex-col justify-between space-y-5 ${
                isDone
                  ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900'
                  : 'border-pink-100 dark:border-slate-800 hover:border-[#FF4F87]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    item.category === 'Aptitude' ? 'bg-amber-100 text-amber-700' :
                    item.category === 'Technical' ? 'bg-pink-100 text-[#FF4F87]' :
                    item.category === 'Advanced' ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {item.category} · {item.difficulty}
                  </span>

                  <button
                    onClick={() => togglePrepTaskCompleted(item.id)}
                    className="text-slate-400 hover:text-emerald-500 transition-colors"
                    title={isDone ? 'Mark as Incomplete' : 'Mark as Completed'}
                  >
                    {isDone ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5" />}
                  </button>
                </div>

                <h3 className="font-black text-slate-900 dark:text-slate-100 text-base">{item.title}</h3>

                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {item.topics.map(t => (
                    <li key={t} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF4F87]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400">Year: {item.year}</span>
                <button
                  onClick={() => setCurrentTab(item.targetTab, item.param)}
                  className="px-4 py-2 rounded-xl bg-placepath-gradient text-white font-extrabold text-xs shadow-sm flex items-center space-x-1 hover:scale-105 transition-all"
                >
                  <span>Start Practice</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
