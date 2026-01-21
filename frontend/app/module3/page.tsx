"use client";

import { useState } from "react";

const MODELS = [
  { label: "distilgpt2 (1024)", value: "distilgpt2" },
  { label: "flan-t5 (512)", value: "flan-t5" },
  { label: "mistral (8192)", value: "mistral" },
  { label: "long-t5 (16384)", value: "long-t5" }
];

const STRATEGIES = ["head", "tail", "sliding"];

export default function Module3Page() {
  const [text, setText] = useState("");
  const [model, setModel] = useState("distilgpt2");
  const [strategy, setStrategy] = useState("head");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeContext = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/context/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, text, strategy })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Request failed");
      }

      const data = await res.json();
      setResult(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const usage =
    result
      ? Math.min(
          100,
          Math.round((result.token_count / result.context_limit) * 100)
        )
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#1e293b] to-[#0f172a] text-white p-10">

      {/* Header */}
      <h1 className="text-4xl font-bold text-center mb-4">
        Context Window Explorer
      </h1>
      <p className="text-center text-slate-400 max-w-3xl mx-auto mb-12">
        This module shows what portion of your input an LLM actually sees inside
        its fixed context window — and what gets silently discarded.
      </p>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-6 max-w-6xl mx-auto mb-10">

        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Paste a very long input here…"
          className="
            flex-1 h-[160px] p-4 rounded-2xl
            bg-white/5 backdrop-blur
            border border-white/10
            text-sm resize-none
            focus:outline-none focus:ring-2 focus:ring-sky-400/40
          "
        />

        <div className="flex flex-col gap-4 w-full lg:w-[260px]">

          <select
            value={model}
            onChange={e => setModel(e.target.value)}
            className="
              h-[48px] px-4 rounded-xl
              bg-white/5 backdrop-blur
              border border-white/10 text-sm
              focus:outline-none focus:ring-2 focus:ring-sky-400/40
            "
          >
            {MODELS.map(m => (
              <option key={m.value} value={m.value} className="text-black">
                {m.label}
              </option>
            ))}
          </select>

          <select
            value={strategy}
            onChange={e => setStrategy(e.target.value)}
            className="
              h-[48px] px-4 rounded-xl
              bg-white/5 backdrop-blur
              border border-white/10 text-sm
              focus:outline-none focus:ring-2 focus:ring-pink-400/40
            "
          >
            {STRATEGIES.map(s => (
              <option key={s} value={s} className="text-black">
                {s}
              </option>
            ))}
          </select>

          <button
            onClick={analyzeContext}
            disabled={loading}
            className="
              h-[48px] rounded-xl
              bg-gradient-to-r from-sky-500 to-cyan-400
              text-sm font-medium
              shadow-lg shadow-sky-500/20
              hover:scale-[1.03]
              active:scale-[0.97]
              transition disabled:opacity-50
            "
          >
            {loading ? "Analyzing…" : "Analyze Context"}
          </button>

        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="text-center text-red-400 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Result */}
      {loading && (
        <div className="max-w-xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur text-center animate-pulse">
          <h2 className="text-xl font-semibold text-sky-400 mb-2">
            Analyzing context…
          </h2>
          <p className="text-sm text-slate-400">
            Tokenizing input and applying truncation rules.
          </p>
        </div>
      )}

      {!loading && result && (
        <div className="max-w-6xl mx-auto">

          {/* Metrics */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              ["Token Count", result.token_count],
              ["Context Limit", result.context_limit],
              ["Overflow Tokens", result.overflow_tokens],
              ["Truncated", String(result.truncated)]
            ].map(([label, value]) => (
              <div
                key={label}
                className="bg-white/5 backdrop-blur p-5 rounded-2xl border border-white/10 text-center"
              >
                <p className="text-sm text-slate-400">{label}</p>
                <p className="text-2xl font-semibold text-sky-400">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Usage bar */}
          <div className="mb-8">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Context Usage</span>
              <span>{usage}%</span>
            </div>
            <div className="h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-3 ${result.truncated ? "bg-red-500" : "bg-green-500"}`}
                style={{ width: `${usage}%` }}
              />
            </div>
          </div>

          {result.truncated && (
            <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300">
              ⚠️ Some of the input was discarded. The model never sees the dropped
              text below.
            </div>
          )}

          {/* Context diff */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-green-400 mb-2">
                Kept Context
              </h3>
              <pre className="text-sm text-slate-200 whitespace-pre-wrap h-[260px] overflow-auto pr-2">
                {result.kept_text}
              </pre>
            </div>

            <div className="bg-white/5 backdrop-blur p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-red-400 mb-2">
                Dropped Context
              </h3>
              <pre className="text-sm text-slate-200 whitespace-pre-wrap h-[260px] overflow-auto pr-2">
                {result.dropped_text || "(Nothing dropped)"}
              </pre>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}