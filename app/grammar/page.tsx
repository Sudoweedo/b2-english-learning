"use client";
import { useState } from "react";
import Link from "next/link";

interface Question {
  id: number;
  type: "multiple" | "fill" | "transform";
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  topic: string;
}

const questions: Question[] = [
  // Use of English - Multiple Choice
  {
    id: 1, type: "multiple", topic: "Use of English",
    question: "She would rather her son _____ a doctor than an engineer.",
    options: ["was", "were", "is", "be"],
    answer: "were",
    explanation: "'Would rather + subject + past subjunctive' expresses preference. We use 'were' (not 'was') in formal/exam contexts.",
  },
  {
    id: 2, type: "multiple", topic: "Conditionals",
    question: "If I _____ known about the meeting, I would have attended.",
    options: ["have", "had", "would have", "was"],
    answer: "had",
    explanation: "Third conditional: 'If + past perfect, would have + past participle'. Used for unreal past situations.",
  },
  {
    id: 3, type: "multiple", topic: "Passive Voice",
    question: "The new bridge _____ by the end of next year.",
    options: ["will complete", "will be completed", "is completing", "completes"],
    answer: "will be completed",
    explanation: "Future passive: 'will be + past participle'. The bridge (object) receives the action.",
  },
  {
    id: 4, type: "multiple", topic: "Modal Verbs",
    question: "You _____ have forgotten your umbrella — it was clearly going to rain.",
    options: ["shouldn't", "mustn't", "wouldn't", "couldn't"],
    answer: "shouldn't",
    explanation: "'Shouldn't have + past participle' = criticism of a past action. You made a mistake by forgetting it.",
  },
  {
    id: 5, type: "multiple", topic: "Relative Clauses",
    question: "The report, _____ findings were shocking, was published last week.",
    options: ["that", "whose", "which", "who"],
    answer: "whose",
    explanation: "'Whose' is used for possession in relative clauses. 'The report whose findings...' = 'the findings of the report'.",
  },
  // Fill in the blank
  {
    id: 6, type: "fill", topic: "Word Formation",
    question: "Despite working hard, she was unable to make her business _____ (PROFIT).",
    answer: "profitable",
    explanation: "'Profitable' is the adjective form of 'profit'. Word formation: profit (n) → profitable (adj) → profitably (adv).",
  },
  {
    id: 7, type: "fill", topic: "Prepositions",
    question: "The company is on the verge _____ bankruptcy after years of losses.",
    answer: "of",
    explanation: "'On the verge of' is a fixed phrase meaning 'about to do/happen'. Always followed by 'of' + noun/-ing.",
  },
  {
    id: 8, type: "fill", topic: "Linking Words",
    question: "The project was expensive; _____, the results were disappointing.",
    answer: "nevertheless",
    explanation: "'Nevertheless' (= in spite of that) introduces a contrasting idea. Alternatives: 'however', 'nonetheless', 'even so'.",
  },
  // Sentence Transformation
  {
    id: 9, type: "transform", topic: "Sentence Transformation",
    question: "Complete the second sentence using 2–5 words:\n\"It's a pity you didn't apply for the job.\"\n→ \"I wish you _____ (applied) for the job.\"",
    answer: "had applied",
    explanation: "'I wish + past perfect' expresses regret about past situations. 'I wish you had applied' = you didn't apply and that's unfortunate.",
  },
  {
    id: 10, type: "transform", topic: "Reported Speech",
    question: "Complete the second sentence:\n\"I'll call you tomorrow,\" she said.\n→ She said she _____ call me the next day.",
    answer: "would",
    explanation: "Reported speech: 'will' → 'would'. 'Tomorrow' → 'the next day'. Tenses shift back one step.",
  },
  {
    id: 11, type: "multiple", topic: "Gerund vs Infinitive",
    question: "The director suggested _____ the budget by 10% to cover losses.",
    options: ["to cut", "cutting", "cut", "having cut"],
    answer: "cutting",
    explanation: "'Suggest' is followed by the gerund (-ing) or a 'that' clause. Never 'suggest + to-infinitive'.",
  },
  {
    id: 12, type: "multiple", topic: "Use of English",
    question: "No sooner _____ arrived than the problems started.",
    options: ["we had", "had we", "we have", "have we"],
    answer: "had we",
    explanation: "After 'No sooner...than', inversion is required: 'No sooner had + subject + past participle'.",
  },
];

