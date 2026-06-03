"use client";
import { useState, useCallback } from "react";

interface Word {
  word: string;
  definition: string;
  example: string;
  partOfSpeech: string;
  level: string;
  emoji: string;
  synonyms: string[];
}

const vocabulary: Word[] = [
  { word: "Ambiguous", definition: "Open to more than one interpretation; not clear", example: "The politician gave an ambiguous answer to avoid committing to a policy.", partOfSpeech: "adj", level: "B2", emoji: "🤔", synonyms: ["unclear", "vague", "equivocal"] },
  { word: "Consequently", definition: "As a result; therefore", example: "He missed the train; consequently, he arrived late to the meeting.", partOfSpeech: "adv", level: "B2", emoji: "➡️", synonyms: ["therefore", "thus", "hence"] },
  { word: "Deteriorate", definition: "To become progressively worse", example: "The weather began to deteriorate as the storm approached.", partOfSpeech: "v", level: "B2", emoji: "📉", synonyms: ["worsen", "decline", "degrade"] },
  { word: "Elaborate", definition: "Involving many carefully arranged parts; to explain in detail", example: "She gave an elaborate explanation of the project's requirements.", partOfSpeech: "adj/v", level: "B2", emoji: "🔍", synonyms: ["detailed", "complex", "intricate"] },
  { word: "Fluctuate", definition: "To rise and fall irregularly in number or amount", example: "Temperatures fluctuate significantly between day and night in the desert.", partOfSpeech: "v", level: "B2", emoji: "📊", synonyms: ["vary", "oscillate", "change"] },
  { word: "Genuine", definition: "Truly what it is said to be; authentic", example: "He showed genuine concern for his colleague's wellbeing.", partOfSpeech: "adj", level: "B2", emoji: "✅", synonyms: ["authentic", "real", "sincere"] },
  { word: "Hypothesis", definition: "A proposed explanation for a phenomenon, to be tested", example: "Scientists developed a hypothesis to explain the unusual climate patterns.", partOfSpeech: "n", level: "B2", emoji: "🧪", synonyms: ["theory", "assumption", "postulate"] },
  { word: "Inevitable", definition: "Certain to happen; unavoidable", example: "Climate change is an inevitable consequence of excessive carbon emissions.", partOfSpeech: "adj", level: "B2", emoji: "⏳", synonyms: ["unavoidable", "certain", "inescapable"] },
  { word: "Justify", definition: "To show or prove to be right or reasonable", example: "The company had to justify its decision to close the local factory.", partOfSpeech: "v", level: "B2", emoji: "⚖️", synonyms: ["explain", "defend", "validate"] },
  { word: "Keen", definition: "Having or showing eagerness or enthusiasm", example: "She was keen to learn new skills and took every training opportunity.", partOfSpeech: "adj", level: "B2", emoji: "😊", synonyms: ["eager", "enthusiastic", "passionate"] },
  { word: "Leverage", definition: "Use something to maximum advantage", example: "The startup leveraged social media to reach millions of customers quickly.", partOfSpeech: "v/n", level: "B2", emoji: "🚀", synonyms: ["use", "exploit", "capitalize on"] },
  { word: "Mitigate", definition: "To make less severe or serious", example: "The government took measures to mitigate the impact of the economic crisis.", partOfSpeech: "v", level: "B2", emoji: "🛡️", synonyms: ["reduce", "alleviate", "lessen"] },
  { word: "Negligible", definition: "So small or unimportant as to be not worth considering", example: "The difference in price between the two options was negligible.", partOfSpeech: "adj", level: "B2", emoji: "🔬", synonyms: ["insignificant", "trivial", "minimal"] },
  { word: "Objective", definition: "Not influenced by personal feelings; a goal to be achieved", example: "We need an objective assessment of the situation before deciding.", partOfSpeech: "adj/n", level: "B2", emoji: "🎯", synonyms: ["impartial", "unbiased", "fair"] },
  { word: "Perceive", definition: "To become aware of through the senses; to understand", example: "How we perceive a problem often determines how we solve it.", partOfSpeech: "v", level: "B2", emoji: "👁️", synonyms: ["see", "notice", "understand"] },
  { word: "Quantify", definition: "To express or measure the quantity of something", example: "It is difficult to quantify the emotional impact of unemployment.", partOfSpeech: "v", level: "B2", emoji: "🔢", synonyms: ["measure", "calculate", "assess"] },
  { word: "Reluctant", definition: "Unwilling and hesitant; disinclined", example: "He was reluctant to admit that the plan had failed.", partOfSpeech: "adj", level: "B2", emoji: "😬", synonyms: ["unwilling", "hesitant", "disinclined"] },
  { word: "Substantial", definition: "Of considerable importance, size, or worth", example: "The company made a substantial profit in the fourth quarter.", partOfSpeech: "adj", level: "B2", emoji: "💪", synonyms: ["significant", "considerable", "large"] },
  { word: "Transparent", definition: "Easy to perceive or detect; open and honest", example: "The manager was transparent about the challenges the team faced.", partOfSpeech: "adj", level: "B2", emoji: "🔎", synonyms: ["clear", "obvious", "open"] },
  { word: "Undermine", definition: "To weaken or damage gradually", example: "Constant criticism can undermine an employee's confidence.", partOfSpeech: "v", level: "B2", emoji: "⛏️", synonyms: ["weaken", "erode", "sabotage"] },
  { word: "Versatile", definition: "Able to adapt to many different functions or activities", example: "Python is a versatile programming language used in many industries.", partOfSpeech: "adj", level: "B2", emoji: "🔄", synonyms: ["adaptable", "flexible", "multipurpose"] },
  { word: "Widespread", definition: "Found or distributed over a large area or number of people", example: "There is widespread concern about the rise in cybercrime.", partOfSpeech: "adj", level: "B2", emoji: "🌍", synonyms: ["extensive", "prevalent", "common"] },
  { word: "Yield", definition: "To produce or provide; to give way to", example: "The research yielded surprising results about human memory.", partOfSpeech: "v/n", level: "B2", emoji: "🌾", synonyms: ["produce", "generate", "provide"] },
  { word: "Zealous", definition: "Having or showing great energy and enthusiasm", example: "The zealous volunteer spent every weekend helping at the shelter.", partOfSpeech: "adj", level: "B2", emoji: "⚡", synonyms: ["enthusiastic", "passionate", "fervent"] },
];

