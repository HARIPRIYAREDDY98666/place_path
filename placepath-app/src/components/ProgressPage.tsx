import React from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { TrendingUp, Award, CheckCircle2, Flame } from 'lucide-react';

export const ProgressPage: React.FC = () => {
  const { profile, courses, codingProblems, applications } = usePlacePath();
  const { readinessScore, streak, xp, level, weakTopics, strongTopics } = profile;

  const solvedCoding = codingProblems.filter(p => p.solved).length;
  const completedCourses = courses.filter(c => c.completed).length;

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Comprehensive Placement Analytics</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Placement Preparation Progress
        </h2>
        <p className="text-xs text-slate-500">
          Track your readiness trajectory, weekly study hours, quiz accuracy, coding stats, and milestone badges.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-3xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Readiness Score</span>
          <div className="text-3xl font-black text-[#FF4F87]">{readinessScore}%</div>
          <span className="text-[11px] font-semibold text-emerald-600">Top 15% in Campus</span>
        </div>
        <div className="glass-card p-5 rounded-3xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Preparation Streak</span>
          <div className="text-3xl font-black text-amber-500 flex items-center justify-center">
            <Flame className="w-6 h-6 mr-1" />
            <span>{streak} Days</span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">Keep it up!</span>
        </div>
        <div className="glass-card p-5 rounded-3xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">XP & Level</span>
          <div className="text-3xl font-black text-slate-900 dark:text-slate-100">Lvl {level}</div>
          <span className="text-[11px] font-semibold text-[#FF4F87]">{xp} XP Earned</span>
        </div>
        <div className="glass-card p-5 rounded-3xl border border-pink-100 dark:border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Applications</span>
          <div className="text-3xl font-black text-slate-900 dark:text-slate-100">{applications.length}</div>
          <span className="text-[11px] font-semibold text-slate-500">Active Pipeline</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">Weekly Preparation Activity (Hours)</h3>
          
          <div className="h-44 flex items-end justify-between px-2 pt-6 border-b border-slate-100 dark:border-slate-800">
            {[
              { day: 'Mon', hrs: 2.5 },
              { day: 'Tue', hrs: 3.0 },
              { day: 'Wed', hrs: 1.5 },
              { day: 'Thu', hrs: 4.0 },
              { day: 'Fri', hrs: 3.5 },
              { day: 'Sat', hrs: 5.0 },
              { day: 'Sun', hrs: 2.0 }
            ].map((d) => (
              <div key={d.day} className="flex flex-col items-center space-y-2 flex-1">
                <div 
                  className="w-8 rounded-t-xl bg-placepath-gradient transition-all hover:opacity-90"
                  style={{ height: `${(d.hrs / 5) * 120}px` }}
                />
                <span className="text-[10px] font-bold text-slate-400">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">Skill Mastery Breakdown</h3>
          
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Coding Problems Solved</span>
                <span>{solvedCoding} / {codingProblems.length} ({Math.round((solvedCoding / (codingProblems.length || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-[#FF4F87] h-full rounded-full" style={{ width: `${(solvedCoding / (codingProblems.length || 1)) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Courses Completed</span>
                <span>{completedCourses} / {courses.length} ({Math.round((completedCourses / (courses.length || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(completedCourses / (courses.length || 1)) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Aptitude & Verbal Score</span>
                <span>71%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '71%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-3">
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Strong Mastered Topics</span>
          </h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {strongTopics.map(t => (
              <span key={t} className="px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 font-extrabold border border-emerald-100">
                ✓ {t}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-3">
          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center space-x-2">
            <Award className="w-4 h-4 text-[#FF4F87]" />
            <span>Areas Needing Practice</span>
          </h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {weakTopics.map(t => (
              <span key={t} className="px-3 py-1 rounded-xl bg-pink-50 dark:bg-pink-950/80 text-[#FF4F87] font-extrabold border border-pink-100">
                ⚠ {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
