import React, { useState } from 'react';
import { TestScores, CompanyBenchmark } from '../types';
import { calculateTestIndex } from '../services/readinessCalculator';
import { Award, Code2, Calculator, Brain, BookOpen, Edit3, CheckCircle2, AlertCircle, ArrowUpRight, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TestReadinessTrackerProps {
  testScores: TestScores;
  onUpdateScores: (newScores: TestScores) => void;
  companies: CompanyBenchmark[];
}

export const TestReadinessTracker: React.FC<TestReadinessTrackerProps> = ({
  testScores,
  onUpdateScores,
  companies,
}) => {
  const [scores, setScores] = useState<TestScores>(testScores);
  const [isEditing, setIsEditing] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);

  const testIndex = calculateTestIndex(scores);

  const handleSave = () => {
    onUpdateScores(scores);
    setIsEditing(false);
    setSuccessNotice(true);
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.6 }
    });
    setTimeout(() => setSuccessNotice(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Section 3.2 · Multi-Assessment Aggregator</span>
              <span aria-hidden="true">·</span>
              <span>AMCAT · LeetCode · HackerRank · College Tests</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Test Readiness Index & Benchmark Cutoffs
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Consolidates aptitude percentiles, competitive coding ratings, and technical scores into an actionable readiness index.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditing ? 'Cancel Editing' : 'Log / Edit Test Scores'}</span>
            </button>
          </div>
        </div>

        {/* Success message banner */}
        {successNotice && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Scores updated successfully! Test Readiness Index recalculated to {testIndex}%.</span>
          </div>
        )}
      </div>

      {/* Editing Modal / Drawer */}
      {isEditing && (
        <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-blue-900 flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-blue-600" />
              <span>Update Multi-Platform Assessment Scores</span>
            </h3>
            <span className="text-xs text-blue-700">Changes immediately recompute readiness</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Quantitative Aptitude Percentile (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={scores.quantitative}
                onChange={(e) => setScores({ ...scores, quantitative: Number(e.target.value) })}
                className="w-full text-sm font-mono px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Logical Reasoning Percentile (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={scores.logicalReasoning}
                onChange={(e) => setScores({ ...scores, logicalReasoning: Number(e.target.value) })}
                className="w-full text-sm font-mono px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Verbal Ability Percentile (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={scores.verbalAbility}
                onChange={(e) => setScores({ ...scores, verbalAbility: Number(e.target.value) })}
                className="w-full text-sm font-mono px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Technical / DSA Assessment Score (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={scores.technicalDsa}
                onChange={(e) => setScores({ ...scores, technicalDsa: Number(e.target.value) })}
                className="w-full text-sm font-mono px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                LeetCode Rating (Competitive Coding)
              </label>
              <input
                type="number"
                min="1000"
                max="3000"
                value={scores.leetcodeRating}
                onChange={(e) => setScores({ ...scores, leetcodeRating: Number(e.target.value) })}
                className="w-full text-sm font-mono px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                AMCAT Assessment Score (out of 900)
              </label>
              <input
                type="number"
                min="200"
                max="900"
                value={scores.amcatScore}
                onChange={(e) => setScores({ ...scores, amcatScore: Number(e.target.value) })}
                className="w-full text-sm font-mono px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-blue-200">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
            >
              Save & Recalculate Index
            </button>
          </div>
        </div>
      )}

      {/* 5-Card Metric Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Composite Index</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{testIndex}%</div>
          <span className="text-[11px] text-slate-500">Target Weighted</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Quant Aptitude</span>
            <Calculator className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{scores.quantitative}%</div>
          <span className={`text-[11px] font-medium ${scores.quantitative >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {scores.quantitative >= 70 ? 'TCS Cutoff Met' : 'Below 70% Cutoff'}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Logical Reasoning</span>
            <Brain className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{scores.logicalReasoning}%</div>
          <span className="text-[11px] text-emerald-600 font-medium">Strong Benchmark</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Verbal Ability</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{scores.verbalAbility}%</div>
          <span className="text-[11px] text-emerald-600 font-medium">Above Deloitte Cutoff</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">LeetCode Rating</span>
            <Code2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{scores.leetcodeRating}</div>
          <span className="text-[11px] text-slate-500">Goal: 1650 (Google)</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">AMCAT Score</span>
            <Award className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{scores.amcatScore}</div>
          <span className="text-[11px] text-slate-500">out of 900</span>
        </div>
      </div>

      {/* Company Cutoff Matrix */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Company-Wise Cutoff Clearance Matrix
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Selection benchmarks defined by Training & Placement Cell for upcoming campus recruitment drives
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                <th className="py-3 px-4">Company & Target Role</th>
                <th className="py-3 px-3 text-center">Min Aptitude %ile</th>
                <th className="py-3 px-3 text-center">Your Score</th>
                <th className="py-3 px-3 text-center">Min LeetCode</th>
                <th className="py-3 px-3 text-center">Your Rating</th>
                <th className="py-3 px-4 text-right">Cutoff Status</th>
                <th className="py-3 px-4 text-right">Action Needed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {companies.map((comp) => {
                const aptCleared = scores.quantitative >= comp.minAptitudePercentile;
                const codingCleared = scores.leetcodeRating >= comp.minLeetcode;
                const isCleared = aptCleared && codingCleared;
                const aptGap = comp.minAptitudePercentile - scores.quantitative;
                const codingGap = comp.minLeetcode - scores.leetcodeRating;

                return (
                  <tr key={comp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">{comp.name}</div>
                      <div className="text-[11px] text-slate-500">{comp.role} · ₹{comp.packageLpa} LPA</div>
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums font-medium text-slate-700">
                      {comp.minAptitudePercentile}th %ile
                    </td>
                    <td className={`py-3.5 px-3 text-center font-mono tabular-nums font-semibold ${
                      aptCleared ? 'text-emerald-700' : 'text-rose-600'
                    }`}>
                      {scores.quantitative}th %ile
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums font-medium text-slate-700">
                      {comp.minLeetcode}
                    </td>
                    <td className={`py-3.5 px-3 text-center font-mono tabular-nums font-semibold ${
                      codingCleared ? 'text-emerald-700' : 'text-rose-600'
                    }`}>
                      {scores.leetcodeRating}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {isCleared ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-sm text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Cleared
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 font-semibold bg-rose-50 px-2.5 py-1 rounded-sm text-xs">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Cutoff Gap
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right font-medium text-slate-600 text-[11px]">
                      {isCleared ? (
                        <span className="text-slate-400">Ready for screening</span>
                      ) : (
                        <span>
                          {aptGap > 0 && `+${aptGap}% Aptitude (~${aptGap * 2}h) `}
                          {codingGap > 0 && `+${codingGap} LeetCode`}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Targeted Practice Modules from Paper (Section 5.1.1) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Targeted Practice Recommendations (Gap Closure Engine)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Empirical study hours calculated to bridge cutoffs before company recruitment drives
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40">
            <div className="flex items-center justify-between text-xs text-amber-900 font-semibold mb-2">
              <span>Quantitative Aptitude: Probability & Number Theory</span>
              <span className="px-2 py-0.5 bg-amber-200/70 rounded text-[11px] font-mono">12 Hours Est.</span>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed mb-3">
              Closing your 6 percentile gap to the TCS NQT 70th percentile cutoff requires mastering Speed-Distance-Time, Permutations & Combinations, and Data Interpretation modules.
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-amber-200/60 text-xs">
              <span className="text-amber-700 font-medium">Recommended Resource: PrepCampus Sprint Series</span>
              <a href="#practice" className="font-semibold text-amber-900 hover:underline flex items-center gap-1">
                Start Module <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40">
            <div className="flex items-center justify-between text-xs text-blue-900 font-semibold mb-2">
              <span>Competitive Coding: Dynamic Programming & Graphs</span>
              <span className="px-2 py-0.5 bg-blue-200/70 rounded text-[11px] font-mono">24 Hours Est.</span>
            </div>
            <p className="text-xs text-blue-800 leading-relaxed mb-3">
              To cross Google’s 1650 rating benchmark from 1540, focus on 20 Medium/Hard problems covering Knapsack variations, Dijkstra's algorithm, and Topo Sort patterns.
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-blue-200/60 text-xs">
              <span className="text-blue-700 font-medium">Recommended: LeetCode Top Interview 150</span>
              <a href="#practice" className="font-semibold text-blue-900 hover:underline flex items-center gap-1">
                Start Problem Set <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
