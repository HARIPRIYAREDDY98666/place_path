import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { CareerArea } from '../types';
import { Check, ArrowRight, Save, Layers, Target } from 'lucide-react';

interface CareerInterestsProps {
  setCurrentTab: (tab: string) => void;
}

export const CareerInterests: React.FC<CareerInterestsProps> = ({ setCurrentTab }) => {
  const { profile, updateCareerInterests } = usePlacePath();
  const { onboarding } = profile;

  const [selectedInterests, setSelectedInterests] = useState<CareerArea[]>(
    onboarding.careerInterests || ['Software Development']
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const allCareerAreas: { name: CareerArea; desc: string; icon: string; skills: string[] }[] = [
    { name: 'Software Development', desc: 'Core SDE roles, Full Stack Development, Java/C++/Python, and System Design.', icon: '💻', skills: ['Python', 'Java', 'DSA', 'SQL'] },
    { name: 'Data Analytics', desc: 'Business data processing, SQL queries, Excel dashboards, and Tableau/Power BI.', icon: '📊', skills: ['SQL', 'Excel', 'Power BI', 'Statistics'] },
    { name: 'Data Science', desc: 'Statistical modeling, Python Pandas, data engineering, and predictive analytics.', icon: '📈', skills: ['Python', 'Statistics', 'SQL', 'Pandas'] },
    { name: 'AI/ML', desc: 'Artificial Intelligence, Deep Learning, PyTorch/TensorFlow, and Natural Language Processing.', icon: '🤖', skills: ['Python', 'AI/ML', 'Math', 'TensorFlow'] },
    { name: 'Cloud Computing', desc: 'Amazon AWS, Microsoft Azure, Google Cloud Platform (GCP), and serverless architecture.', icon: '☁️', skills: ['Cloud', 'Linux', 'AWS', 'Networking'] },
    { name: 'DevOps', desc: 'Continuous Integration/Deployment (CI/CD), Docker containers, Kubernetes, and Automation.', icon: '⚙️', skills: ['DevOps', 'Docker', 'Linux', 'Git'] },
    { name: 'Cyber Security', desc: 'Ethical hacking, network security, threat intelligence, and vulnerability assessment.', icon: '🛡️', skills: ['Security', 'Computer Networks', 'Linux'] },
    { name: 'Business Analysis', desc: 'Requirements engineering, agile product user stories, process mapping, and client consulting.', icon: '💼', skills: ['Communication', 'Excel', 'Agile', 'SQL'] },
    { name: 'Product Management', desc: 'Product strategy, roadmap design, wireframing, feature prioritization, and metrics.', icon: '🎯', skills: ['Product Strategy', 'UI/UX', 'Analytics'] },
    { name: 'UI/UX', desc: 'User experience design, Figma wireframing, usability testing, and interaction design.', icon: '🎨', skills: ['Figma', 'Web Development', 'Design'] },
    { name: 'Testing / QA', desc: 'Manual testing, Selenium automation, test case generation, and API verification.', icon: '🔍', skills: ['Java', 'Selenium', 'Python', 'Testing'] },
    { name: 'Consulting', desc: 'Technology consulting, case study analysis, client presentations, and business strategy.', icon: '👔', skills: ['Consulting', 'Communication', 'Analytics'] },
    { name: 'Finance', desc: 'Financial analysis, Quantitative finance, investment banking fundamentals, and valuation.', icon: '💰', skills: ['Math', 'Excel', 'Finance'] },
    { name: 'Government Jobs', desc: 'GATE, Public Sector Undertakings (PSUs), Central Government exams, and Banking PO.', icon: '🏛️', skills: ['Aptitude', 'Reasoning', 'Verbal Ability'] }
  ];

  const toggleInterest = (area: CareerArea) => {
    if (selectedInterests.includes(area)) {
      if (selectedInterests.length === 1) {
        alert('Please keep at least one career interest selected.');
        return;
      }
      setSelectedInterests(selectedInterests.filter(a => a !== area));
    } else {
      setSelectedInterests([...selectedInterests, area]);
    }
  };

  const handleSave = () => {
    updateCareerInterests(selectedInterests);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
          <Layers className="w-3.5 h-3.5" />
          <span>Multi-Domain Career Interest Selector</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
          Customize Your Career Interests
        </h2>
        <p className="text-xs text-slate-500">
          Select multiple career domains. PlacePath dynamically fuses your quizzes, courses, companies, and roadmap across ALL your selected goals.
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase">Active Selections ({selectedInterests.length})</span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {selectedInterests.map(i => (
                <span key={i} className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#FF4F87] text-white flex items-center space-x-1">
                  <span>{i}</span>
                  <button onClick={() => toggleInterest(i)} className="hover:opacity-75">×</button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md shadow-pink-500/20 hover:opacity-95 flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{savedSuccess ? 'Interests Saved!' : 'Save Career Interests'}</span>
            </button>
            <button
              onClick={() => {
                handleSave();
                setCurrentTab('dashboard');
              }}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 flex items-center space-x-1"
            >
              <span>View Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allCareerAreas.map((item) => {
            const isSelected = selectedInterests.includes(item.name);
            return (
              <div
                key={item.name}
                onClick={() => toggleInterest(item.name)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between space-y-3 relative ${
                  isSelected
                    ? 'bg-pink-50/80 dark:bg-pink-950/40 border-[#FF4F87] shadow-md shadow-pink-500/10'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-pink-300'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-2xl">{item.icon}</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isSelected ? 'bg-[#FF4F87] border-[#FF4F87] text-white' : 'border-slate-300 dark:border-slate-700'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">{item.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {item.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass-card p-6 rounded-3xl border border-pink-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center font-bold">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Dynamic Dashboard Personalization Active</h4>
            <p className="text-xs text-slate-500">Your personalized learning feeds will instantly reflect all {selectedInterests.length} selected areas.</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2 rounded-xl bg-placepath-gradient text-white font-bold text-xs"
        >
          Apply Changes Now
        </button>
      </div>
    </div>
  );
};
