"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const sections = [
  {
    href: "/flashcards",
    icon: "🃏",
    title: "Vocabulary Flashcards",
    desc: "Learn 500+ B2 words with spaced repetition",
    color: "from-blue-500 to-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    href: "/grammar",
    icon: "📝",
    title: "FCE Grammar Exercises",
    desc: "Practice Use of English, conditionals, modals & more",
    color: "from-indigo-500 to-indigo-700",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
  },
  {
    href: "/finance",
    icon: "💼",
    title: "Finance & Accounting",
    desc: "Essential vocabulary for financial English",
    color: "from-cyan-500 to-cyan-700",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
  },
  {
    href: "/interview",
    icon: "🎙️",
    title: "Interview Simulator",
    desc: "Practice job interviews with model answers",
    color: "from-violet-500 to-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
  },
  {
    href: "/writing",
    icon: "✍️",
    title: "Writing Practice",
    desc: "Essays, emails and reports with corrections",
    color: "from-emerald-500 to-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
];

const dailyTips = [
  "Use linking words: 'Furthermore', 'Nevertheless', 'In contrast' to improve your writing score.",
  "When reading for FCE, skim for main idea first, then scan for specific details.",
  "Practice 'word formation': happy → happiness → unhappy → unhappily.",
  "FCE Speaking: always justify your opinion. Say WHY, not just WHAT.",
  "Learn collocations: 'make a decision', 'take a risk', 'do research'.",
  "Use the passive voice to sound more formal in written English.",
  "Perfect your conditionals: Mixed conditionals are common in FCE Use of English.",
];

const STORAGE_KEY = "b2academy_progress";

interface Progress {
  flashcardsStudied: number;
  grammarScore: number;
  writingsCompleted: number;
  interviewsDone: number;
  streak: number;
  lastVisit: string;
}

const defaultProgress: Progress = {
  flashcardsStudied: 0,
  grammarScore: 0,
  writingsCompleted: 0,
  interviewsDone: 0,
  streak: 1,
  lastVisit: new Date().toISOString().split("T")[0],
};

export default function HomePage() {
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [tip] = useState(() => dailyTips[new Date().getDay() % dailyTips.length]);
  const [greeting, setGreeting] = useState("Good morning");

  useEffect(() => {
    const h = new Date().getHours();
    if (h >= 12 && h < 18) setGreeting("Good afternoon");
    else if (h >= 18) setGreeting("Good evening");

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: Progress = JSON.parse(stored);
        const today = new Date().toISOString().split("T")[0];
        const lastVisit = parsed.lastVisit;
        const diffDays = Math.floor(
          (new Date(today).getTime() - new Date(lastVisit).getTime()) / 86400000
        );
        if (diffDays === 1) {
          parsed.streak = (parsed.streak || 1) + 1;
          parsed.lastVisit = today;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        } else if (diffDays > 1) {
          parsed.streak = 1;
          parsed.lastVisit = today;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        }
        setProgress(parsed);
      } catch {}
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProgress));
    }
  }, []);

  const totalGoal = 10;
  const todayActivity = Math.min(
    progress.flashcardsStudied + progress.interviewsDone + progress.writingsCompleted,
    totalGoal
  );
  const pct = Math.round((todayActivity / totalGoal) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 mb-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-blue-200 text-sm font-medium mb-1">{greeting}, learner! 👋</p>
            <h1 className="text-3xl font-bold mb-2">B2 English Academy</h1>
            <p className="text-blue-100 max-w-md">
              Your Cambridge FCE preparation hub. Study daily to reach B2 level and ace your exam.
            </p>
          </div>
          {/* Streak + Progress */}
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-5 text-center min-w-[110px]">
              <div className="text-4xl font-bold">{progress.streak}</div>
              <div className="text-blue-200 text-xs mt-1">Day Streak 🔥</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-5 text-center min-w-[110px]">
              <div className="text-4xl font-bold">{pct}%</div>
              <div className="text-blue-200 text-xs mt-1">Today's Goal</div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm text-blue-200 mb-2">
            <span>Daily Progress</span>
            <span>{todayActivity}/{totalGoal} activities</span>
          </div>
          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Daily Tip */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 flex gap-3">
        <span className="text-2xl">💡</span>
        <div>
          <p className="font-semibold text-amber-800 text-sm mb-1">Daily FCE Tip</p>
          <p className="text-amber-700 text-sm">{tip}</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Words Studied", value: progress.flashcardsStudied, icon: "🃏", color: "text-blue-600" },
          { label: "Grammar Score", value: `${progress.grammarScore}%`, icon: "📝", color: "text-indigo-600" },
          { label: "Writings Done", value: progress.writingsCompleted, icon: "✍️", color: "text-emerald-600" },
          { label: "Interviews", value: progress.interviewsDone, icon: "🎙️", color: "text-violet-600" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center">
            <div className="text-3xl mb-1">{stat.icon}</div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-slate-500 text-xs mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Sections */}
      <h2 className="text-xl font-bold text-slate-800 mb-4">Study Modules</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className={`group block ${s.bg} border ${s.border} rounded-2xl p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5`}
          >
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl mb-4 shadow-md group-hover:scale-110 transition-transform`}
            >
              {s.icon}
            </div>
            <h3 className="font-bold text-slate-800 mb-1">{s.title}</h3>
            <p className="text-slate-500 text-sm">{s.desc}</p>
            <div className="mt-3 flex items-center text-sm font-medium text-blue-600 group-hover:gap-2 transition-all gap-1">
              Start studying <span>→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* FCE exam info */}
      <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span>📋</span> Cambridge FCE — Exam Overview
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { part: "Reading & Use of English", time: "75 min", pct: "40%" },
            { part: "Writing", time: "80 min", pct: "20%" },
            { part: "Listening", time: "40 min", pct: "20%" },
            { part: "Speaking", time: "14 min", pct: "20%" },
            { part: "Pass mark", time: "B2: 160+", pct: "Scale" },
          ].map((item) => (
            <div key={item.part} className="bg-slate-50 rounded-xl p-3 text-center">
              <div className="text-xs font-semibold text-blue-700 mb-1">{item.pct}</div>
              <div className="text-xs text-slate-600 font-medium leading-tight">{item.part}</div>
              <div className="text-xs text-slate-400 mt-1">{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
