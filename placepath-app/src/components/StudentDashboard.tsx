import React from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { RecommendationEngine } from '../services/recommendationEngine';
import { 
  Sparkles, 
  Flame, 
  Award, 
  Layers, 
  BookOpen,
  Briefcase,
  FileText,
  Compass,
  Trophy
} from 'lucide-react';

interface StudentDashboardProps {
  setCurrentTab: (tab: string, subParam?: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ setCurrentTab }) => {
  const { profile, user, companies, resources, courses, applications } = usePlacePath();
  const { onboarding, streak, xp, level, resumeScore } = profile;

  const currentAcademicYear = user.academicYear || onboarding.academicYear || '1st Year';

  const yearGuides: Record<string, { title: string; subtitle: string; milestones: string[]; keyAction: string; actionTab: string }> = {
    '1st Year': {
      title: '1st Year Student Roadmap — Core Foundations & Logic',
      subtitle: 'Focus on mastering basic programming (C/C++ or Python), discrete math, aptitude basics, and maintaining a high CGPA (>8.0).',
      milestones: [
        'Learn syntax & control flow in C/C++ or Python',
        'Solve 50+ basic problem-solving and loop challenges',
        'Practice foundational quantitative & analytical aptitude',
        'Explore tech clubs, open-source communities, and maintain high CGPA'
      ],
      keyAction: 'Start 1st Year Coding Drills',
      actionTab: 'coding'
    },
    '2nd Year': {
      title: '2nd Year Student Roadmap — Data Structures & Core CS',
      subtitle: 'Master Data Structures & Algorithms, Object-Oriented Programming (Java/C++), and Database Management Systems with SQL.',
      milestones: [
        'Master Arrays, Strings, Linked Lists, Stacks & Queues',
        'Learn Java/C++ Object-Oriented Programming and Design Patterns',
        'Build and deploy 1-2 full-stack or Python web applications',
        'Solve 100+ LeetCode problems and practice SQL joins'
      ],
      keyAction: 'Practice Core DSA Problems',
      actionTab: 'coding'
    },
    '3rd Year': {
      title: '3rd Year Student Roadmap — Internship Drives & Advanced Algorithms',
      subtitle: 'Prepare for on-campus summer internship drives, competitive programming, Trees/Graphs/DP, and Operating Systems.',
      milestones: [
        'Master Non-linear DSA: Binary Trees, Heaps, Graphs (BFS/DFS), and DP',
        'Study Core CS: Operating Systems, Computer Networks, and DBMS Normalization',
        'Craft an ATS-compliant resume with quantified project impacts',
        'Prepare company-specific recruitment test patterns (TCS, Infosys, Amazon)'
      ],
      keyAction: 'Prepare for Company Drives',
      actionTab: 'companies'
    },
    '4th Year': {
      title: '4th Year Student Roadmap — Full-Time Placement Drives & Mock Interviews',
      subtitle: 'Clear campus placement assessments, crack technical system design discussions, and master behavioral HR rounds.',
      milestones: [
        'Take timed mock online assessments simulating actual company OA rounds',
        'Practice live whiteboard and CoderPad technical coding interviews',
        'Master Low-Level Design (LLD) and system design trade-offs',
        'Refine behavioral responses using the STAR method for partner/HR rounds'
      ],
      keyAction: 'Take Company Mock Assessment',
      actionTab: 'preparation'
    }
  };

  const activeGuide = yearGuides[currentAcademicYear] || yearGuides['1st Year'];

  const recommendations = RecommendationEngine.generateRecommendations(profile, companies, resources, courses);
  const activeInterests = onboarding.careerInterests || ['Software Development'];
  const completedCoursesCount = courses.filter(c => c.completed).length;

  return (
    <div className="space-y-8 pb-12">
      {/* GREETING & HERO METRIC HEADER */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 bg-placepath-soft-gradient relative overflow-hidden space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-pink-100 dark:border-slate-800 pb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-3 py-1 rounded-full uppercase tracking-wider">
              {onboarding.academicYear} • {onboarding.placementGoal} Goal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 mt-2">
              Hi, {user.name} 👋
            </h1>
            <p className="text-xs text-slate-500">
              Your personalized placement preparation journey
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-white/80 dark:bg-slate-900/80 p-3 rounded-2xl border border-pink-100 dark:border-slate-800">
            <div className="flex items-center space-x-2 border-r border-slate-100 dark:border-slate-800 pr-3">
              <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
              <div>
                <span className="text-xs font-black text-slate-900 dark:text-slate-100">{streak} Days</span>
                <span className="block text-[10px] text-slate-400 font-semibold">Streak 🔥</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 pl-1">
              <Award className="w-5 h-5 text-[#FF4F87]" />
              <div>
                <span className="text-xs font-black text-slate-900 dark:text-slate-100">Level {level}</span>
                <span className="block text-[10px] text-slate-400 font-semibold">{xp} XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* MULTI-CAREER INTERESTS BAR */}
        <div className="bg-white/80 dark:bg-slate-900/80 p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <Layers className="w-3.5 h-3.5 text-[#FF4F87]" />
              <span>Selected Career Domains ({activeInterests.length})</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeInterests.map(i => (
                <span key={i} className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                  {i}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => setCurrentTab('career-interests')}
            className="px-4 py-2 rounded-xl bg-[#FF4F87] text-white font-bold text-xs shadow-sm hover:opacity-90"
          >
            Edit Career Interests
          </button>
        </div>

        {/* 6 STATISTICS METRICS GRID (MATCHING SECTION 7) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
            <Compass className="w-4 h-4 text-[#FF4F87] mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Roadmap Progress</span>
            <div className="text-xl font-black text-[#FF4F87] mt-0.5">42%</div>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
            <Flame className="w-4 h-4 text-amber-500 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Daily Streak</span>
            <div className="text-xl font-black text-slate-900 dark:text-slate-100 mt-0.5">{streak} days 🔥</div>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
            <Trophy className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Best Quiz Score</span>
            <div className="text-xl font-black text-slate-900 dark:text-slate-100 mt-0.5">18 / 20</div>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
            <FileText className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase block">ATS Score</span>
            <div className="text-xl font-black text-emerald-600 mt-0.5">{resumeScore} / 100</div>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
            <BookOpen className="w-4 h-4 text-purple-600 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Courses Completed</span>
            <div className="text-xl font-black text-slate-900 dark:text-slate-100 mt-0.5">{completedCoursesCount > 0 ? completedCoursesCount : 6}</div>
          </div>
          <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800 text-center">
            <Briefcase className="w-4 h-4 text-blue-600 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Applications</span>
            <div className="text-xl font-black text-slate-900 dark:text-slate-100 mt-0.5">{applications.length}</div>
          </div>
        </div>
      </div>

      {/* YEAR-SPECIFIC PLACEMENT CURRICULUM & STRATEGY CARD */}
      <div className="glass-card p-6 rounded-3xl border border-pink-200 dark:border-slate-800 bg-gradient-to-r from-pink-500/5 via-purple-500/5 to-blue-500/5 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-black bg-pink-100 dark:bg-pink-950 text-[#FF4F87] uppercase tracking-wider">
                {currentAcademicYear} Curriculum
              </span>
              <span className="text-xs text-slate-400 font-semibold">Live Academic Year Target</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">
              {activeGuide.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              {activeGuide.subtitle}
            </p>
          </div>

          <button
            onClick={() => setCurrentTab(activeGuide.actionTab)}
            className="px-5 py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center space-x-1.5 shrink-0 transition-opacity"
          >
            <span>{activeGuide.keyAction}</span>
            <Compass className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {activeGuide.milestones.map((m, idx) => (
            <div key={idx} className="p-3 bg-white/80 dark:bg-slate-900/80 rounded-2xl border border-pink-100 dark:border-slate-800 flex items-start space-x-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-extrabold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                {idx + 1}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 leading-snug">{m}</span>
            </div>
          ))}
        </div>
      </div>

      {/* DYNAMIC EXPLAINABLE AI RECOMMENDATIONS */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-pink-100 dark:border-slate-800 pb-2">
          <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#FF4F87]" />
            <span>Recommended For You (Based on All Selected Career Interests)</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.slice(0, 6).map((rec) => (
            <div
              key={rec.id}
              className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                    {rec.badge || rec.type.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400">Match Score: {rec.score}%</span>
                </div>

                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base group-hover:text-[#FF4F87] transition-colors">
                  {rec.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{rec.description}</p>

                <div className="p-2.5 rounded-xl bg-pink-50/50 dark:bg-pink-950/20 text-[11px] text-[#FF4F87] font-medium border border-pink-100/50">
                  💡 {rec.reason}
                </div>
              </div>

              <button
                onClick={() => setCurrentTab(rec.link, rec.targetId)}
                className="w-full py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center justify-center space-x-1"
              >
                <span>Action Item →</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CONTINUE LEARNING COURSES */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-pink-100 dark:border-slate-800 pb-2">
          <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-[#FF4F87]" />
            <span>Continue Learning Courses</span>
          </h3>
          <button onClick={() => setCurrentTab('courses')} className="text-xs font-bold text-[#FF4F87] hover:underline">
            View All Courses →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.slice(0, 2).map((course) => (
            <div key={course.id} className="glass-card p-5 rounded-3xl border border-pink-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <img src={course.logo} alt={course.title} className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-pink-100" />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-2 py-0.5 rounded-full">{course.provider}</span>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">{course.title}</h4>
                  <div className="w-32 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#FF4F87] h-full rounded-full" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setCurrentTab('courses')}
                className="px-4 py-2 rounded-xl bg-placepath-gradient text-white font-bold text-xs shrink-0"
              >
                Continue
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
