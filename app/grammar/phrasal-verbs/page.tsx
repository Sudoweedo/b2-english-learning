"use client";
import { useState } from "react";
import Link from "next/link";

// ─── Phrasal Verbs Data ──────────────────────────────────────────────────────

interface PhrasalVerb {
  id: number;
  verb: string;
  translation: string;
  grammar: string | null;
  definition: string;
  example: string;
  emoji: string;
  color: string;
  fceNote?: string;
}

const phrasalVerbs: PhrasalVerb[] = [
  {
    id: 1,
    verb: "BREAK DOWN",
    translation: "averiarse / desmoronarse emocionalmente",
    grammar: null,
    definition: "To stop working (machine/vehicle) or to lose emotional control",
    example: "Our car broke down last week.",
    emoji: "🔧",
    color: "red",
  },
  {
    id: 2,
    verb: "CALL OFF",
    translation: "cancelar un evento",
    grammar: null,
    definition: "To cancel a planned event or activity",
    example: "The meeting was called off due to the rain.",
    emoji: "❌",
    color: "orange",
  },
  {
    id: 3,
    verb: "COME UP WITH",
    translation: "dar con una idea o solución",
    grammar: null,
    definition: "To think of or produce an idea, plan or solution",
    example: "I came up with a solution quickly.",
    emoji: "💡",
    color: "amber",
  },
  {
    id: 4,
    verb: "END UP",
    translation: "acabar haciendo algo / en algún lugar",
    grammar: "+ gerund (-ing)",
    definition: "To finally be in a situation or do something, often unexpectedly",
    example: "You'll end up losing your job if you arrive late every day.",
    emoji: "🔚",
    color: "yellow",
  },
  {
    id: 5,
    verb: "FALL OUT",
    translation: "tener un conflicto y distanciarse",
    grammar: null,
    definition: "To have an argument with someone and stop being friends",
    example: "We fell out last week and I don't feel like talking to him.",
    emoji: "💔",
    color: "rose",
  },
  {
    id: 6,
    verb: "GET RID OF",
    translation: "deshacerse de algo",
    grammar: null,
    definition: "To throw away, sell or eliminate something you no longer want",
    example: "You should get rid of those old shoes.",
    emoji: "🗑️",
    color: "slate",
  },
  {
    id: 7,
    verb: "GIVE UP",
    translation: "dejar de hacer algo / rendirse",
    grammar: "+ gerund (-ing)",
    definition: "To stop doing something, especially a habit",
    example: "Why don't you give up smoking?",
    emoji: "🏳️",
    color: "orange",
    fceNote: "Always followed by -ing (gerund), never by to-infinitive. FCE Part 4 trap!",
  },
  {
    id: 8,
    verb: "LOOK FORWARD TO",
    translation: "tener ganas de algo",
    grammar: "+ gerund (-ing) ⚠️",
    definition: "To feel excited or pleased about something that is going to happen",
    example: "I'm looking forward to seeing you soon.",
    emoji: "🌟",
    color: "emerald",
    fceNote: "'To' here is a PREPOSITION, not part of the infinitive. Always use -ing after it: 'looking forward to seeing', NOT 'to see'.",
  },
  {
    id: 9,
    verb: "PUT UP WITH",
    translation: "tolerar / soportar",
    grammar: null,
    definition: "To accept or tolerate something or someone unpleasant",
    example: "I can't put up with loud noises.",
    emoji: "😤",
    color: "violet",
  },
  {
    id: 10,
    verb: "RUN OUT OF",
    translation: "quedarse sin algo",
    grammar: null,
    definition: "To use all of something so that there is none left",
    example: "I ran out of sugar. Could you bring me some?",
    emoji: "📉",
    color: "red",
  },
  {
    id: 11,
    verb: "SET UP",
    translation: "montar un negocio / configurar algo",
    grammar: null,
    definition: "To start or establish a business, organization or system",
    example: "Simon set up his academy in 1995.",
    emoji: "🏗️",
    color: "blue",
  },
  {
    id: 12,
    verb: "TAKE UP",
    translation: "empezar una nueva afición",
    grammar: "+ gerund (-ing)",
    definition: "To begin a new hobby, sport or activity",
    example: "I took up running last month.",
    emoji: "🎯",
    color: "cyan",
  },
  {
    id: 13,
    verb: "LOOK AFTER",
    translation: "cuidar a alguien o algo",
    grammar: null,
    definition: "To take care of someone or something",
    example: "I usually look after my niece Sophie.",
    emoji: "🤗",
    color: "pink",
  },
  {
    id: 14,
    verb: "LET DOWN",
    translation: "decepcionar a alguien",
    grammar: "separable",
    definition: "To disappoint someone who was relying on you",
    example: "I trusted you and you let me down.",
    emoji: "😞",
    color: "indigo",
  },
  {
    id: 15,
    verb: "TAKE OFF",
    translation: "despegar (avión / negocio)",
    grammar: null,
    definition: "To leave the ground (plane) or to become very successful (business/career)",
    example: "The business took off after the new campaign.",
    emoji: "🚀",
    color: "teal",
  },
];

