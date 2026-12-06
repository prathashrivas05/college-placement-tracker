import { StudentProfile, CompanyBenchmark } from '../types';

export interface ReadinessBreakdown {
  overallScore: number; // 0-100
  status: 'ready' | 'progressing' | 'at_risk';
  statusLabel: string;
  categoryScores: {
    resume: number; // 0-100
    tests: number; // 0-100
    certifications: number; // 0-100
    interview: number; // 0-100
  };
}

export interface CompanyReadinessGap {
  company: CompanyBenchmark;
  matchScore: number; // 0-100
  status: 'ready' | 'progressing' | 'at_risk';
  isEligible: boolean;
  gaps: {
    metric: string;
    studentValue: string | number;
    requiredValue: string | number;
    cleared: boolean;
    differenceText?: string;
    suggestedHours?: number;
  }[];
}

export function calculateTestIndex(testScores: StudentProfile['testScores']): number {
  // Quantitative: 25%, Logical: 20%, Verbal: 15%, Technical/DSA: 20%, LeetCode: 20%
  const leetcodeNorm = Math.min(100, Math.max(0, ((testScores.leetcodeRating - 1200) / 600) * 100));
  const composite = 
    (testScores.quantitative * 0.25) +
    (testScores.logicalReasoning * 0.20) +
    (testScores.verbalAbility * 0.15) +
    (testScores.technicalDsa * 0.20) +
    (leetcodeNorm * 0.20);
  return Math.min(100, Math.max(0, Math.round(composite)));
}

export function calculateInterviewScore(mockInterviews: StudentProfile['mockInterviews']): number {
  if (!mockInterviews || mockInterviews.length === 0) return 6.0;
  const avg = mockInterviews.reduce((acc, curr) => acc + curr.compositeScore, 0) / mockInterviews.length;
  return Math.round(avg * 10) / 10;
}

export function calculateCertificationsScore(certifications: StudentProfile['certifications']): number {
  const verifiedCount = certifications.filter(c => c.status === 'verified').length;
  // 3+ verified certs = 100%, 2 = 80%, 1 = 60%, 0 = 30%
  if (verifiedCount >= 3) return 100;
  if (verifiedCount === 2) return 80;
  if (verifiedCount === 1) return 60;
  return 35;
}

export function calculateStudentReadiness(student: StudentProfile): ReadinessBreakdown {
  const resumeNorm = Math.min(100, student.resumeScore * 10);
  const testIndex = calculateTestIndex(student.testScores);
  const certNorm = calculateCertificationsScore(student.certifications);
  const interviewNorm = Math.min(100, calculateInterviewScore(student.mockInterviews) * 10);

  // Overall weights: Resume 25%, Tests 35%, Certifications 15%, Interview 25%
  const overall = (resumeNorm * 0.25) + (testIndex * 0.35) + (certNorm * 0.15) + (interviewNorm * 0.25);
  const overallScore = Math.round(overall);

  let status: 'ready' | 'progressing' | 'at_risk' = 'progressing';
  let statusLabel = 'Progressing (On Track)';
  if (overallScore >= 80) {
    status = 'ready';
    statusLabel = 'Placement Ready';
  } else if (overallScore < 60) {
    status = 'at_risk';
    statusLabel = 'Needs Immediate Attention';
  }

  return {
    overallScore,
    status,
    statusLabel,
    categoryScores: {
      resume: Math.round(resumeNorm),
      tests: testIndex,
      certifications: Math.round(certNorm),
      interview: Math.round(interviewNorm),
    }
  };
}

export function calculateCompanyGap(student: StudentProfile, company: CompanyBenchmark): CompanyReadinessGap {
  const gaps: CompanyReadinessGap['gaps'] = [];
  let clearedCount = 0;
  const totalCriteria = 5;

  // 1. CGPA
  const cgpaCleared = student.cgpa >= company.minCgpa;
  if (cgpaCleared) clearedCount++;
  gaps.push({
    metric: 'Academic CGPA',
    studentValue: student.cgpa.toFixed(2),
    requiredValue: company.minCgpa.toFixed(1),
    cleared: cgpaCleared,
    differenceText: cgpaCleared ? 'Cleared' : `Gap of ${(company.minCgpa - student.cgpa).toFixed(2)} CGPA`,
  });

  // 2. Aptitude Percentile
  const aptCleared = student.testScores.quantitative >= company.minAptitudePercentile;
  if (aptCleared) clearedCount++;
  const aptDiff = company.minAptitudePercentile - student.testScores.quantitative;
  gaps.push({
    metric: 'Quantitative Aptitude',
    studentValue: `${student.testScores.quantitative}th %ile`,
    requiredValue: `${company.minAptitudePercentile}th %ile`,
    cleared: aptCleared,
    differenceText: aptCleared ? 'Cleared' : `Short by ${aptDiff} percentile points`,
    suggestedHours: aptCleared ? 0 : Math.max(6, aptDiff * 2),
  });

  // 3. LeetCode / Coding Rating
  const codingCleared = student.testScores.leetcodeRating >= company.minLeetcode;
  if (codingCleared) clearedCount++;
  const codingDiff = company.minLeetcode - student.testScores.leetcodeRating;
  gaps.push({
    metric: 'LeetCode / Coding Benchmark',
    studentValue: student.testScores.leetcodeRating,
    requiredValue: company.minLeetcode,
    cleared: codingCleared,
    differenceText: codingCleared ? 'Cleared' : `Need +${codingDiff} rating points (~${Math.ceil(codingDiff / 30)} problems)`,
    suggestedHours: codingCleared ? 0 : Math.max(8, Math.ceil(codingDiff / 10)),
  });

  // 4. ATS Resume Score
  const resumeCleared = student.resumeScore >= company.minResumeScore;
  if (resumeCleared) clearedCount++;
  gaps.push({
    metric: 'ATS Resume Score',
    studentValue: `${student.resumeScore}/10`,
    requiredValue: `${company.minResumeScore}/10`,
    cleared: resumeCleared,
    differenceText: resumeCleared ? 'Cleared' : `Short by ${(company.minResumeScore - student.resumeScore).toFixed(1)} pts`,
    suggestedHours: resumeCleared ? 0 : 4,
  });

  // 5. Certifications
  const verifiedCerts = student.certifications.filter(c => c.status === 'verified').length;
  const certsCleared = verifiedCerts >= company.requiredCertsCount;
  if (certsCleared) clearedCount++;
  gaps.push({
    metric: 'Verified Certifications',
    studentValue: `${verifiedCerts} Verified`,
    requiredValue: `${company.requiredCertsCount} Required`,
    cleared: certsCleared,
    differenceText: certsCleared ? 'Cleared' : `Need ${company.requiredCertsCount - verifiedCerts} more domain credential`,
    suggestedHours: certsCleared ? 0 : 20,
  });

  // Match score calculated across weighted compliance
  const matchScore = Math.round((clearedCount / totalCriteria) * 100);
  const isEligible = clearedCount === totalCriteria;

  let status: 'ready' | 'progressing' | 'at_risk' = 'progressing';
  if (matchScore >= 80) status = 'ready';
  else if (matchScore < 60) status = 'at_risk';

  return {
    company,
    matchScore,
    status,
    isEligible,
    gaps,
  };
}
