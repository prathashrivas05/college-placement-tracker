import React, { useState } from 'react';
import { sampleAlumniMentors } from '../data/initialData';
import { AlumniMentor } from '../types';
import { Users, Building2, Linkedin, Calendar, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AlumniNetworkModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetCompany?: string;
}

export const AlumniNetworkModal: React.FC<AlumniNetworkModalProps> = ({
  isOpen,
  onClose,
  targetCompany,
}) => {
  const [selectedMentor, setSelectedMentor] = useState<AlumniMentor | null>(null);
  const [requestedType, setRequestedType] = useState<string>('Mock Interview');
  const [requestNote, setRequestNote] = useState('');
  const [requestSuccess, setRequestSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSuccess(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
    setTimeout(() => {
      setRequestSuccess(false);
      setSelectedMentor(null);
      setRequestNote('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Section 8.3 · Future Scope Integration</span>
              <span aria-hidden="true">·</span>
              <span>Institutional Alumni Mentorship & Warm Referrals</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Alumni Career Mentorship Network
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Connect with verified engineering alumni working at your target recruiters for insider interview advice and referral critiques.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        {/* Mentor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sampleAlumniMentors.map((mentor) => (
            <div
              key={mentor.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between hover:border-blue-300 transition-all"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-9 h-9 rounded-full ${mentor.avatarBg} text-white font-bold text-xs flex items-center justify-center shrink-0`}>
                    {mentor.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{mentor.name}</h4>
                    <p className="text-xs font-semibold text-blue-700">{mentor.company}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 font-medium mb-2">{mentor.role}</p>
                <div className="text-[11px] text-slate-500 mb-3">{mentor.batch}</div>

                <div className="flex flex-wrap gap-1 mb-2">
                  {mentor.availableFor.map((item, idx) => (
                    <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 bg-white text-slate-700 rounded border border-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <a
                  href={`https://${mentor.linkedIn}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-500 hover:text-blue-600 flex items-center gap-1 font-medium"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                  <span>LinkedIn Profile</span>
                </a>

                <button
                  onClick={() => setSelectedMentor(mentor)}
                  className="font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  Request Session →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Request session form */}
        {selectedMentor && (
          <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-blue-900 uppercase">
                Schedule Session with {selectedMentor.name} ({selectedMentor.company})
              </h4>
              <button
                onClick={() => setSelectedMentor(null)}
                className="text-xs text-blue-600 hover:underline"
              >
                Cancel
              </button>
            </div>

            {requestSuccess ? (
              <div className="p-3 bg-emerald-100/80 border border-emerald-300 rounded-lg text-xs font-semibold text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Mentorship request sent! {selectedMentor.name} will respond via your university email address.</span>
              </div>
            ) : (
              <form onSubmit={handleSendRequest} className="space-y-3 text-xs">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Session Type</label>
                  <select
                    value={requestedType}
                    onChange={(e) => setRequestedType(e.target.value)}
                    className="w-full text-sm px-3 py-1.5 bg-white border border-slate-300 rounded-lg"
                  >
                    <option value="Mock Interview">Mock Interview (45 mins)</option>
                    <option value="Resume Review">ATS Resume Review & Project Feedback</option>
                    <option value="Referral Query">Referral & Team Culture Insight</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Brief Note / Specific Questions</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. I am targeting the upcoming SDE drive and would love feedback on my system design answers."
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    className="w-full text-sm px-3 py-1.5 bg-white border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
                  >
                    Send Mentorship Request
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
