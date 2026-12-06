import React, { useState } from 'react';
import { CohortStudent, CompanyBenchmark, InterventionRecord } from '../types';
import { Users, Building2, AlertTriangle, CheckCircle2, TrendingUp, Calendar, FileSpreadsheet, Plus, Filter, Search, Printer, Sliders } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TpoPortalProps {
  cohort: CohortStudent[];
  companies: CompanyBenchmark[];
  interventions: InterventionRecord[];
  onAddIntervention: (intervention: InterventionRecord) => void;
  onUpdateCompanyBenchmark: (benchmark: CompanyBenchmark) => void;
}

export const TpoPortal: React.FC<TpoPortalProps> = ({
  cohort,
  companies,
  interventions,
  onAddIntervention,
  onUpdateCompanyBenchmark,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'eligibility' | 'interventions' | 'benchmarks' | 'report'>('overview');
  const [selectedDriveCompany, setSelectedDriveCompany] = useState<string>('google');
  const [branchFilter, setBranchFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Intervention modal
  const [showInterventionModal, setShowInterventionModal] = useState(false);
  const [invTitle, setInvTitle] = useState('');
  const [invTarget, setInvTarget] = useState('Quantitative Aptitude < 70th Percentile');
  const [invType, setInvType] = useState<InterventionRecord['type']>('Aptitude Workshop');
  const [invDate, setInvDate] = useState('2026-10-28 16:00');
  const [invInstructor, setInvInstructor] = useState('Training & Placement Cell Specialized Faculty');

  // Benchmark editor
  const [editingCompany, setEditingCompany] = useState<CompanyBenchmark | null>(null);

  // Filter cohort
  const filteredCohort = cohort.filter((student) => {
    const matchesBranch = branchFilter === 'all' || student.branch.toLowerCase().includes(branchFilter.toLowerCase());
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || student.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBranch && matchesSearch;
  });

  // Calculate stats
  const totalCount = cohort.length;
  const readyCount = cohort.filter(s => s.overallReadiness >= 80).length;
  const progressingCount = cohort.filter(s => s.overallReadiness >= 60 && s.overallReadiness < 80).length;
  const atRiskCount = cohort.filter(s => s.overallReadiness < 60).length;
  const avgReadiness = Math.round(cohort.reduce((acc, s) => acc + s.overallReadiness, 0) / (totalCount || 1));

  // Eligibility for selected company
  const driveCompany = companies.find(c => c.id === selectedDriveCompany) || companies[0];
  const eligibleStudents = cohort.filter(s => {
    return (
      s.cgpa >= driveCompany.minCgpa &&
      s.testIndex >= driveCompany.minAptitudePercentile &&
      s.resumeScore >= driveCompany.minResumeScore
    );
  });

  const handleCreateIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invTitle.trim()) return;

    const newInv: InterventionRecord = {
      id: `inv_${Date.now()}`,
      title: invTitle.trim(),
      targetCriteria: invTarget,
      cohortCount: Math.floor(Math.random() * 40) + 35,
      scheduledDate: invDate,
      instructor: invInstructor,
      type: invType,
      status: 'scheduled',
    };

    onAddIntervention(newInv);
    setShowInterventionModal(false);
    setInvTitle('');
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const handleSaveBenchmark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCompany) return;
    onUpdateCompanyBenchmark(editingCompany);
    setEditingCompany(null);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const headers = ['Roll No', 'Name', 'Branch', 'CGPA', 'Readiness Score', 'ATS Resume', 'Test Index', 'Status', 'Dream Company'];
    const rows = cohort.map(s => [
      s.rollNo,
      `"${s.name}"`,
      `"${s.branch}"`,
      s.cgpa,
      `${s.overallReadiness}%`,
      s.resumeScore,
      `${s.testIndex}%`,
      s.status,
      `"${s.dreamCompany}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `CPT_Cohort_Placement_Readiness_Report_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* TPO Elevated Access Header */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm no-print">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-blue-300 font-medium mb-1">
              <span>Section 5.2 · Elevated Authority Portal</span>
              <span aria-hidden="true">·</span>
              <span>Training & Placement Cell (Academic Year 2025–2026)</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              TPO Officer Intelligence & Cohort Analytics
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Facilitator: <span className="text-white font-semibold">Ms. Krishna Faudjar</span> · Monitoring 420 Engineering Candidates across CSE, IT, & ECE
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>Export CSV Audit</span>
            </button>
            <button
              onClick={handlePrintReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Institutional Report</span>
            </button>
          </div>
        </div>

        {/* TPO Subtabs */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-800 overflow-x-auto">
          {[
            { id: 'overview', label: 'Cohort Overview & Distribution' },
            { id: 'eligibility', label: 'Drive Eligibility Simulator' },
            { id: 'interventions', label: 'Data-Driven Interventions' },
            { id: 'benchmarks', label: 'Company Benchmark Manager' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: OVERVIEW & DISTRIBUTION */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* 4 Macro KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Cohort Size</span>
              <div className="text-3xl font-extrabold font-mono text-slate-900 mt-1 tabular-nums">420</div>
              <p className="text-xs text-slate-500 mt-2 font-medium">B.Tech Graduating Class 2026</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Average Readiness</span>
              <div className="text-3xl font-extrabold font-mono text-blue-600 mt-1 tabular-nums">{avgReadiness}%</div>
              <p className="text-xs text-slate-500 mt-2 font-medium">+14.2% trajectory over 90 days</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Placement Ready (80+)</span>
              <div className="text-3xl font-extrabold font-mono text-emerald-600 mt-1 tabular-nums">186 <span className="text-sm font-normal text-slate-400">({Math.round((186/420)*100)}%)</span></div>
              <p className="text-xs text-slate-500 mt-2 font-medium">Eligible for Tier-1 Product Drives</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">At-Risk Students (&lt;60)</span>
              <div className="text-3xl font-extrabold font-mono text-rose-600 mt-1 tabular-nums">74 <span className="text-sm font-normal text-slate-400">({Math.round((74/420)*100)}%)</span></div>
              <p className="text-xs text-slate-500 mt-2 font-medium">Flagged for targeted remedial clinics</p>
            </div>
          </div>

          {/* Department Breakdown & Readiness Bell Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Bell Curve / Score Buckets (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Readiness Score Distribution (Section 5.2.1)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Aggregated distribution across all evaluated students in the cohort
                  </p>
                </div>
              </div>

              {/* Graphical Histogram */}
              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs mb-1 font-medium">
                    <span className="text-emerald-700 font-semibold">Tier 1: Placement Ready (80–100%)</span>
                    <span className="font-mono text-slate-900 font-bold">186 Students (44.3%)</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '44.3%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1 font-medium">
                    <span className="text-amber-700 font-semibold">Tier 2: Progressing (60–79%)</span>
                    <span className="font-mono text-slate-900 font-bold">160 Students (38.1%)</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '38.1%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1 font-medium">
                    <span className="text-rose-700 font-semibold">Tier 3: At-Risk / High Priority (&lt;60%)</span>
                    <span className="font-mono text-slate-900 font-bold">74 Students (17.6%)</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: '17.6%' }} />
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-slate-900">TPO Insight:</span> The greatest bottleneck preventing Tier 2 students from crossing the 80% threshold is quantitative aptitude percentiles for IT Services, and LeetCode rating benchmarks for Product firms.
              </div>
            </div>

            {/* Department Breakdown (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="text-base font-semibold text-slate-900">
                Departmental Readiness Comparison
              </h3>

              <div className="space-y-3">
                {[
                  { dept: 'Computer Science & Engineering', count: 210, avg: 81, ready: 112 },
                  { dept: 'Information Technology', count: 110, avg: 76, ready: 48 },
                  { dept: 'Electronics & Communication', count: 70, avg: 61, ready: 18 },
                  { dept: 'Mechanical Engineering', count: 30, avg: 54, ready: 8 },
                ].map((d, i) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-900 mb-1">
                      <span>{d.dept}</span>
                      <span className="font-mono text-blue-700 font-bold">{d.avg}% Avg</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{d.count} candidates</span>
                      <span>{d.ready} placement ready</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Student Roster Table with Search & Branch Filter */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Student Cohort Placement Records
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Real-time status tracking for individual counseling and company shortlisting
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name or roll no..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <select
                  value={branchFilter}
                  onChange={(e) => setBranchFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg font-medium text-slate-700"
                >
                  <option value="all">All Branches</option>
                  <option value="Computer Science">CSE</option>
                  <option value="Information Technology">IT</option>
                  <option value="Electronics">ECE</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                    <th className="py-2.5 px-3">Roll No</th>
                    <th className="py-2.5 px-4">Student Name</th>
                    <th className="py-2.5 px-3">Branch</th>
                    <th className="py-2.5 px-2 text-center">CGPA</th>
                    <th className="py-2.5 px-2 text-center">Resume</th>
                    <th className="py-2.5 px-2 text-center">Test %</th>
                    <th className="py-2.5 px-2 text-center">Certs</th>
                    <th className="py-2.5 px-3 text-center">Readiness</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {filteredCohort.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-3 font-semibold text-slate-700">{student.rollNo}</td>
                      <td className="py-3 px-4 font-sans font-bold text-slate-900">
                        {student.name}
                      </td>
                      <td className="py-3 px-3 font-sans text-slate-600">{student.branch}</td>
                      <td className="py-3 px-2 text-center tabular-nums text-slate-800">{student.cgpa.toFixed(2)}</td>
                      <td className="py-3 px-2 text-center tabular-nums font-semibold text-slate-800">{student.resumeScore.toFixed(1)}/10</td>
                      <td className="py-3 px-2 text-center tabular-nums text-slate-800">{student.testIndex}%</td>
                      <td className="py-3 px-2 text-center tabular-nums text-slate-800">{student.certCount}</td>
                      <td className="py-3 px-3 text-center">
                        <span className="font-bold text-slate-900 tabular-nums">{student.overallReadiness}%</span>
                      </td>
                      <td className="py-3 px-3 text-right font-sans">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[11px] font-semibold ${
                          student.status === 'ready' ? 'bg-emerald-50 text-emerald-700' :
                          student.status === 'progressing' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {student.status === 'ready' ? 'Placement Ready' :
                           student.status === 'progressing' ? 'In Progress' : 'At Risk'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DRIVE ELIGIBILITY SIMULATOR */}
      {activeTab === 'eligibility' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Company Recruitment Drive Eligibility Simulator
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Automatically pre-screens the cohort against recruiter selection benchmarks (Section 8.2 Matchmaking)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-700">Simulate Company Drive:</span>
              <select
                value={selectedDriveCompany}
                onChange={(e) => setSelectedDriveCompany(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-900 cursor-pointer"
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} · {c.role} (₹{c.packageLpa} LPA)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Drive Snapshot */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div>
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Min CGPA Cutoff</span>
              <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">{driveCompany.minCgpa.toFixed(1)}</div>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Min Aptitude %ile</span>
              <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">{driveCompany.minAptitudePercentile}th %ile</div>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Min LeetCode Rating</span>
              <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">{driveCompany.minLeetcode}</div>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Eligible Candidate Shortlist</span>
              <div className="text-xl font-bold font-mono text-emerald-600 mt-0.5">{eligibleStudents.length} / {cohort.length} students</div>
            </div>
          </div>

          {/* Eligible List */}
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide mb-3">
              Pre-Screened Shortlist for {driveCompany.name} ({eligibleStudents.length} Candidates Met All Strict Cutoffs)
            </h4>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                  <tr>
                    <th className="py-2.5 px-3">Roll No</th>
                    <th className="py-2.5 px-4">Student</th>
                    <th className="py-2.5 px-3">Branch</th>
                    <th className="py-2.5 px-3 text-center">CGPA</th>
                    <th className="py-2.5 px-3 text-center">ATS Resume</th>
                    <th className="py-2.5 px-3 text-center">Test Index</th>
                    <th className="py-2.5 px-4 text-right">Clearance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {eligibleStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 font-semibold text-slate-700">{s.rollNo}</td>
                      <td className="py-2.5 px-4 font-sans font-bold text-slate-900">{s.name}</td>
                      <td className="py-2.5 px-3 font-sans text-slate-600">{s.branch}</td>
                      <td className="py-2.5 px-3 text-center tabular-nums">{s.cgpa.toFixed(2)}</td>
                      <td className="py-2.5 px-3 text-center tabular-nums">{s.resumeScore.toFixed(1)}/10</td>
                      <td className="py-2.5 px-3 text-center tabular-nums">{s.testIndex}%</td>
                      <td className="py-2.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs font-sans">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Shortlisted
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DATA-DRIVEN INTERVENTIONS (Section 5.2.2) */}
      {activeTab === 'interventions' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Targeted Remedial Interventions & Workshops (Section 5.2.2)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Dispatch specific bootcamps to students falling below company aptitude and technical cutoffs
              </p>
            </div>

            <button
              onClick={() => setShowInterventionModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Schedule Targeted Intervention</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {interventions.map((inv) => (
              <div key={inv.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded">
                      {inv.type}
                    </span>
                    <span className={`text-[11px] font-semibold ${
                      inv.status === 'completed' ? 'text-emerald-700' : 'text-amber-700'
                    }`}>
                      {inv.status === 'completed' ? 'Completed' : 'Scheduled'}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mb-1">{inv.title}</h4>
                  <p className="text-xs text-slate-600 mb-3">{inv.targetCriteria}</p>

                  <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-200/60">
                    <div>Enrolled: <span className="font-semibold text-slate-800 font-mono">{inv.cohortCount} Students</span></div>
                    <div>Facilitator: <span className="font-medium text-slate-800">{inv.instructor}</span></div>
                    <div>Schedule: <span className="font-medium text-slate-800">{inv.scheduledDate}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {showInterventionModal && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">Schedule Targeted Intervention</h3>
                  <button onClick={() => setShowInterventionModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
                </div>

                <form onSubmit={handleCreateIntervention} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Workshop / Clinic Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. TCS NQT Quantitative Aptitude Crash Course"
                      value={invTitle}
                      onChange={(e) => setInvTitle(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Intervention Category</label>
                    <select
                      value={invType}
                      onChange={(e) => setInvType(e.target.value as any)}
                      className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg"
                    >
                      <option value="Aptitude Workshop">Aptitude Workshop</option>
                      <option value="DSA Bootcamp">DSA Bootcamp</option>
                      <option value="ATS Resume Clinic">ATS Resume Clinic</option>
                      <option value="Mock Drive">Mock Placement Drive</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Target Cohort Criterion</label>
                    <input
                      type="text"
                      value={invTarget}
                      onChange={(e) => setInvTarget(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Lead Instructor / Mentor</label>
                    <input
                      type="text"
                      value={invInstructor}
                      onChange={(e) => setInvInstructor(e.target.value)}
                      className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setShowInterventionModal(false)}
                      className="px-4 py-2 font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
                    >
                      Dispatch Intervention
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: BENCHMARK SETUP */}
      {activeTab === 'benchmarks' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Institutional Company Selection Benchmark Manager (Section 4.2 & 7.2)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Maintain and update company cutoffs to ensure student gap analyses reflect current recruiter criteria
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Company</th>
                  <th className="py-2.5 px-3">Target Role</th>
                  <th className="py-2.5 px-3">Package</th>
                  <th className="py-2.5 px-3 text-center">Min CGPA</th>
                  <th className="py-2.5 px-3 text-center">Min Aptitude %ile</th>
                  <th className="py-2.5 px-3 text-center">Min LeetCode</th>
                  <th className="py-2.5 px-3 text-center">Min Resume</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {companies.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-sans font-bold text-slate-900">{c.name}</td>
                    <td className="py-3 px-3 font-sans text-slate-600">{c.role}</td>
                    <td className="py-3 px-3 text-blue-700 font-bold">₹{c.packageLpa} LPA</td>
                    <td className="py-3 px-3 text-center">{c.minCgpa.toFixed(1)}</td>
                    <td className="py-3 px-3 text-center">{c.minAptitudePercentile}%</td>
                    <td className="py-3 px-3 text-center">{c.minLeetcode}</td>
                    <td className="py-3 px-3 text-center">{c.minResumeScore.toFixed(1)}/10</td>
                    <td className="py-3 px-3 text-right font-sans">
                      <button
                        onClick={() => setEditingCompany({ ...c })}
                        className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded cursor-pointer"
                      >
                        Adjust Cutoffs
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {editingCompany && (
            <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">Adjust Benchmarks for {editingCompany.name}</h3>
                  <button onClick={() => setEditingCompany(null)} className="text-slate-400 hover:text-slate-600">✕</button>
                </div>

                <form onSubmit={handleSaveBenchmark} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Minimum CGPA</label>
                    <input
                      type="number"
                      step="0.1"
                      value={editingCompany.minCgpa}
                      onChange={(e) => setEditingCompany({ ...editingCompany, minCgpa: Number(e.target.value) })}
                      className="w-full text-sm font-mono px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Minimum Aptitude Percentile</label>
                    <input
                      type="number"
                      value={editingCompany.minAptitudePercentile}
                      onChange={(e) => setEditingCompany({ ...editingCompany, minAptitudePercentile: Number(e.target.value) })}
                      className="w-full text-sm font-mono px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Minimum LeetCode Rating</label>
                    <input
                      type="number"
                      value={editingCompany.minLeetcode}
                      onChange={(e) => setEditingCompany({ ...editingCompany, minLeetcode: Number(e.target.value) })}
                      className="w-full text-sm font-mono px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Minimum ATS Resume Score</label>
                    <input
                      type="number"
                      step="0.1"
                      value={editingCompany.minResumeScore}
                      onChange={(e) => setEditingCompany({ ...editingCompany, minResumeScore: Number(e.target.value) })}
                      className="w-full text-sm font-mono px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setEditingCompany(null)}
                      className="px-4 py-2 font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
                    >
                      Save Benchmark Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
