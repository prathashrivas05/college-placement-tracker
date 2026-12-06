/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StudentDashboard } from './components/StudentDashboard';
import { AtsResumeScorer } from './components/AtsResumeScorer';
import { TestReadinessTracker } from './components/TestReadinessTracker';
import { CertificationTracker } from './components/CertificationTracker';
import { MockInterviewModule } from './components/MockInterviewModule';
import { CompanyTargeting } from './components/CompanyTargeting';
import { GamificationHub } from './components/GamificationHub';
import { TpoPortal } from './components/TpoPortal';
import { AlumniNetworkModal } from './components/AlumniNetworkModal';
import {
  initialStudentProfile,
  initialCompanyBenchmarks,
  initialAlerts,
  initialCohortStudents,
  initialInterventions,
} from './data/initialData';
import { StudentProfile, CompanyBenchmark, ActionAlert, Certification, MockInterview, TestScores, CohortStudent, InterventionRecord } from './types';
import { Users, Award, RefreshCw, Flame, BookOpen } from 'lucide-react';

const STORAGE_KEY_STUDENT = 'cpt_student_profile_v2';
const STORAGE_KEY_COMPANIES = 'cpt_companies_v2';
const STORAGE_KEY_ALERTS = 'cpt_alerts_v2';
const STORAGE_KEY_COHORT = 'cpt_cohort_v2';
const STORAGE_KEY_INTERVENTIONS = 'cpt_interventions_v2';

