"use client";
import { useState } from "react";

interface WritingTask {
  id: number;
  type: "essay" | "email" | "report" | "review";
  title: string;
  prompt: string;
  wordCount: string;
  tips: string[];
  structure: string[];
  modelAnswer: string;
  usefulPhrases: string[];
  commonErrors: string[];
}

const tasks: WritingTask[] = [
  {
    id: 1,
    type: "essay",
    title: "Opinion Essay: Remote Work",
    prompt: "Some people believe that working from home is more productive than working in an office. Others disagree. Write an essay giving your opinion and justifying it with relevant examples. (180–220 words)",
    wordCount: "180–220 words",
    tips: [
      "State your position clearly in the introduction",
      "Devote one paragraph to the opposing view",
      "Use linking words: Furthermore, Nevertheless, On the other hand",
      "End with a clear conclusion that restates your view",
    ],
    structure: ["Introduction (state opinion)", "Point 1 + example", "Point 2 + example", "Counter-argument + rebuttal", "Conclusion"],
    modelAnswer: `In recent years, remote work has become increasingly common, and the debate around its productivity continues to grow. In my opinion, working from home can be significantly more productive than office-based work, provided that certain conditions are met.

Firstly, remote workers are often free from the constant interruptions that characterise open-plan offices. Without impromptu meetings and noisy colleagues, individuals can concentrate for longer periods. Research from Stanford University supports this, showing a 13% performance increase among remote workers.

Furthermore, the elimination of commuting time allows employees to start the working day feeling fresh and focused, rather than stressed. This time can be reinvested into more meaningful work or personal development.

However, critics argue that remote work hampers collaboration and team cohesion. While this concern is valid, modern communication tools such as video conferencing platforms effectively bridge this gap for most tasks.

In conclusion, although remote work is not without its challenges, the productivity gains it offers are substantial. Ultimately, the key lies in providing employees with the right tools and clear expectations.`,
    usefulPhrases: ["In my opinion...", "Firstly / Furthermore / However...", "Research suggests that...", "While this concern is valid...", "In conclusion / Ultimately..."],
    commonErrors: ["Don't use 'I think that' too often — vary with 'In my view', 'It seems to me that'", "Avoid contractions (don't → do not) in formal essays", "Don't forget a counter-argument paragraph"],
  },
  {
    id: 2,
    type: "email",
    title: "Formal Email: Complaint",
    prompt: "You recently attended a professional conference that did not meet your expectations. Write a formal email to the organiser explaining what went wrong, the impact it had, and what action you expect. (180–220 words)",
    wordCount: "180–220 words",
    tips: [
      "Use a formal opening: Dear Mr/Ms [Name]",
      "State your purpose in the first paragraph",
      "Be polite but firm — avoid aggressive language",
      "End with a clear request for action",
    ],
    structure: ["Subject line + Salutation", "Reason for writing", "Specific complaints", "Impact of the problem", "Requested action", "Formal close"],
    modelAnswer: `Dear Ms Carter,

I am writing to express my dissatisfaction with the Annual Business Innovation Conference I attended on 15th March. As a regular attendee, I have come to expect a high standard of organisation; regrettably, this year's event fell significantly short.

To begin with, several keynote speakers failed to arrive, resulting in long, unscheduled breaks that left participants without the learning opportunities they had paid for. In addition, the venue's technical equipment was inadequate: the microphone system malfunctioned repeatedly, making it extremely difficult to follow presentations.

As a consequence, the networking sessions were also disrupted, as delegates were understandably frustrated and left early. This was particularly disappointing given the substantial registration fee of £350.

I would therefore request a partial refund of 50% of the registration fee, along with a written explanation of the measures you intend to implement to prevent similar issues in future events.

I look forward to receiving your response within 14 working days.

Yours sincerely,
[Your Name]`,
    usefulPhrases: ["I am writing to express my dissatisfaction with...", "Regrettably...", "As a consequence...", "I would therefore request...", "I look forward to receiving your response"],
    commonErrors: ["Don't use 'Yours faithfully' if you know the recipient's name (use 'Yours sincerely')", "Avoid informal phrases ('I'm really upset')", "Be specific: include dates, amounts, names"],
  },
  {
    id: 3,
    type: "report",
    title: "Report: Company Training Needs",
    prompt: "Your manager has asked you to write a report on the training needs of your department. Include information on current skills gaps, the training required, and recommendations. (180–220 words)",
    wordCount: "180–220 words",
    tips: [
      "Use headings for each section",
      "Write in formal, impersonal language",
      "Use passive voice: 'It was found that...'",
      "Make clear, actionable recommendations",
    ],
    structure: ["Title + Introduction", "Findings (current situation)", "Analysis (skills gaps)", "Recommendations", "Conclusion"],
    modelAnswer: `REPORT ON DEPARTMENTAL TRAINING NEEDS

Introduction
This report aims to identify the key training needs within the Finance Department, based on a survey conducted among 24 employees in February 2026.

Current Situation
The survey revealed that the majority of staff feel confident in their core accounting skills. However, it was found that 70% of respondents rated their proficiency in data visualisation software as insufficient for their current workload.

Skills Gaps
Two primary gaps were identified: advanced Excel functions, particularly dynamic arrays and Power Query, and familiarity with business intelligence tools such as Power BI. These gaps are directly impacting reporting efficiency.

Recommendations
It is strongly recommended that the department invest in a structured six-week training programme covering both areas. This could be delivered online to minimise disruption. A follow-up assessment after three months would allow management to evaluate the effectiveness of the training.

Conclusion
Addressing these skills gaps would significantly improve departmental productivity and reduce the time spent on manual data processes.`,
    usefulPhrases: ["This report aims to...", "It was found that...", "It is strongly recommended that...", "The survey revealed...", "Addressing this issue would..."],
    commonErrors: ["Don't write in first person excessively in reports", "Always use headings to structure the report", "Make recommendations clear and measurable"],
  },
  {
    id: 4,
    type: "review",
    title: "Review: Business Book",
    prompt: "Write a review of a business book or online course you have read/completed recently for a professional magazine. Include a brief summary, positive aspects, any drawbacks, and your overall recommendation. (180–220 words)",
    wordCount: "180–220 words",
    tips: [
      "Write an engaging first sentence to hook the reader",
      "Balance positive comments with constructive criticism",
      "Use descriptive adjectives to convey your experience",
      "Give a clear recommendation at the end",
    ],
    structure: ["Engaging introduction + title", "Summary of content", "Positive aspects", "Drawbacks (if any)", "Overall recommendation"],
    modelAnswer: `Review: 'Thinking, Fast and Slow' by Daniel Kahneman

For anyone seeking to understand the hidden forces shaping business decisions, Daniel Kahneman's 'Thinking, Fast and Slow' is essential reading. First published in 2011, this groundbreaking work by the Nobel Prize-winning psychologist explores the two systems of thought that drive human behaviour — the fast, intuitive System 1, and the slow, deliberate System 2.

The book's greatest strength lies in its accessibility. Kahneman masterfully translates complex psychological research into engaging narratives and relatable examples, making abstract concepts genuinely understandable. Business leaders will find particular value in the chapters on cognitive biases, which shed light on why even experienced managers make poor decisions under uncertainty.

The only potential drawback is its length — at over 400 pages, some readers may find certain chapters repetitive. Nevertheless, the depth of insight on offer more than compensates for this.

Overall, 'Thinking, Fast and Slow' is highly recommended for professionals in any field. It is not merely informative; it is genuinely transformative.`,
    usefulPhrases: ["For anyone seeking to...", "The greatest strength lies in...", "The only potential drawback is...", "Nevertheless...", "Overall, it is highly recommended..."],
    commonErrors: ["Don't summarise excessively — analyse and evaluate", "Include both positives and negatives for a balanced review", "Use present tense when describing the book's content"],
  },
];

