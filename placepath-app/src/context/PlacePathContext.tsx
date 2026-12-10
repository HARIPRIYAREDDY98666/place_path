import React, { createContext, useContext, useState, useEffect } from 'react';
import type { 
  User, 
  UserRole, 
  StudentProfile, 
  OnboardingData, 
  Company, 
  ResourceItem, 
  QuizQuestion, 
  QuizAttempt, 
  JobOpportunity, 
  ApplicationItem, 
  ResumeData, 
  Achievement, 
  NotificationItem, 
  CourseItem, 
  CodingProblem, 
  InterviewQuestionItem,
  AcademicYear,
  Skill,
  CareerArea
} from '../types';
import { 
  INITIAL_COMPANIES, 
  INITIAL_RESOURCES, 
  INITIAL_QUIZ_QUESTIONS, 
  INITIAL_JOBS, 
  INITIAL_ACHIEVEMENTS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_COURSES, 
  INITIAL_CODING_PROBLEMS, 
  INITIAL_INTERVIEW_QUESTIONS 
} from '../data/mockData';
import { api, tokenStorage } from '../services/api';

export interface CalendarTask {
  id: string;
  title: string;
  category: 'Aptitude' | 'Coding' | 'Mock Test' | 'Interview' | 'Company' | 'Resume';
  date: string;
  time?: string;
  completed: boolean;
}

interface PlacePathContextType {
  userRole: UserRole;
  switchRole: (role: UserRole) => void;
  switchAcademicYear: (year: AcademicYear) => void;
  
  isAuthenticated: boolean;
  authLoading: boolean;
  user: User;
  profile: StudentProfile;
  updateUser: (updated: Partial<User>) => void;
  updateProfile: (updated: Partial<StudentProfile>) => void;
  
  login: (email: string, pass: string, role?: UserRole, year?: AcademicYear) => void;
  register: (name: string, email: string, college: string, branch: string, year: AcademicYear) => void;
  loginWithApi: (identifier: string, pass: string, role?: 'student' | 'admin', remember?: boolean) => Promise<{ success: boolean; error?: string; user?: any }>;
  registerWithApi: (data: any) => Promise<{ success: boolean; error?: string; user?: any }>;
  logout: () => void;
  
  completeOnboarding: (data: OnboardingData) => void;
  updateCareerInterests: (interests: CareerArea[]) => void;
  
  companies: Company[];
  resources: ResourceItem[];
  questions: QuizQuestion[];
  courses: CourseItem[];
  codingProblems: CodingProblem[];
  interviewQuestions: InterviewQuestionItem[];
  jobs: JobOpportunity[];
  applications: ApplicationItem[];
  achievements: Achievement[];
  notifications: NotificationItem[];
  
  bookmarks: {
    companies: string[];
    resources: string[];
    jobs: string[];
  };
  toggleBookmark: (type: 'companies' | 'resources' | 'jobs', id: string) => void;
  isBookmarked: (type: 'companies' | 'resources' | 'jobs', id: string) => boolean;

  recordResourceClick: (resource: ResourceItem) => void;
  recordCompanyView: (company: Company) => void;
  
  // QUIZ ENGINEPersisted History & Non-repeating Tracking
  quizAttempts: QuizAttempt[];
  recordQuizResult: (attempt: QuizAttempt) => void;
  getAttemptedQIDs: (topic: string) => string[];
  recordAttemptedQIDs: (topic: string, qids: string[]) => void;
  resetAttemptedQIDs: (topic: string) => void;
  bestQuizScore: number;
  
  // PREPARATION ROADMAP TASK TRACKING
  completedPrepTasks: string[];
  togglePrepTaskCompleted: (taskId: string) => void;
  getPrepProgressPercentage: (year?: AcademicYear) => number;

  // CALENDAR TASKS
  calendarTasks: CalendarTask[];
  addCalendarTask: (task: Omit<CalendarTask, 'id' | 'completed'>) => void;
  toggleCalendarTaskCompleted: (id: string) => void;
  deleteCalendarTask: (id: string) => void;