export default function App() {
  // Clear any legacy cached data containing personal names
  useEffect(() => {
    try {
      localStorage.removeItem('cpt_student_profile_v1');
      localStorage.removeItem('cpt_cohort_v1');
    } catch {}
  }, []);

  // State Initialization with local storage fallback
  const [student, setStudent] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STUDENT);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.id !== 'std_candidate_01') {
          return initialStudentProfile;
        }
        return parsed;
      }
      return initialStudentProfile;
    } catch {
      return initialStudentProfile;
    }
  });

  const [companies, setCompanies] = useState<CompanyBenchmark[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPANIES);
      return saved ? JSON.parse(saved) : initialCompanyBenchmarks;
    } catch {
      return initialCompanyBenchmarks;
    }
  });

  const [alerts, setAlerts] = useState<ActionAlert[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ALERTS);
      return saved ? JSON.parse(saved) : initialAlerts;
    } catch {
      return initialAlerts;
    }
  });

  const [cohort, setCohort] = useState<CohortStudent[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COHORT);
      return saved ? JSON.parse(saved) : initialCohortStudents;
    } catch {
      return initialCohortStudents;
    }
  });

  const [interventions, setInterventions] = useState<InterventionRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_INTERVENTIONS);
      return saved ? JSON.parse(saved) : initialInterventions;
    } catch {
      return initialInterventions;
    }
  });

  const [portalMode, setPortalMode] = useState<'student' | 'tpo'>('student');
  const [currentTab, setCurrentTab] = useState<string>('overview');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState<string>('all');
  const [isAlumniModalOpen, setIsAlumniModalOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STUDENT, JSON.stringify(student));
    } catch {}
  }, [student]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMPANIES, JSON.stringify(companies));
    } catch {}
  }, [companies]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ALERTS, JSON.stringify(alerts));
    } catch {}
  }, [alerts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COHORT, JSON.stringify(cohort));
    } catch {}
  }, [cohort]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INTERVENTIONS, JSON.stringify(interventions));
    } catch {}
  }, [interventions]);

  // Handlers for Student State updates
  const handleUpdateResumeScore = (newScore: number) => {
    setStudent((prev) => {
      const updated = { ...prev, resumeScore: newScore };
      // Check if unlocked ATS Master badge
      if (newScore >= 8.0 && !prev.badges.includes('badge_ats_master')) {
        updated.badges = [...prev.badges, 'badge_ats_master'];
      }
      return updated;
    });

    // Update student in cohort roster
    setCohort((prev) =>
      prev.map((s) => (s.name === student.name ? { ...s, resumeScore: newScore } : s))
    );
  };

  const handleUpdateTestScores = (newScores: TestScores) => {
    setStudent((prev) => ({
      ...prev,
      testScores: newScores,
    }));
  };

  const handleAddCertification = (newCert: Certification) => {
    setStudent((prev) => {
      const updated = {
        ...prev,
        certifications: [newCert, ...prev.certifications],
      };
      if (!prev.badges.includes('badge_cloud_architect')) {
        updated.badges = [...prev.badges, 'badge_cloud_architect'];
      }
      return updated;
    });
  };

  const handleAddMockInterview = (newInterview: MockInterview) => {
    setStudent((prev) => ({
      ...prev,
      mockInterviews: [newInterview, ...prev.mockInterviews],
    }));
  };

  const handleIncrementStreak = () => {
    setStudent((prev) => ({
      ...prev,
      streakDays: prev.streakDays + 1,
    }));
  };

  const handleToggleOptInLeaderboard = () => {
    setStudent((prev) => ({
      ...prev,
      optInLeaderboard: !prev.optInLeaderboard,
    }));
  };

  const handleDismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleResetData = () => {
    if (window.confirm('Reset all sample student and TPO data to defaults?')) {
      setStudent(initialStudentProfile);
      setCompanies(initialCompanyBenchmarks);
      setAlerts(initialAlerts);
      setCohort(initialCohortStudents);
      setInterventions(initialInterventions);
      localStorage.clear();
    }
  };

  const handleTogglePortal = () => {
    if (portalMode === 'student') {
      setPortalMode('tpo');
      setCurrentTab('cohort_overview');
    } else {
      setPortalMode('student');
      setCurrentTab('overview');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900">
      {/* Top Navbar adhering to 3-zone contract */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
        portalMode={portalMode}
        onTogglePortal={handleTogglePortal}
        studentName={student.name}
      />

      {/* Main Viewport Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {portalMode === 'tpo' ? (
          <TpoPortal
            cohort={cohort}
            companies={companies}
            interventions={interventions}
            onAddIntervention={(inv) => setInterventions([inv, ...interventions])}
            onUpdateCompanyBenchmark={(b) => {
              setCompanies((prev) => prev.map((c) => (c.id === b.id ? b : c)));
            }}
          />
        ) : (
          <div>
            {currentTab === 'overview' && (
              <StudentDashboard
                student={student}
                companies={companies}
                alerts={alerts}
                onNavigateTab={(tab) => setCurrentTab(tab)}
                onDismissAlert={handleDismissAlert}
                selectedCompanyId={selectedCompanyFilter}
                onSelectCompany={(id) => setSelectedCompanyFilter(id)}
              />
            )}

            {currentTab === 'resume' && (
              <AtsResumeScorer
                currentResumeScore={student.resumeScore}
                onUpdateResumeScore={handleUpdateResumeScore}
                targetRole={student.targetRole}
              />
            )}

            {currentTab === 'tests' && (
              <TestReadinessTracker
                testScores={student.testScores}
                onUpdateScores={handleUpdateTestScores}
                companies={companies}
              />
            )}

            {currentTab === 'certifications' && (
              <CertificationTracker
                certifications={student.certifications}
                onAddCertification={handleAddCertification}
              />
            )}

            {currentTab === 'interviews' && (
              <MockInterviewModule
                mockInterviews={student.mockInterviews}
                onAddMockInterview={handleAddMockInterview}
              />
            )}

            {currentTab === 'companies' && (
              <CompanyTargeting
                companies={companies}
                student={student}
                selectedCompanyId={selectedCompanyFilter}
                onSelectCompany={(id) => setSelectedCompanyFilter(id)}
                onNavigateTab={(tab) => setCurrentTab(tab)}
              />
            )}

            {currentTab === 'gamification' && (
              <GamificationHub
                student={student}
                cohort={cohort}
                onToggleOptInLeaderboard={handleToggleOptInLeaderboard}
                onIncrementStreak={handleIncrementStreak}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer / Institutional Attribution (Research paper credit) */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-700">College Placement Tracker (CPT)</span>
            <span aria-hidden="true">·</span>
            <span>Academic Year 2025–2026</span>
            <span aria-hidden="true">·</span>
            <span>Research Paper Project</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsAlumniModalOpen(true)}
              className="font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Alumni Mentorship Network</span>
            </button>

            <button
              onClick={() => setCurrentTab('gamification')}
              className="font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>Leaderboard & Badges</span>
            </button>

            <button
              onClick={handleResetData}
              className="text-slate-400 hover:text-slate-600 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Demo State</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 text-[11px] text-slate-400">
          Integrated Student Placement Readiness Platform · Academic Year 2025–2026 · Submitted to: Ms. Krishna Faudjar
        </div>
      </footer>

      {/* Alumni Network Modal (Section 8.3) */}
      <AlumniNetworkModal
        isOpen={isAlumniModalOpen}
        onClose={() => setIsAlumniModalOpen(false)}
        targetCompany={selectedCompanyFilter}
      />
    </div>
  );
}