const typeColors: Record<string, { bg: string; badge: string; border: string; icon: string }> = {
  essay: { bg: "bg-blue-50", badge: "bg-blue-100 text-blue-700", border: "border-blue-200", icon: "📝" },
  email: { bg: "bg-emerald-50", badge: "bg-emerald-100 text-emerald-700", border: "border-emerald-200", icon: "📧" },
  report: { bg: "bg-amber-50", badge: "bg-amber-100 text-amber-700", border: "border-amber-200", icon: "📊" },
  review: { bg: "bg-violet-50", badge: "bg-violet-100 text-violet-700", border: "border-violet-200", icon: "⭐" },
};

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function analyseWriting(text: string, task: WritingTask): string[] {
  const feedback: string[] = [];
  const words = countWords(text);
  const [min, max] = task.wordCount.replace(/\s/g, "").split("–").map(Number);

  if (words < min) feedback.push(`⚠️ Too short: ${words}/${min} words minimum. Add more detail to your arguments.`);
  else if (words > max) feedback.push(`⚠️ Too long: ${words}/${max} words maximum. Edit for concision.`);
  else feedback.push(`✅ Word count: ${words} words — within the target range (${task.wordCount}).`);

  const hasFormal = /furthermore|nevertheless|consequently|in addition|however|moreover|therefore/i.test(text);
  if (!hasFormal) feedback.push("💡 Add formal linking words: 'Furthermore', 'Nevertheless', 'Consequently', 'Moreover'.");
  else feedback.push("✅ Good use of formal linking words detected.");

  const hasConclusion = /in conclusion|to conclude|to sum up|ultimately|in summary|overall/i.test(text);
  if (!hasConclusion) feedback.push("💡 Missing conclusion signal: try 'In conclusion', 'Ultimately', or 'To sum up'.");
  else feedback.push("✅ Conclusion signpost detected — well structured.");

  const contractions = text.match(/\b(don't|can't|won't|I'm|it's|I've|I'd|we're|they're|isn't|aren't)\b/gi);
  if (contractions && task.type !== "review") {
    feedback.push(`⚠️ Avoid contractions in formal writing: ${[...new Set(contractions)].join(", ")}.`);
  }

  const hasExamples = /for example|for instance|such as|including|like when/i.test(text);
  if (!hasExamples) feedback.push("💡 Add specific examples to support your points: 'For example,' or 'For instance,'.");
  else feedback.push("✅ Examples or evidence detected — good practice.");

  return feedback;
}

export default function WritingPage() {
  const [activeTask, setActiveTask] = useState<number | null>(null);
  const [userTexts, setUserTexts] = useState<Record<number, string>>({});
  const [showModel, setShowModel] = useState<Set<number>>(new Set());
  const [feedback, setFeedback] = useState<Record<number, string[]>>({});

  const task = tasks.find((t) => t.id === activeTask);
  const styles = task ? typeColors[task.type] : null;

  const handleAnalyse = () => {
    if (!task) return;
    const text = userTexts[task.id] || "";
    if (countWords(text) < 20) return;
    const fb = analyseWriting(text, task);
    setFeedback((f) => ({ ...f, [task.id]: fb }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-1">✍️ Writing Practice</h1>
        <p className="text-slate-500">FCE Writing tasks with model answers, analysis and automatic feedback.</p>
      </div>

      {!activeTask ? (
        <>
          <div className="grid md:grid-cols-2 gap-5">
            {tasks.map((t) => {
              const s = typeColors[t.type];
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTask(t.id)}
                  className={`text-left ${s.bg} border-2 ${s.border} rounded-2xl p-5 hover:shadow-lg transition-all hover:-translate-y-0.5 group`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-3xl">{s.icon}</span>
                    <div>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.badge} uppercase tracking-wide`}>
                        {t.type}
                      </span>
                      <h3 className="font-bold text-slate-800 mt-1">{t.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">{t.prompt}</p>
                  <div className="mt-3 text-xs text-slate-400 flex items-center justify-between">
                    <span>📏 {t.wordCount}</span>
                    <span className="text-blue-600 font-semibold group-hover:underline">Start →</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* FCE Writing guide */}
          <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-slate-800 mb-4">📋 FCE Writing — Key Facts</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600">
              <div className="space-y-2">
                <p>• <strong>Time:</strong> 80 minutes for 2 tasks</p>
                <p>• <strong>Part 1:</strong> Always an essay (compulsory)</p>
                <p>• <strong>Part 2:</strong> Choose 1 from: email, report, review, article</p>
                <p>• <strong>Word count:</strong> 140–190 words per task</p>
              </div>
              <div className="space-y-2">
                <p>• <strong>Marking:</strong> Content · Organisation · Language · Range</p>
                <p>• Contractions are penalised in formal tasks</p>
                <p>• Always plan before you write (5 min)</p>
                <p>• Check spelling and punctuation carefully</p>
              </div>
            </div>
          </div>
        </>
      ) : task && styles ? (
        <div>
          <button
            onClick={() => setActiveTask(null)}
            className="mb-4 text-sm text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1"
          >
            ← Back to tasks
          </button>

          {/* Task header */}
          <div className={`${styles.bg} border-2 ${styles.border} rounded-2xl p-5 mb-5`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{styles.icon}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${styles.badge} uppercase`}>
                {task.type}
              </span>
              <span className="text-slate-400 text-sm">· {task.wordCount}</span>
            </div>
            <h2 className="font-bold text-slate-800 text-lg mb-2">{task.title}</h2>
            <p className="text-slate-700 text-sm">{task.prompt}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-5">
            {/* Structure */}
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Structure</p>
              <ol className="space-y-1.5">
                {task.structure.map((s, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="font-bold text-blue-500 flex-shrink-0">{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            {/* Tips */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-2">Tips</p>
              <ul className="space-y-1.5">
                {task.tips.map((t, i) => (
                  <li key={i} className="text-sm text-amber-800 flex items-start gap-1.5">
                    <span className="text-amber-400 flex-shrink-0">•</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Common errors */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-xs font-bold text-red-500 uppercase tracking-wide mb-2">Common Errors</p>
              <ul className="space-y-1.5">
                {task.commonErrors.map((e, i) => (
                  <li key={i} className="text-sm text-red-700 flex items-start gap-1.5">
                    <span className="text-red-400 flex-shrink-0">✗</span>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Useful phrases */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 mb-5">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Useful Phrases</p>
            <div className="flex flex-wrap gap-2">
              {task.usefulPhrases.map((p) => (
                <span key={p} className="text-sm bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1 rounded-lg">
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Writing area */}
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-slate-700">Your writing</p>
              <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                (() => {
                  const w = countWords(userTexts[task.id] || "");
                  const [min, max] = task.wordCount.replace(/\s/g, "").split("–").map(Number);
                  return w === 0
                    ? "bg-slate-100 text-slate-400"
                    : w < min
                    ? "bg-amber-100 text-amber-600"
                    : w > max
                    ? "bg-red-100 text-red-600"
                    : "bg-emerald-100 text-emerald-600";
                })()
              }`}>
                {countWords(userTexts[task.id] || "")} words
              </span>
            </div>
            <textarea
              value={userTexts[task.id] || ""}
              onChange={(e) => setUserTexts((u) => ({ ...u, [task.id]: e.target.value }))}
              placeholder="Write your response here..."
              className="w-full h-64 text-sm text-slate-700 resize-none outline-none border-0 leading-relaxed font-mono"
            />
          </div>

          <div className="flex gap-3 mb-6">
            <button
              onClick={handleAnalyse}
              disabled={countWords(userTexts[task.id] || "") < 20}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              🔍 Analyse my writing
            </button>
            <button
              onClick={() => setShowModel((s) => { const n = new Set(s); n.has(task.id) ? n.delete(task.id) : n.add(task.id); return n; })}
              className="px-6 py-2.5 bg-white border-2 border-slate-200 text-slate-600 rounded-xl font-semibold text-sm hover:border-blue-300 transition-all"
            >
              {showModel.has(task.id) ? "Hide" : "Show"} model answer
            </button>
          </div>

          {/* Feedback */}
          {feedback[task.id] && (
            <div className="bg-white border-2 border-blue-100 rounded-2xl p-5 mb-5">
              <p className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                <span>📊</span> Writing Analysis
              </p>
              <ul className="space-y-2">
                {feedback[task.id].map((fb, i) => (
                  <li key={i} className="text-sm text-slate-700 bg-slate-50 rounded-lg px-3 py-2">
                    {fb}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Model answer */}
          {showModel.has(task.id) && (
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5">
              <p className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                <span>✅</span> Model Answer
              </p>
              <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed font-mono bg-white rounded-xl p-4 border border-emerald-100">
                {task.modelAnswer}
              </p>
              <p className="text-xs text-emerald-600 mt-2">
                Word count: {countWords(task.modelAnswer)} words
              </p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
