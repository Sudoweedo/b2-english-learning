"use client";
import { useState } from "react";
import Link from "next/link";

// ─── Lesson Data ────────────────────────────────────────────────────────────

const modalGroups = [
  {
    id: "obligation",
    color: "blue",
    title: "Obligation & Necessity",
    icon: "📌",
    modals: [
      {
        modal: "MUST",
        subtitle: "Formal obligation / self-imposed duty",
        color: "blue",
        rows: [
          { form: "must + infinitive", use: "Formal rule or strong personal obligation", example: "You must finish this test in 20 minutes.", note: "Often from authority or rules" },
          { form: "must + infinitive", use: "Self-imposed obligation (speaker decides)", example: "I must go to the gym more often.", note: "You feel you should do it" },
        ],
      },
      {
        modal: "HAVE TO",
        subtitle: "External obligation (someone else decides)",
        color: "indigo",
        rows: [
          { form: "have to + infinitive", use: "External obligation — someone else imposes it", example: "I have to tidy my bedroom because my dad said so.", note: "The obligation comes from outside" },
          { form: "had to + infinitive", use: "Past obligation (both must & have to)", example: "I had to tidy my bedroom yesterday.", note: "Only form for past obligation" },
        ],
      },
    ],
    warningTitle: "⚠️ Critical difference in the negative!",
    warning: [
      { modal: "mustn't", meaning: "PROHIBITION (do not do it!)", example: "You mustn't use your phone in class.", color: "red" },
      { modal: "don't/doesn't have to", meaning: "NOT NECESSARY (you can if you want)", example: "You don't have to bring your own pen.", color: "amber" },
    ],
  },
  {
    id: "ability",
    color: "emerald",
    title: "Ability",
    icon: "💪",
    modals: [
      {
        modal: "CAN / COULD",
        subtitle: "General ability — present and past",
        color: "emerald",
        rows: [
          { form: "can + infinitive", use: "Present ability", example: "I can speak three languages.", note: "General ability right now" },
          { form: "could + infinitive", use: "Past ability", example: "I could swim when I was five.", note: "Ability at a specific past time" },
        ],
      },
    ],
  },
  {
    id: "advice",
    color: "violet",
    title: "Advice & Recommendation",
    icon: "💬",
    modals: [
      {
        modal: "SHOULD / OUGHT TO",
        subtitle: "Recommendation — what is the right thing to do",
        color: "violet",
        rows: [
          { form: "should + infinitive", use: "Recommendation or advice", example: "You look tired — you should sleep more.", note: "Softer than must" },
          { form: "ought to + infinitive", use: "Synonym of should (slightly more formal)", example: "You ought to sleep more.", note: "Same meaning, less common" },
          { form: "shouldn't / ought not to", use: "Advice NOT to do something", example: "You shouldn't walk barefoot.", note: "Negative recommendation" },
        ],
      },
    ],
  },
  {
    id: "deduction",
    color: "amber",
    title: "Deduction & Possibility",
    icon: "🔍",
    modals: [
      {
        modal: "DEDUCTION",
        subtitle: "Drawing conclusions from evidence",
        color: "amber",
        rows: [
          { form: "must + infinitive", use: "Positive certainty — logically true", example: "I can see umbrellas, so it must be raining.", note: "You are almost 100% sure" },
          { form: "can't + infinitive", use: "Negative certainty — logically impossible", example: "She can't be Spanish — she makes many mistakes.", note: "You are almost 100% sure it's false" },
        ],
      },
      {
        modal: "POSSIBILITY",
        subtitle: "Something is possible but not certain",
        color: "orange",
        rows: [
          { form: "might + infinitive", use: "Possibility (perhaps ~50%)", example: "It might rain tomorrow.", note: "All three are interchangeable" },
          { form: "may + infinitive", use: "Possibility (slightly more formal)", example: "It may rain tomorrow.", note: "Common in formal/written English" },
          { form: "could + infinitive", use: "Possibility (one of several options)", example: "It could rain tomorrow.", note: "Suggests one option among others" },
        ],
      },
    ],
  },
];

