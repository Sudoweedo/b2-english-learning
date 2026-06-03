"use client";
import { useState } from "react";
import Link from "next/link";

// ─── Gerund data ──────────────────────────────────────────────────────────────

const likeHateVerbs = ["like", "love", "enjoy", "hate", "can't stand"];

const gerundFCEVerbs = [
  { verb: "avoid",       es: "evitar",             example: "You should avoid going to the city centre by car." },
  { verb: "regret",      es: "lamentar",            example: "I regret not studying harder." },
  { verb: "recommend",   es: "recomendar",          example: "I recommend watching the new season." },
  { verb: "consider",    es: "considerar",          example: "I'm considering moving abroad." },
  { verb: "admit",       es: "admitir",             example: "He admitted leaving the office early." },
  { verb: "deny",        es: "negar",               example: "She denied stealing the money." },
  { verb: "miss",        es: "echar de menos",      example: "I miss living in London." },
  { verb: "suggest",     es: "sugerir",             example: "She suggested going to the cinema." },
  { verb: "finish",      es: "terminar",            example: "I finished writing the report." },
  { verb: "keep on",     es: "seguir haciendo",     example: "Keep on trying!" },
  { verb: "give up",     es: "dejar de hacer",      example: "She gave up smoking." },
  { verb: "take up",     es: "empezar afición",     example: "I'm taking up basketball next month." },
  { verb: "end up",      es: "acabar haciendo",     example: "You'll end up losing your job." },
];

const gerundStructures = [
  { struct: "apologize for",       es: "disculparse por",          example: "I apologize for being late.",               fce: false },
  { struct: "insist on",           es: "insistir en",              example: "He insisted on paying the bill.",           fce: false },
  { struct: "feel like",           es: "tener ganas de",           example: "I feel like eating out tonight.",           fce: true  },
  { struct: "don't mind",          es: "no tener inconveniente",   example: "Do you mind opening the window?",          fce: false },
  { struct: "there's no point in", es: "no tiene sentido",         example: "There's no point in waiting, it's too late.", fce: true },
  { struct: "look forward to",     es: "tener ganas (anticipar)",  example: "I look forward to working with you.",       fce: true  },
];

// ─── Infinitive data ──────────────────────────────────────────────────────────

const infinitiveFCEVerbs = [
  { verb: "manage",  es: "conseguir / lograr",        example: "They managed to escape." },
  { verb: "decide",  es: "decidir",                   example: "I decided not to tell anyone." },
  { verb: "deserve", es: "merecer",                   example: "You deserve to pass the test." },
  { verb: "afford",  es: "permitirse (económ.)",      example: "I can't afford to change my phone." },
  { verb: "plan",    es: "planear",                   example: "I'm planning to study abroad." },
  { verb: "hope",    es: "esperar / tener esperanza", example: "I hope to get a promotion." },
  { verb: "promise", es: "prometer",                  example: "She promised to call back." },
  { verb: "refuse",  es: "negarse a",                 example: "He refused to apologise." },
  { verb: "seem",    es: "parecer",                   example: "She seems to be very happy." },
];

const objectStructures = [
  { struct: "want + sb + to do",   example: "I want you to stop.",          es: "querer que alguien haga" },
  { struct: "need + sb + to do",   example: "I need you to finish this.",   es: "necesitar que alguien haga" },
  { struct: "invite + sb + to do", example: "She invited Jim to join us.",  es: "invitar a alguien a" },
  { struct: "teach + sb + to do",  example: "I teach kids to read.",        es: "enseñar a alguien a" },
];

// ─── Changing meaning verbs ───────────────────────────────────────────────────

