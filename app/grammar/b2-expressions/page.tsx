"use client";
import { useState, useRef } from "react";
import Link from "next/link";

// ─── Expressions Data ────────────────────────────────────────────────────────

interface Expression {
  id: number;
  expr: string;
  spanish: string;
  grammar: string;
  notes: string;
  examples: string[];
  color: string;
  emoji: string;
  category: string;
  fceAlert?: string;
}

const expressions: Expression[] = [
  {
    id: 1,
    expr: "HAVE NO CHOICE BUT TO",
    spanish: "no tener otra opción que",
    grammar: "have no choice but to + infinitive (bare)",
    notes: "Expresses that there is only one possible course of action. The subject is forced by circumstances.",
    examples: [
      "They had no choice but to resign. The conditions were not fair.",
      "We had no choice but to cancel the event.",
    ],
    color: "red",
    emoji: "🚫",
    category: "Obligation",
  },
  {
    id: 2,
    expr: "TAKE (SOMEONE) FOR GRANTED",
    spanish: "no valorar / dar por sentado",
    grammar: "take + object + for granted",
    notes: "To fail to appreciate someone or something, or to assume something without questioning it.",
    examples: [
      "Many people take their grandparents for granted.",
      "I took it for granted that you were going to bring your children.",
    ],
    color: "orange",
    emoji: "😔",
    category: "Attitude",
    fceAlert: "The object goes BETWEEN 'take' and 'for granted': 'take Olivia for granted', NOT 'take for granted Olivia'.",
  },
  {
    id: 3,
    expr: "GET THE HANG OF",
    spanish: "cogerle el truco a algo",
    grammar: "get the hang of + noun / gerund (-ing)",
    notes: "To begin to understand or master a skill after practising it.",
    examples: [
      "I've just taken up painting but I still haven't got the hang of it.",
      "Once you get the hang of driving, it becomes automatic.",
    ],
    color: "amber",
    emoji: "🎯",
    category: "Progress",
  },
  {
    id: 4,
    expr: "MAKE UP YOUR MIND",
    spanish: "decidirse / tomar una decisión",
    grammar: "make up + possessive (my/his/her/their) + mind",
    notes: "To reach a decision after considering options. The possessive must agree with the subject.",
    examples: [
      "Are you coming? Make up your mind!",
      "I wish I had made up my mind before. It's too late now.",
    ],
    color: "yellow",
    emoji: "🤔",
    category: "Decision",
    fceAlert: "The possessive must match the subject: 'I made up MY mind', 'She made up HER mind'. This is often tested in Part 4.",
  },
  {
    id: 5,
    expr: "IN THE LONG RUN / IN THE SHORT RUN",
    spanish: "a largo plazo / a corto plazo",
    grammar: "in the long/short run (adverbial phrase)",
    notes: "Used to talk about the eventual or immediate effects of something over time.",
    examples: [
      "Exercising is not pleasant in summer, but it will be worth it in the long run.",
      "In the short run, the policy may reduce costs.",
    ],
    color: "blue",
    emoji: "⏳",
    category: "Time",
  },
  {
    id: 6,
    expr: "COME IN HANDY",
    spanish: "resultar de utilidad / venir bien",
    grammar: "come in handy (no object)",
    notes: "To be useful in a particular situation, often unexpectedly. Cannot take a direct object.",
    examples: [
      "I'm keeping my English books. They will come in handy if I get a job abroad.",
      "That extra key came in handy when I locked myself out.",
    ],
    color: "cyan",
    emoji: "🛠️",
    category: "Usefulness",
  },
  {
    id: 7,
    expr: "APPROVE OF (SOMEONE) DOING",
    spanish: "dar el visto bueno / aprobar que alguien haga algo",
    grammar: "approve of + (object) + gerund (-ing)",
    notes: "To think that something is good or acceptable. Always followed by the gerund, never the infinitive.",
    examples: [
      "My mum doesn't approve of my sister getting married.",
      "The board approved of the CEO launching the new product line.",
    ],
    color: "violet",
    emoji: "✅",
    category: "Attitude",
    fceAlert: "'Approve of' is ALWAYS followed by the gerund (-ing), never by the infinitive. In Part 4, you often need to transform 'think it's a good idea for someone to do' → 'approve of someone doing'.",
  },
  {
    id: 8,
    expr: "BE ABOUT TO DO",
    spanish: "estar a punto de hacer algo",
    grammar: "be about to + infinitive (bare)",
    notes: "Expresses that something is going to happen very soon. Synonym: 'be on the verge of + gerund'.",
    examples: [
      "I was about to leave when I saw your text.",
      "The show is about to begin — please take your seats.",
    ],
    color: "indigo",
    emoji: "⏱️",
    category: "Time",
    fceAlert: "FCE Part 4 often asks you to transform 'on the verge of + -ing' → 'about to + infinitive' or vice versa. Both mean the same thing.",
  },
  {
    id: 9,
    expr: "NO MATTER HOW + ADJECTIVE/ADVERB",
    spanish: "no importa lo... que / por mucho que",
    grammar: "no matter how + adj/adv + subject + verb",
    notes: "Expresses that the result is the same regardless of the degree or extent of something.",
    examples: [
      "No matter how hard I try, I always end up losing this game.",
      "No matter how tired she feels, she always finishes her work.",
    ],
    color: "slate",
    emoji: "♾️",
    category: "Concession",
  },
  {
    id: 10,
    expr: "COME AS A SURPRISE / DISAPPOINTMENT",
    spanish: "resultar una sorpresa / decepción",
    grammar: "subject + come as a + noun (surprise / shock / disappointment / relief)",
    notes: "Used to describe how news or an event was received emotionally. The subject is the thing that surprises.",
    examples: [
      "My wedding came as a surprise to my family.",
      "Losing the match came as a disappointment to the whole team.",
    ],
    color: "emerald",
    emoji: "😮",
    category: "Reaction",
    fceAlert: "FCE transforms often restructure the sentence: 'The students were disappointed when they heard...' → 'The news came as a disappointment to the students.' Note the subject changes.",
  },
  {
    id: 11,
    expr: "HAD BETTER + INFINITIVE",
    spanish: "será mejor que / más te vale",
    grammar: "had better + infinitive WITHOUT 'to'",
    notes: "Gives strong advice or a warning, often implying a negative consequence if ignored. Contracted form: 'd better.",
    examples: [
      "You had better leave now. It's getting dark.",
      "You'd better save that document before you close it.",
    ],
    color: "rose",
    emoji: "⚠️",
    category: "Advice",
    fceAlert: "NEVER use 'to' after 'had better': 'You had better leave ✓' / 'You had better to leave ✗'. This is one of the most common errors in FCE Use of English.",
  },
  {
    id: 12,
    expr: "WISH + PAST PERFECT",
    spanish: "ojala hubiera... / lamentar algo del pasado",
    grammar: "wish + subject + past perfect (had + past participle)",
    notes: "Expresses regret about a past situation that cannot be changed. Often combined with other B2 expressions.",
    examples: [
      "I wish I had made up my mind before. (= regret about a past decision)",
      "She wishes she had studied harder for the exam.",
    ],
    color: "purple",
    emoji: "🌠",
    category: "Regret",
  },
];

