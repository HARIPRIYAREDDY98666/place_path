import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { 
  Download, 
  Upload, 
  Wand2, 
  RefreshCw, 
  BookOpen
} from 'lucide-react';

export const ResumeBuilder: React.FC = () => {
  const { profile, resumeData, updateResume, updateResumeSkills, courses } = usePlacePath();
  const { user, onboarding } = profile;

  const [activeTab, setActiveTab] = useState<'editor' | 'preview' | 'jd-match' | 'ai-assistant'>('editor');

  // Job Description Matching State
  const [jobDescriptionInput, setJobDescriptionInput] = useState('');
  const [jdMatchResult, setJdMatchResult] = useState<{
    matchPercent: number;
    matchedSkills: string[];
    missingSkills: string[];
    missingKeywords: string[];
  } | null>(null);

  // AI Assistant State
  const [aiPromptType, setAiPromptType] = useState<'summary' | 'bullet' | 'tailor'>('summary');
  const [aiOutput, setAiOutput] = useState<string>('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const completedCourses = courses.filter(c => c.completed);

  const calculateATSScore = (): { score: number; feedback: string[]; missingSkills: string[] } => {
    let score = 60;
    const feedback: string[] = [];
    const missingSkills: string[] = [];

    if (resumeData.summary.length > 80) score += 10;
    else feedback.push('Add a more descriptive career summary statement (80+ characters).');

    if (resumeData.skills.length >= 6) score += 15;
    else feedback.push('Add at least 6 technical skills to pass initial ATS keyword filters.');

    if (resumeData.projects.length >= 2) score += 10;
    else feedback.push('Include at least 2 technical projects with tech stack descriptions.');

    if (resumeData.email && resumeData.phone) score += 5;

    const targetTech = onboarding.selectedSkills.map(s => s.toLowerCase());
    targetTech.forEach(sk => {
      if (!resumeData.skills.some(s => s.toLowerCase() === sk)) {
        missingSkills.push(sk);
      }
    });

    return {
      score: Math.min(96, score),
      feedback,
      missingSkills
    };
  };

  const atsAnalysis = calculateATSScore();

  const handleFileUploadSimulated = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      alert(`Parsed content from ${file.name}! Updated name, contact, and skills.`);
      updateResume({
        fullName: user.name || 'Bhagya',
        email: user.email || 'bhagya@gmail.com',
        college: user.college || 'National Institute of Technology'
      });
    }
  };

  const handleMatchJD = () => {
    if (!jobDescriptionInput.trim()) return;
    const jdLower = jobDescriptionInput.toLowerCase();
    const commonKeywords = ['python', 'sql', 'java', 'react', 'dsa', 'aws', 'docker', 'agile', 'git', 'pandas', 'communication', 'tableau', 'machine learning'];
    
    const matched: string[] = [];
    const missing: string[] = [];

    commonKeywords.forEach(kw => {
      if (jdLower.includes(kw)) {
        const hasSkill = resumeData.skills.some(s => s.toLowerCase() === kw);
        if (hasSkill) matched.push(kw.toUpperCase());
        else missing.push(kw.toUpperCase());
      }
    });

    const totalKeywords = matched.length + missing.length;
    const matchPercent = totalKeywords > 0 ? Math.round((matched.length / totalKeywords) * 100) : 75;

    setJdMatchResult({
      matchPercent,
      matchedSkills: matched,
      missingSkills: missing,
      missingKeywords: missing.slice(0, 3)
    });
  };

  const handleApplyMissingSkillsToResume = () => {
    if (jdMatchResult && jdMatchResult.missingSkills.length > 0) {
      updateResumeSkills(jdMatchResult.missingSkills as any);
      alert(`Added ${jdMatchResult.missingSkills.join(', ')} to your ATS Resume!`);
    }
  };

  const handleGenerateAiSuggestions = (type: 'summary' | 'bullet' | 'tailor') => {
    setIsGeneratingAi(true);
    setAiPromptType(type);
    setTimeout(() => {
      if (type === 'summary') {
        setAiOutput(
          `Results-driven ${onboarding.academicYear} ${user.branch || 'Computer Science'} student proficient in ${resumeData.skills.slice(0, 4).join(', ')}. Demonstrated experience in building high-performance web and analytics software with a focus on code optimization and clean architecture.`
        );
      } else if (type === 'bullet') {
        setAiOutput(
          `• Architected an end-to-end placement prep platform using ${resumeData.skills[0] || 'Python'} & SQL, resulting in a 40% improvement in quiz analytics evaluation speed.\n• Collaborated with cross-functional student teams to design ATS resume parsing algorithms with 90%+ keyword match accuracy.`
        );
      } else {
        setAiOutput(
          `Tailored Resume Focus for ${onboarding.targetCompanies.join(', ') || 'Target Recruiters'}:\n- Emphasized core CS fundamentals (${onboarding.selectedSkills.join(', ')}).\n- Highlighted measurable project metrics and data structure efficiency.`
        );
      }
      setIsGeneratingAi(false);
    }, 800);
  };

  const handleApplyAiOutput = () => {
    if (aiPromptType === 'summary') {
      updateResume({ summary: aiOutput });
      alert('Updated your resume summary with AI suggestion!');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Resume ATS Engine</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-pink-100 dark:bg-pink-950 text-[#FF4F87]">
              ATS Score {atsAnalysis.score}/100
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Build ATS-compliant resumes, match against job descriptions, run AI enhancements, and sync completed course skills.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'editor' ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Editor
            </button>
            <button
              onClick={() => setActiveTab('jd-match')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'jd-match' ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              JD Matcher
            </button>
            <button
              onClick={() => setActiveTab('ai-assistant')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'ai-assistant' ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              AI Assistant
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === 'preview' ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Preview
            </button>
          </div>

          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-placepath-gradient text-white text-xs font-bold shadow-md shadow-pink-500/20 flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4" />
            <span>PDF Export</span>
          </button>
        </div>
      </div>

      {/* ATS SCORE DASHBOARD */}
      <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-placepath-gradient text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-pink-500/25">
            {atsAnalysis.score}
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
              ATS Compatibility Rating: {atsAnalysis.score >= 80 ? 'High Chance of Shortlisting 🎉' : 'Needs Keywords Optimization ⚠️'}
            </h4>
            <p className="text-xs text-slate-500">
              Evaluated against recruitment filters for {onboarding.targetCompanies.join(', ') || 'Target Tech Companies'}.
            </p>
          </div>
        </div>

        {/* UPLOAD SIMULATED FILE */}
        <label className="cursor-pointer px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center space-x-2 hover:border-[#FF4F87]">
          <Upload className="w-4 h-4 text-[#FF4F87]" />
          <span>Upload Existing Resume (PDF/DOCX)</span>
          <input type="file" accept=".pdf,.docx,.doc" onChange={handleFileUploadSimulated} className="hidden" />
        </label>
      </div>

      {/* COMPLETED COURSE AUTO-SYNC RECOMMENDATION BAR */}
      {completedCourses.length > 0 && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-xs flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span className="text-slate-800 dark:text-slate-200 font-semibold">
              Completed Courses Available to Sync: <strong>{completedCourses.map(c => c.title).join(', ')}</strong>
            </span>
          </div>
          <button
            onClick={() => {
              const allSkills = completedCourses.flatMap(c => c.skillsGained);
              updateResumeSkills(allSkills);
              alert(`Added ${allSkills.join(', ')} to your resume skills!`);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
          >
            Add Skills to Resume
          </button>
        </div>
      )}

      {/* TAB 1: EDITOR */}
      {activeTab === 'editor' && (
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 text-xs">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-pink-100 dark:border-slate-800 pb-2">
              1. Personal Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">FULL NAME</label>
                <input
                  type="text"
                  value={resumeData.fullName}
                  onChange={(e) => updateResume({ fullName: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">EMAIL</label>
                <input
                  type="email"
                  value={resumeData.email}
                  onChange={(e) => updateResume({ email: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1">PHONE</label>
                <input
                  type="text"
                  value={resumeData.phone}
                  onChange={(e) => updateResume({ phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-pink-100 dark:border-slate-800 pb-2">
              2. Professional Summary
            </h3>
            <textarea
              rows={3}
              value={resumeData.summary}
              onChange={(e) => updateResume({ summary: e.target.value })}
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-pink-100 dark:border-slate-800 pb-2">
              3. Technical Skills (Comma Separated)
            </h3>
            <input
              type="text"
              value={resumeData.skills.join(', ')}
              onChange={(e) => updateResume({ skills: e.target.value.split(',').map(s => s.trim()) })}
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold"
            />
          </div>
        </div>
      )}

      {/* TAB 2: JOB DESCRIPTION MATCHER */}
      {activeTab === 'jd-match' && (
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 text-xs">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">Job Description ATS Matcher</h3>
            <p className="text-slate-500">Paste any recruiter job description below to compare your resume against required keywords.</p>
          </div>

          <div className="space-y-3">
            <textarea
              rows={5}
              placeholder="Paste Job Description here (e.g. Seeking Software Engineer proficient in Python, SQL, AWS, DSA, and Git...)"
              value={jobDescriptionInput}
              onChange={(e) => setJobDescriptionInput(e.target.value)}
              className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs focus:ring-2 focus:ring-[#FF4F87]"
            />
            <button
              onClick={handleMatchJD}
              className="px-6 py-3 rounded-xl bg-placepath-gradient text-white font-extrabold text-xs shadow-md shadow-pink-500/20"
            >
              Analyze Match % Against Job Description
            </button>
          </div>

          {jdMatchResult && (
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4 animate-in fade-in duration-200">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Match Score</span>
                  <div className="text-3xl font-black text-[#FF4F87]">{jdMatchResult.matchPercent}%</div>
                </div>
                {jdMatchResult.missingSkills.length > 0 && (
                  <button
                    onClick={handleApplyMissingSkillsToResume}
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-sm hover:bg-emerald-700"
                  >
                    Improve Resume for this Job (+ Add Missing Skills)
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="font-bold text-emerald-600 block">✓ Matched Keywords ({jdMatchResult.matchedSkills.length}):</span>
                  <div className="flex flex-wrap gap-1">
                    {jdMatchResult.matchedSkills.map(sk => (
                      <span key={sk} className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">{sk}</span>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-rose-600 block">⚠ Missing Keywords ({jdMatchResult.missingSkills.length}):</span>
                  <div className="flex flex-wrap gap-1">
                    {jdMatchResult.missingSkills.map(sk => (
                      <span key={sk} className="px-2 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">{sk}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: AI RESUME ASSISTANT */}
      {activeTab === 'ai-assistant' && (
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 text-xs">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">AI Resume Enhancement Assistant</h3>
            <p className="text-slate-500">Generate high-impact summary statements, STAR achievement bullets, and tailor content to companies.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleGenerateAiSuggestions('summary')}
              className="px-4 py-2.5 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-bold hover:bg-pink-200"
            >
              <Wand2 className="w-3.5 h-3.5 inline mr-1" />
              Rewrite Summary
            </button>
            <button
              onClick={() => handleGenerateAiSuggestions('bullet')}
              className="px-4 py-2.5 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-bold hover:bg-pink-200"
            >
              <Wand2 className="w-3.5 h-3.5 inline mr-1" />
              Generate Achievement Bullets
            </button>
            <button
              onClick={() => handleGenerateAiSuggestions('tailor')}
              className="px-4 py-2.5 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] font-bold hover:bg-pink-200"
            >
              <Wand2 className="w-3.5 h-3.5 inline mr-1" />
              Tailor Resume to Target Companies
            </button>
          </div>

          {isGeneratingAi && (
            <div className="p-4 rounded-2xl bg-slate-50 text-slate-500 flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 animate-spin text-[#FF4F87]" />
              <span>Generating AI Resume Enhancement...</span>
            </div>
          )}

          {aiOutput && !isGeneratingAi && (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3 animate-in fade-in duration-150">
              <span className="font-extrabold text-[#FF4F87] block">AI Generated Suggestion:</span>
              <p className="text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">{aiOutput}</p>
              {aiPromptType === 'summary' && (
                <button
                  onClick={handleApplyAiOutput}
                  className="px-4 py-2 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-sm"
                >
                  Apply AI Summary to Resume
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: LIVE PREVIEW */}
      {activeTab === 'preview' && (
        <div id="printable-resume" className="bg-white text-slate-900 p-8 sm:p-12 rounded-3xl shadow-2xl max-w-3xl mx-auto border border-slate-200 font-sans space-y-6">
          <div className="border-b-2 border-slate-800 pb-4 text-center space-y-1">
            <h1 className="text-2xl font-black uppercase tracking-wider">{resumeData.fullName}</h1>
            <div className="text-xs text-slate-600 space-x-3">
              <span>{resumeData.email}</span>
              <span>•</span>
              <span>{resumeData.phone}</span>
              <span>•</span>
              <span>{resumeData.college}</span>
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-xs uppercase tracking-wider border-b border-slate-300 pb-1">Professional Summary</h3>
            <p className="text-xs leading-relaxed text-slate-700">{resumeData.summary}</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-xs uppercase tracking-wider border-b border-slate-300 pb-1">Education</h3>
            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <div>
                  <strong className="block text-slate-900">{edu.institution}</strong>
                  <span className="text-slate-600">{edu.degree}</span>
                </div>
                <div className="text-right text-slate-600">
                  <div>{edu.year}</div>
                  <div className="font-bold text-slate-900">CGPA: {edu.cgpa}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-xs uppercase tracking-wider border-b border-slate-300 pb-1">Technical Skills</h3>
            <p className="text-xs text-slate-800 font-semibold">{resumeData.skills.join(' • ')}</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-xs uppercase tracking-wider border-b border-slate-300 pb-1">Key Projects</h3>
            {resumeData.projects.map((p, idx) => (
              <div key={idx} className="text-xs space-y-0.5">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{p.title}</span>
                  <span className="text-[10px] text-slate-500">{p.techStack}</span>
                </div>
                <p className="text-slate-700">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