const changingVerbs = [
  {
    verb: "STOP",
    color: "red",
    gerund:     { tag: "stop + -ing",          meaning: "Dejar de hacer algo (definitivamente)", example: "I stopped buying fish there.",               note: "Ya no lo hace más. Parada permanente." },
    infinitive: { tag: "stop + to-infinitive", meaning: "Parar PARA hacer algo (interrupción)",  example: "I stopped to buy fish at the market.",        note: "Interrumpió lo que hacía para comprarlo." },
  },
  {
    verb: "REMEMBER",
    color: "blue",
    gerund:     { tag: "remember + -ing",          meaning: "Recordar algo del pasado (un recuerdo)", example: "I remember coming to this lake in summer.", note: "Tiene ese recuerdo almacenado en su memoria." },
    infinitive: { tag: "remember + to-infinitive", meaning: "Acordarse de hacer algo (no olvidarlo)", example: "Remember to come at 5.",                     note: "Obligación futura — que no se olvide." },
  },
  {
    verb: "FORGET",
    color: "violet",
    gerund:     { tag: "forget + -ing",          meaning: "Olvidar algo que ocurrió",        example: "I'll never forget meeting you.",         note: "El recuerdo existe; es una experiencia pasada." },
    infinitive: { tag: "forget + to-infinitive", meaning: "Olvidarse de hacer algo (tarea)", example: "Don't forget to send the report.",       note: "Una tarea o acción que debía realizarse." },
  },
  {
    verb: "TRY",
    color: "emerald",
    gerund:     { tag: "try + -ing",          meaning: "Experimentar / probar a ver qué pasa", example: "Try adding more yeast next time.",   note: "Experimenta — no hay garantía de resultado." },
    infinitive: { tag: "try + to-infinitive", meaning: "Intentar algo con esfuerzo",            example: "Try to be more organised.",           note: "Cuesta esfuerzo — puede ser difícil lograrlo." },
  },
];

// ─── Exercises ────────────────────────────────────────────────────────────────

const EXERCISES = [
  { id:  1, before: "",               after: " a new language takes time and effort.",      verb: "learn",     answer: "Learning",     rule: "g" as const, ruleLabel: "Gerund as subject",                   context: undefined,
    explanation: "When the verb is the SUBJECT of the sentence, use the gerund (-ing). 'Learning' is the grammatical subject here." },
  { id:  2, before: "I enjoy ",       after: " for my family at weekends.",                 verb: "cook",      answer: "cooking",      rule: "g" as const, ruleLabel: "Pleasure verb + gerund",              context: undefined,
    explanation: "'Enjoy' belongs to the like/love/hate group — always followed by the gerund. Never: 'enjoy to cook'." },
  { id:  3, before: "You should avoid ", after: " in the city centre.",                    verb: "drive",     answer: "driving",      rule: "g" as const, ruleLabel: "FCE verb + gerund",                   context: undefined,
    explanation: "'Avoid' is a key FCE gerund verb. Never: 'avoid to drive'. Use -ing to express avoiding an activity." },
  { id:  4, before: "It is important ", after: " hydrated during exercise.",               verb: "stay",      answer: "to stay",      rule: "i" as const, ruleLabel: "It is + adj + to-infinitive",         context: undefined,
    explanation: "Structure: 'It is + adjective + to + infinitive'. After impersonal 'It is + adj', always use the to-infinitive." },
  { id:  5, before: "I can't afford ", after: " a new car right now.",                     verb: "buy",       answer: "to buy",       rule: "i" as const, ruleLabel: "FCE verb + to-infinitive",            context: undefined,
    explanation: "'Afford' always takes the to-infinitive. It expresses financial ability (or inability). Never: 'afford buying'." },
  { id:  6, before: "She admitted ",  after: " the money from the till.",                  verb: "take",      answer: "taking",       rule: "g" as const, ruleLabel: "FCE verb + gerund",                   context: undefined,
    explanation: "'Admit' takes the gerund because it refers to acknowledging a past or ongoing action. Never: 'admitted to take'." },
  { id:  7, before: "I stopped ",     after: " three years ago.",                          verb: "smoke",     answer: "smoking",      rule: "c" as const, ruleLabel: "stop + -ing = permanently quit",     context: "She permanently quit — she no longer smokes at all.",
    explanation: "'Stop + -ing' = to permanently cease an activity. She no longer smokes. Compare: 'stopped to smoke' = she interrupted something in order to have a cigarette." },
  { id:  8, before: "I stopped ",     after: " some flowers on the way home.",             verb: "buy",       answer: "to buy",       rule: "c" as const, ruleLabel: "stop + to-inf = interrupt to do sth", context: "She interrupted her journey to make a purchase.",
    explanation: "'Stop + to-infinitive' = to interrupt what you are doing in order to do something else. She stopped (walking) in order to buy flowers." },
  { id:  9, before: "Remember ",      after: " the email before noon.",                    verb: "send",      answer: "to send",      rule: "c" as const, ruleLabel: "remember + to-inf = don't forget",   context: "A future obligation — don't forget to do it.",
    explanation: "'Remember + to-infinitive' = don't forget to do a future action. This is an instruction about something that must be done." },
  { id: 10, before: "I remember ",    after: " this place as a child.",                    verb: "visit",     answer: "visiting",     rule: "c" as const, ruleLabel: "remember + -ing = past memory",      context: "She has a clear memory of a past event.",
    explanation: "'Remember + -ing' = to have a memory of something that happened in the past. She can recall the experience of visiting this place." },
  { id: 11, before: "They managed ",  after: " before the police arrived.",                verb: "escape",    answer: "to escape",    rule: "i" as const, ruleLabel: "FCE verb + to-infinitive",            context: undefined,
    explanation: "'Manage' always takes the to-infinitive. It means to succeed in doing something difficult or challenging." },
  { id: 12, before: "There's no point in ", after: " — he's not coming.",                 verb: "wait",      answer: "waiting",      rule: "g" as const, ruleLabel: "Structure: no point in + -ing",       context: undefined,
    explanation: "The structure 'there's no point in' always takes the gerund. 'In' is a preposition, and prepositions must be followed by the -ing form." },
  { id: 13, before: "I'm looking forward to ", after: " you next week.",                  verb: "see",       answer: "seeing",       rule: "g" as const, ruleLabel: "look forward to + -ing ⚠️ trap!",    context: undefined,
    explanation: "⚠️ FCE TRAP: 'to' in 'look forward to' is a PREPOSITION, not part of the infinitive. Prepositions require the gerund (-ing). Never: 'looking forward to see'." },
  { id: 14, before: "Try ",           after: " more salt — it might taste better.",        verb: "add",       answer: "adding",       rule: "c" as const, ruleLabel: "try + -ing = experiment",             context: "Experiment to see if it improves the flavour.",
    explanation: "'Try + -ing' = to experiment, to test something to see what happens. Compare: 'try to add' would mean making an effort to add it (implying difficulty)." },
  { id: 15, before: "She refused ",   after: " for her behaviour.",                        verb: "apologise", answer: "to apologise", rule: "i" as const, ruleLabel: "FCE verb + to-infinitive",            context: undefined,
    explanation: "'Refuse' always takes the to-infinitive. It expresses a deliberate decision not to do something. Never: 'refused apologising'." },
] as const;

