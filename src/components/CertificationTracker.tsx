import React, { useState } from 'react';
import { Certification } from '../types';
import { CheckCircle2, Award, Plus, ExternalLink, ShieldCheck, Clock, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CertificationTrackerProps {
  certifications: Certification[];
  onAddCertification: (cert: Certification) => void;
}

export const CertificationTracker: React.FC<CertificationTrackerProps> = ({
  certifications,
  onAddCertification,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState<Certification['issuer']>('AWS');
  const [newCredentialId, setNewCredentialId] = useState('');
  const [matchedRolesInput, setMatchedRolesInput] = useState('Cloud Software Engineer, DevOps');
  const [matchedCompaniesInput, setMatchedCompaniesInput] = useState('Amazon, Google, Microsoft');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCredentialId.trim()) return;

    const newCert: Certification = {
      id: `cert_${Date.now()}`,
      title: newTitle.trim(),
      issuer: newIssuer,
      issueDate: new Date().toISOString().split('T')[0],
      credentialId: newCredentialId.trim(),
      status: 'verified',
      matchedRoles: matchedRolesInput.split(',').map(s => s.trim()).filter(Boolean),
      matchedCompanies: matchedCompaniesInput.split(',').map(s => s.trim()).filter(Boolean),
    };

    onAddCertification(newCert);
    setShowAddModal(false);
    setNewTitle('');
    setNewCredentialId('');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const issuerBadges: Record<string, { bg: string; text: string }> = {
    'AWS': { bg: 'bg-amber-100', text: 'text-amber-800' },
    'Google Cloud': { bg: 'bg-blue-100', text: 'text-blue-800' },
    'Microsoft': { bg: 'bg-sky-100', text: 'text-sky-800' },
    'NPTEL': { bg: 'bg-rose-100', text: 'text-rose-800' },
    'Coursera': { bg: 'bg-indigo-100', text: 'text-indigo-800' },
    'HackerRank': { bg: 'bg-emerald-100', text: 'text-emerald-800' },
    'Meta': { bg: 'bg-violet-100', text: 'text-violet-800' },
    'Other': { bg: 'bg-slate-100', text: 'text-slate-800' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Section 3.2 · CPT Pillar</span>
              <span aria-hidden="true">·</span>
              <span>Industry-Recognized Credential Mapping</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Industry Certifications & Skill Validation
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Visual portfolio linking cloud credentials and proctored certifications directly to company selection rubrics.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-98 rounded-lg shadow-xs transition-all cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Log Industry Credential</span>
          </button>
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert) => {
          const style = issuerBadges[cert.issuer] || issuerBadges['Other'];
          return (
            <div
              key={cert.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${style.bg} ${style.text}`}>
                    {cert.issuer}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                  {cert.title}
                </h3>

                <div className="text-xs text-slate-500 font-mono mb-4">
                  Credential ID: <span className="text-slate-800 select-all font-semibold">{cert.credentialId}</span>
                </div>

                {/* Role mapping */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="text-xs">
                    <span className="text-slate-400 font-medium">Mapped Target Roles:</span>
                    <p className="text-slate-700 font-semibold mt-0.5">
                      {cert.matchedRoles.join(' · ')}
                    </p>
                  </div>

                  <div className="text-xs">
                    <span className="text-slate-400 font-medium">Relevant Companies:</span>
                    <p className="text-slate-600 font-medium mt-0.5">
                      {cert.matchedCompanies.join(', ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Issued {cert.issueDate}
                </span>
                <span className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer flex items-center gap-0.5">
                  View Certificate <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommended Certifications according to paper Section 8.1 */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
        <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>Recommended Next Credentials for Dream Role</span>
        </h3>
        <p className="text-xs text-slate-600 mb-4">
          Based on your gap analysis against Google, Microsoft, and Amazon SDE drives:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 bg-white rounded-lg border border-slate-200">
            <div className="font-semibold text-slate-900">Kubernetes Certified Application Developer (CKAD)</div>
            <p className="text-slate-500 mt-1">High-value booster for Cloud DevOps roles at Amazon and Microsoft.</p>
          </div>
          <div className="p-3.5 bg-white rounded-lg border border-slate-200">
            <div className="font-semibold text-slate-900">NPTEL Deep Learning & Neural Networks</div>
            <p className="text-slate-500 mt-1">Provides academic distinction and verified credits recognized by TCS & Infosys.</p>
          </div>
        </div>
      </div>

      {/* Add Credential Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Log Industry Certification</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Certification Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AWS Certified Developer - Associate"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Issuing Authority</label>
                <select
                  value={newIssuer}
                  onChange={(e) => setNewIssuer(e.target.value as any)}
                  className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="AWS">AWS</option>
                  <option value="Google Cloud">Google Cloud</option>
                  <option value="Microsoft">Microsoft Azure</option>
                  <option value="NPTEL">NPTEL</option>
                  <option value="Coursera">Coursera</option>
                  <option value="HackerRank">HackerRank</option>
                  <option value="Meta">Meta</option>
                  <option value="Other">Other Verified Authority</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Credential ID / Verification Hash</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AWS-CDA-9018442"
                  value={newCredentialId}
                  onChange={(e) => setNewCredentialId(e.target.value)}
                  className="w-full text-sm font-mono px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Mapped Job Roles (comma-separated)</label>
                <input
                  type="text"
                  value={matchedRolesInput}
                  onChange={(e) => setMatchedRolesInput(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Target Companies (comma-separated)</label>
                <input
                  type="text"
                  value={matchedCompaniesInput}
                  onChange={(e) => setMatchedCompaniesInput(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
                >
                  Save & Verify Credential
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
