import React from 'react';
import { UserCheck, ShieldCheck, GraduationCap } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  portalMode: 'student' | 'tpo';
  onTogglePortal: () => void;
  studentName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onTabChange,
  portalMode,
  onTogglePortal,
  studentName,
}) => {
  const studentNavItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'resume', label: 'ATS Resume' },
    { id: 'tests', label: 'Test Index' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'interviews', label: 'Mock Interviews' },
    { id: 'companies', label: 'Target Companies' },
  ];

  const tpoNavItems = [
    { id: 'cohort_overview', label: 'Cohort Intelligence' },
    { id: 'distribution', label: 'Readiness Distribution' },
    { id: 'drives', label: 'Drive Eligibility' },
    { id: 'interventions', label: 'At-Risk Interventions' },
    { id: 'benchmarks', label: 'Benchmark Setup' },
  ];

  const navItems = portalMode === 'student' ? studentNavItems : tpoNavItems;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <button
              onClick={() => onTabChange(portalMode === 'student' ? 'overview' : 'cohort_overview')}
              className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-600 transition-colors cursor-pointer text-left"
            >
              College Placement Tracker
            </button>
          </div>

          {/* Zone 2: 4-5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer text-sm font-medium ${
                    isActive
                      ? 'text-blue-600 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onTogglePortal}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                portalMode === 'student'
                  ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-xs'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xs'
              }`}
            >
              {portalMode === 'student' ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Switch to TPO Cell Portal</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4" />
                  <span>Return to Student Dashboard</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav subrow */}
      <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
              currentTab === item.id
                ? 'bg-blue-50 text-blue-700 font-semibold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
};
