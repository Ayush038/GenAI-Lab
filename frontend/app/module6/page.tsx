"use client"

import { useState } from "react"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts"

type EvaluationResult = {
  bleu: number
  rouge_l: number
  semantic_similarity: number
  repetition_score: number
}

export default function Module6EvaluationPage() {
  const [reference, setReference] = useState("")
  const [hypothesis, setHypothesis] = useState("")
  const [result, setResult] = useState<EvaluationResult | null>(null)
  const [loading, setLoading] = useState(false)

  const runEvaluation = async () => {
    setLoading(true)
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/evaluate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, hypothesis }),
    })
    const data = await res.json()
    setResult(data)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020617] to-[#0f172a] text-white p-10">

      {/* Header */}
      <h1 className="text-4xl font-bold text-center tracking-wide mb-4">
        LLM Evaluation Metrics Dashboard
      </h1>
      <p className="text-center text-slate-400 max-w-3xl mx-auto mb-14">
        Quantitatively evaluate LLM outputs using classical n-gram metrics and
        modern semantic similarity. This module demonstrates why model quality
        cannot be judged by intuition alone.
      </p>

      {/* Input Section */}
      <div className="grid lg:grid-cols-2 gap-8 mb-16">

        <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
          <h2 className="text-xl font-semibold mb-3 text-sky-400">
            Reference (Expected Answer)
          </h2>
          <textarea
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            rows={6}
            className="w-full rounded-lg bg-[#020617] border border-white/10 p-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="Enter the ground-truth or ideal answer..."
          />
        </div>

        <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
          <h2 className="text-xl font-semibold mb-3 text-pink-400">
            Model Output
          </h2>
          <textarea
            value={hypothesis}
            onChange={(e) => setHypothesis(e.target.value)}
            rows={6}
            className="w-full rounded-lg bg-[#020617] border border-white/10 p-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
            placeholder="Paste the LLM generated output here..."
          />
        </div>
      </div>

      {/* Action */}
      <div className="text-center mb-20">
        <button
          onClick={runEvaluation}
          disabled={loading}
          className="px-10 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-pink-500 hover:opacity-90 transition font-semibold shadow-lg"
        >
          {loading ? "Evaluating..." : "Run Evaluation"}
        </button>
      </div>

      {/* Results */}
      {result && (
        <>
          <h2 className="text-3xl font-bold text-center text-sky-400 mb-10">
            Evaluation Results
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">

            <MetricCard
              title="BLEU"
              value={result.bleu}
              color="text-sky-400"
              description="Surface-level n-gram precision. Penalizes paraphrasing heavily."
            />

            <MetricCard
              title="ROUGE-L"
              value={result.rouge_l}
              color="text-pink-400"
              description="Longest common subsequence recall. Captures structural overlap."
            />

            <MetricCard
              title="Semantic Similarity"
              value={result.semantic_similarity}
              color="text-emerald-400"
              description="Embedding-based meaning similarity. Most human-aligned metric."
            />

            <MetricCard
              title="Repetition Score"
              value={result.repetition_score}
              color="text-amber-400"
              description="Detects degenerate looping and repetitive generation."
            />
          </div>

          {/* Chart */}
          <div className="mt-10 mb-20">
            <h3 className="text-xl font-semibold text-center text-sky-400 mb-6">
              Metric Comparison (0–1 Scale)
            </h3>

            <div className="w-full h-72 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xl">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: "BLEU", value: result.bleu },
                    { name: "ROUGE-L", value: result.rouge_l },
                    { name: "Semantic", value: result.semantic_similarity },
                    { name: "Repetition", value: result.repetition_score },
                  ]}
                >
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis domain={[0, 1]} stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#38bdf8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {/* Explanation Section */}
      <div className="mt-24">

        <h2 className="text-3xl font-bold text-center text-sky-400 mb-10">
          How to Interpret These Metrics
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <ExplanationCard
            title="Why BLEU is Low"
            text="BLEU relies on exact n-gram overlap. Good paraphrases often score poorly despite being correct."
          />

          <ExplanationCard
            title="Why ROUGE-L Helps"
            text="ROUGE-L focuses on sequence overlap, making it slightly more forgiving than BLEU."
          />

          <ExplanationCard
            title="Why Semantic Wins"
            text="Embedding similarity captures meaning rather than wording, aligning closely with human judgment."
          />

          <ExplanationCard
            title="Why Repetition Matters"
            text="Low repetition indicates fluent generation. High repetition signals degeneration or mode collapse."
          />

        </div>

        <p className="text-center text-sm text-slate-400 mt-12">
          No single metric defines quality. Real evaluation comes from observing patterns across metrics.
        </p>
      </div>
    </div>
  )
}

/* -------------------- Components -------------------- */

function MetricCard({
  title,
  value,
  description,
  color,
}: {
  title: string
  value: number
  description: string
  color: string
}) {
  return (
    <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-[1.02] transition">
      <h3 className={`text-lg font-semibold mb-2 ${color}`}>{title}</h3>
      <div className="text-3xl font-bold mb-3">
        {value.toFixed(3)}
      </div>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  )
}

function ExplanationCard({
  title,
  text,
}: {
  title: string
  text: string
}) {
  return (
    <div className="rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
      <h4 className="text-lg font-semibold text-pink-300 mb-2">{title}</h4>
      <p className="text-sm text-slate-300">{text}</p>
    </div>
  )
}