  toggleCourseStatus: (courseId: string) => void;
  toggleCodingProblemSolved: (problemId: string) => void;
  toggleInterviewQuestionCompleted: (questionId: string) => void;

  resumeData: ResumeData;
  updateResume: (data: Partial<ResumeData>) => void;
  updateResumeSkills: (skills: Skill[]) => void;
  
  resumeSyncPrompt: {
    isOpen: boolean;
    courseTitle: string;
    skillsToSync: Skill[];
  } | null;
  closeResumeSyncPrompt: () => void;
  confirmResumeSyncPrompt: () => void;

  addApplication: (company: string, role: string, salary?: string) => void;
  updateApplicationStatus: (id: string, status: ApplicationItem['status']) => void;

  darkMode: boolean;
  toggleDarkMode: () => void;
  
  markNotificationRead: (id: string) => void;

  // TOAST NOTIFICATIONS
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const PlacePathContext = createContext<PlacePathContextType | undefined>(undefined);

export const PlacePathProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!tokenStorage.get();
  });
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('placepath_dark') === 'true';
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('placepath_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_1',
      name: 'Bhagya',
      email: 'bhagya@gmail.com',
      role: 'student',
      college: 'National Institute of Technology (NIT)',
      branch: 'Computer Science & Engineering',
      academicYear: '3rd Year',
      graduationYear: '2026'
    };
  });

  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem('placepath_profile');
    return saved ? JSON.parse(saved) : {
      user: {
        id: 'usr_1',
        name: 'Bhagya',
        email: 'bhagya@gmail.com',
        role: 'student',
        college: 'National Institute of Technology (NIT)',
        branch: 'Computer Science & Engineering',
        academicYear: '3rd Year',
        graduationYear: '2026'
      },
      onboardingCompleted: true,
      onboarding: {
        academicYear: '3rd Year',
        branch: 'Computer Science & Engineering',
        careerInterests: ['Software Development', 'Data Analytics', 'AI/ML'],
        selectedSkills: ['Python', 'SQL', 'DSA'],
        targetCompanies: ['Infosys', 'TCS', 'Google', 'Amazon'],
        dailyStudyTime: '2 hours',
        placementGoal: 'Product company'
      },
      xp: 1450,
      level: 4,
      streak: 5,
      lastActiveDate: new Date().toISOString().split('T')[0],
      readinessScore: 78,
      codingScore: 82,
      aptitudeScore: 71,
      interviewScore: 76,
      resumeScore: 82,
      weakTopics: ['SQL', 'Operating Systems'],
      strongTopics: ['Python', 'Arrays', 'Communication'],
      interestScores: { 'Python': 5, 'SQL': 4, 'DSA': 6 },
      recentActivities: []
    };
  });

  const [companies] = useState<Company[]>(INITIAL_COMPANIES);
  const [resources] = useState<ResourceItem[]>(INITIAL_RESOURCES);
  const [questions] = useState<QuizQuestion[]>(INITIAL_QUIZ_QUESTIONS);
  const [jobs] = useState<JobOpportunity[]>(INITIAL_JOBS);
  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [codingProblems, setCodingProblems] = useState<CodingProblem[]>(INITIAL_CODING_PROBLEMS);
  const [interviewQuestions, setInterviewQuestions] = useState<InterviewQuestionItem[]>(INITIAL_INTERVIEW_QUESTIONS);
  const [achievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Attempted Question IDs per topic in localStorage
  const [attemptedQIDsMap, setAttemptedQIDsMap] = useState<{ [topic: string]: string[] }>(() => {
    const saved = localStorage.getItem('placepath_attempted_qids');
    return saved ? JSON.parse(saved) : { 'Python': ['py_001'], 'SQL': ['sql_001'] };
  });

  // Quiz History Attempts in localStorage
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(() => {
    const saved = localStorage.getItem('placepath_quiz_attempts');
    return saved ? JSON.parse(saved) : [
      {
        id: 'attempt_init_1',
        topic: 'Python',
        difficulty: 'Beginner',
        questionCount: 10,
        score: 9,
        accuracy: 90,
        timeSpentSeconds: 240,
        weakTopics: [],
        strongTopics: ['Data Types', 'Lists'],
        date: '2026-10-02'
      },
      {
        id: 'attempt_init_2',
        topic: 'Aptitude',
        difficulty: 'Intermediate',
        questionCount: 10,
        score: 8,
        accuracy: 80,
        timeSpentSeconds: 310,
        weakTopics: ['Profit & Loss'],
        strongTopics: ['Speed & Distance'],
        date: '2026-10-03'
      }
    ];
  });

  // Completed Preparation Tasks in localStorage
  const [completedPrepTasks, setCompletedPrepTasks] = useState<string[]>(() => {
    const saved = localStorage.getItem('placepath_prep_tasks');
    return saved ? JSON.parse(saved) : ['quant_1', 'python_core_1', 'dsa_arrays_1'];
  });

  // Placement Preparation Calendar Tasks in localStorage
  const [calendarTasks, setCalendarTasks] = useState<CalendarTask[]>(() => {
    const saved = localStorage.getItem('placepath_calendar_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 'cal_1', title: 'Solve 5 Dynamic Programming problems on LeetCode', category: 'Coding', date: new Date().toISOString().split('T')[0], time: '10:00 AM', completed: true },
      { id: 'cal_2', title: 'Attempt 20 Quantitative Aptitude questions', category: 'Aptitude', date: new Date().toISOString().split('T')[0], time: '02:00 PM', completed: false },
      { id: 'cal_3', title: 'Revise SQL JOINs and Window Functions', category: 'Mock Test', date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '11:00 AM', completed: false },
      { id: 'cal_4', title: 'Infosys Specialist Programmer Mock Interview', category: 'Interview', date: new Date(Date.now() + 172800000).toISOString().split('T')[0], time: '04:00 PM', completed: false }
    ];
  });

  const [resumeSyncPrompt, setResumeSyncPrompt] = useState<{
    isOpen: boolean;
    courseTitle: string;
    skillsToSync: Skill[];
  } | null>(null);

  const [bookmarks, setBookmarks] = useState<{ companies: string[]; resources: string[]; jobs: string[] }>(() => {
    const saved = localStorage.getItem('placepath_bookmarks');
    return saved ? JSON.parse(saved) : { companies: ['infosys'], resources: ['nptel', 'leetcode'], jobs: ['job_1'] };
  });

  const [applications, setApplications] = useState<ApplicationItem[]>(() => {
    const saved = localStorage.getItem('placepath_applications');
    return saved ? JSON.parse(saved) : [
      { id: 'app_1', company: 'Infosys', role: 'Specialist Programmer', status: 'Applied', dateApplied: '2026-08-10', notes: 'Completed Round 1 Online Test', salary: '₹9.5 LPA' },
      { id: 'app_2', company: 'TCS', role: 'System Engineer (Digital)', status: 'Assessment', dateApplied: '2026-08-12', notes: 'Scheduled TCS NQT Cognitive Test', salary: '₹7.0 LPA' }
    ];
  });

  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('placepath_resume');
    return saved ? JSON.parse(saved) : {
      fullName: 'Bhagya',
      email: 'bhagya@gmail.com',
      phone: '+91 98765 43210',
      college: 'National Institute of Technology (NIT)',
      branch: 'Computer Science & Engineering',
      academicYear: '3rd Year',
      summary: 'Motivated 3rd-year Computer Science undergraduate proficient in Python, SQL, and Data Structures. Passionate about solving complex algorithms and building analytics applications.',
      skills: ['Python', 'SQL', 'DSA', 'Java', 'Git', 'Pandas', 'Problem Solving'],
      education: [
        { institution: 'National Institute of Technology (NIT)', degree: 'B.Tech in Computer Science & Engineering', year: '2022 - 2026', cgpa: '8.4 / 10' }
      ],
      projects: [
        { title: 'Placement Preparation Analytics Hub', techStack: 'React, TypeScript, Tailwind CSS, Python', description: 'Built an AI-driven student placement preparation app with adaptive quiz recommendation engine and ATS score checker.' }
      ],
      experience: [
        { role: 'Software Engineering Intern', company: 'TechSolutions Pvt Ltd', duration: 'May 2025 - Jul 2025', highlights: 'Optimized backend SQL query response times by 35% using indexing and reduced API payload latencies.' }
      ],
      certificates: ['NPTEL Python for Data Science', 'Infosys Springboard Advanced SQL'],
      achievements: ['Ranked Top 5% in College Hackathon 2025', 'Solved 150+ Problems on LeetCode'],
      github: 'github.com/bhagya',
      linkedin: 'linkedin.com/in/bhagya',
      template: 'modern'
    };
  });

  useEffect(() => {
    localStorage.setItem('placepath_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('placepath_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('placepath_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('placepath_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('placepath_resume', JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem('placepath_attempted_qids', JSON.stringify(attemptedQIDsMap));
  }, [attemptedQIDsMap]);

  useEffect(() => {
    localStorage.setItem('placepath_quiz_attempts', JSON.stringify(quizAttempts));
  }, [quizAttempts]);

  useEffect(() => {
    localStorage.setItem('placepath_prep_tasks', JSON.stringify(completedPrepTasks));
  }, [completedPrepTasks]);

  useEffect(() => {
    localStorage.setItem('placepath_calendar_tasks', JSON.stringify(calendarTasks));
  }, [calendarTasks]);

  useEffect(() => {
    localStorage.setItem('placepath_dark', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const switchRole = (role: UserRole) => {
    setUserRole(role);
    setUser(prev => ({ ...prev, role }));
  };

  const switchAcademicYear = (year: AcademicYear) => {
    setUser(prev => ({ ...prev, academicYear: year }));
    setProfile(prev => ({
      ...prev,
      user: { ...prev.user, academicYear: year },
      onboarding: { ...prev.onboarding, academicYear: year }
    }));
    showToast(`Switched to ${year} student curriculum!`);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {
    const initAuth = async () => {
      const token = tokenStorage.get();
      if (!token) {
        setIsAuthenticated(false);
        setAuthLoading(false);
        return;
      }
      try {
        const res = await api.auth.getMe();
        if (res.success && res.user) {
          const u: User = {
            id: res.user.id || (res.user as any)._id || 'usr_1',
            name: res.user.fullName || res.user.name,
            fullName: res.user.fullName,
            studentId: res.user.studentId,
            email: res.user.email,
            role: res.user.role,
            college: res.user.college,
            branch: res.user.branch,
            academicYear: res.user.academicYear,
            cgpa: res.user.cgpa,
          };
          setUser(u);
          setUserRole(u.role);
          setIsAuthenticated(true);
          setProfile(prev => ({
            ...prev,
            user: u,
            onboarding: {
              ...prev.onboarding,
              academicYear: u.academicYear || prev.onboarding.academicYear,
              branch: u.branch || prev.onboarding.branch,
            }
          }));
        } else {
          tokenStorage.clear();
          setIsAuthenticated(false);
        }
      } catch {
        // Leave offline fallback
      } finally {
        setAuthLoading(false);
      }
    };
    initAuth();
  }, []);

  const loginWithApi = async (identifier: string, pass: string, role: 'student' | 'admin' = 'student', remember: boolean = true) => {
    const res = await api.auth.login(identifier, pass, role, remember);
    if (res.success && res.user) {
      const u: User = {
        id: res.user.id || (res.user as any)._id || `usr_${Date.now()}`,
        name: res.user.fullName || res.user.name,
        fullName: res.user.fullName,
        studentId: res.user.studentId,
        email: res.user.email,
        role: res.user.role,
        college: res.user.college,
        branch: res.user.branch,
        academicYear: res.user.academicYear,
        cgpa: res.user.cgpa,
      };
      setUser(u);
      setUserRole(u.role);
      setIsAuthenticated(true);
      sessionStorage.setItem('placepath_session', JSON.stringify(u));
      if (u.role === 'admin') {
        sessionStorage.setItem('placepath_admin', 'true');
      }
      setProfile(prev => ({
        ...prev,
        user: u,
        onboarding: {
          ...prev.onboarding,
          academicYear: u.academicYear || prev.onboarding.academicYear,
          branch: u.branch || prev.onboarding.branch,
        }
      }));
      showToast(role === 'admin' ? 'Admin login successful!' : 'Login successful!');
    }
    return res;
  };

  const registerWithApi = async (data: any) => {
    const res = await api.auth.register(data);
    if (res.success) {
      showToast('Registration successful!');
    }
    return res;
  };

  const login = (email: string, _pass: string, role: UserRole = 'student', year: AcademicYear = '3rd Year') => {
    const nameFromEmail = email.split('@')[0].replace('.', ' ');
    const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: formattedName || 'Bhagya',
      email,
      role,
      college: 'National Institute of Technology',
      branch: 'Computer Science & Engineering',
      academicYear: year,
      graduationYear: '2026'
    };
    setUser(newUser);
    setUserRole(role);
    setProfile(prev => ({
      ...prev,
      user: newUser,
      onboarding: { ...prev.onboarding, academicYear: year }
    }));
    showToast(`Welcome back, ${formattedName || 'Future Hire'}!`);
  };

  const register = (name: string, email: string, college: string, branch: string, year: AcademicYear) => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      role: 'student',
      college,
      branch,
      academicYear: year,
      graduationYear: '2026'
    };
    setUser(newUser);
    setUserRole('student');
    setProfile(prev => ({
      ...prev,
      user: newUser,
      onboardingCompleted: true,
      onboarding: {
        ...prev.onboarding,
        academicYear: year,
        branch
      }
    }));
    showToast(`Account created successfully! Welcome to PlacePath, ${name}.`);
  };

  const logout = () => {
    api.auth.logout().catch(() => {});
    tokenStorage.clear();
    setIsAuthenticated(false);
    localStorage.removeItem('placepath_user');
    localStorage.removeItem('placepath_profile');
    sessionStorage.removeItem('placepath_session');
    sessionStorage.removeItem('placepath_admin');
    window.location.href = '/login';
  };

  const completeOnboarding = (data: OnboardingData) => {
    setProfile(prev => ({
      ...prev,
      onboardingCompleted: true,
      onboarding: data
    }));
  };

  const updateCareerInterests = (interests: CareerArea[]) => {
    setProfile(prev => ({
      ...prev,
      onboarding: {
        ...prev.onboarding,
        careerInterests: interests
      }
    }));
  };

  const updateUser = (updated: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updated }));
    setProfile(prev => ({ ...prev, user: { ...prev.user, ...updated } }));
    showToast('Profile information updated!');
  };

  const updateProfile = (updated: Partial<StudentProfile>) => {
    setProfile(prev => ({ ...prev, ...updated }));
  };

  const toggleBookmark = (type: 'companies' | 'resources' | 'jobs', id: string) => {
    setBookmarks(prev => {
      const currentList = prev[type];
      const exists = currentList.includes(id);
      const updated = exists ? currentList.filter(item => item !== id) : [...currentList, id];
      showToast(exists ? 'Removed from bookmarks' : 'Saved to bookmarks!');
      return {
        ...prev,
        [type]: updated
      };
    });
  };

  const isBookmarked = (type: 'companies' | 'resources' | 'jobs', id: string) => {
    return bookmarks[type].includes(id);
  };

  const recordResourceClick = (resource: ResourceItem) => {
    setProfile(prev => {
      const currentScores = { ...prev.interestScores };
      resource.tags.forEach(tag => {
        currentScores[tag] = (currentScores[tag] || 0) + 1;
      });
      return {
        ...prev,
        interestScores: currentScores,
        recentActivities: [
          {
            id: `act_${Date.now()}`,
            type: 'resource_click',
            title: `Explored ${resource.title}`,
            topic: resource.category,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          },
          ...prev.recentActivities.slice(0, 9)
        ]
      };
    });
  };

  const recordCompanyView = (company: Company) => {
    setProfile(prev => ({
      ...prev,
      recentActivities: [
        {
          id: `act_${Date.now()}`,
          type: 'company_view',
          title: `Prepared for ${company.name}`,
          topic: company.industry,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev.recentActivities.slice(0, 9)
      ]
    }));
  };

  const getAttemptedQIDs = (topic: string): string[] => {
    const key = topic.trim();
    return attemptedQIDsMap[key] || [];
  };

  const recordAttemptedQIDs = (topic: string, qids: string[]) => {
    const key = topic.trim();
    setAttemptedQIDsMap(prev => {
      const current = prev[key] || [];
      const updated = Array.from(new Set([...current, ...qids]));
      return { ...prev, [key]: updated };
    });
  };

  const resetAttemptedQIDs = (topic: string) => {
    const key = topic.trim();
    setAttemptedQIDsMap(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
    showToast(`Reset question history for topic "${topic}". You can practice all questions again!`);
  };

  const recordQuizResult = (attempt: QuizAttempt) => {
    setQuizAttempts(prev => [attempt, ...prev]);

    setProfile(prev => {
      const updatedXp = prev.xp + 50;
      const updatedWeak = Array.from(new Set([...prev.weakTopics, ...attempt.weakTopics])).filter(
        t => !attempt.strongTopics.includes(t)
      );
      const updatedStrong = Array.from(new Set([...prev.strongTopics, ...attempt.strongTopics]));

      return {
        ...prev,
        xp: updatedXp,
        level: Math.floor(updatedXp / 400) + 1,
        weakTopics: updatedWeak,
        strongTopics: updatedStrong,
        recentActivities: [
          {
            id: `act_${Date.now()}`,
            type: 'quiz_attempt',
            title: `Completed ${attempt.topic} Quiz (${attempt.score}/${attempt.questionCount})`,
            topic: attempt.topic,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          },
          ...prev.recentActivities.slice(0, 9)
        ]
      };
    });
  };

  const bestQuizScore = quizAttempts.reduce((max, a) => Math.max(max, a.accuracy), 0);

  const togglePrepTaskCompleted = (taskId: string) => {
    setCompletedPrepTasks(prev => {
      const exists = prev.includes(taskId);
      const updated = exists ? prev.filter(id => id !== taskId) : [...prev, taskId];
      showToast(exists ? 'Task marked incomplete' : 'Great job! Preparation task completed 🎉');
      return updated;
    });
  };

  const getPrepProgressPercentage = (_year?: AcademicYear): number => {
    const totalKnownTasks = 16;
    const completedCount = completedPrepTasks.length;
    return Math.min(100, Math.round((completedCount / totalKnownTasks) * 100));
  };

  const addCalendarTask = (task: Omit<CalendarTask, 'id' | 'completed'>) => {
    const newTask: CalendarTask = {
      ...task,
      id: `cal_${Date.now()}`,
      completed: false
    };
    setCalendarTasks(prev => [newTask, ...prev]);
    showToast(`Task "${task.title}" added to your calendar!`);
  };

  const toggleCalendarTaskCompleted = (id: string) => {
    setCalendarTasks(prev => prev.map(t => {
      if (t.id === id) {
        const updated = !t.completed;
        if (updated) showToast('Task completed! Daily streak progress updated.');
        return { ...t, completed: updated };
      }
      return t;
    }));
  };

  const deleteCalendarTask = (id: string) => {
    setCalendarTasks(prev => prev.filter(t => t.id !== id));
    showToast('Task removed from calendar.');
  };

  const toggleCourseStatus = (courseId: string) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const nextCompleted = !c.completed;
        const nextProgress = nextCompleted ? 100 : 0;
        
        if (nextCompleted && c.skillsGained.length > 0) {
          setResumeSyncPrompt({
            isOpen: true,
            courseTitle: c.title,
            skillsToSync: c.skillsGained
          });
        }

        return { ...c, completed: nextCompleted, progress: nextProgress };
      }
      return c;
    }));
  };

  const closeResumeSyncPrompt = () => setResumeSyncPrompt(null);

  const confirmResumeSyncPrompt = () => {
    if (resumeSyncPrompt) {
      updateResumeSkills(resumeSyncPrompt.skillsToSync);
      setResumeSyncPrompt(null);
      showToast(`Updated ATS Resume skills with ${resumeSyncPrompt.skillsToSync.join(', ')}!`);
    }
  };

  const toggleCodingProblemSolved = (problemId: string) => {
    setCodingProblems(prev => prev.map(p => {
      if (p.id === problemId) {
        return { ...p, solved: !p.solved };
      }
      return p;
    }));
  };

  const toggleInterviewQuestionCompleted = (questionId: string) => {
    setInterviewQuestions(prev => prev.map(q => {
      if (q.id === questionId) {
        return { ...q, completed: !q.completed };
      }
      return q;
    }));
  };

  const updateResume = (data: Partial<ResumeData>) => {
    setResumeData(prev => ({ ...prev, ...data }));
  };

  const updateResumeSkills = (newSkills: Skill[]) => {
    setResumeData(prev => {
      const merged = Array.from(new Set([...prev.skills, ...newSkills]));
      return { ...prev, skills: merged };
    });
  };

  const addApplication = (company: string, role: string, salary?: string) => {
    const newApp: ApplicationItem = {
      id: `app_${Date.now()}`,
      company,
      role,
      status: 'Applied',
      dateApplied: new Date().toISOString().split('T')[0],
      notes: 'Applied via PlacePath Job Portal',
      salary
    };
    setApplications(prev => [newApp, ...prev]);
    showToast(`Application submitted for ${role} at ${company}!`);
  };

  const updateApplicationStatus = (id: string, status: ApplicationItem['status']) => {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, status } : app));
    showToast(`Application status updated to ${status}!`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <PlacePathContext.Provider
      value={{
        userRole,
        switchRole,
        switchAcademicYear,
        isAuthenticated,
        authLoading,
        user,
        profile,
        updateUser,
        updateProfile,
        login,
        register,
        loginWithApi,
        registerWithApi,
        logout,
        completeOnboarding,
        updateCareerInterests,
        companies,
        resources,
        questions,
        courses,
        codingProblems,
        interviewQuestions,
        jobs,
        applications,
        achievements,
        notifications,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        recordResourceClick,
        recordCompanyView,
        quizAttempts,
        recordQuizResult,
        getAttemptedQIDs,
        recordAttemptedQIDs,
        resetAttemptedQIDs,
        bestQuizScore,
        completedPrepTasks,
        togglePrepTaskCompleted,
        getPrepProgressPercentage,
        calendarTasks,
        addCalendarTask,
        toggleCalendarTaskCompleted,
        deleteCalendarTask,
        toggleCourseStatus,
        toggleCodingProblemSolved,
        toggleInterviewQuestionCompleted,
        resumeData,
        updateResume,
        updateResumeSkills,
        resumeSyncPrompt,
        closeResumeSyncPrompt,
        confirmResumeSyncPrompt,
        addApplication,
        updateApplicationStatus,
        darkMode,
        toggleDarkMode,
        markNotificationRead,
        toastMessage,
        showToast
      }}
    >
      {children}

      {/* GLOBAL TOAST NOTIFICATION BANNER */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2D1B2E] text-white px-5 py-3 rounded-2xl shadow-2xl border border-pink-500/30 flex items-center space-x-3 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EC4899] animate-pulse" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}
    </PlacePathContext.Provider>
  );
};

export const usePlacePath = () => {
  const context = useContext(PlacePathContext);
  if (!context) {
    throw new Error('usePlacePath must be used within a PlacePathProvider');
  }
  return context;
};