const categories = ["All", "Verbs", "Adjectives", "Nouns", "Adverbs"];

export default function FlashcardsPage() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const [unknown, setUnknown] = useState<Set<number>>(new Set());
  const [filter, setFilter] = useState("All");
  const [studyMode, setStudyMode] = useState<"all" | "review">("all");

  const filtered = vocabulary.filter((w) => {
    if (filter === "All") return true;
    if (filter === "Verbs") return w.partOfSpeech.toLowerCase().includes("v");
    if (filter === "Adjectives") return w.partOfSpeech.toLowerCase().includes("adj");
    if (filter === "Nouns") return w.partOfSpeech.toLowerCase().includes("n");
    if (filter === "Adverbs") return w.partOfSpeech.toLowerCase().includes("adv");
    return true;
  });

  const deck = studyMode === "review"
    ? filtered.filter((_, i) => unknown.has(vocabulary.indexOf(filtered[i])))
    : filtered;

  const card = deck[current] || filtered[0];
  const progress = deck.length > 0 ? Math.round(((known.size) / vocabulary.length) * 100) : 0;

  const handleFlip = () => setFlipped((f) => !f);

  const handleKnow = useCallback(() => {
    const idx = vocabulary.indexOf(card);
    setKnown((k) => new Set([...k, idx]));
    setUnknown((u) => { const s = new Set(u); s.delete(idx); return s; });
    setFlipped(false);
    setCurrent((c) => (c + 1) % deck.length);
  }, [card, deck.length]);

  const handleDontKnow = useCallback(() => {
    const idx = vocabulary.indexOf(card);
    setUnknown((u) => new Set([...u, idx]));
    setFlipped(false);
    setCurrent((c) => (c + 1) % deck.length);
  }, [card, deck.length]);

  const handleReset = () => {
    setKnown(new Set());
    setUnknown(new Set());
    setCurrent(0);
    setFlipped(false);
    setStudyMode("all");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-1">🃏 Vocabulary Flashcards</h1>
        <p className="text-slate-500">B2 level words for Cambridge FCE. Click a card to reveal definition.</p>
      </div>

      {/* Filter & Mode */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); setCurrent(0); setFlipped(false); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => { setStudyMode(studyMode === "all" ? "review" : "all"); setCurrent(0); setFlipped(false); }}
          className={`px-4 py-1.5 rounded-full text-sm font-medium ml-auto transition-all ${
            studyMode === "review"
              ? "bg-red-500 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:border-red-300"
          }`}
        >
          {studyMode === "review" ? `📚 Review Mode (${unknown.size})` : "📚 Review Mode"}
        </button>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 bg-slate-200 rounded-full h-2.5">
          <div
            className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-medium text-slate-600 whitespace-nowrap">
          {known.size}/{vocabulary.length} known
        </span>
        <button onClick={handleReset} className="text-xs text-slate-400 hover:text-red-500 transition-colors">
          Reset
        </button>
      </div>

      {deck.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <p className="text-5xl mb-4">🎉</p>
          <p className="font-bold text-slate-600 text-lg">All caught up!</p>
          <p className="text-sm mt-1">Switch to &quot;All&quot; or reset to study again.</p>
        </div>
      ) : (
        <>
          {/* Card counter */}
          <p className="text-center text-sm text-slate-400 mb-4">
            Card {current + 1} of {deck.length}
          </p>

          {/* Flashcard */}
          <div className="card-flip mb-6 cursor-pointer" onClick={handleFlip}>
            <div className={`card-flip-inner ${flipped ? "flipped" : ""}`} style={{ minHeight: "320px" }}>
              {/* Front */}
              <div className="card-face bg-white border-2 border-blue-100 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 min-h-[320px]">
                <span className="text-6xl mb-4">{card.emoji}</span>
                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full mb-3">
                  {card.partOfSpeech} · {card.level}
                </span>
                <h2 className="text-4xl font-bold text-slate-800 text-center">{card.word}</h2>
                <p className="text-slate-400 text-sm mt-4">Tap to reveal definition</p>
              </div>
              {/* Back */}
              <div className="card-back bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl shadow-xl flex flex-col justify-center p-8 min-h-[320px] text-white">
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-wide mb-2">Definition</p>
                <p className="text-xl font-semibold mb-4">{card.definition}</p>
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-wide mb-1">Example</p>
                <p className="text-blue-100 italic text-sm mb-4">&ldquo;{card.example}&rdquo;</p>
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-wide mb-1">Synonyms</p>
                <p className="text-sm text-blue-100">{card.synonyms.join(" · ")}</p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleDontKnow}
              className="flex-1 max-w-[180px] py-3 rounded-2xl bg-red-50 border-2 border-red-200 text-red-600 font-semibold hover:bg-red-100 transition-all"
            >
              ✗ Still learning
            </button>
            <button
              onClick={() => { setCurrent((c) => (c > 0 ? c - 1 : deck.length - 1)); setFlipped(false); }}
              className="px-6 py-3 rounded-2xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all"
            >
              ←
            </button>
            <button
              onClick={handleKnow}
              className="flex-1 max-w-[180px] py-3 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-600 font-semibold hover:bg-emerald-100 transition-all"
            >
              ✓ I know it!
            </button>
          </div>
        </>
      )}

      {/* Word list preview */}
      <div className="mt-10">
        <h3 className="font-semibold text-slate-700 mb-3">All words in this deck</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {filtered.map((w, i) => {
            const idx = vocabulary.indexOf(w);
            return (
              <button
                key={i}
                onClick={() => { setCurrent(deck.indexOf(w)); setFlipped(false); }}
                className={`text-left px-3 py-2 rounded-xl text-sm border transition-all ${
                  known.has(idx)
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : unknown.has(idx)
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-white border-slate-200 text-slate-600 hover:border-blue-300"
                }`}
              >
                <span className="mr-1">{w.emoji}</span>
                {w.word}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
