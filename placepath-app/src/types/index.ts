export type UserRole = 'student' | 'tpo' | 'recruiter' | 'admin';

export type AcademicYear = '1st Year' | '2nd Year' | '3rd Year' | '4th Year';

export type CareerArea = 
  | 'Software Development'
  | 'Data Analytics'
  | 'Data Science'
  | 'AI/ML'
  | 'Cloud Computing'
  | 'DevOps'
  | 'Cyber Security'
  | 'Business Analysis'
  | 'Product Management'
  | 'UI/UX'
  | 'Testing / QA'
  | 'Networking'
  | 'Database Administration'
  | 'Consulting'
  | 'Finance'
  | 'Government Jobs'
  | "I'm still exploring";

export type Skill = 
  | 'Python'
  | 'Java'
  | 'C++'
  | 'JavaScript'
  | 'SQL'
  | 'DSA'
  | 'Web Development'
  | 'Cloud'
  | 'DevOps'
  | 'AI/ML'
  | 'Aptitude'
  | 'Communication'
  | 'DBMS'
  | 'Operating Systems'
  | 'Computer Networks'
  | 'OOP'
  | 'Excel'
  | 'Power BI'
  | 'Tableau'
  | 'Statistics';

export type PlacementGoal = 
  | 'Internship'
  | 'Product Company'
  | 'Service Company'
  | 'Government Job'
  | 'Higher Studies'
  | 'Startup'
  | 'Not Sure';

export type DailyStudyLimit = '30 minutes' | '1 hour' | '2 hours' | '3+ hours';

export type QuizSource = 
  | 'IndiaBIX'
  | 'Testbook'
  | 'Unstop'
  | 'NPTEL'
  | 'SWAYAM'
  | 'GeeksforGeeks'
  | 'LeetCode'
  | 'CodeChef'
  | 'Codeforces'
  | 'PrepInsta'
  | 'PlacementPreparation.io'
  | 'PlacePath Original';

export interface User {
  id: string;
  name: string;
  fullName?: string;
  studentId?: string;
  email: string;
  role: UserRole;
  college?: string;
  branch?: string;
  academicYear?: AcademicYear;
  graduationYear?: string;
  cgpa?: number;
  phone?: string;
  avatar?: string;
}

export interface OnboardingData {
  academicYear: AcademicYear;
  branch: string;
  careerInterests: CareerArea[];
  selectedSkills: Skill[];
  targetCompanies: string[];
  dailyStudyTime: DailyStudyLimit;
  placementGoal: PlacementGoal;
  experienceLevel?: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subtopic?: string;
  source?: QuizSource;
  careerInterestMatch?: CareerArea[];
}

export interface QuizAttempt {
  id: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  questionCount: number;
  score: number;
  accuracy: number;
  timeSpentSeconds: number;
  weakTopics: string[];
  strongTopics: string[];
  date: string;
  source?: QuizSource;
}

export interface InterestScores {
  [key: string]: number;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  category: string;
  difficulty: string;
  duration: string;
  skillsGained: Skill[];
  description: string;
  logo: string;
  officialUrl: string;
  progress: number;
  completed: boolean;
  certificateUrl?: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  category: 'DSA' | 'Arrays' | 'Strings' | 'Linked Lists' | 'Trees' | 'Graphs' | 'Dynamic Programming' | 'SQL' | 'Python' | 'Java' | 'C++' | 'JavaScript';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  platform: 'LeetCode' | 'GeeksforGeeks' | 'CodeChef' | 'Codeforces';
  url: string;
  solved: boolean;
  tags: string[];
}

export interface InterviewQuestionItem {
  id: string;
  question: string;
  answer: string;
  type: 'HR' | 'Technical' | 'Behavioral';
  category: string;
  companyTag?: string;
  completed: boolean;
}

export interface RoadmapItem {
  id: string;
  year: AcademicYear;
  category: string;
  title: string;
  description: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  estimatedHours: number;
  skills: string[];
  resourcesLink?: string;
}

export interface StudentProfile {
  user: User;
  onboardingCompleted: boolean;
  onboarding: OnboardingData;
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  readinessScore: number;
  codingScore: number;
  aptitudeScore: number;
  interviewScore: number;
  resumeScore: number;
  weakTopics: string[];
  strongTopics: string[];
  interestScores: InterestScores;
  recentActivities: {
    id: string;
    type: 'resource_click' | 'course_view' | 'quiz_attempt' | 'company_view' | 'course_completed';
    title: string;
    topic: string;
    timestamp: string;
  }[];
}

export interface RecommendationItem {
  id: string;
  title: string;
  type: 'quiz' | 'resource' | 'interview' | 'coding' | 'company' | 'course';
  topic: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  reason: string;
  score: number;
  badge?: string;
  link: string;
  targetId?: string;
}

export interface CompanyRoadmapStep {
  step: number;
  title: string;
  duration: string;
  description: string;
  keyTopics: string[];
  recommendedAction: string;
}

export interface CompanyQualifications {
  minCgpa: number | string;
  allowedBacklogs: string;
  eligibleBranches: string[];
  degreesAccepted: string[];
  graduationYears: string[];
  requiredSkills: string[];
  certifications?: string[];
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  packageRange: string;
  location: string;
  eligibility: string;
  skills: string[];
  description: string;
  recruitmentProcess: string[];
  aptitudePattern: string;
  codingPattern: string;
  technicalPattern: string;
  hrPattern: string;
  previousQuestions: string[];
  syllabus: string[];
  officialCareerUrl: string;
  companyOverview?: string;
  mainFocus?: string;
  domain?: string;
  qualifications?: CompanyQualifications;
  roadmap?: CompanyRoadmapStep[];
}

export interface ResourceItem {
  id: string;
  title: string;
  provider: string;
  category: 
    | 'Jobs & Internships' 
    | 'Government / Competitive Exams' 
    | 'Courses & Certifications' 
    | 'Coding' 
    | 'Interview Preparation' 
    | 'Learning / Career';
  difficulty: string;
  description: string;
  usefulFor: string;
  logo: string;
  officialUrl: string;
  tags: string[];
}

export interface JobOpportunity {
  id: string;
  company: string;
  logo: string;
  role: string;
  location: string;
  eligibility: string;
  salary: string;
  deadline: string;
  type: 'Job' | 'Internship' | 'Hackathon' | 'Drive';
  applyUrl: string;
  tags: string[];
}

export interface ApplicationItem {
  id: string;
  company: string;
  role: string;
  status: 'Saved' | 'Applied' | 'Assessment' | 'Interview' | 'Selected' | 'Rejected' | 'Offer';
  dateApplied: string;
  notes: string;
  salary?: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  branch: string;
  academicYear: string;
  summary: string;
  skills: string[];
  education: {
    institution: string;
    degree: string;
    year: string;
    cgpa: string;
  }[];
  projects: {
    title: string;
    techStack: string;
    description: string;
    link?: string;
  }[];
  experience: {
    role: string;
    company: string;
    duration: string;
    highlights: string;
  }[];
  certificates: string[];
  achievements: string[];
  github?: string;
  linkedin?: string;
  template: 'modern' | 'professional' | 'minimal' | 'ats';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'quiz' | 'company' | 'job' | 'badge' | 'course';
}
