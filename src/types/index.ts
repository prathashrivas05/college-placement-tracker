export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  rollNo: string;
  branch: string;
  graduationYear: number;
  cgpa: number;
  targetRole: string;
  avatarUrl?: string;
  streakDays: number;
  resumeScore: number; // 1-10
  testScores: TestScores;
  certifications: Certification[];
  mockInterviews: MockInterview[];
  targetCompanyIds: string[];
  badges: string[]; // badge ids
  trendHistory: TrendPoint[];
  optInLeaderboard: boolean;
}

export interface TestScores {
  quantitative: number; // 0-100 percentile
  logicalReasoning: number; // 0-100 percentile
  verbalAbility: number; // 0-100 percentile
  technicalDsa: number; // 0-100 score
  leetcodeRating: number; // e.g. 1540
  amcatScore: number; // e.g. 680 / 900
  hackerrankBadges: number; // count
}

export interface Certification {
  id: string;
  title: string;
  issuer: 'AWS' | 'Google Cloud' | 'Microsoft' | 'NPTEL' | 'Coursera' | 'HackerRank' | 'Meta' | 'Other';
  issueDate: string;
  credentialId: string;
  status: 'verified' | 'in_progress';
  matchedRoles: string[];
  matchedCompanies: string[];
}

export interface MockInterview {
  id: string;
  date: string;
  interviewer: string;
  role: string;
  technicalScore: number; // 0-10
  communicationScore: number; // 0-10
  problemSolvingScore: number; // 0-10
  behavioralScore: number; // 0-10
  compositeScore: number; // 0-10
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export interface CompanyBenchmark {
  id: string;
  name: string;
  industry: string;
  role: string;
  packageLpa: number;
  driveDate: string;
  daysUntilDrive: number;
  minCgpa: number;
  minAptitudePercentile: number;
  minLeetcode: number;
  minResumeScore: number; // 1-10
  minInterviewScore: number; // 1-10
  requiredCertsCount: number;
  requiredSkills: string[];
}

export interface ActionAlert {
  id: string;
  severity: 'urgent' | 'warning' | 'info';
  title: string;
  message: string;
  actionLabel: string;
  actionTab: 'tests' | 'resume' | 'certifications' | 'interviews' | 'companies';
  hoursEstimated?: number;
  companyId?: string;
  timestamp: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'resume' | 'tests' | 'certifications' | 'interviews' | 'streak';
  unlockedAt?: string;
}

export interface TrendPoint {
  period: string; // "90 days ago", "60 days ago", "30 days ago", "Current"
  daysAgo: number;
  readinessScore: number;
  resumeScore: number;
  testIndex: number;
  interviewScore: number;
}

export interface CohortStudent {
  id: string;
  name: string;
  rollNo: string;
  branch: string;
  cgpa: number;
  overallReadiness: number;
  resumeScore: number;
  testIndex: number;
  certCount: number;
  interviewScore: number;
  status: 'ready' | 'progressing' | 'at_risk';
  dreamCompany: string;
  targetRole: string;
}

export interface InterventionRecord {
  id: string;
  title: string;
  targetCriteria: string;
  cohortCount: number;
  scheduledDate: string;
  instructor: string;
  type: 'Aptitude Workshop' | 'DSA Bootcamp' | 'ATS Resume Clinic' | 'Mock Drive';
  status: 'scheduled' | 'completed';
}

export interface AlumniMentor {
  id: string;
  name: string;
  company: string;
  role: string;
  batch: string;
  linkedIn: string;
  availableFor: ('Mock Interview' | 'Resume Review' | 'Referral Query')[];
  avatarBg: string;
}
