import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { Company } from '../types';
import { 
  Building2, 
  Search, 
  MapPin, 
  ExternalLink, 
  Bookmark, 
  BookmarkCheck, 
  Code2, 
  BrainCircuit, 
  MessageSquare,
  Sparkles,
  ChevronLeft,
  Map,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  ShieldAlert,
  Clock,
  Target
} from 'lucide-react';

interface CompanyHubProps {
  initialCompanyId?: string;
  setCurrentTab: (tab: string, subParam?: string) => void;
}

export const CompanyHub: React.FC<CompanyHubProps> = ({ initialCompanyId, setCurrentTab }) => {
  const { companies, isBookmarked, toggleBookmark, recordCompanyView } = usePlacePath();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [activePrepCompany, setActivePrepCompany] = useState<Company | null>(() => {
    if (initialCompanyId) {
      return companies.find(c => c.id === initialCompanyId) || null;
    }
    return null;
  });

  // Active sub-tab inside company detail: 'overview' | 'roadmap' | 'qualifications' | 'process' | 'questions'
  const [detailTab, setDetailTab] = useState<'overview' | 'roadmap' | 'qualifications' | 'process' | 'questions'>('overview');

  // Completed roadmap steps tracker per company (persisted in local state)
  const [completedSteps, setCompletedSteps] = useState<{ [companyId: string]: number[] }>({});

  const toggleStep = (companyId: string, stepNum: number) => {
    setCompletedSteps(prev => {
      const current = prev[companyId] || [];
      const updated = current.includes(stepNum)
        ? current.filter(s => s !== stepNum)
        : [...current, stepNum];
      return { ...prev, [companyId]: updated };
    });
  };

  const industries = [
    'All', 
    'IT Services & Consulting', 
    'IT & Consulting Services', 
    'Management Consulting & Tech',
    'Financial Advisory & Tech Consulting', 
    'E-Commerce & Cloud Computing (AWS)', 
    'Software, Cloud & Hardware',
    'Software & Technology'
  ];

  const filteredCompanies = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          (c.domain && c.domain.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesIndustry = selectedIndustry === 'All' || c.industry.includes(selectedIndustry);
    return matchesSearch && matchesIndustry;
  });

  const openCompanyPrep = (comp: Company, tab: 'overview' | 'roadmap' | 'qualifications' = 'overview') => {
    recordCompanyView(comp);
    setActivePrepCompany(comp);
    setDetailTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8 pb-12">
      {activePrepCompany ? (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* TOP BACK BUTTON */}
          <button
            onClick={() => setActivePrepCompany(null)}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-[#FF4F87] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to All Companies</span>
          </button>

          {/* COMPANY HEADER BANNER */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 bg-placepath-soft-gradient relative overflow-hidden space-y-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-pink-100 dark:border-slate-800 pb-6">
              
              <div className="flex items-start sm:items-center space-x-4">
                <img 
                  src={activePrepCompany.logo} 
                  alt={activePrepCompany.name} 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border border-pink-100 dark:border-slate-700 shrink-0"
                />
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-[10px] font-extrabold uppercase tracking-wider">
                      {activePrepCompany.industry}
                    </span>
                    {activePrepCompany.domain && (
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-[10px] font-extrabold">
                        {activePrepCompany.domain.split(',')[0]}
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
                    {activePrepCompany.name}
                  </h1>

                  <p className="text-xs text-slate-500 flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-[#FF4F87]" />
                    <span>{activePrepCompany.location}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => toggleBookmark('companies', activePrepCompany.id)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#FF4F87] flex items-center space-x-1.5 bg-white dark:bg-slate-900 shadow-sm"
                >
                  {isBookmarked('companies', activePrepCompany.id) ? (
                    <>
                      <BookmarkCheck className="w-4 h-4 text-[#FF4F87] fill-[#FF4F87]" />
                      <span>Bookmarked</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4 text-slate-400" />
                      <span>Bookmark</span>
                    </>
                  )}
                </button>

                <a
                  href={activePrepCompany.officialCareerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-placepath-gradient text-white text-xs font-bold shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center space-x-1.5 transition-opacity"
                >
                  <span>Apply on Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* KEY METRICS SUMMARY */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Salary Package (CTC)</span>
                <div className="font-extrabold text-[#FF4F87] text-sm mt-0.5">{activePrepCompany.packageRange}</div>
              </div>
              <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Minimum CGPA Criteria</span>
                <div className="font-extrabold text-slate-800 dark:text-slate-200 text-sm mt-0.5">
                  {activePrepCompany.qualifications?.minCgpa || activePrepCompany.eligibility.slice(0, 15)}
                </div>
              </div>
              <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Selection Rounds</span>
                <div className="font-extrabold text-slate-800 dark:text-slate-200 text-sm mt-0.5">
                  {activePrepCompany.recruitmentProcess.length} Rounds
                </div>
              </div>
              <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-pink-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Roadmap Steps</span>
                <div className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm mt-0.5">
                  {activePrepCompany.roadmap ? `${activePrepCompany.roadmap.length} Preparation Phases` : '5 Phases'}
                </div>
              </div>
            </div>
          </div>

          {/* INTERACTIVE NAVIGATION SUB-TABS */}
          <div className="flex border-b border-pink-100 dark:border-slate-800 space-x-2 overflow-x-auto pb-1">
            <button
              onClick={() => setDetailTab('overview')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                detailTab === 'overview'
                  ? 'bg-[#FF4F87] text-white shadow-md shadow-pink-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Company Overview & Focus</span>
            </button>

            <button
              onClick={() => setDetailTab('roadmap')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                detailTab === 'roadmap'
                  ? 'bg-[#FF4F87] text-white shadow-md shadow-pink-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Preparation Roadmap</span>
            </button>

            <button
              onClick={() => setDetailTab('qualifications')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                detailTab === 'qualifications'
                  ? 'bg-[#FF4F87] text-white shadow-md shadow-pink-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Interview Qualifications</span>
            </button>

            <button
              onClick={() => setDetailTab('process')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                detailTab === 'process'
                  ? 'bg-[#FF4F87] text-white shadow-md shadow-pink-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800'
              }`}
            >
              <BrainCircuit className="w-4 h-4" />
              <span>Recruitment Process & Syllabus</span>
            </button>

            <button
              onClick={() => setDetailTab('questions')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                detailTab === 'questions'
                  ? 'bg-[#FF4F87] text-white shadow-md shadow-pink-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Previous Interview Questions</span>
            </button>
          </div>

          {/* TAB 1: COMPANY OVERVIEW & FOCUS */}
          {detailTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* WHAT THIS COMPANY IS FOR */}
                <div className="glass-card p-6 sm:p-7 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center space-x-2 text-[#FF4F87]">
                    <Building2 className="w-5 h-5" />
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100">
                      What This Company Is For
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activePrepCompany.companyOverview || activePrepCompany.description}
                  </p>
                  <div className="p-4 bg-pink-50/50 dark:bg-slate-800/60 rounded-2xl space-y-1.5 border border-pink-100 dark:border-slate-700">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF4F87] block">Core Industry Positioning</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">{activePrepCompany.industry}</p>
                  </div>
                </div>

                {/* WHAT ITS MAIN FOCUS IS ON STILL NOW */}
                <div className="glass-card p-6 sm:p-7 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                    <Target className="w-5 h-5" />
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100">
                      Current Main Focus & Strategic Initiatives
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activePrepCompany.mainFocus || `Focuses on cutting-edge software solutions, digital transformation, cloud computing architectures, and artificial intelligence modernization for enterprise operations.`}
                  </p>
                  <div className="p-4 bg-blue-50/50 dark:bg-slate-800/60 rounded-2xl space-y-1.5 border border-blue-100 dark:border-slate-700">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">Technology Domains Operated In</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold">{activePrepCompany.domain || activePrepCompany.industry}</p>
                  </div>
                </div>
              </div>

              {/* QUICK LAUNCH BANNER TO ROADMAP */}
              <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-black text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                    <Map className="w-4 h-4 text-[#FF4F87]" />
                    <span>Structured Preparation Roadmap for {activePrepCompany.name}</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Follow the verified phase-by-phase timeline to clear aptitude, coding tests, and technical rounds.
                  </p>
                </div>
                <button
                  onClick={() => setDetailTab('roadmap')}
                  className="px-5 py-2.5 rounded-xl bg-placepath-gradient text-white text-xs font-bold shadow-md hover:opacity-95 flex items-center space-x-1.5 shrink-0"
                >
                  <span>View Step-by-Step Roadmap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: STEP-BY-STEP PREPARATION ROADMAP */}
          {detailTab === 'roadmap' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg flex items-center space-x-2">
                    <Map className="w-5 h-5 text-[#FF4F87]" />
                    <span>{activePrepCompany.name} Preparation Roadmap</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Interactive step-by-step phases designed to crack {activePrepCompany.name}'s recruitment rounds. Check off phases as you complete them!
                  </p>
                </div>

                {activePrepCompany.roadmap && (
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-pink-100 dark:bg-pink-950/60 px-3 py-1.5 rounded-full text-[#FF4F87]">
                    Completed: {(completedSteps[activePrepCompany.id] || []).length} / {activePrepCompany.roadmap.length} Phases
                  </div>
                )}
              </div>

              {activePrepCompany.roadmap && activePrepCompany.roadmap.length > 0 ? (
                <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-pink-200 dark:before:bg-slate-700">
                  {activePrepCompany.roadmap.map((stepItem) => {
                    const isDone = (completedSteps[activePrepCompany.id] || []).includes(stepItem.step);
                    return (
                      <div 
                        key={stepItem.step} 
                        className={`glass-card p-6 rounded-3xl border transition-all relative ${
                          isDone 
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/20 dark:bg-emerald-950/10' 
                            : 'border-pink-100 dark:border-slate-800 hover:border-[#FF4F87]'
                        }`}
                      >
                        {/* Status Check Bubble on timeline */}
                        <button
                          onClick={() => toggleStep(activePrepCompany.id, stepItem.step)}
                          className={`absolute -left-9 sm:-left-11 top-6 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                            isDone 
                              ? 'bg-emerald-500 text-white ring-4 ring-emerald-100 dark:ring-emerald-950' 
                              : 'bg-white dark:bg-slate-800 border-2 border-[#FF4F87] text-[#FF4F87]'
                          }`}
                          title={isDone ? 'Mark as incomplete' : 'Mark as complete'}
                        >
                          {isDone ? <CheckCircle2 className="w-4 h-4" /> : stepItem.step}
                        </button>

                        <div className="space-y-4">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
                                  Phase {stepItem.step}
                                </span>
                                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  <span>{stepItem.duration}</span>
                                </span>
                              </div>
                              <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                                {stepItem.title}
                              </h4>
                            </div>

                            <button
                              onClick={() => toggleStep(activePrepCompany.id, stepItem.step)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                isDone 
                                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' 
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-pink-100 hover:text-[#FF4F87]'
                              }`}
                            >
                              {isDone ? '✓ Completed' : 'Mark Complete'}
                            </button>
                          </div>

                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                            {stepItem.description}
                          </p>

                          {/* KEY TOPICS TO MASTER */}
                          <div className="space-y-1.5">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Key Topics to Master:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {stepItem.keyTopics.map((topic, i) => (
                                <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* RECOMMENDED ACTION */}
                          <div className="p-3 bg-pink-50/60 dark:bg-slate-800/80 rounded-2xl flex items-start space-x-2 text-xs border border-pink-100 dark:border-slate-700">
                            <Sparkles className="w-4 h-4 text-[#FF4F87] shrink-0 mt-0.5" />
                            <span className="text-slate-700 dark:text-slate-300 font-medium">
                              <strong>Recommended Action:</strong> {stepItem.recommendedAction}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-500 glass-card rounded-2xl">
                  Roadmap loading...
                </div>
              )}
            </div>
          )}

          {/* TAB 3: INTERVIEW QUALIFICATIONS & ELIGIBILITY */}
          {detailTab === 'qualifications' && (
            <div className="space-y-6">
              <div className="glass-card p-6 sm:p-7 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
                <div>
                  <h3 className="font-black text-slate-900 dark:text-slate-100 text-base sm:text-lg flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-[#FF4F87]" />
                    <span>Eligibility & Required Qualifications to Attend Interviews</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Carefully review the academic cutoffs, branch restrictions, and backlog policies for {activePrepCompany.name}.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  
                  {/* MINIMUM CGPA / PERCENTAGE */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Minimum CGPA / Percentage</span>
                    <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                      {activePrepCompany.qualifications?.minCgpa || activePrepCompany.eligibility}
                    </p>
                  </div>

                  {/* BACKLOG CRITERIA */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500 flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Allowed Backlogs Policy</span>
                    </span>
                    <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                      {activePrepCompany.qualifications?.allowedBacklogs || 'No active backlogs allowed at the time of recruitment.'}
                    </p>
                  </div>

                  {/* ELIGIBLE BRANCHES */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Eligible Engineering Branches</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(activePrepCompany.qualifications?.eligibleBranches || ['CSE', 'IT', 'ECE', 'EEE', 'All Streams']).map((branch, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-bold text-[11px]">
                          {branch}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* DEGREES ACCEPTED */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Degrees & Graduating Batches</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(activePrepCompany.qualifications?.degreesAccepted || ['B.Tech', 'B.E.', 'M.Tech', 'MCA']).map((deg, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-[11px]">
                          {deg}
                        </span>
                      ))}
                      {(activePrepCompany.qualifications?.graduationYears || ['2025', '2026']).map((yr, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                          Batch {yr}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PREREQUISITE TECHNICAL SKILLS */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Required Technical Core Skills:</span>
                  <div className="flex flex-wrap gap-2">
                    {(activePrepCompany.qualifications?.requiredSkills || activePrepCompany.skills).map((skill, i) => (
                      <span key={i} className="px-3 py-1 rounded-xl bg-pink-50 dark:bg-slate-800 border border-pink-100 dark:border-slate-700 text-xs font-bold text-[#FF4F87]">
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* RECOMMENDED CERTIFICATIONS */}
                {activePrepCompany.qualifications?.certifications && (
                  <div className="p-4 bg-purple-50/50 dark:bg-slate-800/60 rounded-2xl border border-purple-100 dark:border-slate-700 space-y-2 text-xs">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400 block">
                      Recommended Industry Certifications
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                      {activePrepCompany.qualifications.certifications.map((cert, i) => (
                        <li key={i} className="font-semibold">{cert}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: RECRUITMENT PROCESS & SYLLABUS */}
          {detailTab === 'process' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* SELECTION PROCESS ROUNDS */}
                <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
                  <h3 className="font-black text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2">
                    <BrainCircuit className="w-5 h-5 text-[#FF4F87]" />
                    <span>Recruitment Rounds Breakdown</span>
                  </h3>
                  <div className="space-y-3 text-xs">
                    {activePrepCompany.recruitmentProcess.map((round, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl flex items-start space-x-3 border border-slate-200/60 dark:border-slate-700/60">
                        <span className="w-6 h-6 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-extrabold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">{round}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TEST SYLLABUS & PATTERNS */}
                <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
                  <h3 className="font-black text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2">
                    <Code2 className="w-5 h-5 text-[#FF4F87]" />
                    <span>Assessment Syllabus & Time Formats</span>
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="p-4 bg-pink-50/50 dark:bg-slate-800/60 rounded-2xl border border-pink-100 dark:border-slate-700">
                      <span className="font-bold text-[#FF4F87] block mb-1">Aptitude & Cognitive Format:</span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activePrepCompany.aptitudePattern}</p>
                    </div>
                    <div className="p-4 bg-pink-50/50 dark:bg-slate-800/60 rounded-2xl border border-pink-100 dark:border-slate-700">
                      <span className="font-bold text-[#FF4F87] block mb-1">Coding Round Format:</span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activePrepCompany.codingPattern}</p>
                    </div>
                    <div className="p-4 bg-pink-50/50 dark:bg-slate-800/60 rounded-2xl border border-pink-100 dark:border-slate-700">
                      <span className="font-bold text-[#FF4F87] block mb-1">Technical Interview Format:</span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{activePrepCompany.technicalPattern}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PREVIOUS INTERVIEW QUESTIONS */}
          {detailTab === 'questions' && (
            <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-4">
              <h3 className="font-black text-slate-900 dark:text-slate-100 text-base flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-[#FF4F87]" />
                <span>Real Technical & System Interview Questions from {activePrepCompany.name}</span>
              </h3>
              <p className="text-xs text-slate-500">
                These questions were reported by students in past on-campus and off-campus recruitment drives.
              </p>
              <div className="space-y-3 text-xs pt-2">
                {activePrepCompany.previousQuestions.map((q, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl flex items-start space-x-3 border border-slate-200/60 dark:border-slate-700/60">
                    <Sparkles className="w-4 h-4 text-[#FF4F87] shrink-0 mt-0.5" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-relaxed">{q}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 flex space-x-3">
                <button
                  onClick={() => setCurrentTab('quiz', activePrepCompany.skills[0])}
                  className="px-5 py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95"
                >
                  Take {activePrepCompany.name} Mock Quiz →
                </button>
              </div>
            </div>
          )}

        </div>
      ) : (
        /* COMPANIES DIRECTORY LIST VIEW */
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Campus Recruiter Directory & Roadmaps</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
              Prepare for Top Placement Recruiters
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Explore what each company is for, its current core focus and domains, required interview qualifications, and tailored step-by-step preparation roadmaps.
            </p>
          </div>

          {/* SEARCH & FILTER BAR */}
          <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by company name, technology, or domain (e.g. Infosys, AI, Cloud, Python)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
              />
            </div>

            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>

          {/* COMPANY CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((comp) => {
              const bookmarked = isBookmarked('companies', comp.id);
              return (
                <div
                  key={comp.id}
                  className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all flex flex-col justify-between space-y-4 group shadow-sm hover:shadow-xl"
                >
                  <div className="space-y-3.5">
                    
                    {/* LOGO & NAME */}
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={comp.logo} 
                          alt={comp.name} 
                          className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-pink-100 dark:border-slate-700"
                        />
                        <div>
                          <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base group-hover:text-[#FF4F87] transition-colors">
                            {comp.name}
                          </h3>
                          <span className="text-[10px] text-slate-500 font-semibold">{comp.industry}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleBookmark('companies', comp.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800 transition-colors"
                        title={bookmarked ? 'Remove bookmark' : 'Bookmark company'}
                      >
                        {bookmarked ? <BookmarkCheck className="w-5 h-5 text-[#FF4F87] fill-[#FF4F87]" /> : <Bookmark className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* WHAT THIS COMPANY IS FOR */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {comp.companyOverview || comp.description}
                    </p>

                    {/* MAIN FOCUS & DOMAIN CALLOUT */}
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 space-y-1 text-xs">
                      <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-extrabold text-[10px] uppercase tracking-wider">
                        <Target className="w-3.5 h-3.5 shrink-0" />
                        <span>Main Focus & Domain:</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 font-semibold line-clamp-2 text-[11px] leading-snug">
                        {comp.mainFocus ? comp.mainFocus.split('.')[0] : comp.domain || comp.industry}
                      </p>
                    </div>

                    {/* STATS & MIN QUALIFICATIONS */}
                    <div className="space-y-1.5 text-xs pt-1">
                      <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-slate-400 text-[11px]">Package:</span>
                        <span className="font-extrabold text-[#FF4F87]">{comp.packageRange.split('-')[0]}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-slate-400 text-[11px]">Min CGPA:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-200">
                          {comp.qualifications?.minCgpa?.toString().slice(0, 8) || '6.0 CGPA'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS: PREPARE + ROADMAP */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-pink-50 dark:border-slate-800">
                    <button
                      onClick={() => openCompanyPrep(comp, 'roadmap')}
                      className="w-full py-2 px-2.5 rounded-xl border border-pink-200 dark:border-slate-700 text-[#FF4F87] hover:bg-pink-50 dark:hover:bg-slate-800 text-xs font-bold flex items-center justify-center space-x-1 transition-colors"
                      title="View step-by-step preparation roadmap"
                    >
                      <Map className="w-3.5 h-3.5" />
                      <span>Roadmap</span>
                    </button>

                    <button
                      onClick={() => openCompanyPrep(comp, 'overview')}
                      className="w-full py-2 px-2.5 rounded-xl bg-placepath-gradient text-white text-xs font-bold shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center justify-center space-x-1 transition-opacity"
                    >
                      <span>Prepare →</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