// ─── Color map ────────────────────────────────────────────────────────────────

const C: Record<string, { bg: string; border: string; text: string; head: string; badge: string; light: string }> = {
  red:    { bg:"bg-red-50",    border:"border-red-200",    text:"text-red-700",    head:"bg-red-500",    badge:"bg-red-100 text-red-700",    light:"bg-red-50" },
  orange: { bg:"bg-orange-50", border:"border-orange-200", text:"text-orange-700", head:"bg-orange-500", badge:"bg-orange-100 text-orange-700",light:"bg-orange-50" },
  amber:  { bg:"bg-amber-50",  border:"border-amber-200",  text:"text-amber-700",  head:"bg-amber-500",  badge:"bg-amber-100 text-amber-700",  light:"bg-amber-50" },
  yellow: { bg:"bg-yellow-50", border:"border-yellow-200", text:"text-yellow-700", head:"bg-yellow-500", badge:"bg-yellow-100 text-yellow-700",light:"bg-yellow-50" },
  blue:   { bg:"bg-blue-50",   border:"border-blue-200",   text:"text-blue-700",   head:"bg-blue-600",   badge:"bg-blue-100 text-blue-700",   light:"bg-blue-50" },
  cyan:   { bg:"bg-cyan-50",   border:"border-cyan-200",   text:"text-cyan-700",   head:"bg-cyan-600",   badge:"bg-cyan-100 text-cyan-700",   light:"bg-cyan-50" },
  violet: { bg:"bg-violet-50", border:"border-violet-200", text:"text-violet-700", head:"bg-violet-600", badge:"bg-violet-100 text-violet-700",light:"bg-violet-50" },
  indigo: { bg:"bg-indigo-50", border:"border-indigo-200", text:"text-indigo-700", head:"bg-indigo-600", badge:"bg-indigo-100 text-indigo-700",light:"bg-indigo-50" },
  slate:  { bg:"bg-slate-50",  border:"border-slate-200",  text:"text-slate-700",  head:"bg-slate-600",  badge:"bg-slate-100 text-slate-600",  light:"bg-slate-50" },
  emerald:{ bg:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-700",head:"bg-emerald-600",badge:"bg-emerald-100 text-emerald-700",light:"bg-emerald-50"},
  rose:   { bg:"bg-rose-50",   border:"border-rose-200",   text:"text-rose-700",   head:"bg-rose-500",   badge:"bg-rose-100 text-rose-700",   light:"bg-rose-50" },
  purple: { bg:"bg-purple-50", border:"border-purple-200", text:"text-purple-700", head:"bg-purple-600", badge:"bg-purple-100 text-purple-700",light:"bg-purple-50" },
};

// ─── KWT Exercise Data ────────────────────────────────────────────────────────

interface KWTQuestion {
  id: number;
  original: string;
  keyWord: string;
  sentenceStart: string;
  sentenceEnd: string;
  answer: string;
  altAnswers?: string[];
  explanation: string;
  expressionRef: string;
  partialCheck: (val: string) => boolean;
}

const kwtQuestions: KWTQuestion[] = [
  {
    id: 1,
    original: "My parents didn't think it was a good idea for me to move to Scotland.",
    keyWord: "APPROVE",
    sentenceStart: "My parents didn't",
    sentenceEnd: "to Scotland.",
    answer: "approve of me moving",
    altAnswers: ["approve of my moving"],
    explanation: "'Approve of' replaces 'think it was a good idea for'. The person becomes the object of the gerund: 'approve of me/my moving'. Both possessive ('my moving') and object pronoun ('me moving') forms are accepted in FCE.",
    expressionRef: "APPROVE OF",
    partialCheck: (v) => v.toLowerCase().includes("approve of") && v.toLowerCase().includes("moving"),
  },
  {
    id: 2,
    original: "I should have made the decision before. It's too late now.",
    keyWord: "MIND",
    sentenceStart: "I wish I",
    sentenceEnd: "before.",
    answer: "had made up my mind",
    explanation: "Two structures combine here: 'wish + past perfect' (regret) + 'make up one's mind' (decide). The possessive 'my' must agree with the subject 'I'.",
    expressionRef: "WISH + PAST PERFECT · MAKE UP YOUR MIND",
    partialCheck: (v) => v.toLowerCase().includes("made up") && v.toLowerCase().includes("mind"),
  },
  {
    id: 3,
    original: "Leo was on the verge of fainting while riding the roller coaster.",
    keyWord: "ABOUT",
    sentenceStart: "Leo was",
    sentenceEnd: "while riding the roller coaster.",
    answer: "about to faint",
    explanation: "'On the verge of + gerund' and 'about to + infinitive' are synonyms expressing imminent action. 'About to faint' (infinitive) replaces 'on the verge of fainting' (gerund).",
    expressionRef: "BE ABOUT TO",
    partialCheck: (v) => v.toLowerCase().includes("about to"),
  },
  {
    id: 4,
    original: "A job in China forced Liam to take an intensive Chinese course.",
    keyWord: "CHOICE",
    sentenceStart: "Liam",
    sentenceEnd: "take an intensive Chinese course.",
    answer: "had no choice but to",
    explanation: "'Forced someone to do' → 'had no choice but to do'. The structure 'have no choice but to + infinitive' expresses unavoidable obligation. Note the bare infinitive after 'but to'.",
    expressionRef: "HAVE NO CHOICE BUT TO",
    partialCheck: (v) => v.toLowerCase().includes("no choice but"),
  },
  {
    id: 5,
    original: "The students were disappointed when they heard Mr. Davis was retiring.",
    keyWord: "CAME",
    sentenceStart: "Mr. Davis's retirement",
    sentenceEnd: "to the students.",
    answer: "came as a disappointment",
    explanation: "The sentence is restructured: the cause ('retirement') becomes the subject, and 'came as a disappointment' replaces 'were disappointed'. Note: 'to the students' stays at the end.",
    expressionRef: "COME AS A SURPRISE/DISAPPOINTMENT",
    partialCheck: (v) => v.toLowerCase().includes("came as a"),
  },
  {
    id: 6,
    original: "You shouldn't underestimate Olivia. She is brilliant at her job.",
    keyWord: "GRANTED",
    sentenceStart: "If I were you, I wouldn't",
    sentenceEnd: ".",
    answer: "take Olivia for granted",
    explanation: "'Underestimate' → 'take for granted'. The object ('Olivia') must go between 'take' and 'for granted' — this is a separable structure. 'Take for granted Olivia' is incorrect.",
    expressionRef: "TAKE FOR GRANTED",
    partialCheck: (v) => v.toLowerCase().includes("for granted") && v.toLowerCase().includes("olivia"),
  },
  {
    id: 7,
    original: "You should save those files before you run out of battery.",
    keyWord: "BETTER",
    sentenceStart: "You",
    sentenceEnd: "those files before you run out of battery.",
    answer: "had better save",
    altAnswers: ["'d better save"],
    explanation: "'Should' → 'had better' (stronger advice). After 'had better', use the infinitive WITHOUT 'to': 'had better save ✓', 'had better to save ✗'. Contracted form: 'd better save.",
    expressionRef: "HAD BETTER",
    partialCheck: (v) => (v.toLowerCase().includes("had better") || v.toLowerCase().includes("'d better")) && v.toLowerCase().includes("save"),
  },
  {
    id: 8,
    original: "I still don't understand how to use this new software.",
    keyWord: "HANG",
    sentenceStart: "I still haven't",
    sentenceEnd: "this new software.",
    answer: "got the hang of",
    explanation: "'Don't understand how to use' → 'haven't got the hang of'. Note the tense shift: 'don't' (simple present) → 'haven't got' (present perfect), matching 'still haven't' in the sentence.",
    expressionRef: "GET THE HANG OF",
    partialCheck: (v) => v.toLowerCase().includes("hang of") || v.toLowerCase().includes("the hang"),
  },
];

// ─── Scoring helpers ──────────────────────────────────────────────────────────

function normalise(s: string) {
  return s.toLowerCase().trim().replace(/['']/g, "'").replace(/\s+/g, " ");
}

function getPoints(q: KWTQuestion, userVal: string): 0 | 1 | 2 {
  const u = normalise(userVal);
  const correct = normalise(q.answer);
  if (u === correct) return 2;
  if (q.altAnswers?.some((a) => normalise(a) === u)) return 2;
  if (q.partialCheck(userVal)) return 1;
  return 0;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function B2ExpressionsPage() {
  const [activeTab, setActiveTab] = useState<"lesson" | "exercises" | "tips">("lesson");
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [catFilter, setCatFilter] = useState("All");

  // KWT state
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<Set<number>>(new Set());
  const [allSubmitted, setAllSubmitted] = useState(false);
  const inputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const categories = ["All", ...Array.from(new Set(expressions.map((e) => e.category)))];
  const filteredExpressions = expressions.filter(
    (e) => catFilter === "All" || e.category === catFilter
  );

  const handleUserAnswer = (id: number, val: string) => {
    if (submitted.has(id)) return;
    setUserAnswers((a) => ({ ...a, [id]: val }));
  };

  const handleCheckOne = (id: number) => {
    if (!userAnswers[id]?.trim()) return;
    setSubmitted((s) => new Set([...s, id]));
  };

  const handleSubmitAll = () => {
    setSubmitted(new Set(kwtQuestions.map((q) => q.id)));
    setAllSubmitted(true);
  };

  const handleReset = () => {
    setUserAnswers({});
    setSubmitted(new Set());
    setAllSubmitted(false);
  };

  const totalPoints = allSubmitted
    ? kwtQuestions.reduce((sum, q) => sum + getPoints(q, userAnswers[q.id] || ""), 0)
    : null;

  const answeredCount = kwtQuestions.filter((q) => userAnswers[q.id]?.trim()).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-5">
        <Link href="/grammar" className="hover:text-fuchsia-600 transition-colors">📝 Grammar</Link>
        <span>/</span>
        <span className="text-slate-700 font-medium">B2 Key Expressions</span>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-fuchsia-600 to-purple-700 rounded-3xl p-7 mb-7 text-white shadow-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wide">
              B2 · FCE Use of English Part 4
            </span>
            <h1 className="text-3xl font-black mt-3 mb-1">B2 Key Expressions</h1>
            <p className="text-fuchsia-100 max-w-lg text-sm leading-relaxed">
              12 essential expressions for Key Word Transformations. Master these structures
              and gain up to <strong className="text-white">16 points</strong> on the Use of English paper.
            </p>
          </div>
          <div className="flex gap-3 text-center flex-shrink-0">
            {[
              { label: "Expressions", value: "12" },
              { label: "KWT Exercises", value: "8" },
              { label: "Max score", value: "16" },
            ].map((s) => (
              <div key={s.label} className="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 min-w-[68px]">
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-fuchsia-200 text-xs leading-tight mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-7">
        {(["lesson", "exercises", "tips"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab
                ? "bg-white text-fuchsia-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab === "lesson" && "📖 "}
            {tab === "exercises" && "✏️ "}
            {tab === "tips" && "🎓 "}
            {tab === "lesson" ? "Lesson" : tab === "exercises" ? "KWT Exercises" : "Exam Tips"}
          </button>
        ))}
      </div>

      {/* ── LESSON TAB ── */}
      {activeTab === "lesson" && (
        <div>
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  catFilter === cat
                    ? "bg-fuchsia-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-fuchsia-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredExpressions.map((expr) => {
              const c = C[expr.color];
              const isOpen = openCard === expr.id;
              return (
                <button
                  key={expr.id}
                  onClick={() => setOpenCard(isOpen ? null : expr.id)}
                  className={`text-left rounded-2xl border-2 overflow-hidden transition-all hover:shadow-md group ${c.border} bg-white`}
                >
                  {/* Header */}
                  <div className={`${c.head} px-4 py-3 flex items-start justify-between gap-2`}>
                    <div className="flex items-start gap-2 min-w-0">
                      <span className="text-xl flex-shrink-0 mt-0.5">{expr.emoji}</span>
                      <div className="min-w-0">
                        <p className="font-black text-white text-sm leading-tight">{expr.expr}</p>
                        <p className="text-white/70 text-xs mt-0.5 font-mono">{expr.grammar}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                        {expr.category}
                      </span>
                      <span className={`text-white/60 text-xs transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>▼</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className={`px-4 py-3 ${isOpen ? c.bg : "bg-white"} transition-colors`}>
                    <p className={`text-sm font-semibold mb-2 ${isOpen ? c.text : "text-slate-600"}`}>
                      🇪🇸 {expr.spanish}
                    </p>
                    <p className={`text-sm italic ${isOpen ? c.text + " opacity-90" : "text-slate-500"}`}>
                      &ldquo;{expr.examples[0]}&rdquo;
                    </p>

                    {isOpen && (
                      <div className="mt-3 pt-3 border-t border-white/60 space-y-3">
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Notes</p>
                          <p className={`text-sm ${c.text}`}>{expr.notes}</p>
                        </div>
                        {expr.examples.length > 1 && (
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">More examples</p>
                            {expr.examples.slice(1).map((ex, i) => (
                              <p key={i} className={`text-sm italic ${c.text} opacity-85`}>&ldquo;{ex}&rdquo;</p>
                            ))}
                          </div>
                        )}
                        {expr.fceAlert && (
                          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                            <p className="text-xs font-black text-red-600 mb-1">⚠️ FCE Trap</p>
                            <p className="text-xs text-red-700">{expr.fceAlert}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 bg-fuchsia-50 border border-fuchsia-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-bold text-fuchsia-800">Ready for the test?</p>
              <p className="text-sm text-fuchsia-600">8 Key Word Transformation questions · max 16 points</p>
            </div>
            <button
              onClick={() => setActiveTab("exercises")}
              className="px-6 py-2.5 bg-fuchsia-600 text-white rounded-xl font-semibold hover:bg-fuchsia-700 transition-all"
            >
              Start KWT exercises →
            </button>
          </div>
        </div>
      )}

      {/* ── EXERCISES TAB ── */}
      {activeTab === "exercises" && (
        <div>
          {/* FCE format explainer */}
          <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 mb-6 grid sm:grid-cols-4 gap-3 text-center text-xs">
            {[
              { icon: "📝", label: "Format", value: "Key Word Transformation" },
              { icon: "🔢", label: "Words", value: "2–5 words (incl. key word)" },
              { icon: "✏️", label: "Key word", value: "Cannot be changed" },
              { icon: "⭐", label: "Scoring", value: "0 / 1 / 2 pts per question" },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-2.5 border border-purple-100">
                <div className="text-lg mb-1">{item.icon}</div>
                <div className="font-bold text-purple-700">{item.value}</div>
                <div className="text-purple-400">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Final score banner */}
          {allSubmitted && totalPoints !== null && (
            <div className={`rounded-2xl p-5 mb-6 flex items-center gap-4 flex-wrap ${
              totalPoints === 16 ? "bg-emerald-50 border-2 border-emerald-400"
              : totalPoints >= 12 ? "bg-blue-50 border-2 border-blue-300"
              : totalPoints >= 8  ? "bg-amber-50 border-2 border-amber-300"
              : "bg-red-50 border-2 border-red-300"
            }`}>
              <span className="text-5xl">
                {totalPoints === 16 ? "🏆" : totalPoints >= 12 ? "🎉" : totalPoints >= 8 ? "📖" : "💪"}
              </span>
              <div className="flex-1">
                <p className="font-black text-3xl text-slate-800">
                  {totalPoints}<span className="text-xl text-slate-400">/16</span>
                  <span className="text-base font-normal text-slate-500 ml-3">
                    ({Math.round((totalPoints / 16) * 100)}%)
                  </span>
                </p>
                <div className="flex gap-3 mt-1 text-sm">
                  <span className="text-emerald-600 font-medium">
                    ✓ {kwtQuestions.filter((q) => getPoints(q, userAnswers[q.id] || "") === 2).length} × 2pts
                  </span>
                  <span className="text-amber-600 font-medium">
                    ◑ {kwtQuestions.filter((q) => getPoints(q, userAnswers[q.id] || "") === 1).length} × 1pt
                  </span>
                  <span className="text-red-500 font-medium">
                    ✗ {kwtQuestions.filter((q) => getPoints(q, userAnswers[q.id] || "") === 0).length} × 0pts
                  </span>
                </div>
                <p className="text-slate-500 text-sm mt-1">
                  {totalPoints === 16 ? "Perfect! Exam-ready performance." :
                   totalPoints >= 12 ? "Excellent — review the partial answers." :
                   totalPoints >= 8  ? "Good effort — re-read the lesson and retry." :
                   "Keep practising — focus on the FCE traps."}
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

          {/* Progress */}
          {!allSubmitted && (
            <div className="mb-5">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>{answeredCount}/8 answered</span>
                <span>{8 - answeredCount} remaining</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-fuchsia-500 rounded-full transition-all duration-500"
                  style={{ width: `${(answeredCount / 8) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Questions */}
          <div className="space-y-5">
            {kwtQuestions.map((q, qi) => {
              const isDone = submitted.has(q.id);
              const pts = isDone ? getPoints(q, userAnswers[q.id] || "") : null;
              const userVal = userAnswers[q.id] || "";

              return (
                <div
                  key={q.id}
                  className={`bg-white rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${
                    isDone
                      ? pts === 2 ? "border-emerald-300"
                        : pts === 1 ? "border-amber-300"
                        : "border-red-300"
                      : "border-slate-200"
                  }`}
                >
                  {/* Question header */}
                  <div className={`px-5 py-3 flex items-center justify-between ${
                    isDone
                      ? pts === 2 ? "bg-emerald-50"
                        : pts === 1 ? "bg-amber-50"
                        : "bg-red-50"
                      : "bg-fuchsia-50"
                  }`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                        isDone
                          ? pts === 2 ? "bg-emerald-500 text-white"
                            : pts === 1 ? "bg-amber-500 text-white"
                            : "bg-red-500 text-white"
                          : "bg-fuchsia-200 text-fuchsia-700"
                      }`}>
                        {isDone ? (pts === 2 ? "2" : pts === 1 ? "1" : "0") : qi + 1}
                      </span>
                      <span className="text-xs font-bold text-fuchsia-700 bg-fuchsia-100 px-2 py-0.5 rounded-full truncate">
                        {q.expressionRef}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {isDone && (
                        <span className={`text-xs font-black px-2 py-0.5 rounded-full ${
                          pts === 2 ? "bg-emerald-100 text-emerald-700"
                          : pts === 1 ? "bg-amber-100 text-amber-700"
                          : "bg-red-100 text-red-700"
                        }`}>
                          {pts}/2 pts
                        </span>
                      )}
                      <span className="text-xs text-slate-300 font-mono">Q{qi + 1}/8</span>
                    </div>
                  </div>

                  <div className="px-5 py-5">
                    {/* Original sentence */}
                    <div className="mb-4 bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Original sentence</p>
                      <p className="text-slate-700 text-sm">{q.original}</p>
                    </div>

                    {/* Key word */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Key word:</span>
                      <span className="font-black text-fuchsia-700 bg-fuchsia-100 border border-fuchsia-200 px-3 py-0.5 rounded-full tracking-wider text-sm">
                        {q.keyWord}
                      </span>
    </div>

                    {/* Transformed sentence with blank */}
                    <div className="mb-4">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Complete the second sentence (2–5 words):</p>
                      <div className={`rounded-xl px-4 py-3 border-2 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm font-medium ${
                        isDone
                          ? pts === 2 ? "bg-emerald-50 border-emerald-200"
                            : pts === 1 ? "bg-amber-50 border-amber-200"
                            : "bg-red-50 border-red-200"
                          : "bg-white border-slate-200"
                      }`}>
                        <span className="text-slate-700">{q.sentenceStart}</span>
                        {isDone ? (
                          <span className={`font-bold px-2 py-0.5 rounded-lg underline decoration-2 underline-offset-2 ${
                            pts === 2 ? "text-emerald-700 decoration-emerald-400"
                            : pts === 1 ? "text-amber-700 decoration-amber-400"
                            : "text-red-700 decoration-red-400 line-through"
                          }`}>
                            {userVal || "—"}
                          </span>
                        ) : (
                          <input
                            ref={(el) => { inputRefs.current[q.id] = el; }}
                            type="text"
                            value={userVal}
                            onChange={(e) => handleUserAnswer(q.id, e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleCheckOne(q.id)}
                            placeholder="your answer here"
                            className="border-b-2 border-fuchsia-400 bg-transparent outline-none px-1 py-0.5 text-fuchsia-700 font-semibold min-w-[160px] placeholder:text-slate-300 placeholder:font-normal focus:border-fuchsia-600"
                          />
                        )}
                        <span className="text-slate-700">{q.sentenceEnd}</span>
                      </div>
                    </div>

                    {/* After check: correct answer + explanation */}
                    {isDone && (
                      <div className="space-y-3">
                        {pts !== 2 && (
                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                            <p className="text-xs font-black text-emerald-600 uppercase tracking-wide mb-1">
                              ✓ Correct answer
                            </p>
                            <p className="font-mono font-bold text-emerald-800 text-sm">
                              {q.sentenceStart} <span className="underline decoration-2 underline-offset-2">{q.answer}</span> {q.sentenceEnd}
                            </p>
                            {q.altAnswers && (
                              <p className="text-xs text-emerald-600 mt-1">
                                Also accepted: &ldquo;{q.altAnswers.join('", "')}&rdquo;
                              </p>
                            )}
                          </div>
                        )}
                        {pts === 1 && (
                          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
                            <p className="text-xs font-bold text-amber-700">
                              ◑ Partial credit — the key expression is correct but there are minor word/form errors.
                            </p>
                          </div>
                        )}
                        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Explanation</p>
                          <p className="text-sm text-slate-700">{q.explanation}</p>
                        </div>
                      </div>
                    )}

                    {/* Check button */}
                    {!isDone && (
                      <button
                        onClick={() => handleCheckOne(q.id)}
                        disabled={!userVal.trim()}
                        className="mt-1 px-5 py-2 bg-fuchsia-600 text-white rounded-xl text-sm font-semibold hover:bg-fuchsia-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        Check answer
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit all */}
          {!allSubmitted && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleSubmitAll}
                className="px-8 py-3 bg-fuchsia-600 text-white rounded-2xl font-bold hover:bg-fuchsia-700 transition-all shadow-lg"
              >
                Submit all & get final score /16
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── EXAM TIPS TAB ── */}
      {activeTab === "tips" && (
        <div className="space-y-5">
          {/* What is Part 4 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="font-black text-slate-800 text-lg mb-4 flex items-center gap-2">
              <span>📋</span> What is Use of English Part 4?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="space-y-2">
                <p>• You are given a sentence and a <strong>key word</strong> in capitals.</p>
                <p>• Rewrite the underlined part using <strong>2–5 words</strong> including the key word.</p>
                <p>• You <strong>cannot change</strong> the key word in any way.</p>
                <p>• Each question is worth <strong>2 marks</strong> (1 for partial credit).</p>
              </div>
              <div className="space-y-2">
                <p>• There are <strong>6 questions</strong> in the real exam (12 points total).</p>
                <p>• The questions often test <strong>fixed expressions</strong>, <strong>passive voice</strong>, <strong>reported speech</strong> and <strong>modal verbs</strong>.</p>
                <p>• Spelling mistakes = 0 marks, even if the grammar is right.</p>
                <p>• Contractions count as <strong>two words</strong> (e.g. &ldquo;I&rsquo;d&rdquo; = I + had/would).</p>
              </div>
            </div>
          </div>

          {/* Common traps */}
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
            <h3 className="font-black text-red-800 text-base mb-4 flex items-center gap-2">
              <span>⚠️</span> The 5 Most Common FCE Traps in These Expressions
            </h3>
            <div className="space-y-3">
              {[
                {
                  trap: "HAD BETTER + infinitive WITHOUT 'to'",
                  wrong: "You had better to leave now. ✗",
                  right: "You had better leave now. ✓",
                  color: "rose",
                },
                {
                  trap: "APPROVE OF + gerund (-ing), not infinitive",
                  wrong: "She doesn't approve of him to smoke. ✗",
                  right: "She doesn't approve of him smoking. ✓",
                  color: "violet",
                },
                {
                  trap: "MAKE UP + possessive + MIND (not 'the' mind)",
                  wrong: "Make up the mind. ✗",
                  right: "Make up your/my/his mind. ✓",
                  color: "yellow",
                },
                {
                  trap: "TAKE + object + FOR GRANTED (object between verb and phrase)",
                  wrong: "Take for granted him. ✗",
                  right: "Take him for granted. ✓",
                  color: "orange",
                },
                {
                  trap: "WISH + PAST PERFECT for past regret (not simple past)",
                  wrong: "I wish I made up my mind. ✗",
                  right: "I wish I had made up my mind. ✓",
                  color: "purple",
                },
              ].map((item) => {
                const c = C[item.color];
                return (
                  <div key={item.trap} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
                    <p className={`text-xs font-black uppercase tracking-wide mb-2 ${c.text}`}>{item.trap}</p>
                    <div className="grid sm:grid-cols-2 gap-2 font-mono text-sm">
                      <p className="text-red-600 line-through bg-red-50 rounded-lg px-3 py-1.5">{item.wrong}</p>
                      <p className="text-emerald-700 font-bold bg-emerald-50 rounded-lg px-3 py-1.5">{item.right}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strategy */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-black text-slate-800 text-base mb-4 flex items-center gap-2">
              <span>🎯</span> 5-Step Strategy for Part 4
            </h3>
            <div className="space-y-3">
              {[
                { step: "1", title: "Read both sentences carefully", desc: "Understand the meaning of the original sentence before you look at the key word." },
                { step: "2", title: "Identify the key structure", desc: "Ask yourself: what grammar pattern does this key word belong to? (e.g. BETTER → had better + inf)" },
                { step: "3", title: "Count your words", desc: "You need 2–5 words. Contractions count as TWO words. The key word itself counts as one word." },
                { step: "4", title: "Check the key word is unchanged", desc: "You cannot add letters, change the tense or form, or add a hyphen. BETTER cannot become BEST or BETTER'S." },
                { step: "5", title: "Check grammar and spelling", desc: "Verify verb tenses, agreement, and prepositions. A single spelling error = 0 marks for that question." },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-fuchsia-600 text-white flex items-center justify-center font-black text-sm flex-shrink-0 mt-0.5">
                    {item.step}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{item.title}</p>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick reference */}
          <div className="bg-fuchsia-50 border border-fuchsia-200 rounded-2xl p-5">
            <h3 className="font-black text-fuchsia-800 mb-3 text-base">⚡ Quick Reference — All 12 Expressions</h3>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
              {expressions.map((expr) => (
                <div key={expr.id} className="flex items-baseline gap-2 text-xs">
                  <span className="font-black text-fuchsia-700 font-mono flex-shrink-0">{expr.expr}</span>
                  <span className="text-slate-400">— {expr.spanish}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