const topics = ["All", ...Array.from(new Set(questions.map((q) => q.topic)))];

const lessons = [
  {
    href: "/grammar/modal-verbs",
    icon: "🔧",
    title: "Modal Verbs",
    desc: "Must, have to, can, should, might — obligation, ability, advice & deduction.",
    color: "from-indigo-500 to-violet-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    badge: "4 sections · 10-question quiz",
    topics: ["must / have to", "can / could", "should / ought to", "deduction"],
  },
  {
    href: "/grammar/phrasal-verbs",
    icon: "💬",
    title: "Phrasal Verbs B2",
    desc: "15 essential phrasal verbs with examples, FCE tips and 3-round practice test.",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "15 verbs · 3 rounds · 15 questions",
    topics: ["give up", "look forward to", "come up with", "put up with", "+11 more"],
  },
  {
    href: "/grammar/b2-expressions",
    icon: "🔑",
    title: "B2 Key Expressions",
    desc: "12 essential expressions for Use of English Part 4 — Key Word Transformations.",
    color: "from-fuchsia-500 to-purple-700",
    bg: "bg-fuchsia-50",
    border: "border-fuchsia-200",
    badge: "12 expressions · 8 KWT questions · /16",
    topics: ["have no choice but to", "approve of", "had better", "no matter how", "+8 more"],
  },
  {
    href: "/grammar/gerund-infinitive",
    icon: "🔀",
    title: "Gerund vs Infinitive",
    desc: "Master -ing vs to-infinitive: FCE verbs, structures and the 4 verbs that change meaning.",
    color: "from-orange-500 to-amber-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    badge: "3 sections · 15 exercises · /15",
    topics: ["gerund as subject", "FCE verbs", "stop/remember/forget/try", "look forward to trap"],
  },
];