// ─── Color helpers ────────────────────────────────────────────────────────────

const ruleMeta = {
  g: { label: "Gerund",           bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-300" },
  i: { label: "Infinitive",       bg: "bg-blue-100",    text: "text-blue-700",    border: "border-blue-300" },
  c: { label: "Changes meaning",  bg: "bg-orange-100",  text: "text-orange-700",  border: "border-orange-300" },
};

const changingColors: Record<string, { head: string; gerBg: string; infBg: string; gerBorder: string; infBorder: string }> = {
  red:    { head:"bg-red-600",    gerBg:"bg-red-50",    infBg:"bg-slate-50", gerBorder:"border-red-200",    infBorder:"border-slate-200" },
  blue:   { head:"bg-blue-600",   gerBg:"bg-blue-50",   infBg:"bg-slate-50", gerBorder:"border-blue-200",   infBorder:"border-slate-200" },
  violet: { head:"bg-violet-600", gerBg:"bg-violet-50", infBg:"bg-slate-50", gerBorder:"border-violet-200", infBorder:"border-slate-200" },
  emerald:{ head:"bg-emerald-600",gerBg:"bg-emerald-50",infBg:"bg-slate-50", gerBorder:"border-emerald-200",infBorder:"border-slate-200" },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function GerundInfinitivePage() {
  const [tab, setTab] = useState<"lesson" | "exercises">("lesson");
  const [openVerb, setOpenVerb] = useState<string | null>(null);

  // Exercise state
  const [answers, setAnswers]     = useState<Record<number, string>>({});
  const [checked, setChecked]     = useState<Set<number>>(new Set());
  const [allDone, setAllDone]     = useState(false);

  const handleAnswer = (id: number, val: string) => {
    if (checked.has(id)) return;
    setAnswers((a) => ({ ...a, [id]: val }));
  };
  const handleCheckOne = (id: number) => {
    if (!answers[id]?.trim()) return;
    setChecked((s) => new Set([...s, id]));
  };
  const handleSubmitAll = () => {
    setChecked(new Set(EXERCISES.map((q) => q.id)));
    setAllDone(true);
  };
  const handleReset = () => { setAnswers({}); setChecked(new Set()); setAllDone(false); };

  const isCorrect = (id: number) => {
    const q = EXERCISES.find((x) => x.id === id)!;
    return answers[id]?.toLowerCase().trim() === q.answer.toLowerCase();
  };

  const totalCorrect = allDone ? EXERCISES.filter((q) => isCorrect(q.id)).length : null;
  const answered = EXERCISES.filter((q) => answers[q.id]?.trim()).length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-5">
        <Link href="/grammar" className="hover:text-orange-600 transition-colors">📝 Grammar</Link>
        <span>/</span>
        <span className="text-slate-700 font-medium">Gerund vs Infinitive</span>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl p-7 mb-7 text-white shadow-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wide">
              B2 · FCE Use of English
            </span>
            <h1 className="text-3xl font-black mt-3 mb-1">Gerund vs Infinitive</h1>
            <p className="text-orange-100 max-w-lg text-sm leading-relaxed">
              Master when to use <strong className="text-white">-ing</strong> and when to use <strong className="text-white">to + infinitive</strong> —
              including the 4 verbs that change meaning completely depending on the form.
            </p>
          </div>
          <div className="flex gap-3 text-center flex-shrink-0">
            {[{ label: "Sections", value: "3" }, { label: "FCE verbs", value: "22" }, { label: "Exercises", value: "15" }].map((s) => (
              <div key={s.label} className="bg-white/15 backdrop-blur rounded-2xl px-4 py-3 min-w-[64px]">
                <div className="text-2xl font-black">{s.value}</div>
                <div className="text-orange-200 text-xs leading-tight mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-2xl p-1 mb-7">
        {([
          { key: "lesson",    label: "📖 Lesson" },
          { key: "exercises", label: "✏️ Exercises (15)" },
        ] as const).map(({ key, label }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              tab === key ? "bg-white text-orange-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── LESSON TAB ── */}
      {tab === "lesson" && (
        <div className="space-y-10">

          {/* ⚠️ FCE Trap Warning */}
          <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-5">
            <p className="font-black text-red-700 flex items-center gap-2 mb-3">
              <span className="text-xl">⚠️</span> FCE Trap — These end in TO or IN but take GERUND (-ing)
            </p>
            <div className="grid md:grid-cols-3 gap-3">
              {[
                { expr: "look forward TO",     rule: "TO = preposition",   wrong: "look forward to see ✗",   right: "look forward to seeing ✓" },
                { expr: "feel LIKE",            rule: "LIKE = preposition", wrong: "feel like eat ✗",          right: "feel like eating ✓" },
                { expr: "there's no point IN",  rule: "IN = preposition",   wrong: "no point in wait ✗",       right: "no point in waiting ✓" },
              ].map((item) => (
                <div key={item.expr} className="bg-white rounded-xl p-4 border border-red-200">
                  <p className="font-black text-red-700 text-sm mb-0.5">{item.expr}</p>
                  <p className="text-xs text-red-400 font-bold mb-2">{item.rule} → must use -ing</p>
                  <p className="font-mono text-sm text-red-500 line-through">{item.wrong}</p>
                  <p className="font-mono text-sm text-emerald-700 font-bold">{item.right}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 1: GERUND ── */}
          <section>
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl px-6 py-4 mb-5 flex items-center gap-3">
              <span className="text-3xl">🟢</span>
              <div>
                <h2 className="text-white font-black text-xl">Section 1 — Gerund (-ing)</h2>
                <p className="text-emerald-100 text-sm">When the verb acts as a noun, after certain verbs and prepositions</p>
              </div>
            </div>

            {/* Rule 1: Subject */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-4">
              <p className="font-black text-emerald-800 mb-2">📌 Rule 1 — Gerund as the subject of a sentence</p>
              <div className="flex flex-wrap gap-3">
                {["Learning English can be fun.", "Renting a flat can be expensive."].map((ex) => (
                  <div key={ex} className="bg-white rounded-xl px-4 py-2.5 border border-emerald-200 flex-1 min-w-[200px]">
                    <p className="font-mono text-emerald-800 text-sm font-semibold">&ldquo;{ex}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rule 2: Like/hate verbs */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-4">
              <p className="font-black text-emerald-800 mb-3">📌 Rule 2 — Verbs of preference / emotion</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {likeHateVerbs.map((v) => (
                  <span key={v} className="font-mono font-black text-sm bg-emerald-600 text-white px-3 py-1.5 rounded-full">{v}</span>
                ))}
              </div>
              <div className="grid md:grid-cols-3 gap-2">
                {[
                  "I enjoy editing videos.",
                  "I hate doing sport in summer.",
                  "I can't stand being interrupted.",
                ].map((ex) => (
                  <p key={ex} className="text-sm italic text-emerald-800 bg-white rounded-lg px-3 py-2 border border-emerald-200">&ldquo;{ex}&rdquo;</p>
                ))}
              </div>
            </div>

            {/* Rule 3: FCE verbs */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-4 shadow-sm">
              <p className="font-black text-emerald-700 mb-4">📌 Rule 3 — FCE verbs + gerund</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {gerundFCEVerbs.map((v) => (
                  <button
                    key={v.verb}
                    onClick={() => setOpenVerb(openVerb === v.verb ? null : v.verb)}
                    className={`text-left rounded-xl border-2 px-3 py-2.5 transition-all hover:shadow-sm ${
                      openVerb === v.verb
                        ? "border-emerald-400 bg-emerald-50"
                        : "border-slate-200 hover:border-emerald-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-emerald-700 font-mono">{v.verb}</span>
                      <span className="text-xs text-slate-400 ml-1">{openVerb === v.verb ? "▲" : "▼"}</span>
                    </div>
                    <p className="text-xs text-slate-500">{v.es}</p>
                    {openVerb === v.verb && (
                      <p className="text-xs italic text-emerald-700 mt-1.5 pt-1.5 border-t border-emerald-200">&ldquo;{v.example}&rdquo;</p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Rule 4: Structures */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <p className="font-black text-emerald-700 mb-4">📌 Rule 4 — Structures + gerund</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {gerundStructures.map((s) => (
                  <div key={s.struct} className={`rounded-xl border-2 p-3.5 ${s.fce ? "border-red-200 bg-red-50" : "border-emerald-200 bg-emerald-50"}`}>
                    <div className="flex items-start gap-2 mb-1.5">
                      <span className={`font-black text-sm font-mono ${s.fce ? "text-red-700" : "text-emerald-700"}`}>
                        {s.struct} + -ing
                      </span>
                      {s.fce && (
                        <span className="text-xs bg-red-200 text-red-700 font-bold px-1.5 py-0.5 rounded-full flex-shrink-0">⚠️ FCE trap</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mb-1">🇪🇸 {s.es}</p>
                    <p className={`text-sm italic ${s.fce ? "text-red-700" : "text-emerald-800"}`}>&ldquo;{s.example}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── SECTION 2: INFINITIVE ── */}
          <section>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl px-6 py-4 mb-5 flex items-center gap-3">
              <span className="text-3xl">🔵</span>
              <div>
                <h2 className="text-white font-black text-xl">Section 2 — Infinitive (to + verb)</h2>
                <p className="text-blue-100 text-sm">After certain verbs, adjectives and object structures</p>
              </div>
            </div>

            {/* It is + adj + to */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-4">
              <p className="font-black text-blue-800 mb-2">📌 Structure: It is + adjective + (for sb) + to + infinitive</p>
              <div className="grid md:grid-cols-3 gap-2">
                {["It is easy for me to learn grammar.", "It is hard for Max to be organised.", "It is important to drink water."].map((ex) => (
                  <p key={ex} className="text-sm italic text-blue-800 bg-white rounded-lg px-3 py-2 border border-blue-200">&ldquo;{ex}&rdquo;</p>
                ))}
              </div>
            </div>

            {/* FCE verbs */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-4 shadow-sm">
              <p className="font-black text-blue-700 mb-4">📌 FCE verbs + to-infinitive</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {infinitiveFCEVerbs.map((v) => (
                  <div key={v.verb} className="rounded-xl border-2 border-blue-200 bg-blue-50 px-3 py-2.5">
                    <span className="font-black text-blue-700 font-mono text-sm">{v.verb} + to</span>
                    <p className="text-xs text-slate-500 mb-1">{v.es}</p>
                    <p className="text-xs italic text-blue-700">&ldquo;{v.example}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Object structures */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <p className="font-black text-blue-700 mb-4">📌 Verb + object + to-infinitive</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {objectStructures.map((s) => (
                  <div key={s.struct} className="rounded-xl border border-blue-200 bg-blue-50 p-3.5">
                    <p className="font-black text-blue-700 font-mono text-sm mb-1">{s.struct}</p>
                    <p className="text-xs text-slate-500 mb-1.5">🇪🇸 {s.es}</p>
                    <p className="text-sm italic text-blue-800">&ldquo;{s.example}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── SECTION 3: CHANGING MEANING ── */}
          <section>
            <div className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl px-6 py-4 mb-5 flex items-center gap-3">
              <span className="text-3xl">🔀</span>
              <div>
                <h2 className="text-white font-black text-xl">Section 3 — Verbs that Change Meaning</h2>
                <p className="text-orange-100 text-sm">Same verb, completely different meaning depending on -ing or to-infinitive</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {changingVerbs.map((cv) => {
                const cc = changingColors[cv.color];
                return (
                  <div key={cv.verb} className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    {/* Verb header */}
                    <div className={`${cc.head} px-5 py-3`}>
                      <p className="text-white font-black text-xl tracking-wide">{cv.verb}</p>
                    </div>
                    {/* Side-by-side comparison */}
                    <div className="grid grid-cols-2">
                      {/* Gerund side */}
                      <div className={`${cc.gerBg} border-r border-slate-200 p-4`}>
                        <p className={`text-xs font-black uppercase tracking-wide mb-1 ${cc.head.replace("bg-", "text-")}`}>
                          {cv.gerund.tag}
                        </p>
                        <p className="text-xs font-semibold text-slate-700 mb-2">{cv.gerund.meaning}</p>
                        <p className={`text-sm italic font-mono ${cc.head.replace("bg-", "text-")} mb-1.5`}>
                          &ldquo;{cv.gerund.example}&rdquo;
                        </p>
                        <p className="text-xs text-slate-500 italic">{cv.gerund.note}</p>
                      </div>
                      {/* Infinitive side */}
                      <div className={`${cc.infBg} p-4`}>
                        <p className="text-xs font-black uppercase tracking-wide mb-1 text-slate-600">
                          {cv.infinitive.tag}
                        </p>
                        <p className="text-xs font-semibold text-slate-700 mb-2">{cv.infinitive.meaning}</p>
                        <p className="text-sm italic font-mono text-slate-700 mb-1.5">
                          &ldquo;{cv.infinitive.example}&rdquo;
                        </p>
                        <p className="text-xs text-slate-500 italic">{cv.infinitive.note}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* CTA */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="font-bold text-orange-800">Ready to practise?</p>
              <p className="text-sm text-orange-600">15 gap-fill exercises covering all 3 sections.</p>
            </div>
            <button onClick={() => setTab("exercises")}
              className="px-6 py-2.5 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition-all"
            >
              Start exercises →
            </button>
          </div>
        </div>
      )}

      {/* ── EXERCISES TAB ── */}
      {tab === "exercises" && (
        <div>
          {/* Score banner */}
          {allDone && totalCorrect !== null && (
            <div className={`rounded-2xl p-5 mb-6 flex items-center gap-4 flex-wrap ${
              totalCorrect === 15 ? "bg-emerald-50 border-2 border-emerald-400"
              : totalCorrect >= 12  ? "bg-blue-50 border-2 border-blue-300"
              : totalCorrect >= 9   ? "bg-amber-50 border-2 border-amber-300"
              : "bg-red-50 border-2 border-red-300"
            }`}>
              <span className="text-5xl">
                {totalCorrect === 15 ? "🏆" : totalCorrect >= 12 ? "🎉" : totalCorrect >= 9 ? "📖" : "💪"}
              </span>
              <div className="flex-1">
                <p className="font-black text-3xl text-slate-800">
                  {totalCorrect}<span className="text-xl text-slate-400">/15</span>
                  <span className="text-base font-normal text-slate-500 ml-3">
                    ({Math.round((totalCorrect / 15) * 100)}%)
                  </span>
                </p>
                <div className="flex gap-4 text-sm mt-1">
                  <span className="text-emerald-600 font-medium">
                    ✓ {EXERCISES.filter((q) => isCorrect(q.id)).length} correct
                  </span>
                  <span className="text-red-500 font-medium">
                    ✗ {15 - EXERCISES.filter((q) => isCorrect(q.id)).length} wrong
                  </span>
                </div>
                <p className="text-slate-500 text-sm mt-0.5">
                  {totalCorrect === 15 ? "Perfect! You have mastered gerund vs infinitive."
                    : totalCorrect >= 12 ? "Great result — review the mistakes carefully."
                    : totalCorrect >= 9 ? "Good effort — focus on the changing-meaning verbs."
                    : "Keep practising — re-read Section 3 and retry."}
                </p>
              </div>
              <button onClick={handleReset}
                className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all"
              >
                Try again
              </button>
            </div>
          )}

          {/* Progress bar */}
          {!allDone && (
            <div className="mb-5">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>{answered}/15 answered</span>
                <span>{15 - answered} remaining</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full transition-all duration-500" style={{ width: `${(answered / 15) * 100}%` }} />
              </div>
            </div>
          )}

          {/* Questions */}
          <div className="space-y-4">
            {EXERCISES.map((q, qi) => {
              const done = checked.has(q.id);
              const correct = done && isCorrect(q.id);
              const rm = ruleMeta[q.rule];

              return (
                <div key={q.id} className={`bg-white rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${
                  done ? correct ? "border-emerald-300" : "border-red-300" : "border-slate-200"
                }`}>
                  {/* Header strip */}
                  <div className={`px-5 py-2.5 flex items-center justify-between ${
                    done ? correct ? "bg-emerald-50" : "bg-red-50" : "bg-orange-50"
                  }`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                        done ? correct ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
                          : "bg-orange-200 text-orange-700"
                      }`}>
                        {done ? (correct ? "✓" : "✗") : qi + 1}
                      </span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${rm.bg} ${rm.text} ${rm.border}`}>
                        {q.ruleLabel}
                      </span>
                    </div>
                    <span className="text-xs text-slate-300 font-mono">Q{q.id}/15</span>
                  </div>

                  <div className="px-5 py-4">
                    {/* Context clue */}
                    {q.context && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 mb-3 flex gap-1.5">
                        <span className="text-amber-500 text-sm flex-shrink-0">💬</span>
                        <p className="text-xs text-amber-800 italic">{q.context}</p>
                      </div>
                    )}

                    {/* Sentence with blank */}
                    <div className={`rounded-xl px-4 py-3 border-2 mb-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-2 ${
                      done ? correct ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200" : "bg-white border-slate-200"
                    }`}>
                      {q.before && <span className="text-slate-700 text-sm font-medium">{q.before}</span>}
                      <span className="text-xs text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded">({q.verb})</span>
                      {done ? (
                        <span className={`font-bold font-mono px-1 underline decoration-2 underline-offset-2 text-sm ${
                          correct ? "text-emerald-700 decoration-emerald-400" : "text-red-600 decoration-red-400 line-through"
                        }`}>
                          {answers[q.id] || "—"}
                        </span>
                      ) : (
                        <input
                          type="text"
                          value={answers[q.id] || ""}
                          onChange={(e) => handleAnswer(q.id, e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleCheckOne(q.id)}
                          placeholder="type answer"
                          className="border-b-2 border-orange-400 bg-transparent outline-none px-1 py-0.5 text-orange-700 font-semibold font-mono min-w-[100px] placeholder:text-slate-300 placeholder:font-normal text-sm focus:border-orange-600"
                        />
                      )}
                      {q.after && <span className="text-slate-700 text-sm font-medium">{q.after}</span>}
                    </div>

                    {/* After check */}
                    {done && (
                      <div className={`rounded-xl p-3.5 border ${correct ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
                        {!correct && (
                          <p className="text-sm font-black text-emerald-700 mb-1.5">
                            ✓ Correct answer: <span className="font-mono">{q.answer}</span>
                          </p>
                        )}
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-0.5">Explanation</p>
                        <p className="text-sm text-slate-700">{q.explanation}</p>
                      </div>
                    )}

                    {/* Check button */}
                    {!done && (
                      <button
                        onClick={() => handleCheckOne(q.id)}
                        disabled={!answers[q.id]?.trim()}
                        className="px-5 py-2 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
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
          {!allDone && (
            <div className="mt-6 flex justify-center">
              <button onClick={handleSubmitAll}
                className="px-8 py-3 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg"
              >
                Submit all & see score /15
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
