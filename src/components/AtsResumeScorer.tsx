import React, { useState, useMemo } from 'react';
import { analyzeResumeText, AtsAnalysisResult } from '../services/atsAnalyzer';
import { defaultSampleResumeText } from '../data/initialData';
import { FileText, CheckCircle2, AlertTriangle, AlertCircle, Sparkles, RefreshCw, Upload, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AtsResumeScorerProps {
  currentResumeScore: number;
  onUpdateResumeScore: (newScore: number) => void;
  targetRole: string;
}

export const AtsResumeScorer: React.FC<AtsResumeScorerProps> = ({
  currentResumeScore,
  onUpdateResumeScore,
  targetRole,
}) => {
  const [resumeText, setResumeText] = useState(defaultSampleResumeText);
  const [selectedRole, setSelectedRole] = useState(targetRole);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const analysis: AtsAnalysisResult = useMemo(() => {
    return analyzeResumeText(resumeText, selectedRole);
  }, [resumeText, selectedRole]);

  const handleApplyUpdate = () => {
    setIsSyncing(true);
    setTimeout(() => {
      onUpdateResumeScore(analysis.score);
      setIsSyncing(false);
      setSyncSuccess(true);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 }
      });
      setTimeout(() => setSyncSuccess(false), 3500);
    }, 400);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Read text file or fallback for text extraction demo
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setResumeText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleResetSample = () => {
    setResumeText(defaultSampleResumeText);
  };

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Section 3.2 · CPT Core Pillar</span>
              <span aria-hidden="true">·</span>
              <span>Automated ATS Compliance Engine</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              ATS Resume Scoring & Keyword Optimization
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Evaluates keyword density for target roles, action verbs, quantified outcomes, and ATS parsing hygiene on a 1–10 scale.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors whitespace-nowrap">
              <Upload className="w-4 h-4" />
              <span>Upload Document</span>
              <input
                type="file"
                accept=".txt,.md,.pdf,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <button
              onClick={handleResetSample}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Load Template</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Live Resume Text & Role (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <label className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Resume Content & Project Draft</span>
              </label>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500">Benchmark Role:</span>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="bg-slate-50 border border-slate-300 rounded-md px-2.5 py-1 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="Full Stack & Cloud Software Engineer">Full Stack & Cloud SDE</option>
                  <option value="Software Engineer">Software Engineer (General SDE)</option>
                  <option value="Data Analyst / Scientist">Data Analyst / Scientist</option>
                  <option value="Cloud & DevOps Engineer">Cloud & DevOps Engineer</option>
                </select>
              </div>
            </div>

            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={18}
              className="w-full text-xs font-mono p-3.5 bg-slate-50/70 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-y leading-relaxed"
              placeholder="Paste or write your resume text here..."
            />

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div className="text-xs text-slate-500">
                <span>{resumeText.split(/\s+/).filter(Boolean).length} words</span>
                <span className="mx-2">·</span>
                <span>{analysis.actionVerbsFound.length} strong action verbs</span>
                <span className="mx-2">·</span>
                <span>{analysis.metricsFound.length} quantitative metrics</span>
              </div>

              <button
                onClick={handleApplyUpdate}
                disabled={isSyncing}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-98 rounded-lg shadow-xs transition-all cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSyncing ? 'Recalculating...' : 'Sync ATS Score to Profile'}</span>
              </button>
            </div>

            {syncSuccess && (
              <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-xs text-emerald-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Successfully updated profile! Resume score updated to {analysis.score}/10, refreshing composite readiness index.</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Score Breakdown & Gap Feedback (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Main Scorecard */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                ATS Composite Score
              </span>
              <span className="text-xs text-slate-400">Target: ≥ 8.0/10</span>
            </div>

            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-5xl font-extrabold font-mono tabular-nums text-slate-900">
                {analysis.score.toFixed(1)}
              </span>
              <span className="text-xl font-bold text-slate-400">/10.0</span>
              <span className={`ml-auto text-xs font-bold px-2.5 py-1 rounded-full ${
                analysis.score >= 8.0 ? 'bg-emerald-50 text-emerald-700' :
                analysis.score >= 6.5 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
              }`}>
                {analysis.score >= 8.0 ? 'Highly Competitive' : analysis.score >= 6.5 ? 'Moderate Compliance' : 'ATS Critical Gaps'}
              </span>
            </div>

            {/* Sub-score bars */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Role Keyword Density</span>
                  <span className="font-mono text-slate-900 font-semibold">{analysis.keywordScore}/10</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${analysis.keywordScore * 10}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Action Verbs & Leadership</span>
                  <span className="font-mono text-slate-900 font-semibold">{analysis.actionVerbScore}/10</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${analysis.actionVerbScore * 10}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Quantified Impact Metrics</span>
                  <span className="font-mono text-slate-900 font-semibold">{analysis.quantificationScore}/10</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${analysis.quantificationScore * 10}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700">Formatting & ATS Hygiene</span>
                  <span className="font-mono text-slate-900 font-semibold">{analysis.formattingScore}/10</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-600 rounded-full transition-all duration-500"
                    style={{ width: `${analysis.formattingScore * 10}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actionable Suggestions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Targeted Improvement Suggestions</span>
            </h3>

            <div className="space-y-2.5">
              {analysis.suggestions.map((suggestion, idx) => (
                <div key={idx} className="p-3 bg-amber-50/60 border border-amber-200/70 rounded-lg text-xs text-amber-900 flex items-start gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Keywords Detected vs Missing */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Target Role Keyword Audit
            </h3>

            <div className="space-y-3">
              <div>
                <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Matched Industry Keywords ({analysis.matchedKeywords.length})</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.matchedKeywords.map((kw, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded border border-emerald-200 font-medium">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {analysis.missingKeywords.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5 mb-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <span>Missing Industry Keywords ({analysis.missingKeywords.length})</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.missingKeywords.map((kw, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 font-medium">
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
