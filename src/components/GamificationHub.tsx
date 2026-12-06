import React, { useState } from 'react';
import { StudentProfile, AchievementBadge, CohortStudent } from '../types';
import { allBadges } from '../data/initialData';
import { Trophy, Flame, Award, ShieldCheck, CheckCircle2, Lock, Users, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GamificationHubProps {
  student: StudentProfile;
  cohort: CohortStudent[];
  onToggleOptInLeaderboard: () => void;
  onIncrementStreak: () => void;
}

export const GamificationHub: React.FC<GamificationHubProps> = ({
  student,
  cohort,
  onToggleOptInLeaderboard,
  onIncrementStreak,
}) => {
  const [hasLoggedToday, setHasLoggedToday] = useState(false);

  const handleCheckIn = () => {
    if (hasLoggedToday) return;
    onIncrementStreak();
    setHasLoggedToday(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Sort cohort for leaderboard
  const sortedCohort = [...cohort].sort((a, b) => b.overallReadiness - a.overallReadiness);
  const studentRank = sortedCohort.findIndex(s => s.name === student.name) + 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Section 5.1.2 · Motivation Through Gamification</span>
              <span aria-hidden="true">·</span>
              <span>Self-Determination Theory & Habitual Preparation</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Milestone Badges, Streaks & Batch Leaderboard
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Rewarding proactive consistency with verifiable achievement milestones and healthy peer cohort benchmarks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCheckIn}
              disabled={hasLoggedToday}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer whitespace-nowrap ${
                hasLoggedToday
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-amber-600 text-white hover:bg-amber-700 active:scale-98'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>{hasLoggedToday ? 'Today’s Prep Logged!' : 'Check In Today’s Prep (+1 Day Streak)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Streak & Rank Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50/40 border border-amber-200 p-5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-amber-900 uppercase tracking-wide">
              Daily Prep Streak
            </span>
            <Flame className="w-5 h-5 text-amber-600 fill-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold font-mono text-amber-950 tabular-nums">
              {student.streakDays}
            </span>
            <span className="text-sm font-semibold text-amber-800">Days Active</span>
          </div>
          <p className="text-xs text-amber-800/80 mt-2 font-medium">
            Consecutive days logging practice tests, ATS edits, or certifications.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50/40 border border-blue-200 p-5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-blue-900 uppercase tracking-wide">
              Batch Cohort Rank
            </span>
            <Trophy className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold font-mono text-blue-950 tabular-nums">
              #{studentRank > 0 ? studentRank : 4}
            </span>
            <span className="text-sm font-semibold text-blue-800">of {sortedCohort.length} in CSE/IT</span>
          </div>
          <p className="text-xs text-blue-800/80 mt-2 font-medium">
            Top 10th percentile readiness standing in the 2026 graduating batch.
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50/40 border border-emerald-200 p-5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-emerald-900 uppercase tracking-wide">
              Badges Earned
            </span>
            <Award className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold font-mono text-emerald-950 tabular-nums">
              {student.badges.length}
            </span>
            <span className="text-sm font-semibold text-emerald-800">of {allBadges.length} Unlocked</span>
          </div>
          <p className="text-xs text-emerald-800/80 mt-2 font-medium">
            Demonstrating multi-disciplinary placement readiness capabilities.
          </p>
        </div>
      </div>

      {/* Badges Showcase */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <h3 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500" />
          <span>Placement Milestone Badges</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allBadges.map((badge) => {
            const isUnlocked = student.badges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border transition-all flex items-start gap-3 ${
                  isUnlocked
                    ? 'bg-slate-50/70 border-slate-200'
                    : 'bg-slate-50/20 border-slate-200/50 opacity-60'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  isUnlocked
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-200 text-slate-400'
                }`}>
                  {isUnlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900">{badge.title}</h4>
                    {isUnlocked && (
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                        Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {badge.description}
                  </p>
                  {isUnlocked && badge.unlockedAt && (
                    <span className="text-[10px] text-slate-400 mt-2 block font-mono">
                      Achieved: {badge.unlockedAt}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Opt-In Cohort Leaderboard */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Weekly Batch Leaderboard (Opt-In Social Motivation)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Encouraging constructive peer learning while preserving student autonomy and privacy options.
            </p>
          </div>

          <button
            onClick={onToggleOptInLeaderboard}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {student.optInLeaderboard ? 'Opt-Out (Show Anonymous)' : 'Opt-In (Show Publicly)'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                <th className="py-2.5 px-3">Rank</th>
                <th className="py-2.5 px-4">Student & Branch</th>
                <th className="py-2.5 px-3 text-center">ATS Resume</th>
                <th className="py-2.5 px-3 text-center">Test Index</th>
                <th className="py-2.5 px-3 text-center">Certs</th>
                <th className="py-2.5 px-3 text-center">Interview</th>
                <th className="py-2.5 px-4 text-right">Readiness Index</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {sortedCohort.map((peer, idx) => {
                const isCurrent = peer.name === student.name;
                return (
                  <tr
                    key={peer.id}
                    className={`transition-colors ${
                      isCurrent
                        ? 'bg-blue-50/80 font-bold text-blue-900'
                        : 'hover:bg-slate-50/60 text-slate-700'
                    }`}
                  >
                    <td className="py-3 px-3 font-bold text-slate-900">
                      {idx === 0 ? '🥇 #1' : idx === 1 ? '🥈 #2' : idx === 2 ? '🥉 #3' : `#${idx + 1}`}
                    </td>
                    <td className="py-3 px-4 font-sans">
                      <div className="font-semibold text-slate-900 flex items-center gap-2">
                        <span>{peer.name}</span>
                        {isCurrent && (
                          <span className="text-[10px] font-bold bg-blue-600 text-white px-1.5 py-0.2 rounded">
                            You
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {peer.branch} · Target: {peer.dreamCompany}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center tabular-nums">{peer.resumeScore.toFixed(1)}/10</td>
                    <td className="py-3 px-3 text-center tabular-nums">{peer.testIndex}%</td>
                    <td className="py-3 px-3 text-center tabular-nums">{peer.certCount}</td>
                    <td className="py-3 px-3 text-center tabular-nums">{peer.interviewScore.toFixed(1)}/10</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`px-2.5 py-1 rounded text-xs font-bold tabular-nums ${
                        peer.overallReadiness >= 80 ? 'bg-emerald-100 text-emerald-800' :
                        peer.overallReadiness >= 60 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {peer.overallReadiness}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
