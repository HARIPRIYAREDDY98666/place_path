import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { AcademicYear, RoadmapItem } from '../types';
import { Clock, Sparkles, ChevronRight } from 'lucide-react';

export const RoadmapPage: React.FC<{ setCurrentTab: (tab: string, param?: string) => void }> = ({ setCurrentTab }) => {
  const { profile } = usePlacePath();
  const { onboarding } = profile;

  const [activeYear, setActiveYear] = useState<AcademicYear>(onboarding.academicYear || '3rd Year');

  const [items, setItems] = useState<RoadmapItem[]>([
    // 1st Year Track
    { id: 'rm_1_1', year: '1st Year', category: 'Programming Basics', title: 'C++ & Python Syntax Fundamentals', description: 'Variables, data types, conditional loops, functions, and problem logic.', status: 'Completed', estimatedHours: 30, skills: ['C++', 'Python'] },
    { id: 'rm_1_2', year: '1st Year', category: 'Aptitude & Math', title: 'Basic Quantitative Aptitude & Speed Math', description: 'Percentages, Ratios, Simplification, and Speed Calculations.', status: 'Completed', estimatedHours: 20, skills: ['Aptitude'] },
    { id: 'rm_1_3', year: '1st Year', category: 'Version Control', title: 'Git & GitHub Basics', description: 'Git commands, repositories, branches, and collaboration.', status: 'Completed', estimatedHours: 15, skills: ['Git'] },
    { id: 'rm_1_4', year: '1st Year', category: 'Communication', title: 'Professional English & Spoken Skills', description: 'Presentation skills, group discussion fundamentals, and email writing.', status: 'In Progress', estimatedHours: 25, skills: ['Communication'] },

    // 2nd Year Track
    { id: 'rm_2_1', year: '2nd Year', category: 'Data Structures', title: 'Arrays, Strings, Linked Lists & Stacks', description: 'Memory representation, time complexity, and basic data structures implementation.', status: 'Completed', estimatedHours: 45, skills: ['DSA', 'C++'] },
    { id: 'rm_2_2', year: '2nd Year', category: 'Database Systems', title: 'SQL & Database Management (DBMS)', description: 'Queries, JOINs, Group By, Normalization, and ACID properties.', status: 'In Progress', estimatedHours: 35, skills: ['SQL', 'DBMS'] },
    { id: 'rm_2_3', year: '2nd Year', category: 'Web Development', title: 'Full Stack Web App Project', description: 'HTML5, CSS3, JavaScript/React, REST APIs, and backend connectivity.', status: 'In Progress', estimatedHours: 60, skills: ['Web Development', 'JavaScript'] },
    { id: 'rm_2_4', year: '2nd Year', category: 'Object-Oriented Programming', title: 'OOP Principles in Java & Python', description: 'Classes, Inheritance, Polymorphism, Encapsulation, and Abstraction.', status: 'Not Started', estimatedHours: 30, skills: ['Java', 'OOP'] },

    // 3rd Year Track
    { id: 'rm_3_1', year: '3rd Year', category: 'Advanced Algorithms', title: 'Trees, Graphs, DP & Greedy Algorithms', description: 'Binary trees, BFS/DFS graph traversals, and dynamic programming optimization.', status: 'In Progress', estimatedHours: 70, skills: ['DSA'] },
    { id: 'rm_3_2', year: '3rd Year', category: 'Core CS Subjects', title: 'Operating Systems & Computer Networks', description: 'Process scheduling, threads, deadlock, OSI layers, TCP/IP, and IP addressing.', status: 'In Progress', estimatedHours: 40, skills: ['Operating Systems', 'Computer Networks'] },
    { id: 'rm_3_3', year: '3rd Year', category: 'Aptitude & Reasoning', title: 'Company Mock Aptitude Test Series', description: 'Quantitative, Logical, Verbal ability timed test papers with analysis.', status: 'Completed', estimatedHours: 30, skills: ['Aptitude'] },
    { id: 'rm_3_4', year: '3rd Year', category: 'Interview & Resume', title: 'ATS Resume Builder & Technical Q&A', description: 'Building high-scoring ATS resume and practicing technical/HR question banks.', status: 'In Progress', estimatedHours: 25, skills: ['Communication', 'ATS Resume'] },

    // 4th Year Track
    { id: 'rm_4_1', year: '4th Year', category: 'Company Syllabi', title: 'TCS, Infosys, Amazon & Google Drive Prep', description: 'Solving company previous papers, mock online assessments, and interview rounds.', status: 'Not Started', estimatedHours: 80, skills: ['DSA', 'Company Syllabi'] },
    { id: 'rm_4_2', year: '4th Year', category: 'System Design', title: 'System Design & High Level Architecture', description: 'Load balancing, caching, databases, scaling, and microservices.', status: 'Not Started', estimatedHours: 40, skills: ['System Design'] },
    { id: 'rm_4_3', year: '4th Year', category: 'Mock Interviews', title: 'AI & Peer Technical & HR Mock Interviews', description: 'Live coding interviews, behavior evaluation, and STAR technique answers.', status: 'Not Started', estimatedHours: 30, skills: ['Communication'] },
    { id: 'rm_4_4', year: '4th Year', category: 'Job Applications', title: 'On-Campus & Off-Campus Hiring Drives', description: 'Applying via PlacePath job board, referrals, Workday, and referral tracking.', status: 'Not Started', estimatedHours: 50, skills: ['Job Applications'] }
  ]);

  const toggleItemStatus = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        let nextStatus: RoadmapItem['status'] = 'In Progress';
        if (item.status === 'Not Started') nextStatus = 'In Progress';
        else if (item.status === 'In Progress') nextStatus = 'Completed';
        else nextStatus = 'Not Started';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  const yearItems = items.filter(item => item.year === activeYear);
  const completedYearItems = yearItems.filter(item => item.status === 'Completed').length;
  const yearProgressPercent = yearItems.length > 0 ? Math.round((completedYearItems / yearItems.length) * 100) : 0;

  const totalCompleted = items.filter(item => item.status === 'Completed').length;
  const overallProgressPercent = Math.round((totalCompleted / items.length) * 100);

  const modeBadgeText: Record<AcademicYear, string> = {
    '1st Year': 'Foundation Mode',
    '2nd Year': 'Skill Development Mode',
    '3rd Year': 'Placement Preparation Mode',
    '4th Year': 'Placement & Application Mode'
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Personalized Roadmap</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
              {modeBadgeText[activeYear]}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tailored learning path based on your {activeYear} timeline, target goal ({onboarding.placementGoal}), and career interests.
          </p>
        </div>

        {/* OVERALL PROGRESS BADGE */}
        <div className="glass-card px-5 py-3 rounded-2xl border border-pink-100 dark:border-slate-800 flex items-center space-x-4">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Overall Placement Readiness</span>
            <div className="text-xl font-black text-[#FF4F87]">{overallProgressPercent}%</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-placepath-gradient text-white flex items-center justify-center font-black text-xs shadow-md shadow-pink-500/20">
            {overallProgressPercent}%
          </div>
        </div>
      </div>

      {/* YEAR TRACK SWITCHER TABS */}
      <div className="flex justify-center sm:justify-start space-x-2 overflow-x-auto pb-1">
        {(['1st Year', '2nd Year', '3rd Year', '4th Year'] as AcademicYear[]).map((y) => (
          <button
            key={y}
            onClick={() => setActiveYear(y)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all shrink-0 ${
              activeYear === y
                ? 'bg-placepath-gradient text-white shadow-md shadow-pink-500/25 scale-105'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-pink-300'
            }`}
          >
            <span>{y} Track</span>
            <span className="ml-2 text-[10px] opacity-80">({modeBadgeText[y]})</span>
          </button>
        ))}
      </div>

      {/* YEAR PROGRESS CARD */}
      <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-3">
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#FF4F87]" />
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100">{activeYear} Track Completion</h3>
          </div>
          <span className="font-bold text-[#FF4F87]">{completedYearItems} / {yearItems.length} Modules Completed ({yearProgressPercent}%)</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
          <div className="bg-placepath-gradient h-full rounded-full transition-all duration-300" style={{ width: `${yearProgressPercent}%` }} />
        </div>
      </div>

      {/* ROADMAP ITEMS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {yearItems.map((item, idx) => (
          <div
            key={item.id}
            className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all space-y-4 flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-pink-100 dark:bg-pink-950 text-[#FF4F87] uppercase tracking-wider">
                  {item.category}
                </span>
                <button
                  onClick={() => toggleItemStatus(item.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all border ${
                    item.status === 'Completed'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 border-emerald-200'
                      : item.status === 'In Progress'
                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-600 border-amber-200'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200'
                  }`}
                  title="Click to toggle status (Not Started → In Progress → Completed)"
                >
                  {item.status === 'Completed' && '✓ Completed'}
                  {item.status === 'In Progress' && '⏳ In Progress'}
                  {item.status === 'Not Started' && '⚪ Not Started'}
                </button>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-base group-hover:text-[#FF4F87] transition-colors">
                  {idx + 1}. {item.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.skills.map(sk => (
                  <span key={sk} className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    +{sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                <span>Est. {item.estimatedHours} hrs</span>
              </div>

              <button
                onClick={() => {
                  if (item.category.includes('Aptitude')) setCurrentTab('quiz');
                  else if (item.category.includes('DSA')) setCurrentTab('coding');
                  else if (item.category.includes('Resume') || item.category.includes('Interview')) setCurrentTab('resume');
                  else setCurrentTab('resources');
                }}
                className="text-[#FF4F87] font-bold hover:underline flex items-center space-x-1"
              >
                <span>Start Practice</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
