import React, { useState, useEffect } from 'react';
import { AIInsight } from '../types.js';
import { Cpu, Sparkles, Zap, ShieldAlert, Send, Flame, MessageSquare, CornerUpRight, HelpCircle } from 'lucide-react';

export const AIInsightsPanel: React.FC = () => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [question, setQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [loadingAnswer, setLoadingAnswer] = useState(false);
  const [selectedDriver1, setSelectedDriver1] = useState('NOR');
  const [selectedDriver2, setSelectedDriver2] = useState('VER');

  useEffect(() => {
    async function loadInsights() {
      try {
        const res = await fetch('/api/ai-insights');
        const data = await res.json();
        setInsights(data);
      } catch (err) {
        console.error('Failed to load insights:', err);
      }
    }
    loadInsights();
  }, []);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoadingAnswer(true);
    setAiAnswer(null);

    try {
      const res = await fetch('/api/ai-insights/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          driver1: selectedDriver1,
          driver2: selectedDriver2,
          race: 'Monaco GP 2025'
        })
      });
      const data = await res.json();
      setAiAnswer(data.answer);
    } catch (err) {
      console.error('AI question error:', err);
      setAiAnswer('Unable to query AI telemetry engine.');
    } finally {
      setLoadingAnswer(false);
    }
  };

  const sampleQuestions = [
    "How did Norris gain time in Sector 3 compared to Verstappen?",
    "Compare tyre thermal degradation between Ferrari and Red Bull on C5 softs.",
    "Which driver carried higher minimum speed through Casino Square?"
  ];

  return (
    <div className="space-y-6">
      {/* AWS F1 Style Insights Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-red-950/40 via-[#090b10] to-[#090b10] border border-red-500/30 shadow-2xl shadow-black/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-red-600/20 border border-red-500/40 text-red-400">
            <Cpu className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-white font-mono uppercase tracking-wider">
                AI TELEMETRY & STRATEGY INSIGHTS
              </h2>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono text-[10px] border border-amber-500/30">
                GEMINI 3.6 FLASH
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Neural telemetry breakdown, corner velocity deltas, & predictive stint degradation
            </p>
          </div>
        </div>
      </div>

      {/* AI Insights Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="p-5 rounded-2xl bg-[#090b10] border border-white/10 hover:border-red-500/40 transition-all shadow-xl space-y-3 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="px-2 py-0.5 rounded bg-red-600/20 text-red-400 border border-red-500/30">
                  {insight.category}
                </span>
                <span className="text-emerald-400 font-bold">
                  {insight.metrics.confidenceScore}% CONFIDENCE
                </span>
              </div>
              <h3 className="text-sm font-bold text-white font-mono leading-snug">
                {insight.headline}
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">
                {insight.detail}
              </p>
            </div>

            {insight.metrics.primaryGainSec && (
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400">DELTA:</span>
                <span className="text-emerald-400 font-bold">+{insight.metrics.primaryGainSec} SEC</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Interactive AI Telemetry Query Box */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white font-mono uppercase">
            ASK CHIEF RACE STRATEGIST (GEMINI AI)
          </h3>
        </div>

        {/* Driver selector for prompt */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">DRIVER A:</span>
            <select
              value={selectedDriver1}
              onChange={(e) => setSelectedDriver1(e.target.value)}
              className="bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1 focus:outline-none"
            >
              <option value="NOR">NORRIS (MCLAREN)</option>
              <option value="VER">VERSTAPPEN (RED BULL)</option>
              <option value="LEC">LECLERC (FERRARI)</option>
              <option value="HAM">HAMILTON (FERRARI)</option>
            </select>
          </div>

          <span className="text-slate-600">VS</span>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400">DRIVER B:</span>
            <select
              value={selectedDriver2}
              onChange={(e) => setSelectedDriver2(e.target.value)}
              className="bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1 focus:outline-none"
            >
              <option value="VER">VERSTAPPEN (RED BULL)</option>
              <option value="NOR">NORRIS (MCLAREN)</option>
              <option value="LEC">LECLERC (FERRARI)</option>
              <option value="HAM">HAMILTON (FERRARI)</option>
            </select>
          </div>
        </div>

        {/* Sample Prompt Chips */}
        <div className="flex flex-wrap gap-2 pt-1">
          {sampleQuestions.map((sq, i) => (
            <button
              key={i}
              onClick={() => setQuestion(sq)}
              className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
            >
              "{sq}"
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleAskAI} className="flex gap-2 pt-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask AI race strategy question e.g., 'How did McLaren achieve higher corner exit velocity?'"
            className="flex-1 bg-slate-950 text-white font-sans text-sm rounded-xl px-4 py-3 border border-slate-800 focus:outline-none focus:border-red-500/50"
          />
          <button
            type="submit"
            disabled={loadingAnswer}
            className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase flex items-center space-x-2 disabled:opacity-50 shadow-lg shadow-red-600/30"
          >
            {loadingAnswer ? (
              <span>COMPUTING...</span>
            ) : (
              <>
                <span>QUERY</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* AI Answer Display Card */}
        {aiAnswer && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/40 text-slate-200 font-sans text-sm space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center space-x-2 text-xs font-mono text-amber-400 font-bold">
              <Sparkles className="w-4 h-4" />
              <span>AI RACE STRATEGIST ANALYSIS:</span>
            </div>
            <p className="leading-relaxed">{aiAnswer}</p>
          </div>
        )}
      </div>
    </div>
  );
};