export default function GrammarPage() {
  const [view, setView] = useState<"lessons" | "exercises">("lessons");
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<Set<number>>(new Set());
  const [topicFilter, setTopicFilter] = useState("All");
  const [score, setScore] = useState<{ correct: number; total: number } | null>(null);

  const filtered = questions.filter((q) =>
    topicFilter === "All" ? true : q.topic === topicFilter
  );

  const handleSelect = (id: number, val: string) => {
    if (submitted.has(id)) return;
    setSelected((s) => ({ ...s, [id]: val }));
  };

  const handleCheck = (id: number) => {
    if (!selected[id]) return;
    setSubmitted((s) => new Set([...s, id]));
  };

  const handleSubmitAll = () => {
    const ids = new Set(filtered.map((q) => q.id));
    setSubmitted(ids);
    const correct = filtered.filter(
      (q) => selected[q.id]?.toLowerCase().trim() === q.answer.toLowerCase().trim()
    ).length;
    setScore({ correct, total: filtered.length });
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(new Set());
    setScore(null);
  };

  const isCorrect = (q: Question) =>
    selected[q.id]?.toLowerCase().trim() === q.answer.toLowerCase().trim();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-1">📝 FCE Grammar</h1>
        <p className="text-slate-500">Lessons with full explanations and Cambridge B2 Use of English exercises.</p>
      </div>

      {/* View tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-7">
        {(["lessons", "exercises"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setView(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${
              view === tab
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab === "lessons" ? "📚 Grammar Lessons" : "✏️ Practice Exercises"}
          </button>
        ))}
      </div>

      {/* ── LESSONS VIEW ── */}
      {view === "lessons" && (
        <div>
          <p className="text-sm text-slate-400 mb-5">
            Each lesson includes a full explanation, summary table and practice quiz.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {lessons.map((lesson) => (
              <Link
                key={lesson.href}
                href={lesson.href}
                className={`group block ${lesson.bg} border-2 ${lesson.border} rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-0.5`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${lesson.color} flex items-center justify-center text-2xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  {lesson.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">{lesson.title}</h3>
                <p className="text-slate-500 text-sm mb-3">{lesson.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {lesson.topics.map((t) => (
                    <span key={t} className="text-xs bg-white border border-indigo-200 text-indigo-600 px-2 py-0.5 rounded-full font-mono">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">{lesson.badge}</span>
                  <span className="text-sm font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform">
                    Start lesson →
                  </span>
                </div>
              </Link>
            ))}

            {/* Coming soon */}
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[180px]">
              <span className="text-4xl mb-3 opacity-30">🚧</span>
              <p className="font-semibold text-slate-400">More lessons coming soon</p>
              <p className="text-xs text-slate-300 mt-1">Conditionals · Passive Voice · Reported Speech</p>
            </div>
          </div>
        </div>
      )}

      {/* ── EXERCISES VIEW ── */}
      {view === "exercises" && (
        <>
          {/* Score banner */}
          {score && (
            <div className={`rounded-2xl p-5 mb-6 flex items-center gap-4 ${
              score.correct === score.total
                ? "bg-emerald-50 border-2 border-emerald-300"
                : score.correct >= score.total * 0.7
                ? "bg-blue-50 border-2 border-blue-300"
                : "bg-red-50 border-2 border-red-300"
            }`}>
              <span className="text-5xl">
                {score.correct === score.total ? "🏆" : score.correct >= score.total * 0.7 ? "👍" : "📖"}
              </span>
              <div>
                <p className="font-bold text-lg text-slate-800">
                  Score: {score.correct}/{score.total} ({Math.round((score.correct / score.total) * 100)}%)
                </p>
                <p className="text-slate-500 text-sm">
                  {score.correct === score.total
                    ? "Perfect! Excellent work!"
                    : score.correct >= score.total * 0.7
                    ? "Good result! Review the ones you missed."
                    : "Keep practising — read the explanations carefully."}
                </p>
              </div>
              <button
                onClick={handleReset}
                className="ml-auto px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 text-sm hover:bg-slate-50 transition-all"
              >
                Try again
              </button>
            </div>
          )}

          {/* Topic filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => { setTopicFilter(t); setScore(null); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  topicFilter === t
                    ? "bg-indigo-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Questions */}
          <div className="space-y-5">
            {filtered.map((q, qi) => {
              const done = submitted.has(q.id);
              const correct = isCorrect(q);
              return (
                <div
                  key={q.id}
                  className={`bg-white rounded-2xl border-2 p-6 shadow-sm transition-all ${
                    done
                      ? correct
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-red-300 bg-red-50"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide bg-indigo-50 px-2 py-0.5 rounded-full">
                        {q.topic}
                      </span>
                      <span className="text-xs text-slate-400 ml-2">
                        {q.type === "multiple" ? "Multiple Choice" : q.type === "fill" ? "Gap Fill" : "Transformation"}
                      </span>
                    </div>
                    <span className="text-slate-300 font-mono text-sm">Q{qi + 1}</span>
                  </div>

                  <p className="text-slate-800 font-medium mb-4 whitespace-pre-line">{q.question}</p>

                  {q.type === "multiple" && q.options ? (
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleSelect(q.id, opt)}
                          disabled={done}
                          className={`px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all text-left ${
                            done
                              ? opt === q.answer
                                ? "border-emerald-400 bg-emerald-100 text-emerald-800"
                                : opt === selected[q.id]
                                ? "border-red-400 bg-red-100 text-red-800"
                                : "border-slate-200 text-slate-400"
                              : selected[q.id] === opt
                              ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                              : "border-slate-200 hover:border-indigo-300 text-slate-700"
                          }`}
                        >
                          {done && opt === q.answer && "✓ "}
                          {done && opt === selected[q.id] && opt !== q.answer && "✗ "}
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="mb-4">
                      <input
                        type="text"
                        value={selected[q.id] || ""}
                        onChange={(e) => handleSelect(q.id, e.target.value)}
                        disabled={done}
                        placeholder="Type your answer..."
                        className={`w-full px-4 py-2.5 rounded-xl border-2 outline-none text-sm transition-all ${
                          done
                            ? correct
                              ? "border-emerald-400 bg-emerald-100 text-emerald-800"
                              : "border-red-400 bg-red-100 text-red-700"
                            : "border-slate-200 focus:border-indigo-400"
                        }`}
                      />
                      {done && !correct && (
                        <p className="text-sm text-emerald-700 mt-2 font-medium">
                          ✓ Correct answer: <span className="font-bold">{q.answer}</span>
                        </p>
                      )}
                    </div>
                  )}

                  {!done ? (
                    <button
                      onClick={() => handleCheck(q.id)}
                      disabled={!selected[q.id]}
                      className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Check answer
                    </button>
                  ) : (
                    <div className="bg-white/70 rounded-xl p-3 border border-slate-200">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Explanation</p>
                      <p className="text-sm text-slate-700">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit all */}
          {!score && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleSubmitAll}
                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg"
              >
                Submit all & see score
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
