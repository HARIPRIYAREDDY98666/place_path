import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { DailyStudyLimit } from '../types';
import { Clock, Sparkles } from 'lucide-react';

export const StudyPlanner: React.FC = () => {
  const { profile } = usePlacePath();
  const { onboarding } = profile;

  const [availableTime, setAvailableTime] = useState<DailyStudyLimit>(onboarding.dailyStudyTime || '2 hours');

  const generateTimetable = () => {
    if (availableTime === '30 minutes') {
      return [
        { time: '10 mins', task: '5 Quantitative Aptitude Practice Questions', category: 'Aptitude' },
        { time: '15 mins', task: '1 Array / String Coding Challenge on LeetCode', category: 'Coding' },
        { time: '5 mins', task: 'Revise 1 Core Technical Concept (DBMS / SQL)', category: 'Revision' }
      ];
    } else if (availableTime === '1 hour') {
      return [
        { time: '20 mins', task: 'Quantitative & Logical Reasoning Quiz', category: 'Aptitude' },
        { time: '30 mins', task: 'Solve 2 DSA Problems (Trees / Dynamic Programming)', category: 'Coding' },
        { time: '10 mins', task: 'Review Technical Interview Question Archive', category: 'Interview' }
      ];
    } else if (availableTime === '2 hours') {
      return [
        { time: '30 mins', task: 'Aptitude & Verbal Ability Speed Test', category: 'Aptitude' },
        { time: '50 mins', task: 'Target Company Coding Mock Test (2 Problems)', category: 'Coding' },
        { time: '25 mins', task: 'Deep Dive into SQL Joins & Normalization', category: 'DBMS' },
        { time: '15 mins', task: 'AI Mock Interview Simulator Round', category: 'Interview' }
      ];
    } else {
      return [
        { time: '45 mins', task: 'Full Aptitude & Reasoning Assessment', category: 'Aptitude' },
        { time: '90 mins', task: 'Advanced DSA Problem Solving & Complexity Analysis', category: 'Coding' },
        { time: '30 mins', task: 'System Architecture & OS Concepts Revision', category: 'CS Core' },
        { time: '15 mins', task: 'Resume ATS Skill Optimization & Project Polish', category: 'Resume' }
      ];
    }
  };

  const timetable = generateTimetable();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <Clock className="w-3.5 h-3.5" />
          <span>Personalized Daily Schedule Generator</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Smart Placement Study Planner
        </h2>
        <p className="text-xs text-slate-500">
          Tailored daily study schedule based on your available hours, academic year ({onboarding.academicYear}), and target goal ({onboarding.placementGoal}).
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
            Select Your Available Daily Preparation Time
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(['30 minutes', '1 hour', '2 hours', '3+ hours'] as DailyStudyLimit[]).map((t) => (
              <button
                key={t}
                onClick={() => setAvailableTime(t)}
                className={`py-3 rounded-2xl font-bold text-xs border transition-all ${
                  availableTime === t
                    ? 'bg-placepath-gradient text-white border-pink-500 shadow-md shadow-pink-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#FF4F87]" />
            <span>Generated Daily Timetable ({availableTime})</span>
          </h3>

          <div className="space-y-2.5 text-xs">
            {timetable.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-extrabold flex items-center justify-center text-xs">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">{item.task}</h4>
                    <span className="text-[10px] text-slate-400 font-semibold">{item.category}</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-950 text-[#FF4F87] font-bold text-[11px]">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
