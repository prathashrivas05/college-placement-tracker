import React, { useState } from 'react';
import { CompanyBenchmark, StudentProfile } from '../types';
import { calculateCompanyGap } from '../services/readinessCalculator';
import { Building2, Calendar, CheckCircle2, AlertCircle, Clock, ChevronRight, ShieldCheck, Target, ArrowRight } from 'lucide-react';

interface CompanyTargetingProps {
  companies: CompanyBenchmark[];
  student: StudentProfile;
  selectedCompanyId?: string;
  onSelectCompany: (companyId: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const CompanyTargeting: React.FC<CompanyTargetingProps> = ({
  companies,
  student,
  selectedCompanyId,
  onSelectCompany,
  onNavigateTab,
}) => {
  const [activeCompanyModal, setActiveCompanyModal] = useState<CompanyBenchmark | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Section 4.2 & 5.1.3 · Goal Setting & Targeting</span>
              <span aria-hidden="true">·</span>
              <span>Personalized Watchlist & Gap Analysis</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Target Companies & Selection Benchmark Analysis
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Real-time audit comparing your metrics against institutional recruiter cutoffs for upcoming on-campus drives.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Company Readiness Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {companies.map((company) => {
          const gapInfo = calculateCompanyGap(student, company);
          const isSelected = selectedCompanyId === company.id;

          return (
            <div
              key={company.id}
              className={`bg-white rounded-xl border p-5 shadow-xs flex flex-col justify-between transition-all ${
                isSelected
                  ? 'border-blue-500 ring-2 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-xs text-slate-500 font-medium">{company.industry}</span>
                    <h3 className="text-base font-bold text-slate-900">{company.name}</h3>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">{company.role}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-extrabold text-blue-700 font-mono">
                      ₹{company.packageLpa} LPA
                    </span>
                  </div>
                </div>

                {/* Match percentage gauge */}
                <div className="bg-slate-50 rounded-lg p-3 my-3 border border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-700">Readiness Match</span>
                    <span className="font-mono font-bold text-slate-900">{gapInfo.matchScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        gapInfo.matchScore >= 80 ? 'bg-emerald-500' :
                        gapInfo.matchScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${gapInfo.matchScore}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2 text-[11px]">
                    <span className={`font-semibold ${
                      gapInfo.isEligible ? 'text-emerald-700' : 'text-amber-700'
                    }`}>
                      {gapInfo.isEligible ? 'All Criteria Cleared' : 'Gaps Identified'}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" />
                      {company.daysUntilDrive} days left
                    </span>
                  </div>
                </div>

                {/* Gap Checklist */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                  {gapInfo.gaps.slice(0, 3).map((g, idx) => (
                    <div key={idx} className="flex items-center justify-between py-0.5">
                      <span className="text-slate-600 truncate max-w-[170px]">{g.metric}</span>
                      <span className={`font-medium flex items-center gap-1 text-[11px] ${
                        g.cleared ? 'text-emerald-700' : 'text-rose-600 font-semibold'
                      }`}>
                        {g.cleared ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span>Cleared</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3 h-3 text-rose-500 shrink-0" />
                            <span>{g.differenceText}</span>
                          </>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectCompany(company.id)}
                  className={`text-xs font-semibold px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {isSelected ? 'Active Target Filter' : 'Filter Gauge to This'}
                </button>

                <button
                  onClick={() => setActiveCompanyModal(company)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>Detailed Gap Analysis</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Gap Analysis Modal */}
      {activeCompanyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Placement Gap Breakdown
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {activeCompanyModal.name} · {activeCompanyModal.role}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Package: ₹{activeCompanyModal.packageLpa} LPA · Recruitment Drive Date: {activeCompanyModal.driveDate} ({activeCompanyModal.daysUntilDrive} days)
                </p>
              </div>
              <button
                onClick={() => setActiveCompanyModal(null)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {/* Gap Table */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Evaluation Metric</th>
                    <th className="py-2.5 px-3">Required Benchmark</th>
                    <th className="py-2.5 px-3">Your Current Metric</th>
                    <th className="py-2.5 px-3">Compliance</th>
                    <th className="py-2.5 px-3 text-right">Practice Hours</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {calculateCompanyGap(student, activeCompanyModal).gaps.map((gap, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="py-3 px-3 font-semibold text-slate-800">{gap.metric}</td>
                      <td className="py-3 px-3 font-mono text-slate-600">{gap.requiredValue}</td>
                      <td className="py-3 px-3 font-mono font-medium text-slate-900">{gap.studentValue}</td>
                      <td className="py-3 px-3">
                        {gap.cleared ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                            <CheckCircle2 className="w-3 h-3" />
                            Cleared
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-700 font-semibold bg-rose-50 px-2 py-0.5 rounded text-[11px]">
                            <AlertCircle className="w-3 h-3" />
                            {gap.differenceText}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-slate-700 font-medium">
                        {gap.suggestedHours && gap.suggestedHours > 0 ? `~${gap.suggestedHours}h` : '0h'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Required Skills Checklist */}
            <div>
              <span className="text-xs font-semibold text-slate-700 block mb-2">
                Mandatory Skill Competencies specified by Recruiter:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeCompanyModal.requiredSkills.map((sk, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 bg-slate-100 text-slate-800 rounded-md font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                onClick={() => {
                  onSelectCompany(activeCompanyModal.id);
                  setActiveCompanyModal(null);
                }}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                Set as Primary Target on Dashboard
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setActiveCompanyModal(null);
                    onNavigateTab('tests');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
                >
                  Go to Targeted Practice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
