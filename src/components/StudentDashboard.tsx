import React, { useState } from 'react';
import { StudentProfile, CompanyBenchmark, ActionAlert } from '../types';
import { calculateStudentReadiness, calculateCompanyGap } from '../services/readinessCalculator';
import { ReadinessGauge } from './ReadinessGauge';
import { TrendChart } from './TrendChart';
import { FileText, Award, CheckCircle2, AlertTriangle, ArrowRight, Clock, Building2, Flame, User, BookOpen, ChevronRight, Sparkles, Filter } from 'lucide-react';

interface StudentDashboardProps {
  student: StudentProfile;
  companies: CompanyBenchmark[];
  alerts: ActionAlert[];
  onNavigateTab: (tab: string) => void;
  onDismissAlert: (id: string) => void;
  selectedCompanyId: string;
  onSelectCompany: (companyId: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  companies,
  alerts,
  onNavigateTab,
  onDismissAlert,
  selectedCompanyId,
  onSelectCompany,
}) => {
  const readiness = calculateStudentReadiness(student);

  // If a company is selected, filter readiness according to that company
  const activeCompany = companies.find((c) => c.id === selectedCompanyId);
  const companyGap = activeCompany ? calculateCompanyGap(student, activeCompany) : null;
  const displayedScore = companyGap ? companyGap.matchScore : readiness.overallScore;
  const displayedTargetName = activeCompany ? activeCompany.name : 'All Target Companies';

  return (
    <div className="space-y-6">
      {/* Top Profile Summary Strip - Clean unboxed metadata with separators (frontend-design zero-pill rule) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
              <span>{student.branch}</span>
              <span aria-hidden="true">·</span>
              <span>Batch {student.graduationYear}</span>
              <span aria-hidden="true">·</span>
              <span>Roll #{student.rollNo}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-800">CGPA {student.cgpa.toFixed(2)}</span>
            </div>

            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Welcome back, {student.name}
              </h1>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-sm">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                <span>{student.streakDays}-Day Prep Streak</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-medium">
              Target Role: <span className="font-semibold text-slate-900">{student.targetRole}</span>
              <span className="mx-2 text-slate-300">|</span>
              Placement Season 2025–2026
            </p>
          </div>

          {/* Quick Action Button & Company Filter */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                Target Filter:
              </span>
              <select
                value={selectedCompanyId}
                onChange={(e) => onSelectCompany(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="all">Composite (All Companies)</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.role.split(' ')[0]})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Actionable Early-Warning Alerts Strip (From Paper Section 4.3 & 5.1.1) */}
      {alerts.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Actionable Early-Warning Alerts & Recruiter Cutoffs</span>
            </span>
            <span className="text-xs text-slate-400">{alerts.length} Active Notice{alerts.length > 1 ? 's' : ''}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                  alert.severity === 'urgent'
                    ? 'bg-rose-50/50 border-rose-200'
                    : alert.severity === 'warning'
                    ? 'bg-amber-50/50 border-amber-200'
                    : 'bg-blue-50/50 border-blue-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${
                      alert.severity === 'urgent' ? 'text-rose-700' :
                      alert.severity === 'warning' ? 'text-amber-800' : 'text-blue-800'
                    }`}>
                      {alert.title}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{alert.timestamp}</span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-medium mb-3">
                    {alert.message}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs">
                  <button
                    onClick={() => onNavigateTab(alert.actionTab)}
                    className="font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{alert.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDismissAlert(alert.id)}
                    className="text-[11px] text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    Acknowledge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Viewport Split: Central Readiness Gauge (Left 4 cols) + 4 Core Metrics & Company Cards (Right 8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Readiness Meter Gauge */}
        <div className="lg:col-span-5 space-y-4">
          <ReadinessGauge
            score={displayedScore}
            size={240}
            targetCompany={displayedTargetName}
          />

          {/* Core breakdown progress bars */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3.5">
            <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              4-Pillar Readiness Composition
            </h3>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">ATS Resume Compliance</span>
                <span className="font-mono text-slate-900 font-bold">{student.resumeScore}/10 ({readiness.categoryScores.resume}%)</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${readiness.categoryScores.resume}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">Test Readiness Index</span>
                <span className="font-mono text-slate-900 font-bold">{readiness.categoryScores.tests}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${readiness.categoryScores.tests}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">Industry Certifications</span>
                <span className="font-mono text-slate-900 font-bold">{readiness.categoryScores.certifications}% ({student.certifications.length} Credentials)</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-600 rounded-full transition-all duration-500"
                  style={{ width: `${readiness.categoryScores.certifications}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">Mock Interview Score</span>
                <span className="font-mono text-slate-900 font-bold">{readiness.categoryScores.interview}% ({student.mockInterviews[0]?.compositeScore || 8.0}/10)</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${readiness.categoryScores.interview}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: 4 Interactive Metric Launchpad Cards & Trend Graph */}
        <div className="lg:col-span-7 space-y-6">
          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1: Resume */}
            <div
              onClick={() => onNavigateTab('resume')}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">ATS Resume Score</span>
                <FileText className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono tabular-nums text-slate-900">
                  {student.resumeScore.toFixed(1)}
                </span>
                <span className="text-sm font-semibold text-slate-400">/10.0</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Keyword density 84% · 3 verified projects · 2 metrics missing
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                <span>Run Live ATS Audit</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Card 2: Tests */}
            <div
              onClick={() => onNavigateTab('tests')}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Test Readiness</span>
                <Award className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono tabular-nums text-slate-900">
                  {readiness.categoryScores.tests}%
                </span>
                <span className="text-sm font-semibold text-slate-400">Composite</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                LeetCode: {student.testScores.leetcodeRating} · Quant: {student.testScores.quantitative}%ile
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                <span>Log AMCAT/LeetCode Scores</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Card 3: Certifications */}
            <div
              onClick={() => onNavigateTab('certifications')}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Certifications</span>
                <CheckCircle2 className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono tabular-nums text-slate-900">
                  {student.certifications.length}
                </span>
                <span className="text-sm font-semibold text-slate-400">Verified</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                AWS Solutions Architect · GCP Digital Leader · NPTEL
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                <span>View Credentials & Mappings</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Card 4: Mock Interview */}
            <div
              onClick={() => onNavigateTab('interviews')}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Mock Interview</span>
                <Sparkles className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono tabular-nums text-slate-900">
                  {student.mockInterviews[0]?.compositeScore || 8.1}
                </span>
                <span className="text-sm font-semibold text-slate-400">/10.0</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Tech 8.0 · Comm 8.5 · Problem Solving 7.5
              </p>
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                <span>Practice Simulator</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Trend Chart Component */}
          <TrendChart trendHistory={student.trendHistory} />
        </div>
      </div>

      {/* Target Company Fast-View Carousel Strip */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Target Company Drive Clearance Watchlist
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Selection cutoffs defined by Ms. Krishna Faudjar (TPO) for upcoming recruitment rounds
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('companies')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
          >
            <span>View All Company Gaps</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {companies.slice(0, 3).map((comp) => {
            const gap = calculateCompanyGap(student, comp);
            return (
              <div
                key={comp.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-slate-900">{comp.name}</span>
                    <span className="font-mono font-semibold text-blue-700">₹{comp.packageLpa} LPA</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mb-2">{comp.role}</div>

                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Readiness Match</span>
                    <span className="font-mono font-bold text-slate-900">{gap.matchScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${gap.matchScore >= 80 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${gap.matchScore}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {comp.daysUntilDrive} days
                  </span>
                  <button
                    onClick={() => {
                      onSelectCompany(comp.id);
                      onNavigateTab('companies');
                    }}
                    className="font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    View Criteria →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
