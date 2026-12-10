import React, { useState, useEffect } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import type { QuizQuestion } from '../types';
import confetti from 'canvas-confetti';
import { 
  BrainCircuit, 
  Clock, 
  Sparkles, 
  Award,
  Trophy,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Zap,
  RotateCcw,
  Search,
  Check,
  History
} from 'lucide-react';

interface AdaptiveQuizEngineProps {
  initialTopic?: string;
  initialSubTab?: 'quiz' | 'history' | 'leaderboard' | 'badges';
  setCurrentTab?: (tab: string, subParam?: string) => void;
}

export const AdaptiveQuizEngine: React.FC<AdaptiveQuizEngineProps> = ({ 
  initialTopic, 
  initialSubTab = 'quiz'
}) => {
  const { 
    questions, 
    recordQuizResult, 
    profile, 
    getAttemptedQIDs, 
    recordAttemptedQIDs, 
    resetAttemptedQIDs,
    quizAttempts,
    bestQuizScore,
    showToast 
  } = usePlacePath();

  const [activeSubTab, setActiveSubTab] = useState<'quiz' | 'history' | 'leaderboard' | 'badges'>(initialSubTab);

  // Topic selection & inputs
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic || 'Python');
  const [customTopicInput, setCustomTopicInput] = useState<string>('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | 'Mixed'>('Easy');
  const [questionCountChoice, setQuestionCountChoice] = useState<number>(10);
  const [questionTypeChoice, setQuestionTypeChoice] = useState<'MCQ' | 'Multiple select' | 'True/False' | 'Mixed'>('MCQ');

  // Quiz active state
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Answers & review
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [markedForReview, setMarkedForReview] = useState<boolean[]>([]);

  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const [topicExhausted, setTopicExhausted] = useState(false);

  const [quizResultSummary, setQuizResultSummary] = useState<{
    total: number;
    correct: number;
    accuracy: number;
    timeSpent: string;
    weakTopics: string[];
    strongTopics: string[];
  } | null>(null);

  const suggestedTopics = [
    'Python', 'Java', 'C', 'C++', 'DSA', 'DBMS', 'SQL', 
    'Operating Systems', 'Computer Networks', 'Aptitude', 
    'Data Analytics', 'Business Analytics', 'AI/ML', 
    'Cloud Computing', 'English'
  ];

  const badgesList = [
    { title: '7 Day Streak 🔥', desc: 'Maintained 7 consecutive daily practice sessions.', unlocked: true },
    { title: 'Quiz Master 🏆', desc: 'Scored 90%+ accuracy in 5 technical quizzes.', unlocked: true },
    { title: 'DSA Beginner 💻', desc: 'Solved 20 Data Structure aptitude questions.', unlocked: true },
    { title: 'Aptitude Pro ⚡', desc: 'Completed Quantitative Aptitude test series.', unlocked: true },
    { title: 'Interview Ready 🎯', desc: 'Cleared Mock HR & Technical question sets.', unlocked: false },
    { title: '100 Questions Completed 📚', desc: 'Answered over 100 questions in total.', unlocked: true },
    { title: 'Resume Ready 📄', desc: 'Built an ATS resume with 85+ score.', unlocked: true }
  ];

  const leaderboardList = [
    { rank: 1, name: 'Ananya Roy', college: 'IIT Bombay', xp: 3420, streak: '18 days' },
    { rank: 2, name: 'Vikram Sethi', college: 'NIT Trichy', xp: 3100, streak: '15 days' },
    { rank: 3, name: 'Bhagya (You)', college: 'NIT', xp: profile.xp, streak: `${profile.streak} days` },
    { rank: 4, name: 'Sneha Patel', college: 'BITS Pilani', xp: 1250, streak: '8 days' },
    { rank: 5, name: 'Rohan Gupta', college: 'DTU Delhi', xp: 980, streak: '4 days' }
  ];

  useEffect(() => {
    let interval: any;
    if (isQuizActive && !isCompleted) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isQuizActive, isCompleted]);

  const mapDifficultyToType = (d: 'Easy' | 'Medium' | 'Hard' | 'Mixed'): 'Beginner' | 'Intermediate' | 'Advanced' => {
    if (d === 'Easy') return 'Beginner';
    if (d === 'Hard') return 'Advanced';
    return 'Intermediate';
  };

  // Helper to generate dynamic custom topic questions if user enters non-standard subtopic
  const generateDynamicQuestionsForTopic = (topicName: string, count: number): QuizQuestion[] => {
    const cleanTopic = topicName.trim();
    const dynamicQs: QuizQuestion[] = [];

    const templates = [
      {
        q: `What is the core principle or function behind ${cleanTopic}?`,
        opts: [
          `Optimizes resource efficiency and handles data operations accurately`,
          `Executes only in compiled binary kernel environments`,
          `Requires manual garbage collection in memory stack`,
          `Disables concurrency across network nodes`
        ],
        idx: 0,
        exp: `${cleanTopic} focuses on structured data management, efficiency, and execution accuracy.`
      },
      {
        q: `Which scenario best illustrates a practical implementation of ${cleanTopic}?`,
        opts: [
          `Structuring data logic to achieve scalable processing and low latency`,
          `Bypassing CPU thread locks without system validation`,
          `Replacing all database index tables with flat files`,
          `Executing static code blocks without runtime arguments`
        ],
        idx: 0,
        exp: `${cleanTopic} provides scalable, maintainable logic for software engineering workflows.`
      },
      {
        q: `What is the expected time/space complexity benefit when utilizing ${cleanTopic} correctly?`,
        opts: [
          `Reduces redundant execution steps and optimizes query/runtime overhead`,
          `Increases memory overhead by 100%`,
          `Forces single-threaded execution on multi-core systems`,
          `Prevents indexing in database transactions`
        ],
        idx: 0,
        exp: `Proper application of ${cleanTopic} reduces redundant computations and minimizes memory/time complexity.`
      },
      {
        q: `Which keyword or operator is commonly associated with ${cleanTopic}?`,
        opts: [
          `Standard language keywords/methods relevant to ${cleanTopic} logic`,
          `GLOBAL_NO_OP_HALT`,
          `SYS_HALT_FORCE`,
          `BIT_SHIFT_NULL`
        ],
        idx: 0,
        exp: `${cleanTopic} utilizes standard language and framework patterns for execution.`
      },
      {
        q: `Which error commonly arises from misconfiguring or misusing ${cleanTopic}?`,
        opts: [
          `Null pointer or boundary execution exception`,
          `BIOS hardware fault`,
          `Hard disk drive speed degradation`,
          `Automatic operating system shutdown`
        ],
        idx: 0,
        exp: `Misconfiguring ${cleanTopic} typically leads to logical or boundary execution errors.`
      }
    ];

    for (let i = 0; i < count; i++) {
      const tmpl = templates[i % templates.length];
      dynamicQs.push({
        id: `dyn_${cleanTopic.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now()}_${i}`,
        topic: cleanTopic,
        difficulty: mapDifficultyToType(difficulty),
        question: tmpl.q,
        options: tmpl.opts,
        correctIndex: tmpl.idx,
        explanation: tmpl.exp,
        subtopic: cleanTopic,
        source: 'PlacePath Original'
      });
    }

    return dynamicQs;
  };

  const startQuiz = () => {
    const activeTopic = customTopicInput.trim() || selectedTopic;
    const attemptedQIDs = getAttemptedQIDs(activeTopic);

    // 1. Filter question bank by topic matching
    let pool = questions.filter(q => {
      const qTopic = q.topic.toLowerCase();
      const qSub = (q.subtopic || '').toLowerCase();
      const searchKey = activeTopic.toLowerCase();
      return qTopic.includes(searchKey) || searchKey.includes(qTopic) || qSub.includes(searchKey);
    });

    // 2. Filter out already attempted question IDs
    let unusedPool = pool.filter(q => !attemptedQIDs.includes(q.id));

    // 3. Check if topic questions are completely exhausted
    if (pool.length > 0 && unusedPool.length === 0) {
      setTopicExhausted(true);
      setIsQuizActive(false);
      showToast(`All available questions for "${activeTopic}" completed! Click 'Reset Topic Questions' to retry.`);
      return;
    }

    setTopicExhausted(false);

    // 4. Select questions
    let finalQuestions: QuizQuestion[] = [...unusedPool];

    // If unusedPool doesn't have enough questions for custom topic, generate dynamic ones
    if (finalQuestions.length < questionCountChoice) {
      const needed = questionCountChoice - finalQuestions.length;
      const extraDynamic = generateDynamicQuestionsForTopic(activeTopic, needed);
      finalQuestions = [...finalQuestions, ...extraDynamic];
    }

    // Limit to requested count
    const selected = finalQuestions.slice(0, questionCountChoice);

    setActiveQuestions(selected);
    setSelectedAnswers(new Array(selected.length).fill(-1));
    setMarkedForReview(new Array(selected.length).fill(false));
    setCurrentIndex(0);
    setTimerSeconds(0);
    setIsCompleted(false);
    setIsQuizActive(true);
  };

  const handleSelectOption = (optIdx: number) => {
    const updated = [...selectedAnswers];
    updated[currentIndex] = optIdx;
    setSelectedAnswers(updated);
  };

  const toggleMarkForReview = () => {
    const updated = [...markedForReview];
    updated[currentIndex] = !updated[currentIndex];
    setMarkedForReview(updated);
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    const weakMap: { [key: string]: number } = {};
    const strongMap: { [key: string]: number } = {};
    const answeredQIDs: string[] = [];

    activeQuestions.forEach((q, idx) => {
      answeredQIDs.push(q.id);
      const userAns = selectedAnswers[idx];
      const sub = q.subtopic || q.topic;
      if (userAns === q.correctIndex) {
        correctCount++;
        strongMap[sub] = (strongMap[sub] || 0) + 1;
      } else {
        weakMap[sub] = (weakMap[sub] || 0) + 1;
      }
    });

    const activeTopic = customTopicInput.trim() || selectedTopic;
    recordAttemptedQIDs(activeTopic, answeredQIDs);

    const total = activeQuestions.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const weakTopics = Object.keys(weakMap);
    const strongTopics = Object.keys(strongMap).filter(t => !weakTopics.includes(t));

    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    const timeSpent = `${minutes}m ${seconds}s`;

    setQuizResultSummary({
      total,
      correct: correctCount,
      accuracy,
      timeSpent,
      weakTopics,
      strongTopics
    });

    recordQuizResult({
      id: `attempt_${Date.now()}`,
      topic: activeTopic,
      difficulty: mapDifficultyToType(difficulty),
      questionCount: total,
      score: correctCount,
      accuracy,
      timeSpentSeconds: timerSeconds,
      weakTopics,
      strongTopics,
      date: new Date().toISOString().split('T')[0]
    });

    setIsCompleted(true);
    setIsQuizActive(false);

    if (accuracy >= 70) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleResetTopic = () => {
    const activeTopic = customTopicInput.trim() || selectedTopic;
    resetAttemptedQIDs(activeTopic);
    setTopicExhausted(false);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER TABS & STATS */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-pink-100 dark:border-slate-800 pb-3">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveSubTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'quiz' ? 'bg-placepath-gradient text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span>Generate Quiz</span>
          </button>
          <button
            onClick={() => setActiveSubTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'history' ? 'bg-placepath-gradient text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Quiz History ({quizAttempts.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('leaderboard')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'leaderboard' ? 'bg-placepath-gradient text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Leaderboard</span>
          </button>
          <button
            onClick={() => setActiveSubTab('badges')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeSubTab === 'badges' ? 'bg-placepath-gradient text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Badges</span>
          </button>
        </div>

        <div className="flex items-center space-x-3 text-xs font-extrabold text-slate-700 dark:text-slate-200">
          <span className="flex items-center text-amber-500"><Flame className="w-4 h-4 mr-1" /> {profile.streak} Day Streak</span>
          <span className="flex items-center text-[#FF4F87]"><Zap className="w-4 h-4 mr-1" /> Best Score: {bestQuizScore}%</span>
        </div>
      </div>

      {/* VIEW 1: QUIZ GENERATOR SETUP & RUNNER */}
      {activeSubTab === 'quiz' && (
        <>
          {!isQuizActive && !isCompleted && (
            <div className="max-w-4xl mx-auto glass-card p-6 sm:p-10 rounded-3xl border border-pink-100 dark:border-slate-800 shadow-xl space-y-8 animate-in fade-in duration-200">
              <div>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-6 h-6 text-[#FF4F87]" />
                  <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">Dynamic Quiz Generator</h2>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Choose or enter any preparation topic. Our smart non-repeating tracking ensures you never see answered questions again!
                </p>
              </div>

              {/* 1. TOPIC INPUT & SUGGESTED BUTTONS */}
              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Which topic do you want to practice?
                </label>
                
                <div className="relative">
                  <input
                    type="text"
                    value={customTopicInput}
                    onChange={(e) => {
                      setCustomTopicInput(e.target.value);
                      setTopicExhausted(false);
                    }}
                    placeholder="Enter custom topic (e.g. Normalization in DBMS, Python lists, OSI model, SQL joins)..."
                    className="w-full px-4 py-3.5 pl-11 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF4F87] transition-all shadow-sm"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-slate-400">Suggested Topics:</span>
                  <div className="flex flex-wrap gap-2">
                    {suggestedTopics.map(t => (
                      <button
                        key={t}
                        onClick={() => {
                          setSelectedTopic(t);
                          setCustomTopicInput('');
                          setTopicExhausted(false);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          selectedTopic === t && !customTopicInput.trim()
                            ? 'bg-placepath-gradient text-white shadow-md shadow-pink-500/20 scale-105'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-pink-50 hover:text-[#FF4F87]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. QUIZ PARAMETERS (COUNT, DIFFICULTY, TYPE) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                {/* QUESTION COUNT */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Number of Questions</label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[5, 10, 20, 30, 50].map(cnt => (
                      <button
                        key={cnt}
                        onClick={() => setQuestionCountChoice(cnt)}
                        className={`py-2 rounded-xl text-xs font-extrabold border transition-all ${
                          questionCountChoice === cnt
                            ? 'bg-[#FF4F87] text-white border-[#FF4F87] shadow-sm'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* DIFFICULTY */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Difficulty Level</label>
                  <div className="grid grid-cols-4 gap-1">
                    {(['Easy', 'Medium', 'Hard', 'Mixed'] as const).map(diff => (
                      <button
                        key={diff}
                        onClick={() => setDifficulty(diff)}
                        className={`py-2 rounded-xl text-[11px] font-extrabold border transition-all ${
                          difficulty === diff
                            ? 'bg-[#FF4F87] text-white border-[#FF4F87] shadow-sm'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                {/* QUESTION TYPE */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Question Type</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['MCQ', 'Multiple select', 'True/False', 'Mixed'] as const).map(qType => (
                      <button
                        key={qType}
                        onClick={() => setQuestionTypeChoice(qType)}
                        className={`py-2 px-2 rounded-xl text-[10px] font-extrabold border transition-all ${
                          questionTypeChoice === qType
                            ? 'bg-[#FF4F87] text-white border-[#FF4F87] shadow-sm'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {qType}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* TOPIC EXHAUSTED WARNING STATE */}
              {topicExhausted && (
                <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center space-y-4">
                  <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
                  <div>
                    <h4 className="font-extrabold text-amber-900 dark:text-amber-100 text-sm">
                      You have completed all available questions for this topic!
                    </h4>
                    <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                      Our non-repeating tracking ensures you don't repeat answered questions. Reset to practice this topic again.
                    </p>
                  </div>
                  <button
                    onClick={handleResetTopic}
                    className="px-6 py-2.5 rounded-xl bg-amber-500 text-white font-extrabold text-xs shadow-md hover:bg-amber-600 transition-all inline-flex items-center space-x-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Topic Questions</span>
                  </button>
                </div>
              )}

              {/* GENERATE BUTTON */}
              <div className="pt-4">
                <button
                  onClick={startQuiz}
                  className="w-full py-4 rounded-2xl bg-placepath-gradient text-white font-black text-sm shadow-xl shadow-pink-500/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Quiz ({customTopicInput.trim() || selectedTopic})</span>
                </button>
              </div>
            </div>
          )}

          {/* ACTIVE QUIZ RUNNER */}
          {isQuizActive && activeQuestions.length > 0 && (
            <div className="max-w-3xl mx-auto glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in duration-150">
              {/* HEADER BAR */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs font-black text-[#FF4F87] uppercase tracking-wider">
                    {activeQuestions[currentIndex].topic} · {activeQuestions[currentIndex].difficulty}
                  </span>
                  <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                    Question {currentIndex + 1} of {activeQuestions.length}
                  </h3>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-pink-50 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
                    <Clock className="w-4 h-4 animate-pulse" />
                    <span>{Math.floor(timerSeconds / 60)}m {timerSeconds % 60}s</span>
                  </div>

                  <button
                    onClick={toggleMarkForReview}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      markedForReview[currentIndex]
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {markedForReview[currentIndex] ? 'Marked' : 'Mark for Review'}
                  </button>
                </div>
              </div>

              {/* PROGRESS BAR */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-placepath-gradient h-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }}
                />
              </div>

              {/* QUESTION TEXT */}
              <div className="space-y-4 pt-2">
                <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                  {activeQuestions[currentIndex].question}
                </h4>

                {/* OPTIONS */}
                <div className="space-y-3 pt-2">
                  {activeQuestions[currentIndex].options.map((optionText, optIdx) => {
                    const isSelected = selectedAnswers[currentIndex] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-pink-500 text-white border-pink-500 shadow-lg shadow-pink-500/25 scale-[1.01]'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-pink-300'
                        }`}
                      >
                        <span className="flex items-center space-x-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                            isSelected ? 'bg-white text-pink-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}>
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{optionText}</span>
                        </span>
                        {isSelected && <Check className="w-5 h-5 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FOOTER ACTION BUTTONS */}
              <div className="flex justify-between items-center pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentIndex === 0}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-40 transition-all"
                >
                  Previous
                </button>

                {currentIndex < activeQuestions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIndex(prev => Math.min(activeQuestions.length - 1, prev + 1))}
                    className="px-6 py-2.5 rounded-xl bg-placepath-gradient text-white font-extrabold text-xs shadow-md shadow-pink-500/20 hover:scale-105 transition-all"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitQuiz}
                    className="px-8 py-3 rounded-xl bg-emerald-500 text-white font-black text-xs shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 transition-all"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>
          )}

          {/* QUIZ COMPLETED SUMMARY & REVIEW */}
          {isCompleted && quizResultSummary && (
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
              {/* SUMMARY SCORE CARD */}
              <div className="glass-card p-8 rounded-3xl border border-pink-100 dark:border-slate-800 text-center space-y-6 shadow-xl">
                <div className="w-16 h-16 rounded-full bg-placepath-gradient text-white flex items-center justify-center mx-auto shadow-xl shadow-pink-500/30">
                  <Trophy className="w-8 h-8" />
                </div>

                <div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">Quiz Completed!</h2>
                  <p className="text-xs text-slate-500 mt-1">Great job on finishing your preparation set.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-2">
                  <div className="p-4 rounded-2xl bg-pink-50 dark:bg-pink-950/40 border border-pink-100 dark:border-pink-900">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Score</span>
                    <h4 className="text-2xl font-black text-[#FF4F87]">{quizResultSummary.correct}/{quizResultSummary.total}</h4>
                  </div>
                  <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Accuracy</span>
                    <h4 className="text-2xl font-black text-purple-600 dark:text-purple-400">{quizResultSummary.accuracy}%</h4>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Time Taken</span>
                    <h4 className="text-lg font-black text-slate-700 dark:text-slate-200">{quizResultSummary.timeSpent}</h4>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">XP Earned</span>
                    <h4 className="text-2xl font-black text-emerald-600 dark:text-emerald-400">+50 XP</h4>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  <button
                    onClick={() => {
                      setIsCompleted(false);
                      startQuiz();
                    }}
                    className="px-6 py-3 rounded-2xl bg-placepath-gradient text-white font-extrabold text-xs shadow-lg shadow-pink-500/25 hover:scale-105 transition-all"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={() => {
                      setIsCompleted(false);
                      setIsQuizActive(false);
                    }}
                    className="px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-xs hover:bg-pink-50 transition-all"
                  >
                    New Quiz
                  </button>
                  <button
                    onClick={() => {
                      setIsCompleted(false);
                      setIsQuizActive(false);
                      setCustomTopicInput('');
                    }}
                    className="px-6 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-xs hover:bg-slate-100 transition-all"
                  >
                    Change Topic
                  </button>
                </div>
              </div>

              {/* QUESTION BY QUESTION REVIEW SECTION */}
              <div className="space-y-4">
                <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">Detailed Answer Review</h3>
                <div className="space-y-4">
                  {activeQuestions.map((q, idx) => {
                    const userAns = selectedAnswers[idx];
                    const isCorrect = userAns === q.correctIndex;
                    return (
                      <div
                        key={q.id || idx}
                        className={`p-6 rounded-3xl border transition-all ${
                          isCorrect
                            ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                            : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                            Q{idx + 1}. {q.question}
                          </h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ml-2 ${
                            isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}>
                            {isCorrect ? 'Correct' : 'Incorrect'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-xs font-semibold">
                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                            <span className="text-slate-400 block text-[10px] uppercase">Your Answer:</span>
                            <span className={isCorrect ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                              {userAns >= 0 ? q.options[userAns] : 'Not Answered'}
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                            <span className="text-slate-400 block text-[10px] uppercase">Correct Answer:</span>
                            <span className="text-emerald-600 font-bold">{q.options[q.correctIndex]}</span>
                          </div>
                        </div>

                        <div className="mt-3 p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 text-xs text-slate-600 dark:text-slate-300">
                          <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">Explanation:</span>
                          {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* VIEW 2: QUIZ HISTORY SUB-TAB */}
      {activeSubTab === 'history' && (
        <div className="max-w-4xl mx-auto glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Quiz Attempt History</h3>
              <p className="text-xs text-slate-500">Your past quiz results and performance scores.</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-bold block">Best Quiz Score</span>
              <span className="text-2xl font-black text-[#FF4F87]">{bestQuizScore}%</span>
            </div>
          </div>

          {quizAttempts.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No quizzes attempted yet. Generate a quiz above to start tracking!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase">
                    <th className="pb-3">Topic</th>
                    <th className="pb-3">Difficulty</th>
                    <th className="pb-3">Score</th>
                    <th className="pb-3">Accuracy</th>
                    <th className="pb-3">Time</th>
                    <th className="pb-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
                  {quizAttempts.map((attempt) => (
                    <tr key={attempt.id} className="hover:bg-pink-50/50 dark:hover:bg-slate-800/50">
                      <td className="py-3.5 font-extrabold text-[#FF4F87]">{attempt.topic}</td>
                      <td className="py-3.5">{attempt.difficulty}</td>
                      <td className="py-3.5">{attempt.score}/{attempt.questionCount}</td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          attempt.accuracy >= 80 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {attempt.accuracy}%
                        </span>
                      </td>
                      <td className="py-3.5">{Math.floor(attempt.timeSpentSeconds / 60)}m {attempt.timeSpentSeconds % 60}s</td>
                      <td className="py-3.5 text-slate-400">{attempt.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: LEADERBOARD SUB-TAB */}
      {activeSubTab === 'leaderboard' && (
        <div className="max-w-3xl mx-auto glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6">
          <div className="text-center space-y-1">
            <Trophy className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">National Placement Leaderboard</h3>
            <p className="text-xs text-slate-500">Top preparing students ranked by XP points and consistency streaks.</p>
          </div>

          <div className="space-y-3 text-xs">
            {leaderboardList.map((lb) => (
              <div
                key={lb.rank}
                className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                  lb.name.includes('You')
                    ? 'bg-pink-50 dark:bg-pink-950 border-[#FF4F87] shadow-sm font-bold'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-xs ${
                    lb.rank === 1 ? 'bg-amber-400 text-white' : lb.rank === 2 ? 'bg-slate-300 text-slate-800' : lb.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {lb.rank}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 dark:text-slate-100">{lb.name}</h4>
                    <p className="text-[10px] text-slate-400">{lb.college}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 font-bold">
                  <span className="text-[#FF4F87]">{lb.xp} XP</span>
                  <span className="text-amber-500 text-[10px] bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full">{lb.streak}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 4: BADGES SUB-TAB */}
      {activeSubTab === 'badges' && (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Preparation Badges & Milestones</h3>
            <p className="text-xs text-slate-500">Unlock achievement badges by completing quizzes, streaks, and resume ATS checks.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {badgesList.map((badge, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  badge.unlocked
                    ? 'bg-white dark:bg-slate-900 border-pink-200 dark:border-pink-900 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">{badge.title}</h4>
                  {badge.unlocked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Locked</span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-2">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
