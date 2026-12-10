import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  BrainCircuit, 
  Code2, 
  FileCheck2, 
  MessageSquareCode, 
  Briefcase, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Award,
  Star,
  Play
} from 'lucide-react';
import type { AcademicYear } from '../types';

interface LandingPageProps {
  setCurrentTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setCurrentTab }) => {
  const [selectedYear, setSelectedYear] = useState<AcademicYear>('3rd Year');

  const stats = [
    { label: 'Students Prepared', value: '10,000+', icon: Users },
    { label: 'Partner Companies', value: '500+', icon: Building2 },
    { label: 'Curated Resources', value: '2,000+', icon: BookOpen },
    { label: 'Practice Questions', value: '1,000+', icon: Award },
  ];

  const yearRoadmaps: Record<AcademicYear, { title: string; subtitle: string; steps: { phase: string; title: string; desc: string; skills: string[] }[] }> = {
    '1st Year': {
      title: '1st Year Track: Foundation & Programming Core',
      subtitle: 'Build strong fundamentals in C++/Python, basic math aptitude, and communication skills.',
      steps: [
        { phase: 'Semester 1', title: 'Programming Fundamentals', desc: 'Master basic syntax, loops, functions, and control structures in C++ or Python.', skills: ['C++', 'Python', 'Logic Building'] },
        { phase: 'Semester 2', title: 'Basic Data Structures & Communication', desc: 'Learn Arrays, Strings, Pointers, and practice spoken English & presentation skills.', skills: ['Arrays', 'Strings', 'Aptitude Basics', 'Soft Skills'] }
      ]
    },
    '2nd Year': {
      title: '2nd Year Track: Data Structures, Algorithms & Web Dev',
      subtitle: 'Focus on Intermediate DSA, Object-Oriented Programming, and building web/DB projects.',
      steps: [
        { phase: 'Semester 3', title: 'Intermediate DSA & OOP', desc: 'Implement Linked Lists, Stacks, Queues, Recursion, Trees, and OOP principles.', skills: ['DSA', 'OOP', 'Java', 'Recursion'] },
        { phase: 'Semester 4', title: 'DBMS, SQL & Web Projects', desc: 'Master SQL queries, Normalization, Git, and build full-stack web projects for resume.', skills: ['SQL', 'DBMS', 'Web Development', 'Git'] }
      ]
    },
    '3rd Year': {
      title: '3rd Year Track: Advanced DSA, Competitive Coding & Company Prep',
      subtitle: 'Prepare for campus internship drives, competitive coding, and aptitude test series.',
      steps: [
        { phase: 'Semester 5', title: 'Advanced Algorithms & System Concepts', desc: 'Graphs, Dynamic Programming, Operating Systems, Computer Networks, and Quantitative Aptitude.', skills: ['Graphs', 'DP', 'OS', 'Networks', 'Aptitude'] },
        { phase: 'Semester 6', title: 'Company Mock Drives & ATS Resume', desc: 'Solve TCS/Infosys previous questions, take mock HR/Tech interviews, and build ATS resume.', skills: ['Mock Interviews', 'ATS Resume', 'Company Patterns'] }
      ]
    },
    '4th Year': {
      title: '4th Year Track: Placement Drives & Final SDE Recruitment',
      subtitle: 'Active campus hiring, off-campus jobs, salary negotiations, and offer acceptance.',
      steps: [
        { phase: 'Semester 7', title: 'Campus Drives & Technical Interviews', desc: 'Appear for top product and service company hiring rounds with live technical evaluation.', skills: ['System Design', 'SDE Rounds', 'Company Hiring'] },
        { phase: 'Semester 8', title: 'Off-Campus Applications & Onboarding', desc: 'Apply to off-campus openings, complete final semester project, and transition to corporate role.', skills: ['Job Applications', 'Offer Negotiation', 'Corporate Transition'] }
      ]
    }
  };

  const features = [
    {
      id: 'companies',
      title: 'Company Preparation Hub',
      desc: 'Company-specific recruitment patterns, eligibility criteria, CTC ranges, and previous interview question sets for 500+ companies.',
      icon: Building2,
      tab: 'companies'
    },
    {
      id: 'quiz',
      title: 'Adaptive Aptitude & Tech Quizzes',
      desc: 'Personalized practice questions tailored to your weak areas, difficulty level, and daily learning speed with instant explanations.',
      icon: BrainCircuit,
      tab: 'quiz'
    },
    {
      id: 'coding',
      title: 'Curated Coding Resources',
      desc: 'Direct access to LeetCode, HackerRank, GeeksforGeeks, and NPTEL DSA challenges mapped to target developer roles.',
      icon: Code2,
      tab: 'coding'
    },
    {
      id: 'interview',
      title: 'AI Mock Interview Simulator',
      desc: 'Practice technical, HR, and behavioral interview questions with real-time feedback, scoring, and response enhancement tips.',
      icon: MessageSquareCode,
      tab: 'assistant'
    },
    {
      id: 'resume',
      title: 'ATS Resume Builder & Analyzer',
      desc: 'Build high-scoring ATS-compliant resumes with instant AI suggestions, missing skill alerts, and one-click PDF exports.',
      icon: FileCheck2,
      tab: 'resume'
    },
    {
      id: 'jobs',
      title: 'Placement & Job Opportunities',
      desc: 'Discover active on-campus drives, off-campus jobs, summer internships, and hiring hackathons with direct application links.',
      icon: Briefcase,
      tab: 'jobs'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-rose-400/15 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-pink-100 dark:bg-pink-950/80 border border-pink-200 dark:border-pink-800 text-[#FF4F87] text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>Smart Placement Preparation Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
                Prepare Smarter. <br />
                <span className="text-gradient">Get Placed Faster.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                One platform for company insights, aptitude practice, coding preparation, interview guidance, resume building, and placement opportunities.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <button
                  onClick={() => setCurrentTab('register')}
                  className="px-6 py-3.5 rounded-2xl bg-placepath-gradient text-white font-bold text-sm shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105 transition-all flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setCurrentTab('companies')}
                  className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-pink-200 dark:border-slate-700 font-bold text-sm shadow-sm hover:border-[#FF4F87] transition-all flex items-center space-x-2"
                >
                  <Building2 className="w-4 h-4 text-[#FF4F87]" />
                  <span>Explore Companies</span>
                </button>

                <button
                  onClick={() => setCurrentTab('quiz')}
                  className="px-5 py-3.5 rounded-2xl bg-pink-50 dark:bg-pink-950/40 text-[#FF4F87] font-semibold text-sm hover:bg-pink-100 transition-colors flex items-center space-x-2"
                >
                  <Play className="w-4 h-4 fill-[#FF4F87]" />
                  <span>Take a Free Quiz</span>
                </button>
              </div>

              <div className="flex items-center justify-center lg:justify-start space-x-4 text-xs text-slate-500 pt-2">
                <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-1" /> Free for Students</span>
                <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-1" /> Personalized Roadmaps</span>
                <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mr-1" /> 500+ Company Syllabi</span>
              </div>
            </div>

            {/* Right Hero Interactive Floating Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="glass-card rounded-3xl p-6 shadow-2xl border border-pink-200 dark:border-slate-800 space-y-5 animate-pulse-glow">
                  <div className="flex justify-between items-center pb-3 border-b border-pink-100 dark:border-slate-800">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-placepath-gradient text-white font-bold flex items-center justify-center text-sm">
                        B
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Bhagya</h4>
                        <p className="text-xs text-slate-500">Third Year • Computer Science</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      Placement Ready
                    </span>
                  </div>

                  <div className="bg-placepath-soft-gradient rounded-2xl p-4 flex items-center justify-between border border-pink-100/50 dark:border-pink-900/30">
                    <div>
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Placement Readiness</span>
                      <div className="text-3xl font-black text-[#FF4F87]">78%</div>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-[#FF4F87] font-extrabold text-base shadow-md">
                      78%
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 text-center border border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Coding</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">82%</span>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1 overflow-hidden">
                        <div className="bg-[#FF4F87] h-full rounded-full" style={{ width: '82%' }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 text-center border border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Aptitude</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">71%</span>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1 overflow-hidden">
                        <div className="bg-pink-400 h-full rounded-full" style={{ width: '71%' }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 text-center border border-slate-100 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Interview</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-slate-100">76%</span>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1 overflow-hidden">
                        <div className="bg-rose-500 h-full rounded-full" style={{ width: '76%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-pink-50/60 dark:bg-pink-950/30 rounded-xl p-3 text-xs flex items-center justify-between border border-pink-100 dark:border-pink-900/40">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-[#FF4F87]" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Infosys SP Prep Recommended</span>
                    </div>
                    <span className="text-[10px] text-[#FF4F87] font-bold">Start →</span>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 bg-white dark:bg-slate-900 border border-pink-200 dark:border-slate-700 px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Daily Streak: 5 Days 🔥</span>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-placepath-gradient text-white px-3.5 py-1.5 rounded-full shadow-xl text-xs font-bold flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ATS Score: 88% Ready</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* YEAR SELECTION TABS & INTERACTIVE ROADMAP TIMELINE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-3 py-1 rounded-full">
            Year-Wise Learning Track
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100">
            Interactive Placement Roadmaps
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Select your academic year to explore your personalized placement timeline and focus areas.
          </p>
        </div>

        {/* Year Tabs */}
        <div className="flex justify-center space-x-2">
          {(['1st Year', '2nd Year', '3rd Year', '4th Year'] as AcademicYear[]).map(year => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                selectedYear === year
                  ? 'bg-placepath-gradient text-white shadow-md shadow-pink-500/25 scale-105'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-pink-300'
              }`}
            >
              {year} Track
            </button>
          ))}
        </div>

        {/* Roadmap Steps */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
          <div className="border-b border-pink-100 dark:border-slate-800 pb-4">
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">{yearRoadmaps[selectedYear].title}</h3>
            <p className="text-xs text-slate-500 mt-1">{yearRoadmaps[selectedYear].subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {yearRoadmaps[selectedYear].steps.map((step, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                    {step.phase}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">Step {idx + 1}</span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{step.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {step.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white dark:bg-slate-900 text-[#FF4F87] border border-pink-100">
                      +{s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANIMATED STATISTICS SECTION */}
      <section className="bg-placepath-soft-gradient py-12 border-y border-pink-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="bg-white/80 dark:bg-slate-900/80 p-6 rounded-2xl border border-pink-100 dark:border-slate-800 text-center shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl font-black text-slate-900 dark:text-slate-100 text-gradient">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-3 py-1 rounded-full">
            All-In-One Career Engine
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100">
            Everything You Need to Get Placed
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Stop switching between 10 different websites. PlacePath consolidates company patterns, quizzes, coding, ATS resume building, and job listings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div 
                key={feat.id}
                className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all hover:-translate-y-1 hover:shadow-xl group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{feat.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
                <button
                  onClick={() => setCurrentTab(feat.tab)}
                  className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-[#FF4F87] flex items-center justify-between group-hover:translate-x-1 transition-transform"
                >
                  <span>Learn More & Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-placepath-gradient rounded-3xl p-8 sm:p-12 text-white shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black">Ready to Start Your Placement Journey?</h2>
            <p className="text-sm sm:text-base opacity-90">
              Join thousands of students preparing for TCS, Infosys, Google, Amazon, Deloitte and top tech startups on PlacePath.
            </p>
            <div className="pt-2 flex justify-center space-x-4">
              <button
                onClick={() => setCurrentTab('register')}
                className="px-8 py-3.5 bg-white text-[#FF4F87] font-extrabold text-sm rounded-2xl shadow-lg hover:bg-pink-50 transition-colors"
              >
                Create Free Student Account
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
