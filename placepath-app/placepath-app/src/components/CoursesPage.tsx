import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { 
  GraduationCap, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  Award,
  BookOpen
} from 'lucide-react';

interface CoursesPageProps {
  setCurrentTab: (tab: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ setCurrentTab }) => {
  const { 
    courses, 
    toggleCourseStatus, 
    resumeSyncPrompt, 
    closeResumeSyncPrompt, 
    confirmResumeSyncPrompt 
  } = usePlacePath();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Data Science & AI', 'Software Development', 'Data Analytics', 'Cloud Computing'];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.skillsGained.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Curated Learning Courses & Certifications</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Placement Skill Courses & Tracking
        </h2>
        <p className="text-xs text-slate-500">
          Master core technical topics from IIT NPTEL, SWAYAM, Infosys Springboard & Coursera. Completing a course automatically updates your ATS Resume skills!
        </p>
      </div>

      <div className="glass-card p-4 rounded-2xl border border-pink-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-grow">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search courses by topic, skill, or provider (e.g. Python, SQL, NPTEL)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
          />
        </div>

        <div className="flex space-x-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-placepath-gradient text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-pink-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 hover:border-[#FF4F87] transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <img src={course.logo} alt={course.title} className="w-12 h-12 rounded-2xl object-cover shadow-sm border border-pink-100" />
                  <div>
                    <span className="text-[10px] font-bold text-[#FF4F87] bg-pink-100 dark:bg-pink-950 px-2 py-0.5 rounded-full">{course.provider}</span>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mt-0.5 group-hover:text-[#FF4F87] transition-colors">{course.title}</h3>
                    <span className="text-xs text-slate-500 font-semibold">{course.category} • {course.duration}</span>
                  </div>
                </div>

                {course.completed && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 text-[10px] font-extrabold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Completed</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">{course.description}</p>

              <div>
                <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                  <span>Course Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-placepath-gradient h-full rounded-full transition-all duration-300" style={{ width: `${course.progress}%` }} />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {course.skillsGained.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-pink-50 dark:bg-pink-950 text-[#FF4F87]">
                    +{s}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => toggleCourseStatus(course.id)}
                className={`py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 transition-all ${
                  course.completed
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                    : 'bg-placepath-gradient text-white shadow-md shadow-pink-500/20 hover:opacity-95'
                }`}
              >
                {course.completed ? (
                  <>
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Mark Uncompleted</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark Completed & Sync Resume</span>
                  </>
                )}
              </button>

              <a
                href={course.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs text-center hover:bg-slate-200 flex items-center justify-center space-x-1"
              >
                <span>Course Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* RESUME SKILL SYNC MODAL */}
      {resumeSyncPrompt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="glass-card max-w-md w-full rounded-3xl p-6 shadow-2xl border border-pink-200 dark:border-slate-800 space-y-5 text-center">
            <div className="w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto shadow-lg shadow-pink-500/20">
              <Award className="w-8 h-8 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Course Completed! 🎉</h3>
              <p className="text-xs text-slate-500">
                You just finished <strong className="text-slate-800 dark:text-slate-200">{resumeSyncPrompt.courseTitle}</strong>. Would you like to automatically sync these new skills to your ATS Resume?
              </p>
            </div>

            <div className="bg-pink-50 dark:bg-pink-950/40 p-4 rounded-2xl border border-pink-100 dark:border-pink-900/40 text-left text-xs space-y-2">
              <span className="font-bold text-[#FF4F87] block">Skills to Add:</span>
              <div className="flex flex-wrap gap-1.5">
                {resumeSyncPrompt.skillsToSync.map(sk => (
                  <span key={sk} className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 font-extrabold text-[#FF4F87] border border-pink-100">
                    +{sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={closeResumeSyncPrompt}
                className="py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-slate-50"
              >
                Skip for Now
              </button>
              <button
                onClick={() => {
                  confirmResumeSyncPrompt();
                  setCurrentTab('resume');
                }}
                className="py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/25 hover:opacity-95"
              >
                Add & View Resume →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
