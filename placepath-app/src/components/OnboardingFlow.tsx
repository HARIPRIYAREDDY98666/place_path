import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { AcademicYear, CareerArea, Skill, PlacementGoal, DailyStudyLimit } from '../types';
import { Sparkles, ArrowRight, Check, Compass, ChevronRight, User, GraduationCap, Target, Briefcase, Award, Building2 } from 'lucide-react';

export const OnboardingFlow: React.FC<{ setCurrentTab: (tab: string) => void }> = ({ setCurrentTab }) => {
  const { user, updateUser, completeOnboarding } = usePlacePath();

  const [step, setStep] = useState(1);

  // Step 1: Personal
  const [fullName, setFullName] = useState(user?.name || 'Bhagya');
  const [email, setEmail] = useState(user?.email || 'bhagya@gmail.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');

  // Step 2: Academic
  const [college, setCollege] = useState(user?.college || 'National Institute of Technology');
  const [branch, setBranch] = useState(user?.branch || 'Computer Science & Engineering');
  const [academicYear, setAcademicYear] = useState<AcademicYear>(user?.academicYear || '3rd Year');
  const [graduationYear, setGraduationYear] = useState(user?.graduationYear || '2026');

  // Step 3: Career Interests
  const [careerInterests, setCareerInterests] = useState<CareerArea[]>(['Software Development', 'Data Analytics', 'AI/ML']);

  // Step 4: Placement Goal
  const [placementGoal, setPlacementGoal] = useState<PlacementGoal>('Product Company');

  // Step 5: Skills
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>(['Python', 'SQL', 'DSA']);

  // Step 6: Preferred Companies & Pace
  const [targetCompanies, setTargetCompanies] = useState<string[]>(['Google', 'Amazon', 'Infosys', 'TCS', 'Deloitte']);
  const [dailyStudyTime, setDailyStudyTime] = useState<DailyStudyLimit>('2 hours');

  const careerOptions: CareerArea[] = [
    'Software Development',
    'Data Analytics',
    'Data Science',
    'AI/ML',
    'Cloud Computing',
    'DevOps',
    'Cyber Security',
    'Business Analysis',
    'Product Management',
    'UI/UX',
    'Testing / QA',
    'Networking',
    'Database Administration',
    'Consulting',
    'Government Jobs',
    "I'm still exploring"
  ];

  const skillOptions: Skill[] = [
    'Python', 'Java', 'C++', 'JavaScript', 'SQL', 'DSA', 
    'Web Development', 'Cloud', 'DevOps', 'AI/ML', 
    'Aptitude', 'Communication', 'DBMS', 'Operating Systems', 'Computer Networks',
    'OOP', 'Excel', 'Power BI', 'Tableau', 'Statistics'
  ];

  const companyOptions = [
    'Google', 'Microsoft', 'Amazon', 'Infosys', 'TCS', 
    'Accenture', 'Deloitte', 'Wipro', 'Cognizant', 'Capgemini', 'IBM', 'Top Startups'
  ];

  const timeOptions: DailyStudyLimit[] = ['30 minutes', '1 hour', '2 hours', '3+ hours'];

  const goalOptions: PlacementGoal[] = [
    'Internship',
    'Product Company',
    'Service Company',
    'Government Job',
    'Higher Studies',
    'Startup',
    'Not Sure'
  ];

  const toggleCareerInterest = (area: CareerArea) => {
    if (area === "I'm still exploring") {
      setCareerInterests(["I'm still exploring"]);
      return;
    }
    const filtered = careerInterests.filter(a => a !== "I'm still exploring");
    if (filtered.includes(area)) {
      if (filtered.length === 1) return;
      setCareerInterests(filtered.filter(a => a !== area));
    } else {
      setCareerInterests([...filtered, area]);
    }
  };

  const toggleSkill = (skill: Skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const toggleCompany = (comp: string) => {
    if (targetCompanies.includes(comp)) {
      setTargetCompanies(targetCompanies.filter(c => c !== comp));
    } else {
      setTargetCompanies([...targetCompanies, comp]);
    }
  };

  const handleFinish = () => {
    updateUser({
      name: fullName,
      email,
      phone,
      college,
      branch,
      academicYear,
      graduationYear
    });

    completeOnboarding({
      academicYear,
      branch,
      careerInterests,
      selectedSkills,
      targetCompanies,
      dailyStudyTime,
      placementGoal
    });
    setCurrentTab('dashboard');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-3xl glass-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-pink-100 dark:border-slate-800 space-y-8">
        
        {/* PROGRESS HEADER */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Student Onboarding • Step {step} of 7</span>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-placepath-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${(step / 7) * 100}%` }}
            />
          </div>
        </div>

        {/* STEP 1: PERSONAL INFORMATION */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-2">
                <User className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Step 1: Personal Information</h3>
              <p className="text-xs text-slate-500">Let us get to know you better to set up your profile.</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">FULL NAME</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Bhagya Sharma"
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">COLLEGE EMAIL</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="bhagya@gmail.com"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">PHONE NUMBER</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold focus:ring-2 focus:ring-[#FF4F87] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: ACADEMIC INFORMATION */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-2">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Step 2: Academic Information</h3>
              <p className="text-xs text-slate-500">Your roadmap adapts to your year and branch.</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">ACADEMIC YEAR</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['1st Year', '2nd Year', '3rd Year', '4th Year'] as AcademicYear[]).map((y) => (
                    <button
                      type="button"
                      key={y}
                      onClick={() => setAcademicYear(y)}
                      className={`p-3.5 rounded-2xl border font-bold transition-all ${
                        academicYear === y
                          ? 'bg-pink-100 dark:bg-pink-950 border-[#FF4F87] text-[#FF4F87] shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">COLLEGE / UNIVERSITY</label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">BRANCH / DEPARTMENT</label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">GRADUATION YEAR</label>
                <select
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
                >
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CAREER INTERESTS (MULTIPLE SELECTIONS) */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-2">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Step 3: Select Career Interests</h3>
              <p className="text-xs text-slate-500">You do NOT have to choose just one! Select all areas that interest you.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
              {careerOptions.map((c) => {
                const sel = careerInterests.includes(c);
                return (
                  <button
                    type="button"
                    key={c}
                    onClick={() => toggleCareerInterest(c)}
                    className={`p-3 rounded-2xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                      sel
                        ? 'bg-pink-100 dark:bg-pink-950/80 border-[#FF4F87] text-[#FF4F87] font-bold shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>{c}</span>
                    {sel && <Check className="w-4 h-4 text-[#FF4F87]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: PLACEMENT GOAL */}
        {step === 4 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-2">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Step 4: Primary Placement Goal</h3>
              <p className="text-xs text-slate-500">What is your main target outcome for this year?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {goalOptions.map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setPlacementGoal(g)}
                  className={`p-4 rounded-2xl border text-xs font-extrabold text-left transition-all flex items-center justify-between ${
                    placementGoal === g
                      ? 'bg-placepath-gradient text-white border-pink-500 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{g}</span>
                  {placementGoal === g && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: CURRENT SKILLS */}
        {step === 5 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Step 5: Current Skills</h3>
              <p className="text-xs text-slate-500">Select skills you already know or want to practice.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-h-64 overflow-y-auto pr-1">
              {skillOptions.map((sk) => {
                const selected = selectedSkills.includes(sk);
                return (
                  <button
                    type="button"
                    key={sk}
                    onClick={() => toggleSkill(sk)}
                    className={`p-3 rounded-xl border text-xs font-semibold text-left flex items-center justify-between transition-all ${
                      selected
                        ? 'bg-pink-100 dark:bg-pink-950/80 border-[#FF4F87] text-[#FF4F87] font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>{sk}</span>
                    {selected && <Check className="w-3.5 h-3.5 text-[#FF4F87]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 6: PREFERRED COMPANIES & PACE */}
        {step === 6 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto mb-2">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Step 6: Preferred Companies & Pace</h3>
              <p className="text-xs text-slate-500">Select your dream companies and daily preparation pace.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">TARGET RECRUITERS</label>
                <div className="flex flex-wrap gap-2">
                  {companyOptions.map((c) => {
                    const sel = targetCompanies.includes(c);
                    return (
                      <button
                        type="button"
                        key={c}
                        onClick={() => toggleCompany(c)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                          sel
                            ? 'bg-placepath-gradient text-white border-pink-500 shadow-sm'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">DAILY STUDY COMMITMENT</label>
                <div className="grid grid-cols-4 gap-2">
                  {timeOptions.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setDailyStudyTime(t)}
                      className={`p-3 rounded-xl border text-xs font-bold text-center ${
                        dailyStudyTime === t
                          ? 'bg-pink-100 dark:bg-pink-950 border-[#FF4F87] text-[#FF4F87]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: GENERATE ROADMAP */}
        {step === 7 && (
          <div className="space-y-6 text-center animate-in fade-in duration-200">
            <div className="w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto shadow-lg shadow-pink-500/20">
              <Compass className="w-8 h-8 animate-spin" />
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">
                Your personalized PlacePath roadmap is ready! 🎉
              </h3>
              <p className="text-xs text-slate-500">
                We generated a tailored placement journey based on all 7 onboarding steps.
              </p>
            </div>

            <div className="bg-placepath-soft-gradient p-5 rounded-2xl border border-pink-100 dark:border-slate-800 text-left text-xs space-y-2">
              <div><strong className="text-slate-800 dark:text-slate-200">Name & Email:</strong> {fullName} ({email})</div>
              <div><strong className="text-slate-800 dark:text-slate-200">Year & Branch:</strong> {academicYear} • {branch} ({college})</div>
              <div><strong className="text-slate-800 dark:text-slate-200">Career Interests:</strong> {careerInterests.join(', ')}</div>
              <div><strong className="text-slate-800 dark:text-slate-200">Placement Goal:</strong> {placementGoal}</div>
              <div><strong className="text-slate-800 dark:text-slate-200">Focus Skills:</strong> {selectedSkills.join(', ')}</div>
              <div><strong className="text-slate-800 dark:text-slate-200">Target Recruiters:</strong> {targetCompanies.join(', ')}</div>
            </div>
          </div>
        )}

        {/* NAVIGATION BUTTONS */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            >
              Back
            </button>
          ) : <div />}

          {step < 7 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95 transition-opacity flex items-center space-x-1"
            >
              <span>Continue (Step {step + 1} of 7)</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-8 py-3 rounded-2xl bg-placepath-gradient text-white font-black text-sm shadow-xl shadow-pink-500/30 hover:scale-105 transition-transform flex items-center space-x-2"
            >
              <span>Launch Personalized Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