const colorMap: Record<string, { bg: string; border: string; badge: string; text: string; head: string }> = {
  blue:    { bg: "bg-blue-50",    border: "border-blue-200",   badge: "bg-blue-600 text-white",    text: "text-blue-800",   head: "bg-blue-600" },
  indigo:  { bg: "bg-indigo-50",  border: "border-indigo-200", badge: "bg-indigo-600 text-white",  text: "text-indigo-800", head: "bg-indigo-600" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-200",badge: "bg-emerald-600 text-white", text: "text-emerald-800",head: "bg-emerald-600" },
  violet:  { bg: "bg-violet-50",  border: "border-violet-200", badge: "bg-violet-600 text-white",  text: "text-violet-800", head: "bg-violet-600" },
  amber:   { bg: "bg-amber-50",   border: "border-amber-200",  badge: "bg-amber-500 text-white",   text: "text-amber-800",  head: "bg-amber-500" },
  orange:  { bg: "bg-orange-50",  border: "border-orange-200", badge: "bg-orange-500 text-white",  text: "text-orange-800", head: "bg-orange-500" },
  red:     { bg: "bg-red-50",     border: "border-red-200",    badge: "bg-red-600 text-white",     text: "text-red-800",    head: "bg-red-600" },
};

const groupBg: Record<string, string> = {
  blue:    "from-blue-600 to-blue-800",
  emerald: "from-emerald-600 to-emerald-800",
  violet:  "from-violet-600 to-violet-800",
  amber:   "from-amber-500 to-orange-600",
};

// ─── Summary Table Data ─────────────────────────────────────────────────────

const summaryRows = [
  { modal: "must",              use: "Obligation (formal / self)",      negative: "mustn't = prohibition",    example: "You must wear a seatbelt." },
  { modal: "have to",           use: "Obligation (external)",           negative: "don't have to = not needed", example: "I have to work on Saturdays." },
  { modal: "had to",            use: "Past obligation",                 negative: "didn't have to",            example: "She had to retake the exam." },
  { modal: "can",               use: "Present ability",                 negative: "can't",                     example: "I can drive." },
  { modal: "could",             use: "Past ability / possibility",      negative: "couldn't",                  example: "I could swim at age 5." },
  { modal: "should",            use: "Advice / recommendation",         negative: "shouldn't",                 example: "You should see a doctor." },
  { modal: "ought to",          use: "Advice (= should, formal)",       negative: "ought not to",              example: "You ought to apologise." },
  { modal: "must (deduction)",  use: "Positive certainty",              negative: "can't (deduction)",         example: "She must be tired." },
  { modal: "might / may",       use: "Possibility (~50%)",              negative: "might not / may not",       example: "It might snow." },
];

// ─── Quiz Data ───────────────────────────────────────────────────────────────

interface QuizQ {
  id: number;
  sentence: string;
  blank: string;
  options: string[];
  answer: string;
  explanation: string;
  rule: string;
}

const quizQuestions: QuizQ[] = [
  {
    id: 1,
    sentence: "That girl ___ be her twin sister.",
    blank: "They look exactly the same.",
    options: ["must", "might", "can't", "should"],
    answer: "must",
    explanation: "The evidence (they look exactly the same) leads to a near-certain conclusion → positive deduction. Use 'must'.",
    rule: "Positive deduction",
  },
  {
    id: 2,
    sentence: "You ___ come to the field trip if you are tired.",
    blank: "It's up to you.",
    options: ["don't have to", "mustn't", "can't", "shouldn't"],
    answer: "don't have to",
    explanation: "'Don't have to' = not necessary, optional. Compare: 'mustn't' would mean it's FORBIDDEN — very different meaning!",
    rule: "Lack of obligation",
  },
  {
    id: 3,
    sentence: "You ___ tell anyone that you stole the key.",
    blank: "It's a secret.",
    options: ["mustn't", "don't have to", "couldn't", "might not"],
    answer: "mustn't",
    explanation: "'Mustn't' = prohibition. Telling someone is forbidden. 'Don't have to' would mean it's just unnecessary — wrong here.",
    rule: "Prohibition",
  },
  {
    id: 4,
    sentence: "They say Alex lives in Thailand, but it ___ be true.",
    blank: "I saw her last night!",
    options: ["can't", "mustn't", "might not", "shouldn't"],
    answer: "can't",
    explanation: "'Can't' = negative certainty / impossibility. The evidence (I saw her last night) proves it's logically impossible.",
    rule: "Negative deduction",
  },
  {
    id: 5,
    sentence: "He ___ be at the gym, but I'm not sure.",
    blank: "He usually goes at this time.",
    options: ["might", "must", "can't", "has to"],
    answer: "might",
    explanation: "'Might' = possibility, not certainty. 'But I'm not sure' confirms the speaker is guessing. May and could also work here.",
    rule: "Possibility",
  },
  {
    id: 6,
    sentence: "You ___ apologize.",
    blank: "You didn't treat her with respect.",
    options: ["should", "mustn't", "might", "can't"],
    answer: "should",
    explanation: "'Should' = recommendation / advice. 'Ought to' is a synonym and also correct. Both express that it's the right thing to do.",
    rule: "Advice & recommendation",
  },
  {
    id: 7,
    sentence: "We ___ pay for the tickets.",
    blank: "My friend works at the cinema.",
    options: ["didn't have to", "mustn't", "couldn't", "shouldn't"],
    answer: "didn't have to",
    explanation: "'Didn't have to' = past lack of necessity. It wasn't necessary to pay. 'Mustn't' is present prohibition — wrong tense and meaning.",
    rule: "Past lack of obligation",
  },
  {
    id: 8,
    sentence: "It's very cold today. It ___ snow later.",
    blank: "The forecast shows temperatures below zero.",
    options: ["might", "must", "can", "have to"],
    answer: "might",
    explanation: "'Might' = possibility. It's not certain — it could snow, but we're not sure. 'May' and 'could' are also correct alternatives.",
    rule: "Possibility",
  },
  {
    id: 9,
    sentence: "I ___ speak French when I was 8, but I've forgotten it now.",
    blank: "I lived in Paris for two years as a child.",
    options: ["could", "can", "might", "should"],
    answer: "could",
    explanation: "'Could' = past ability. 'Can' is for present ability. The phrase 'when I was 8' signals that we need the past form.",
    rule: "Past ability",
  },
  {
    id: 10,
    sentence: "You ___ smoke in this area.",
    blank: "It's a no-smoking zone — there are signs everywhere.",
    options: ["mustn't", "don't have to", "shouldn't", "couldn't"],
    answer: "mustn't",
    explanation: "'Mustn't' = prohibition. It is forbidden by the rules. 'Shouldn't' is weaker advice; 'don't have to' would mean it's optional — both wrong.",
    rule: "Prohibition",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function ModalVerbsPage() {
  const [activeTab, setActiveTab] = useState<"lesson" | "table" | "quiz">("lesson");
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Set<number>>(new Set());
  const [quizScore, setQuizScore] = useState<{ correct: number; total: number } | null>(null);
  const [quizReset, setQuizReset] = useState(0);

  const handleQuizSelect = (id: number, opt: string) => {
    if (quizSubmitted.has(id)) return;
    setQuizAnswers((a) => ({ ...a, [id]: opt }));
  };

  const handleCheckOne = (id: number) => {
    if (!quizAnswers[id]) return;
    setQuizSubmitted((s) => new Set([...s, id]));
  };

  const handleSubmitAll = () => {
    const all = new Set(quizQuestions.map((q) => q.id));
    setQuizSubmitted(all);
    const correct = quizQuestions.filter(
      (q) => quizAnswers[q.id] === q.answer
    ).length;
    setQuizScore({ correct, total: quizQuestions.length });
  };

  const handleQuizReset = () => {
    setQuizAnswers({});
    setQuizSubmitted(new Set());
    setQuizScore(null);
    setQuizReset((n) => n + 1);
  };

  const isCorrect = (q: QuizQ) => quizAnswers[q.id] === q.answer;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-5">
        <Link href="/grammar" className="hover:text-indigo-600 transition-colors">
          📝 Grammar
        </Link>
        <span>/</span>
        <span className="text-slate-700 font-medium">Modal Verbs</span>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-7 mb-7 text-white shadow-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wide">
              B2 · FCE Grammar
            </span>
            <h1 className="text-3xl font-black mt-3 mb-1">Modal Verbs</h1>
            <p className="text-indigo-100 max-w-lg text-sm">
              Master must, have to, can, should, might and their contrasting meanings.
              Includes a 10-question test with automatic correction.
            </p>
          </div>
          <div className="flex gap-3 text-center">
            {[
              { label: "Sections", value: "4" },
              { label: "Modals", value: "9" },
              { label: "Quiz Qs", value: "10" },
            ].map((s) => (
              <div key={s.label} className="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 min-w-[64px]">
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-indigo-200 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-7">
        {(["lesson", "table", "quiz"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab === "lesson" && "📖 "}
            {tab === "table" && "📋 "}
            {tab === "quiz" && "✏️ "}
            {tab === "lesson" ? "Lesson" : tab === "table" ? "Summary Table" : "Practice Quiz"}
          </button>
        ))}
      </div>

      {/* ── LESSON TAB ── */}
      {activeTab === "lesson" && (
        <div className="space-y-8">
          {modalGroups.map((group) => {
            const gBg = groupBg[group.color];
            return (
              <div key={group.id}>
                {/* Group header */}
                <div className={`bg-gradient-to-r ${gBg} rounded-2xl px-6 py-4 mb-4 flex items-center gap-3`}>
                  <span className="text-2xl">{group.icon}</span>
                  <h2 className="text-white font-black text-xl">{group.title}</h2>
                </div>

                {/* Modal cards */}
                <div className="space-y-4">
                  {group.modals.map((m) => {
                    const c = colorMap[m.color];
                    return (
                      <div key={m.modal} className={`${c.bg} border ${c.border} rounded-2xl overflow-hidden`}>
                        {/* Modal header */}
                        <div className={`${c.head} px-5 py-3 flex items-center gap-3`}>
                          <span className={`font-black text-white text-lg tracking-wide`}>{m.modal}</span>
                          <span className="text-white/70 text-sm">— {m.subtitle}</span>
                        </div>
                        {/* Rows */}
                        <div className="divide-y divide-white/60">
                          {m.rows.map((row, ri) => (
                            <div key={ri} className="px-5 py-4 grid md:grid-cols-3 gap-3">
                              <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Form</p>
                                <p className={`font-mono font-semibold text-sm ${c.text}`}>{row.form}</p>
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Use</p>
                                <p className="text-sm text-slate-700">{row.use}</p>
                                {row.note && (
                                  <p className="text-xs text-slate-400 mt-0.5 italic">{row.note}</p>
                                )}
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Example</p>
                                <p className={`text-sm italic ${c.text}`}>&ldquo;{row.example}&rdquo;</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Warning box */}
                {group.warning && (
                  <div className="mt-4 bg-red-50 border-2 border-red-300 rounded-2xl p-5">
                    <p className="font-black text-red-700 mb-3 text-sm">{group.warningTitle}</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {group.warning.map((w) => {
                        const wc = colorMap[w.color];
                        return (
                          <div key={w.modal} className={`${wc.bg} border ${wc.border} rounded-xl p-4`}>
                            <p className={`font-black text-base mb-1 ${wc.text}`}>{w.modal}</p>
                            <p className={`text-xs font-bold uppercase tracking-wide mb-2 ${wc.text}`}>
                              = {w.meaning}
                            </p>
                            <p className={`text-sm italic ${wc.text}`}>&ldquo;{w.example}&rdquo;</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* CTA to quiz */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-bold text-indigo-800">Ready to test yourself?</p>
              <p className="text-sm text-indigo-600">10 questions covering all modal verbs above.</p>
            </div>
            <button
              onClick={() => setActiveTab("quiz")}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all"
            >
              Take the quiz →
            </button>
          </div>
        </div>
      )}

      {/* ── SUMMARY TABLE TAB ── */}
      {activeTab === "table" && (
        <div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5 flex gap-3">
            <span className="text-xl">💡</span>
            <p className="text-sm text-amber-800">
              Use this table as a quick reference. Pay special attention to the negatives —
              <strong> mustn&apos;t ≠ don&apos;t have to</strong> is the most common FCE trap.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="text-left px-5 py-3 font-bold w-32">Modal</th>
                    <th className="text-left px-5 py-3 font-bold">Use</th>
                    <th className="text-left px-5 py-3 font-bold">Negative form</th>
                    <th className="text-left px-5 py-3 font-bold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {summaryRows.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}
                    >
                      <td className="px-5 py-3 font-black text-indigo-700 font-mono whitespace-nowrap">
                        {row.modal}
                      </td>
                      <td className="px-5 py-3 text-slate-700">{row.use}</td>
                      <td className="px-5 py-3 text-red-600 font-mono text-xs">{row.negative}</td>
                      <td className="px-5 py-3 text-slate-500 italic">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key contrasts */}
          <h3 className="font-bold text-slate-800 mt-7 mb-3 text-lg">🔴 Key Contrasts to Memorise</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                title: "mustn't vs. don't have to",
                a: { label: "mustn't", desc: "FORBIDDEN — do not do it", ex: "You mustn't park here.", color: "red" },
                b: { label: "don't have to", desc: "NOT NECESSARY — optional", ex: "You don't have to wear a tie.", color: "amber" },
              },
              {
                title: "must vs. might (deduction)",
                a: { label: "must", desc: "CERTAIN — logically true", ex: "She must be at home (her car is here).", color: "blue" },
                b: { label: "might", desc: "POSSIBLE — not certain", ex: "She might be at home (I'm not sure).", color: "violet" },
              },
              {
                title: "can vs. could (ability)",
                a: { label: "can", desc: "PRESENT ability", ex: "I can play the piano.", color: "emerald" },
                b: { label: "could", desc: "PAST ability", ex: "I could play the piano at age 7.", color: "indigo" },
              },
              {
                title: "should vs. must (advice vs. obligation)",
                a: { label: "should", desc: "ADVICE — it's a good idea", ex: "You should see a doctor.", color: "violet" },
                b: { label: "must", desc: "OBLIGATION — it's required", ex: "You must see a doctor immediately.", color: "blue" },
              },
            ].map((contrast) => (
              <div key={contrast.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-700 px-4 py-2">
                  <p className="text-white text-xs font-bold uppercase tracking-wide">{contrast.title}</p>
                </div>
                {[contrast.a, contrast.b].map((side) => {
                  const c = colorMap[side.color];
                  return (
                    <div key={side.label} className={`${c.bg} px-4 py-3 border-b border-slate-100`}>
                      <span className={`font-black font-mono ${c.text}`}>{side.label}</span>
                      <span className="text-slate-500 text-xs ml-2">= {side.desc}</span>
                      <p className={`text-sm italic mt-1 ${c.text}`}>&ldquo;{side.ex}&rdquo;</p>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── QUIZ TAB ── */}
      {activeTab === "quiz" && (
        <div key={quizReset}>
          {/* Score banner */}
          {quizScore && (
            <div className={`rounded-2xl p-5 mb-6 flex items-center gap-4 flex-wrap ${
              quizScore.correct === quizScore.total
                ? "bg-emerald-50 border-2 border-emerald-400"
                : quizScore.correct >= 7
                ? "bg-blue-50 border-2 border-blue-300"
                : quizScore.correct >= 5
                ? "bg-amber-50 border-2 border-amber-300"
                : "bg-red-50 border-2 border-red-300"
            }`}>
              <span className="text-5xl">
                {quizScore.correct === 10 ? "🏆" : quizScore.correct >= 7 ? "🎉" : quizScore.correct >= 5 ? "📖" : "💪"}
              </span>
              <div className="flex-1">
                <p className="font-black text-2xl text-slate-800">
                  {quizScore.correct}/10
                  <span className="text-base font-normal text-slate-500 ml-2">
                    ({Math.round((quizScore.correct / 10) * 100)}%)
                  </span>
                </p>
                <p className="text-slate-600 text-sm mt-0.5">
                  {quizScore.correct === 10
                    ? "Perfect score! You have mastered modal verbs."
                    : quizScore.correct >= 7
                    ? "Great result! Review the mistakes carefully."
                    : quizScore.correct >= 5
                    ? "Good effort — re-read the lesson and try again."
                    : "Keep practising — go back to the lesson first."}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleQuizReset}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm hover:bg-slate-50 transition-all"
                >
                  Try again
                </button>
                <button
                  onClick={() => setActiveTab("lesson")}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm hover:bg-indigo-700 transition-all"
                >
                  Back to lesson
                </button>
              </div>
            </div>
          )}

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-slate-400 mb-1.5">
              <span>{quizSubmitted.size}/10 answered</span>
              {quizScore && (
                <span className="text-emerald-600 font-medium">
                  {quizScore.correct} correct · {quizScore.total - quizScore.correct} wrong
                </span>
              )}
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${(quizSubmitted.size / 10) * 100}%` }}
              />
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-5">
            {quizQuestions.map((q, qi) => {
              const done = quizSubmitted.has(q.id);
              const correct = isCorrect(q);
              return (
                <div
                  key={q.id}
                  className={`bg-white rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${
                    done
                      ? correct
                        ? "border-emerald-300"
                        : "border-red-300"
                      : "border-slate-200"
                  }`}
                >
                  {/* Question header */}
                  <div className={`px-5 py-3 flex items-center justify-between ${
                    done ? (correct ? "bg-emerald-50" : "bg-red-50") : "bg-slate-50"
                  }`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                        done
                          ? correct
                            ? "bg-emerald-500 text-white"
                            : "bg-red-500 text-white"
                          : "bg-slate-200 text-slate-500"
                      }`}>
                        {done ? (correct ? "✓" : "✗") : qi + 1}
                      </span>
                      <span className={`text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                        done
                          ? correct
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-700"
                          : "bg-indigo-100 text-indigo-600"
                      }`}>
                        {q.rule}
                      </span>
                    </div>
                    <span className="text-xs text-slate-300 font-mono">Q{qi + 1}/10</span>
                  </div>

                  <div className="px-5 py-4">
                    {/* Sentence */}
                    <div className="mb-4">
                      <p className="font-semibold text-slate-800 text-base leading-relaxed">
                        {q.sentence.replace("___", "______")}
                      </p>
                      <p className="text-slate-400 text-sm italic mt-0.5">{q.blank}</p>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {q.options.map((opt) => {
                        const isAnswer = opt === q.answer;
                        const isSelected = quizAnswers[q.id] === opt;
                        let cls = "border-slate-200 text-slate-700 hover:border-indigo-300";
                        if (done) {
                          if (isAnswer) cls = "border-emerald-400 bg-emerald-100 text-emerald-800";
                          else if (isSelected) cls = "border-red-400 bg-red-100 text-red-800";
                          else cls = "border-slate-100 text-slate-300 bg-slate-50";
                        } else if (isSelected) {
                          cls = "border-indigo-500 bg-indigo-50 text-indigo-700";
                        }
                        return (
                          <button
                            key={opt}
                            onClick={() => handleQuizSelect(q.id, opt)}
                            disabled={done}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-semibold font-mono transition-all text-left ${cls}`}
                          >
                            {done && isAnswer && "✓ "}
                            {done && isSelected && !isAnswer && "✗ "}
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {/* Check button or explanation */}
                    {!done ? (
                      <button
                        onClick={() => handleCheckOne(q.id)}
                        disabled={!quizAnswers[q.id]}
                        className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        Check answer
                      </button>
                    ) : (
                      <div className={`rounded-xl p-4 border ${correct ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
                        <p className={`text-xs font-black uppercase tracking-wide mb-1.5 ${correct ? "text-emerald-600" : "text-red-600"}`}>
                          {correct ? "✓ Correct!" : `✗ Correct answer: ${q.answer}`}
                        </p>
                        <p className="text-sm text-slate-700">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit all */}
          {!quizScore && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleSubmitAll}
                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg text-base"
              >
                Submit all & see final score
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
