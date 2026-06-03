"use client";
import { useState, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const adjectives = [
  "enthusiastic", "passionate", "reliable", "committed",
  "willing to learn", "eager to learn", "creative", "open-minded",
  "a team player", "a fast learner", "hardworking", "organised", "detail-oriented",
];

const financePhrases = [
  { phrase: "My role involved managing accounts payable and receivable.", tag: "Accounts" },
  { phrase: "I was responsible for monthly bank reconciliations.", tag: "Reconciliation" },
  { phrase: "I prepared cash flow forecasts on a weekly basis.", tag: "Forecasting" },
  { phrase: "I worked closely with the CFO on budget variance analysis.", tag: "Budgeting" },
  { phrase: "I have experience with month-end and year-end closing.", tag: "Closing" },
  { phrase: "I ensured compliance with internal financial controls.", tag: "Compliance" },
];

const tips = [
  { quote: "If you fail to prepare, you prepare to fail.", advice: "Practise your answers out loud before the interview. Record yourself if you can.", icon: "📚" },
  { quote: "Research the company.", advice: "Check their website, social media, values, mission and employee testimonials on LinkedIn.", icon: "🔍" },
  { quote: "Remember: you are interviewing them too.", advice: "An interview is a mutual evaluation. Ask questions and assess if this is the right place for you.", icon: "🤝" },
];

interface IQ {
  id: number;
  question: string;
  subtitle: string;
  color: string;
  emoji: string;
  tip: string;
  structure: string[];
  exampleAnswer: string;
  keyPhrases: string[];
}

const questions: IQ[] = [
  {
    id: 1,
    question: "Tell me about yourself.",
    subtitle: "Breaking the ice",
    color: "blue",
    emoji: "👋",
    tip: "The interviewer wants a brief professional summary — not your life story. Use the Present → Past → Future structure and keep it under 2 minutes.",
    structure: [
      '"I am from [place] and I completed my studies in [field] at [university]."',
      '"I have been working in the field for [time]."',
      '"My last role as a [position] involved [responsibilities]."',
      'No experience? → "To be honest, I\'m aware I don\'t have much experience, but I am willing / eager to learn. I am a fast learner."',
    ],
    exampleAnswer: "Well, I am from Spain and I completed my studies in accounting at the University of Valencia. I have been working in the field for about 10 years. My last role as a treasury analyst involved managing cash flow, bank reconciliations and monthly reporting.",
    keyPhrases: ["I completed my studies in...", "I have been working in the field for...", "My last role involved...", "I am willing / eager to learn.", "I am a fast learner."],
  },
  {
    id: 2,
    question: "Why would you like to work with us?",
    subtitle: "Show you did your homework",
    color: "indigo",
    emoji: "🏢",
    tip: "Research the company before the interview. Name something specific — a value, a project, a product. Generic answers like 'you're a great company' score zero.",
    structure: [
      '"I think I could be a good fit because I looked into your website and I learned about your values and the way you organise yourselves."',
      '"For instance, I think it\'s brilliant that you [something specific]."',
      '"I believe my experience in [area] aligns well with your team\'s needs."',
    ],
    exampleAnswer: "I think I could be a good fit because I looked into your website and learned about your values and the way you organise yourselves. For instance, I think it's brilliant that you invest so heavily in employee development — that's something I look for in a company. I also believe my background in financial reporting aligns well with the role you're offering.",
    keyPhrases: ["I think I could be a good fit because...", "I looked into your website and...", "For instance, I think it's brilliant that...", "I believe my experience aligns with..."],
  },
  {
    id: 3,
    question: "What are your weaknesses?",
    subtitle: "Be honest — but not too honest",
    color: "rose",
    emoji: "🤔",
    tip: "Show self-awareness. Choose a real (but not critical) weakness. Always explain what you are actively doing to improve it. Avoid clichés like 'I work too hard'.",
    structure: [
      '"That\'s a tricky one. Well, I guess that people would say I am a bit [weakness]..."',
      '"...but I\'m working on it."',
      '"I find it hard to [weakness], but that\'s something I\'m working on."',
      '❌ Avoid: "I\'m a perfectionist." / "I work too hard." — these sound insincere.',
    ],
    exampleAnswer: "That's a tricky one. Well, I guess people would say I find it hard to delegate — I tend to want to handle things myself to ensure quality. But I'm working on it: I've started using project management tools to assign tasks more clearly and trust my colleagues. It's something I've actively been improving over the past year.",
    keyPhrases: ["That's a tricky one.", "I guess people would say I am a bit...", "...but I'm working on it.", "I find it hard to... but that's something I'm working on."],
  },
  {
    id: 4,
    question: "What are your strengths?",
    subtitle: "Sell yourself — naturally",
    color: "emerald",
    emoji: "💪",
    tip: "Use an impersonal frame ('people say') to avoid sounding arrogant. Back up each strength with a concrete example. End with team skills and 'thrive under pressure'.",
    structure: [
      '"Well, people usually say that I am [adjective] and [adjective]."',
      '"I usually [concrete example] because for me it\'s essential to [reason]."',
      '"I also work well in a team."',
      '"I thrive under pressure." (= I perform very well under pressure / tight deadlines)',
    ],
    exampleAnswer: "Well, people usually say that I am reliable and detail-oriented. I usually double-check my figures before submitting reports because for me it's essential to maintain accuracy in financial data. I also work well in a team — I find that collaboration always produces better results. And I would say I thrive under pressure; tight deadlines don't stress me out, they motivate me.",
    keyPhrases: ["People usually say that I am...", "I usually... because for me it's essential to...", "I work well in a team.", "I thrive under pressure."],
  },
  {
    id: 5,
    question: "Why did you leave your last job?",
    subtitle: "Never criticise previous employers",
    color: "amber",
    emoji: "🚪",
    tip: "Always frame your departure positively. Focus on personal growth, new challenges or logistical reasons. Never speak badly about a previous boss or company.",
    structure: [
      '"Even though I [something positive about the old job], I felt it was time to move forward."',
      '"Even though I learned a lot there, I felt it was time to move forward."',
      '"One of the main reasons for leaving was [neutral reason]."',
      '"I had to commute every day and it was taking a toll on my work-life balance."',
    ],
    exampleAnswer: "Even though I learned a great deal in my previous role and truly valued the team, I felt it was time to move forward and take on new challenges. One of the main reasons for leaving was that the position had limited growth opportunities. I was looking for a role where I could develop my skills further. I also had a long daily commute, which was taking a toll on my work-life balance.",
    keyPhrases: ["Even though I... I felt it was time to move forward.", "One of the main reasons for leaving was...", "I was looking for a role where I could...", "It was taking a toll on my work-life balance."],
  },
  {
    id: 6,
    question: "Do you have any questions for us?",
    subtitle: "Always have at least one ready",
    color: "violet",
    emoji: "❓",
    tip: "Never say 'No, I'm fine thanks'. Always ask at least 2 questions. This demonstrates curiosity, professionalism and genuine interest in the role.",
    structure: [
      '"Yes, actually, I\'d like to know if training is provided."',
      '"Will I be required to travel?"',
      '"Could you tell me more about the team I\'d be working with?"',
      '"What does success look like in this role after the first six months?"',
    ],
    exampleAnswer: "Yes, absolutely. First, I'd like to know if there are any training or professional development opportunities provided. Second, could you tell me more about the team I'd be working with — the size and how it's structured? And finally, what does success look like in this role after the first six months? I want to make sure I can hit the ground running from day one.",
    keyPhrases: ["I'd like to know if...", "Will I be required to...?", "Could you tell me more about...?", "What does success look like in this role?", "I want to hit the ground running."],
  },
];

// ─── Color map ────────────────────────────────────────────────────────────────

const C: Record<string, { bg: string; border: string; text: string; head: string; light: string; ring: string }> = {
  blue:   { bg:"bg-blue-50",   border:"border-blue-200",   text:"text-blue-800",   head:"bg-blue-600",   light:"bg-blue-100",  ring:"ring-blue-400" },
  indigo: { bg:"bg-indigo-50", border:"border-indigo-200", text:"text-indigo-800", head:"bg-indigo-600", light:"bg-indigo-100",ring:"ring-indigo-400" },
  rose:   { bg:"bg-rose-50",   border:"border-rose-200",   text:"text-rose-800",   head:"bg-rose-600",   light:"bg-rose-100",  ring:"ring-rose-400" },
  emerald:{ bg:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-800",head:"bg-emerald-600",light:"bg-emerald-100",ring:"ring-emerald-400"},
  amber:  { bg:"bg-amber-50",  border:"border-amber-200",  text:"text-amber-800",  head:"bg-amber-500",  light:"bg-amber-100", ring:"ring-amber-400" },
  violet: { bg:"bg-violet-50", border:"border-violet-200", text:"text-violet-800", head:"bg-violet-600", light:"bg-violet-100",ring:"ring-violet-400" },
};

// ─── Timer hook ───────────────────────────────────────────────────────────────

function useTimer() {
  const [timeLeft, setTimeLeft] = useState(120);
  const [running, setRunning] = useState(false);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (timeLeft === 0) { setRunning(false); setExpired(true); return; }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [running, timeLeft]);

  const start = () => { setTimeLeft(120); setExpired(false); setRunning(true); };
  const stop  = () => setRunning(false);
  const reset = () => { setTimeLeft(120); setRunning(false); setExpired(false); };
  const fmt   = `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`;
  const pct   = ((120 - timeLeft) / 120) * 100;

  return { timeLeft, running, expired, start, stop, reset, fmt, pct };
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function InterviewPage() {
  const [tab, setTab] = useState<"guide" | "simulator" | "practice">("guide");

  // Guide state
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [selectedAdj, setSelectedAdj] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState<string | null>(null);

  // Simulator state
  const [simIdx, setSimIdx] = useState(0);
  const [simAnswer, setSimAnswer] = useState("");
  const [simShowModel, setSimShowModel] = useState(false);
  const simTimer = useTimer();

  // Full practice state
  const [practiceStep, setPracticeStep] = useState(0); // 0=idle, 1-6=question, 7=done
  const [practiceAnswers, setPracticeAnswers] = useState<string[]>(Array(6).fill(""));
  const [practiceShowModel, setPracticeShowModel] = useState(false);
  const practiceTimer = useTimer();

  const toggleAdj = (a: string) =>
    setSelectedAdj((s) => { const n = new Set(s); n.has(a) ? n.delete(a) : n.add(a); return n; });

  const copyPhrase = (phrase: string) => {
    navigator.clipboard.writeText(phrase).catch(() => {});
    setCopied(phrase);
    setTimeout(() => setCopied(null), 1500);
  };

  const handleSimQuestion = (idx: number) => {
    setSimIdx(idx);
    setSimAnswer("");
    setSimShowModel(false);
    simTimer.reset();
  };

  const handlePracticeNext = () => {
    practiceTimer.reset();
    setPracticeShowModel(false);
    if (practiceStep < 6) {
      setPracticeStep((s) => s + 1);
    } else {
      setPracticeStep(7);
    }
  };

  const handlePracticeReset = () => {
    setPracticeStep(0);
    setPracticeAnswers(Array(6).fill(""));
    setPracticeShowModel(false);
    practiceTimer.reset();
  };

  const currentQ = questions[simIdx];
  const practiceQ = practiceStep >= 1 && practiceStep <= 6 ? questions[practiceStep - 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-3xl p-7 mb-7 text-white shadow-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wide">
              B2 · Job Interview English
            </span>
            <h1 className="text-3xl font-black mt-3 mb-1">Interview Simulator</h1>
            <p className="text-blue-100 max-w-lg text-sm leading-relaxed">
              Master the 6 most common interview questions, practise with a 2-minute timer,
              and run a full mock interview in sequence.
            </p>
          </div>
          <div className="flex gap-3 text-center flex-shrink-0">
            {[
              { label: "Questions", value: "6" },
              { label: "Adjectives", value: "13" },
              { label: "Finance phrases", value: "6" },
            ].map((s) => (
              <div key={s.label} className="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 min-w-[68px]">
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-blue-200 text-xs leading-tight mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-7">
        {([
          { key: "guide",     label: "📋 Study Guide" },
          { key: "simulator", label: "🎙️ Simulator" },
          { key: "practice",  label: "▶️ Full Interview" },
        ] as const).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              tab === key ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── GUIDE TAB ── */}
      {tab === "guide" && (
        <div className="space-y-10">

          {/* 3 Tips */}
          <div>
            <h2 className="font-black text-slate-800 text-lg mb-4 flex items-center gap-2">
              <span>💡</span> 3 Golden Rules
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {tips.map((tip, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-3xl mb-3">{tip.icon}</div>
                  <p className="font-bold text-slate-800 text-sm mb-1 italic">&ldquo;{tip.quote}&rdquo;</p>
                  <p className="text-slate-500 text-sm">{tip.advice}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 6 Question Cards */}
          <div>
            <h2 className="font-black text-slate-800 text-lg mb-4 flex items-center gap-2">
              <span>🎙️</span> The 6 Essential Questions
            </h2>
            <div className="space-y-3">
              {questions.map((q) => {
                const c = C[q.color];
                const isOpen = openCard === q.id;
                return (
                  <div key={q.id} className={`rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${c.border}`}>
                    {/* Header (always visible) */}
                    <button
                      onClick={() => setOpenCard(isOpen ? null : q.id)}
                      className={`w-full text-left flex items-center gap-4 px-5 py-4 ${isOpen ? c.head : "bg-white hover:bg-slate-50"} transition-colors`}
                    >
                      <span className={`text-3xl flex-shrink-0 ${isOpen ? "" : ""}`}>{q.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`font-black text-base ${isOpen ? "text-white" : "text-slate-800"}`}>{q.question}</p>
                        <p className={`text-sm ${isOpen ? "text-white/70" : "text-slate-400"}`}>{q.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isOpen ? "bg-white/20 text-white" : c.light + " " + c.text}`}>
                          Q{q.id}
                        </span>
                        <span className={`text-lg transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : "text-slate-300"}`}>▼</span>
                      </div>
                    </button>

                    {/* Expanded body */}
                    {isOpen && (
                      <div className={`${c.bg} px-5 py-5 border-t ${c.border}`}>
                        {/* Tip */}
                        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5 flex gap-2">
                          <span className="text-lg flex-shrink-0">💡</span>
                          <p className="text-sm text-amber-800">{q.tip}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                          {/* Structure */}
                          <div>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-3">Structure & Model Phrases</p>
                            <div className="space-y-2">
                              {q.structure.map((s, i) => (
                                <div key={i} className={`rounded-xl px-3 py-2.5 text-sm border ${c.border} bg-white`}>
                                  <p className={`font-mono ${s.startsWith("❌") || s.startsWith("No experience") ? "text-slate-500 italic" : c.text + " font-semibold"}`}>
                                    {s}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Key phrases + example */}
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-2">Key Phrases</p>
                              <div className="flex flex-wrap gap-1.5">
                                {q.keyPhrases.map((kp) => (
                                  <span key={kp} className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${c.light} ${c.text} ${c.border}`}>
                                    {kp}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-2">Full Example Answer</p>
                              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
                                <p className={`text-sm italic leading-relaxed ${c.text}`}>&ldquo;{q.exampleAnswer}&rdquo;</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button
                            onClick={() => { setTab("simulator"); handleSimQuestion(q.id - 1); }}
                            className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1"
                          >
                            Practise this question in the simulator →
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Adjectives */}
          <div>
            <h2 className="font-black text-slate-800 text-lg mb-1 flex items-center gap-2">
              <span>🏷️</span> Adjectives to Describe Yourself
            </h2>
            <p className="text-slate-400 text-sm mb-4">Click to select the ones that describe you best. Build your personal profile.</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {adjectives.map((adj) => {
                const selected = selectedAdj.has(adj);
                return (
                  <button
                    key={adj}
                    onClick={() => toggleAdj(adj)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                      selected
                        ? "bg-blue-600 border-blue-600 text-white shadow-md scale-105"
                        : "bg-white border-slate-200 text-slate-600 hover:border-blue-300"
                    }`}
                  >
                    {selected && <span className="mr-1">✓</span>}
                    {adj}
                  </button>
                );
              })}
            </div>
            {selectedAdj.size > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-2xl px-5 py-4">
                <p className="text-xs font-black text-blue-500 uppercase tracking-wide mb-2">Your profile sentence:</p>
                <p className="text-blue-800 font-semibold text-sm">
                  &ldquo;People usually say that I am{" "}
                  {Array.from(selectedAdj).slice(0, 3).join(", ")}
                  {selectedAdj.size > 3 ? ` and ${Array.from(selectedAdj)[3]}` : ""}.&rdquo;
                </p>
                <button
                  onClick={() => setSelectedAdj(new Set())}
                  className="text-xs text-blue-400 hover:text-blue-600 mt-2 transition-colors"
                >
                  Clear selection
                </button>
              </div>
            )}
          </div>

          {/* Finance Phrases */}
          <div>
            <h2 className="font-black text-slate-800 text-lg mb-1 flex items-center gap-2">
              <span>💼</span> Finance & Accounting Key Phrases
            </h2>
            <p className="text-slate-400 text-sm mb-4">Use these when describing your responsibilities. Click to copy.</p>
            <div className="grid md:grid-cols-2 gap-3">
              {financePhrases.map((fp) => (
                <button
                  key={fp.phrase}
                  onClick={() => copyPhrase(fp.phrase)}
                  className={`text-left rounded-xl border-2 px-4 py-3.5 transition-all hover:shadow-md group ${
                    copied === fp.phrase
                      ? "border-emerald-400 bg-emerald-50"
                      : "border-slate-200 bg-white hover:border-blue-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full mb-2 inline-block">
                        {fp.tag}
                      </span>
                      <p className={`text-sm font-semibold leading-snug ${
                        copied === fp.phrase ? "text-emerald-700" : "text-slate-700"
                      }`}>
                        {copied === fp.phrase ? "✓ Copied!" : `"${fp.phrase}"`}
                      </p>
                    </div>
                    <span className={`text-slate-300 group-hover:text-blue-400 transition-colors flex-shrink-0 text-lg ${copied === fp.phrase ? "text-emerald-400" : ""}`}>
                      {copied === fp.phrase ? "✓" : "⎘"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── SIMULATOR TAB ── */}
      {tab === "simulator" && (
        <div>
          {/* Question selector */}
          <div className="flex flex-wrap gap-2 mb-6">
            {questions.map((q, i) => {
              const c = C[q.color];
              return (
                <button
                  key={q.id}
                  onClick={() => handleSimQuestion(i)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                    simIdx === i
                      ? `${c.head} text-white border-transparent shadow-md`
                      : `bg-white ${c.border} ${c.text} hover:shadow-sm`
                  }`}
                >
                  <span>{q.emoji}</span>
                  <span className="hidden sm:inline">Q{q.id}</span>
                  <span className="sm:hidden">{q.id}</span>
                </button>
              );
            })}
          </div>

          {/* Current question card */}
          <div className={`rounded-3xl border-2 overflow-hidden shadow-lg mb-5 ${C[currentQ.color].border}`}>
            {/* Header */}
            <div className={`${C[currentQ.color].head} px-6 py-5 text-white`}>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-3xl">{currentQ.emoji}</span>
                <span className="text-sm font-bold bg-white/20 px-2 py-0.5 rounded-full">Q{currentQ.id} of 6</span>
              </div>
              <h2 className="text-2xl font-black">{currentQ.question}</h2>
              <p className="text-white/70 text-sm mt-1">{currentQ.subtitle}</p>
            </div>

            {/* Tip */}
            <div className={`${C[currentQ.color].bg} px-6 py-4 border-b ${C[currentQ.color].border}`}>
              <p className="text-sm text-slate-600">
                <span className="font-bold">💡 Tip: </span>{currentQ.tip}
              </p>
            </div>

            {/* Practice area */}
            <div className="bg-white px-6 py-5">
              {/* Timer */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold text-slate-500">2-minute response timer</p>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono font-black text-xl ${
                      simTimer.timeLeft <= 30 && simTimer.running ? "text-red-500 animate-pulse" : "text-slate-700"
                    }`}>
                      {simTimer.fmt}
                    </span>
                    {!simTimer.running && !simTimer.expired ? (
                      <button
                        onClick={simTimer.start}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all"
                      >
                        ▶ Start
                      </button>
                    ) : simTimer.running ? (
                      <button
                        onClick={simTimer.stop}
                        className="px-3 py-1.5 bg-slate-500 text-white rounded-lg text-xs font-bold hover:bg-slate-600 transition-all"
                      >
                        ⏸ Stop
                      </button>
                    ) : (
                      <button
                        onClick={simTimer.reset}
                        className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200 transition-all"
                      >
                        ↺ Reset
                      </button>
                    )}
                  </div>
                </div>
                {/* Progress bar */}
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      simTimer.timeLeft <= 30 ? "bg-red-400" : `bg-${currentQ.color}-500`
                    }`}
                    style={{ width: `${100 - simTimer.pct}%` }}
                  />
                </div>
                {simTimer.expired && (
                  <p className="text-xs text-red-500 font-bold mt-1 animate-pulse">⏰ Time&rsquo;s up! Check the model answer.</p>
                )}
              </div>

              <textarea
                value={simAnswer}
                onChange={(e) => setSimAnswer(e.target.value)}
                placeholder={`Type your answer to "${currentQ.question}" here...`}
                className="w-full h-36 border-2 border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 resize-none outline-none focus:border-blue-400 transition-colors leading-relaxed"
              />

              <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                <span className="text-xs text-slate-400">
                  {simAnswer.trim().split(/\s+/).filter(Boolean).length} words
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setSimShowModel(!simShowModel); }}
                    className="px-4 py-2 border-2 border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:border-blue-300 transition-all"
                  >
                    {simShowModel ? "Hide" : "Show"} model answer
                  </button>
                  <button
                    onClick={() => handleSimQuestion((simIdx + 1) % 6)}
                    className={`px-4 py-2 text-white rounded-xl text-sm font-semibold transition-all ${C[currentQ.color].head} hover:opacity-90`}
                  >
                    Next question →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Model answer (collapsible) */}
          {simShowModel && (
            <div className={`${C[currentQ.color].bg} border-2 ${C[currentQ.color].border} rounded-2xl p-5 mb-5`}>
              <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-3">Model Answer</p>
              <p className={`text-sm italic leading-relaxed ${C[currentQ.color].text} mb-4`}>
                &ldquo;{currentQ.exampleAnswer}&rdquo;
              </p>
              <div>
                <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-2">Key Phrases Used</p>
                <div className="flex flex-wrap gap-1.5">
                  {currentQ.keyPhrases.map((kp) => (
                    <span key={kp} className={`text-xs px-2.5 py-1 rounded-lg border font-medium bg-white ${C[currentQ.color].text} ${C[currentQ.color].border}`}>
                      {kp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Useful phrases quick ref */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-3">Structure for this question</p>
            <div className="space-y-2">
              {currentQ.structure.map((s, i) => (
                <div key={i} className={`text-sm font-mono px-3 py-2 rounded-xl border ${C[currentQ.color].border} ${C[currentQ.color].bg} ${C[currentQ.color].text}`}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── FULL INTERVIEW TAB ── */}
      {tab === "practice" && (
        <div>
          {/* Step 0: intro screen */}
          {practiceStep === 0 && (
            <div className="text-center py-10">
              <div className="text-7xl mb-5">🎤</div>
              <h2 className="text-2xl font-black text-slate-800 mb-3">Full Interview Simulation</h2>
              <p className="text-slate-500 max-w-md mx-auto mb-3 text-sm leading-relaxed">
                You will be asked all 6 questions in sequence, just like a real interview.
                Each question has a <strong>2-minute timer</strong>. Write your answer,
                then see the model response before moving on.
              </p>
              <div className="flex justify-center gap-4 mb-8 text-sm text-slate-400">
                {questions.map((q) => (
                  <div key={q.id} className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{q.emoji}</span>
                    <span className="text-xs">Q{q.id}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setPracticeStep(1)}
                className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl font-black text-lg hover:opacity-90 transition-all shadow-xl"
              >
                Start Full Interview →
              </button>
            </div>
          )}

          {/* Steps 1–6: active question */}
          {practiceQ && practiceStep >= 1 && practiceStep <= 6 && (
            <div>
              {/* Progress */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1.5 flex-1">
                  {questions.map((q, i) => (
                    <div
                      key={q.id}
                      className={`h-2 flex-1 rounded-full transition-all ${
                        i < practiceStep - 1 ? "bg-emerald-400"
                        : i === practiceStep - 1 ? `bg-blue-500`
                        : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-500 whitespace-nowrap">
                  {practiceStep}/6
                </span>
              </div>

              {/* Question display */}
              <div className={`rounded-3xl border-2 overflow-hidden shadow-lg mb-5 ${C[practiceQ.color].border}`}>
                <div className={`${C[practiceQ.color].head} px-6 py-5 text-white`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">{practiceQ.emoji}</span>
                    <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
                      Question {practiceStep} of 6 — {practiceQ.subtitle}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black">{practiceQ.question}</h2>
                </div>

                <div className="bg-white px-6 py-5">
                  {/* Timer */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-bold text-slate-500">Response time</p>
                      <div className="flex items-center gap-2">
                        <span className={`font-mono font-black text-2xl ${
                          practiceTimer.timeLeft <= 30 && practiceTimer.running ? "text-red-500" : "text-slate-700"
                        }`}>
                          {practiceTimer.fmt}
                        </span>
                        {!practiceTimer.running && !practiceTimer.expired ? (
                          <button
                            onClick={practiceTimer.start}
                            className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-all"
                          >
                            ▶ Start timer
                          </button>
                        ) : practiceTimer.running ? (
                          <button
                            onClick={() => { practiceTimer.stop(); setPracticeShowModel(true); }}
                            className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition-all"
                          >
                            ✓ Done
                          </button>
                        ) : null}
                      </div>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          practiceTimer.timeLeft <= 30 ? "bg-red-400" : "bg-blue-500"
                        }`}
                        style={{ width: `${100 - practiceTimer.pct}%` }}
                      />
                    </div>
                    {(practiceTimer.expired) && !practiceShowModel && (
                      <p className="text-xs text-red-500 font-bold mt-1">⏰ Time&rsquo;s up!</p>
                    )}
                  </div>

                  <textarea
                    value={practiceAnswers[practiceStep - 1]}
                    onChange={(e) => {
                      const next = [...practiceAnswers];
                      next[practiceStep - 1] = e.target.value;
                      setPracticeAnswers(next);
                    }}
                    placeholder={`Your answer to "${practiceQ.question}"...`}
                    className="w-full h-36 border-2 border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 resize-none outline-none focus:border-blue-400 transition-colors leading-relaxed"
                  />
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-slate-400">
                      {practiceAnswers[practiceStep - 1].trim().split(/\s+/).filter(Boolean).length} words
                    </span>
                    {!practiceShowModel && (practiceTimer.expired || !practiceTimer.running) && (
                      <button
                        onClick={() => setPracticeShowModel(true)}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        See model answer →
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Model answer reveal */}
              {(practiceShowModel || practiceTimer.expired) && (
                <div className={`${C[practiceQ.color].bg} border-2 ${C[practiceQ.color].border} rounded-2xl p-5 mb-5`}>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-3">Model Answer</p>
                  <p className={`text-sm italic leading-relaxed ${C[practiceQ.color].text} mb-4`}>
                    &ldquo;{practiceQ.exampleAnswer}&rdquo;
                  </p>
                  <div className="mb-4">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-wide mb-2">Key Phrases</p>
                    <div className="flex flex-wrap gap-1.5">
                      {practiceQ.keyPhrases.map((kp) => (
                        <span key={kp} className={`text-xs px-2.5 py-1 rounded-lg border font-medium bg-white ${C[practiceQ.color].text} ${C[practiceQ.color].border}`}>
                          {kp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={handlePracticeNext}
                    className={`w-full py-3 text-white rounded-xl font-black text-base hover:opacity-90 transition-all ${C[practiceQ.color].head}`}
                  >
                    {practiceStep < 6 ? `Next: Question ${practiceStep + 1} →` : "Finish interview ✓"}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Step 7: completion */}
          {practiceStep === 7 && (
            <div>
              <div className="text-center py-8 mb-8">
                <div className="text-7xl mb-4">🏆</div>
                <h2 className="text-2xl font-black text-slate-800 mb-2">Interview Complete!</h2>
                <p className="text-slate-500 text-sm max-w-md mx-auto">
                  Great work! You answered all 6 questions. Review your answers below and compare them with the model answers.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {questions.map((q, i) => {
                  const c = C[q.color];
                  return (
                    <div key={q.id} className={`bg-white rounded-2xl border-2 ${c.border} overflow-hidden shadow-sm`}>
                      <div className={`${c.head} px-5 py-3 flex items-center gap-2`}>
                        <span>{q.emoji}</span>
                        <span className="text-white font-bold text-sm">{q.question}</span>
                      </div>
                      <div className="px-5 py-4 grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Your answer</p>
                          <p className="text-sm text-slate-600 italic leading-relaxed">
                            {practiceAnswers[i] || <span className="text-slate-300">No answer recorded.</span>}
                          </p>
                        </div>
                        <div className={`${c.bg} rounded-xl p-3`}>
                          <p className={`text-xs font-bold uppercase tracking-wide mb-1 ${c.text} opacity-60`}>Model answer</p>
                          <p className={`text-sm italic leading-relaxed ${c.text}`}>&ldquo;{q.exampleAnswer}&rdquo;</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handlePracticeReset}
                  className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg"
                >
                  ↺ Start again
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