// ─── Color map ───────────────────────────────────────────────────────────────

const colorMap: Record<string, { bg: string; border: string; text: string; badge: string; head: string; dot: string }> = {
  red:    { bg: "bg-red-50",    border: "border-red-200",    text: "text-red-700",    badge: "bg-red-100 text-red-700",    head: "bg-red-500",    dot: "bg-red-400" },
  orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-100 text-orange-700", head: "bg-orange-500", dot: "bg-orange-400" },
  amber:  { bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-700",  badge: "bg-amber-100 text-amber-700",  head: "bg-amber-500",  dot: "bg-amber-400" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700", badge: "bg-yellow-100 text-yellow-700", head: "bg-yellow-500", dot: "bg-yellow-400" },
  rose:   { bg: "bg-rose-50",   border: "border-rose-200",   text: "text-rose-700",   badge: "bg-rose-100 text-rose-700",   head: "bg-rose-500",   dot: "bg-rose-400" },
  slate:  { bg: "bg-slate-50",  border: "border-slate-200",  text: "text-slate-700",  badge: "bg-slate-100 text-slate-700",  head: "bg-slate-500",  dot: "bg-slate-400" },
  emerald:{ bg: "bg-emerald-50",border: "border-emerald-200",text: "text-emerald-700",badge: "bg-emerald-100 text-emerald-700",head:"bg-emerald-500",dot:"bg-emerald-400" },
  violet: { bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700", head: "bg-violet-500", dot: "bg-violet-400" },
  blue:   { bg: "bg-blue-50",   border: "border-blue-200",   text: "text-blue-700",   badge: "bg-blue-100 text-blue-700",   head: "bg-blue-500",   dot: "bg-blue-400" },
  cyan:   { bg: "bg-cyan-50",   border: "border-cyan-200",   text: "text-cyan-700",   badge: "bg-cyan-100 text-cyan-700",   head: "bg-cyan-500",   dot: "bg-cyan-400" },
  pink:   { bg: "bg-pink-50",   border: "border-pink-200",   text: "text-pink-700",   badge: "bg-pink-100 text-pink-700",   head: "bg-pink-500",   dot: "bg-pink-400" },
  indigo: { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700", badge: "bg-indigo-100 text-indigo-700", head: "bg-indigo-500", dot: "bg-indigo-400" },
  teal:   { bg: "bg-teal-50",   border: "border-teal-200",   text: "text-teal-700",   badge: "bg-teal-100 text-teal-700",   head: "bg-teal-500",   dot: "bg-teal-400" },
};

// ─── Quiz Data ────────────────────────────────────────────────────────────────

interface QuizQuestion {
  id: number;
  round: 1 | 2 | 3;
  sentence: string;
  context: string;
  options: string[];
  answer: string;
  explanation: string;
  verbRef: string;
}

const quizQuestions: QuizQuestion[] = [
  // Round 1
  {
    id: 1, round: 1,
    sentence: "I ___ eating chocolate when I started my diet.",
    context: "She decided to change her habits completely.",
    options: ["gave up", "took up", "put up with", "ran out of"],
    answer: "gave up",
    explanation: "'Give up + -ing' = to stop a habit. 'Gave up eating' means she stopped eating chocolate. Note: never 'gave up to eat'.",
    verbRef: "GIVE UP",
  },
  {
    id: 2, round: 1,
    sentence: "You will ___ breaking up with Alex if you're always upset.",
    context: "A friend is warning you about the consequences.",
    options: ["end up", "give up", "set up", "fall out"],
    answer: "end up",
    explanation: "'End up + -ing' = to finally reach a situation, often unintended. 'End up breaking up' = that will be the final result.",
    verbRef: "END UP",
  },
  {
    id: 3, round: 1,
    sentence: "My phone battery ___. That's why I couldn't call you.",
    context: "You had no charge left.",
    options: ["ran out", "broke down", "gave up", "fell out"],
    answer: "ran out",
    explanation: "'Run out (of)' = to use up all of something. 'The battery ran out' = there was no charge remaining.",
    verbRef: "RUN OUT OF",
  },
  {
    id: 4, round: 1,
    sentence: "The suspect ___ the evidence before the FBI arrived.",
    context: "He destroyed everything that could incriminate him.",
    options: ["got rid of", "called off", "came up with", "let down"],
    answer: "got rid of",
    explanation: "'Get rid of' = to remove or dispose of something unwanted. He eliminated the evidence so it couldn't be found.",
    verbRef: "GET RID OF",
  },
  {
    id: 5, round: 1,
    sentence: "Could you ___ Rocket while I'm away for the weekend?",
    context: "You need someone to feed and walk your dog.",
    options: ["look after", "look forward to", "put up with", "take up"],
    answer: "look after",
    explanation: "'Look after' = to take care of someone/something. It's used for people, pets and objects that need attention.",
    verbRef: "LOOK AFTER",
  },
  // Round 2
  {
    id: 6, round: 2,
    sentence: "Steve Jobs ___ a business model that changed everything.",
    context: "He created something innovative and original.",
    options: ["came up with", "ended up with", "set up with", "took up with"],
    answer: "came up with",
    explanation: "'Come up with' = to think of or invent an idea, plan or solution. Jobs created an entirely new way of doing business.",
    verbRef: "COME UP WITH",
  },
  {
    id: 7, round: 2,
    sentence: "If your car ever ___, call that mechanic immediately.",
    context: "The car might stop working on the motorway.",
    options: ["breaks down", "falls out", "takes off", "runs out"],
    answer: "breaks down",
    explanation: "'Break down' = to stop working (for vehicles and machines). 'Falls out' is for arguments; 'takes off' is for planes/success.",
    verbRef: "BREAK DOWN",
  },
  {
    id: 8, round: 2,
    sentence: "I'm thinking about ___ a new sport this year.",
    context: "She wants a new hobby to fill her free time.",
    options: ["taking up", "giving up", "setting up", "calling off"],
    answer: "taking up",
    explanation: "'Take up + -ing' = to start a new hobby or activity. 'Giving up' means stopping — the opposite of what's meant here.",
    verbRef: "TAKE UP",
  },
  {
    id: 9, round: 2,
    sentence: "The online shop will not ___ unless you invest in marketing.",
    context: "The business needs a push to become successful.",
    options: ["take off", "set up", "run out", "break down"],
    answer: "take off",
    explanation: "'Take off' = to become very successful or popular (business/career). Compare: 'set up' = to start a business (not grow it).",
    verbRef: "TAKE OFF",
  },
  {
    id: 10, round: 2,
    sentence: "The singer felt sick and the concert was ___.",
    context: "The event had to be cancelled at the last minute.",
    options: ["called off", "let down", "broken down", "given up"],
    answer: "called off",
    explanation: "'Call off' = to cancel a planned event. Notice the passive: 'was called off'. Compare: 'let down' = to disappoint someone.",
    verbRef: "CALL OFF",
  },
  // Round 3
  {
    id: 11, round: 3,
    sentence: "I am ___ the Christmas break. It's my favourite holiday.",
    context: "She can't wait for the holidays to begin.",
    options: ["looking forward to having", "looking forward to have", "looking forward to had", "looking after having"],
    answer: "looking forward to having",
    explanation: "⚠️ FCE TRAP: 'To' in 'look forward to' is a PREPOSITION, not part of the infinitive. Always use -ing: 'looking forward to having', never 'to have'.",
    verbRef: "LOOK FORWARD TO",
  },
  {
    id: 12, round: 3,
    sentence: "I can't ___ impolite kids. They really stress me out.",
    context: "She finds rude children very difficult to tolerate.",
    options: ["put up with", "get rid of", "look after", "let down"],
    answer: "put up with",
    explanation: "'Put up with' = to tolerate something or someone unpleasant. 'Get rid of' means to remove, which doesn't fit the context.",
    verbRef: "PUT UP WITH",
  },
  {
    id: 13, round: 3,
    sentence: "My mum has always dreamed of ___ her own business.",
    context: "She wants to be an entrepreneur.",
    options: ["setting up", "taking off", "calling off", "breaking down"],
    answer: "setting up",
    explanation: "'Set up' = to start or establish a business or organisation. After 'dreamed of', we use the gerund: 'setting up'.",
    verbRef: "SET UP",
  },
  {
    id: 14, round: 3,
    sentence: "They ___ over money last year. It's really sad.",
    context: "Two close friends had a serious argument and stopped talking.",
    options: ["fell out", "broke down", "ran out", "gave up"],
    answer: "fell out",
    explanation: "'Fall out' = to have an argument and damage a relationship. 'Broke down' is for machines/emotions, not friendships.",
    verbRef: "FALL OUT",
  },
  {
    id: 15, round: 3,
    sentence: "Everyone expects me to pass. I don't want to ___ them ___.",
    context: "She feels the pressure of other people's expectations.",
    options: ["let / down", "fall / out", "give / up", "take / off"],
    answer: "let / down",
    explanation: "'Let down' is a separable phrasal verb: 'let them down' = to disappoint them. The object goes between 'let' and 'down'.",
    verbRef: "LET DOWN",
  },
];

const rounds = [1, 2, 3] as const;
const roundTitles = ["Round 1 — Habits & Actions", "Round 2 — Business & Events", "Round 3 — Feelings & FCE Traps"];
const roundColors = [
  { bg: "from-emerald-500 to-teal-600", light: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700" },
  { bg: "from-blue-500 to-indigo-600",  light: "bg-blue-50",    border: "border-blue-200",    text: "text-blue-700" },
  { bg: "from-violet-500 to-purple-600",light: "bg-violet-50",  border: "border-violet-200",  text: "text-violet-700" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function PhrasalVerbsPage() {
  const [activeTab, setActiveTab] = useState<"lesson" | "exercises" | "summary">("lesson");
  const [selectedVerb, setSelectedVerb] = useState<number | null>(null);

  // Exercise state
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checkedRounds, setCheckedRounds] = useState<Set<number>>(new Set());
  const [currentRound, setCurrentRound] = useState<1 | 2 | 3>(1);

  const handleAnswer = (qId: number, opt: string) => {
    const q = quizQuestions.find((x) => x.id === qId)!;
    if (checkedRounds.has(q.round)) return;
    setAnswers((a) => ({ ...a, [qId]: opt }));
  };

  const handleCheckRound = (round: number) => {
    setCheckedRounds((s) => new Set([...s, round]));
  };

  const handleNextRound = (next: 1 | 2 | 3) => {
    setCurrentRound(next);
    setTimeout(() => {
      document.getElementById(`round-${next}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const getRoundScore = (round: number) => {
    const qs = quizQuestions.filter((q) => q.round === round);
    const correct = qs.filter((q) => answers[q.id] === q.answer).length;
    return { correct, total: qs.length };
  };

  const getTotalScore = () => {
    const correct = quizQuestions.filter((q) => answers[q.id] === q.answer).length;
    return { correct, total: quizQuestions.length };
  };

  const allDone = checkedRounds.size === 3;

  const handleReset = () => {
    setAnswers({});
    setCheckedRounds(new Set());
    setCurrentRound(1);
  };

  const scoreEmoji = (c: number, t: number) => {
    const pct = c / t;
    if (pct === 1) return "🏆";
    if (pct >= 0.8) return "🎉";
    if (pct >= 0.6) return "👍";
    return "📖";
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-5">
        <Link href="/grammar" className="hover:text-emerald-600 transition-colors">📝 Grammar</Link>
        <span>/</span>
        <span className="text-slate-700 font-medium">Phrasal Verbs B2</span>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-7 mb-7 text-white shadow-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wide">
              B2 · FCE Use of English
            </span>
            <h1 className="text-3xl font-black mt-3 mb-1">Phrasal Verbs B2</h1>
            <p className="text-emerald-100 max-w-lg text-sm">
              15 essential phrasal verbs for Cambridge FCE, with special attention to the
              gerund traps that appear in Use of English Part 4.
            </p>
          </div>
          <div className="flex gap-3 text-center flex-shrink-0">
            {[
              { label: "Verbs", value: "15" },
              { label: "Rounds", value: "3" },
              { label: "Questions", value: "15" },
            ].map((s) => (
              <div key={s.label} className="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 min-w-[60px]">
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-emerald-200 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FCE Warning Box */}
      <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-5 mb-6">
        <p className="font-black text-red-700 text-sm flex items-center gap-2 mb-3">
          <span className="text-lg">⚠️</span> FCE Use of English Part 4 — Gerund Traps
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            {
              verb: "GIVE UP",
              rule: "give up + -ing (gerund)",
              wrong: "give up to smoke ✗",
              right: "give up smoking ✓",
              color: "orange",
              why: "Followed by gerund because it refers to stopping an ongoing activity.",
            },
            {
              verb: "LOOK FORWARD TO",
              rule: "look forward to + -ing (gerund)",
              wrong: "look forward to see ✗",
              right: "look forward to seeing ✓",
              color: "emerald",
              why: "'To' is a preposition here, NOT part of the infinitive. Prepositions must be followed by the -ing form.",
            },
          ].map((item) => {
            const c = colorMap[item.color];
            return (
              <div key={item.verb} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
                <p className={`font-black text-sm mb-1 ${c.text}`}>{item.verb}</p>
                <p className={`text-xs font-mono font-bold mb-2 ${c.text}`}>{item.rule}</p>
                <div className="space-y-0.5 mb-2 text-sm font-mono">
                  <p className="text-red-600 line-through">{item.wrong}</p>
                  <p className="text-emerald-700 font-semibold">{item.right}</p>
                </div>
                <p className={`text-xs italic ${c.text} opacity-80`}>{item.why}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-7">
        {(["lesson", "exercises", "summary"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab === "lesson" && "📖 "}
            {tab === "exercises" && "✏️ "}
            {tab === "summary" && "📋 "}
            {tab === "lesson" ? "Lesson" : tab === "exercises" ? "Exercises" : "Summary"}
          </button>
        ))}
      </div>

      {/* ── LESSON TAB ── */}
      {activeTab === "lesson" && (
        <div>
          <p className="text-sm text-slate-400 mb-5">
            Click any card to expand the full definition and grammar notes.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {phrasalVerbs.map((pv) => {
              const c = colorMap[pv.color];
              const isOpen = selectedVerb === pv.id;
              return (
                <button
                  key={pv.id}
                  onClick={() => setSelectedVerb(isOpen ? null : pv.id)}
                  className={`text-left rounded-2xl border-2 overflow-hidden transition-all hover:shadow-md ${c.border} ${
                    isOpen ? c.bg : "bg-white hover:bg-slate-50"
                  }`}
                >
                  {/* Card header */}
                  <div className={`${c.head} px-4 py-3 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{pv.emoji}</span>
                      <span className="font-black text-white text-sm tracking-wide">{pv.verb}</span>
                    </div>
                    {pv.grammar && (
                      <span className="text-white/80 text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">
                        {pv.grammar}
                      </span>
                    )}
                  </div>
                  {/* Card body */}
                  <div className="px-4 py-3">
                    <p className={`text-xs font-semibold mb-1 ${c.text}`}>{pv.translation}</p>
                    <p className={`text-sm italic ${c.text} opacity-80`}>&ldquo;{pv.example}&rdquo;</p>

                    {isOpen && (
                      <div className="mt-3 pt-3 border-t border-current border-opacity-20">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Definition</p>
                        <p className="text-sm text-slate-700 mb-2">{pv.definition}</p>
                        {pv.fceNote && (
                          <div className="bg-red-50 border border-red-200 rounded-xl p-2.5 mt-2">
                            <p className="text-xs font-bold text-red-600 mb-0.5">⚠️ FCE Note</p>
                            <p className="text-xs text-red-700">{pv.fceNote}</p>
                          </div>
                        )}
                        {pv.grammar === "separable" && (
                          <div className="bg-blue-50 border border-blue-200 rounded-xl p-2.5 mt-2">
                            <p className="text-xs font-bold text-blue-600 mb-0.5">🔀 Separable verb</p>
                            <p className="text-xs text-blue-700">
                              The object can go between the two parts: &ldquo;let me down&rdquo; or &ldquo;let down the team&rdquo;
                              (but NOT &ldquo;let down me&rdquo; with a pronoun).
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-bold text-emerald-800">Ready to practise?</p>
              <p className="text-sm text-emerald-600">3 rounds · 15 questions · automatic correction</p>
            </div>
            <button
              onClick={() => setActiveTab("exercises")}
              className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
            >
              Start exercises →
            </button>
          </div>
        </div>
      )}

      {/* ── EXERCISES TAB ── */}
      {activeTab === "exercises" && (
        <div>
          {/* Total score (shown when all rounds done) */}
          {allDone && (
            <div className={`rounded-2xl p-5 mb-6 flex items-center gap-4 flex-wrap ${
              getTotalScore().correct === 15
                ? "bg-emerald-50 border-2 border-emerald-400"
                : getTotalScore().correct >= 12
                ? "bg-blue-50 border-2 border-blue-300"
                : getTotalScore().correct >= 9
                ? "bg-amber-50 border-2 border-amber-300"
                : "bg-red-50 border-2 border-red-300"
            }`}>
              <span className="text-5xl">{scoreEmoji(getTotalScore().correct, 15)}</span>
              <div className="flex-1">
                <p className="font-black text-3xl text-slate-800">
                  {getTotalScore().correct}/15
                  <span className="text-base font-normal text-slate-500 ml-2">
                    ({Math.round((getTotalScore().correct / 15) * 100)}%)
                  </span>
                </p>
                <p className="text-slate-600 text-sm">
                  {getTotalScore().correct === 15
                    ? "Perfect! You have mastered these phrasal verbs."
                    : getTotalScore().correct >= 12
                    ? "Excellent! Review the mistakes and you'll be exam-ready."
                    : getTotalScore().correct >= 9
                    ? "Good effort — re-read the lesson cards for the ones you missed."
                    : "Keep practising — go back to the lesson and try again."}
                </p>
              </div>
              <button
                onClick={handleReset}
                className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all"
              >
                Try again
              </button>
            </div>
          )}

          {/* Rounds */}
          {rounds.map((round) => {
            const roundQs = quizQuestions.filter((q) => q.round === round);
            const isChecked = checkedRounds.has(round);
            const isVisible = round <= currentRound || isChecked;
            const roundScore = getRoundScore(round);
            const rc = roundColors[round - 1];
            const allAnswered = roundQs.every((q) => answers[q.id]);

            if (!isVisible) return null;

            return (
              <div key={round} id={`round-${round}`} className="mb-8">
                {/* Round header */}
                <div className={`bg-gradient-to-r ${rc.bg} rounded-2xl px-6 py-4 mb-4 flex items-center justify-between`}>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black text-white text-sm">
                      {round}
                    </span>
                    <h2 className="text-white font-black">{roundTitles[round - 1]}</h2>
                  </div>
                  {isChecked && (
                    <div className="bg-white/20 rounded-xl px-3 py-1 text-white text-sm font-bold">
                      {roundScore.correct}/{roundScore.total} {scoreEmoji(roundScore.correct, roundScore.total)}
                    </div>
                  )}
                </div>

                {/* Questions */}
                <div className="space-y-4">
                  {roundQs.map((q, qi) => {
                    const done = isChecked;
                    const isRight = answers[q.id] === q.answer;
                    return (
                      <div
                        key={q.id}
                        className={`bg-white rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${
                          done
                            ? isRight ? "border-emerald-300" : "border-red-300"
                            : "border-slate-200"
                        }`}
                      >
                        {/* Question header strip */}
                        <div className={`px-5 py-2.5 flex items-center justify-between ${
                          done ? (isRight ? "bg-emerald-50" : "bg-red-50") : rc.light
                        }`}>
                          <div className="flex items-center gap-2">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                              done
                                ? isRight ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                                : "bg-white text-slate-500 border border-slate-200"
                            }`}>
                              {done ? (isRight ? "✓" : "✗") : qi + 1}
                            </span>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${rc.light} ${rc.text} border ${rc.border}`}>
                              {q.verbRef}
                            </span>
                          </div>
                          <span className="text-xs text-slate-300 font-mono">Q{q.id}/15</span>
                        </div>

                        <div className="px-5 py-4">
                          <p className="font-semibold text-slate-800 mb-0.5 leading-relaxed">
                            {q.sentence.replace("___", "______")}
                          </p>
                          <p className="text-slate-400 text-sm italic mb-4">{q.context}</p>

                          {/* Options */}
                          <div className="grid grid-cols-2 gap-2 mb-4">
                            {q.options.map((opt) => {
                              const isAnswer = opt === q.answer;
                              const isSelected = answers[q.id] === opt;
                              let cls = "border-slate-200 text-slate-700 hover:border-emerald-400";
                              if (done) {
                                if (isAnswer) cls = "border-emerald-400 bg-emerald-100 text-emerald-800";
                                else if (isSelected) cls = "border-red-400 bg-red-100 text-red-800";
                                else cls = "border-slate-100 text-slate-300 bg-slate-50";
                              } else if (isSelected) {
                                cls = "border-emerald-500 bg-emerald-50 text-emerald-700";
                              }
                              return (
                                <button
                                  key={opt}
                                  onClick={() => handleAnswer(q.id, opt)}
                                  disabled={done}
                                  className={`px-3 py-2.5 rounded-xl border-2 text-sm font-medium font-mono transition-all text-left ${cls}`}
                                >
                                  {done && isAnswer && "✓ "}
                                  {done && isSelected && !isAnswer && "✗ "}
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanation (shown after checking) */}
                          {done && (
                            <div className={`rounded-xl p-3.5 border ${
                              isRight
                                ? "bg-emerald-50 border-emerald-200"
                                : "bg-red-50 border-red-200"
                            }`}>
                              <p className={`text-xs font-black uppercase tracking-wide mb-1 ${
                                isRight ? "text-emerald-700" : "text-red-700"
                              }`}>
                                {isRight ? "✓ Correct!" : `✗ Correct answer: "${q.answer}"`}
                              </p>
                              <p className="text-sm text-slate-700">{q.explanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Round action buttons */}
                {!isChecked ? (
                  <div className="mt-5 flex justify-center">
                    <button
                      onClick={() => handleCheckRound(round)}
                      disabled={!allAnswered}
                      className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg"
                    >
                      Check Round {round}
                    </button>
                  </div>
                ) : round < 3 && !checkedRounds.has((round + 1) as 1 | 2 | 3) ? (
                  <div className="mt-5 flex justify-center">
                    <button
                      onClick={() => handleNextRound((round + 1) as 1 | 2 | 3)}
                      className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg flex items-center gap-2"
                    >
                      Continue to Round {round + 1} →
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}

          {/* Prompt to start next round */}
          {!allDone && currentRound < 3 && !checkedRounds.has(currentRound) && (
            <div className={`mt-2 ${roundColors[currentRound - 1].light} border ${roundColors[currentRound - 1].border} rounded-2xl p-4 text-center text-sm ${roundColors[currentRound - 1].text}`}>
              Answer all {quizQuestions.filter((q) => q.round === currentRound).length} questions above to unlock the next round.
            </div>
          )}
        </div>
      )}

      {/* ── SUMMARY TAB ── */}
      {activeTab === "summary" && (
        <div>
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <p className="text-sm text-slate-500">All 15 B2 phrasal verbs at a glance. Use Ctrl+P to print.</p>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all flex items-center gap-2"
            >
              🖨️ Print summary
            </button>
          </div>

          {/* Gerund tip banner */}
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-5 text-sm">
            <span className="font-black text-red-700">⚠️ Remember: </span>
            <span className="text-red-700">
              <strong>give up</strong> and <strong>look forward to</strong> are always followed by
              the <strong>gerund (-ing)</strong>, never the infinitive.
            </span>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-emerald-600 text-white">
                    <th className="text-left px-4 py-3 font-bold w-8">#</th>
                    <th className="text-left px-4 py-3 font-bold w-40">Phrasal Verb</th>
                    <th className="text-left px-4 py-3 font-bold">Spanish</th>
                    <th className="text-left px-4 py-3 font-bold">Grammar</th>
                    <th className="text-left px-4 py-3 font-bold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {phrasalVerbs.map((pv, i) => {
                    const c = colorMap[pv.color];
                    return (
                      <tr key={pv.id} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                        <td className="px-4 py-3 text-slate-300 font-mono text-xs">{String(pv.id).padStart(2, "0")}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span>{pv.emoji}</span>
                            <span className={`font-black font-mono ${c.text}`}>{pv.verb}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{pv.translation}</td>
                        <td className="px-4 py-3">
                          {pv.grammar ? (
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                              pv.fceNote
                                ? "bg-red-100 text-red-700"
                                : "bg-slate-100 text-slate-500"
                            }`}>
                              {pv.grammar}
                            </span>
                          ) : (
                            <span className="text-slate-200 text-xs">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-500 italic">{pv.example}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Grouped by grammar pattern */}
          <h3 className="font-bold text-slate-800 mb-3 text-base">Grouped by grammar pattern</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "+ gerund (-ing) ⚠️",
                color: "red",
                verbs: phrasalVerbs.filter((pv) => pv.grammar?.includes("gerund") || pv.fceNote),
              },
              {
                title: "Separable",
                color: "blue",
                verbs: phrasalVerbs.filter((pv) => pv.grammar === "separable"),
              },
              {
                title: "No special grammar",
                color: "slate",
                verbs: phrasalVerbs.filter((pv) => !pv.grammar),
              },
            ].map((group) => {
              const c = colorMap[group.color];
              return (
                <div key={group.title} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
                  <p className={`text-xs font-black uppercase tracking-wide mb-3 ${c.text}`}>{group.title}</p>
                  <div className="space-y-1.5">
                    {group.verbs.map((pv) => (
                      <div key={pv.id} className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${colorMap[pv.color].dot}`} />
                        <span className="font-mono font-semibold text-xs text-slate-700">{pv.verb}</span>
                        <span className="text-xs text-slate-400 truncate">{pv.translation}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
