"use client"

import { useEffect, useState } from "react"

type TuningMethod = {
  cost: string
  speed: string
  risk: string
  description: string
  best_for: string[]
  avoid_when: string[]
}

type StrategiesResponse = {
  prompt_tuning: TuningMethod
  lora: TuningMethod
  fine_tuning: TuningMethod
}

export default function Module8Page() {
  const [strategies, setStrategies] = useState<StrategiesResponse | null>(null)

  const [template, setTemplate] = useState(
    "You are a strict teacher. Explain clearly:\n{input}"
  )
  const [input, setInput] = useState("")
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/tuning/strategies`)
      .then(res => res.json())
      .then(setStrategies)
  }, [])

  const runPromptTuning = async () => {
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tuning/prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ template, input }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail || "Something went wrong")
      }

      const data = await res.json()
      setResult(data)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020617] to-[#0f172a] text-white p-12">

      {/* Header */}
      <h1 className="text-5xl font-bold text-center mb-6">
        Model Customization Lab
      </h1>
      <p className="text-center text-slate-400 max-w-4xl mx-auto mb-20">
        This module explains when and how to customize LLMs. It compares
        prompt tuning, LoRA, and full fine-tuning, and demonstrates prompt tuning
        live using a real language model.
      </p>

      {/* Decision Dashboard */}
      <h2 className="text-3xl font-bold text-sky-400 mb-8">
        Tuning Strategy Decision Matrix
      </h2>

      <div className="grid lg:grid-cols-3 gap-8 mb-24">
        {strategies && (
          <>
            <StrategyCard title="Prompt Tuning" data={strategies.prompt_tuning} accent="sky" />
            <StrategyCard title="LoRA" data={strategies.lora} accent="pink" />
            <StrategyCard title="Fine-Tuning" data={strategies.fine_tuning} accent="amber" />
          </>
        )}
      </div>

      {/* Prompt Playground */}
      <h2 className="text-3xl font-bold text-emerald-400 mb-8">
        Prompt Tuning Playground
      </h2>

      <div className="grid lg:grid-cols-2 gap-10 mb-12">

        <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
          <h3 className="text-lg font-semibold text-sky-300 mb-3">
            Prompt Template
          </h3>
          <textarea
            value={template}
            onChange={e => setTemplate(e.target.value)}
            rows={5}
            className="w-full bg-[#020617] border border-white/10 rounded-lg p-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <p className="text-xs text-slate-500 mt-2">
            Must contain <code>{"{input}"}</code>
          </p>
        </div>

        <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
          <h3 className="text-lg font-semibold text-pink-300 mb-3">
            User Input
          </h3>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            rows={5}
            placeholder="What is gradient descent?"
            className="w-full bg-[#020617] border border-white/10 rounded-lg p-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      <div className="text-center mb-16">
        <button
          onClick={runPromptTuning}
          disabled={loading}
          className="px-10 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 hover:opacity-90 transition font-semibold shadow-lg"
        >
          {loading ? "Generating..." : "Run Prompt Tuning"}
        </button>
      </div>

      {error && (
        <p className="text-center text-red-400 mb-6">
          {error}
        </p>
      )}

      {result && (
        <div className="grid lg:grid-cols-2 gap-10">

          <ResultBox title="Final Prompt" content={result.final_prompt} accent="sky" />
          <ResultBox title="Model Output" content={result.model_output} accent="emerald" />

        </div>
      )}

      {/* Footer Insight */}
      <div className="mt-24 text-center max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-pink-400 mb-4">
          The Core Insight
        </h3>
        <p className="text-slate-400">
          Most real-world LLM customization does not require training. Prompt tuning
          solves the majority of use cases. LoRA is for domain adaptation. Full
          fine-tuning is reserved for research and foundation model builders.
        </p>
      </div>
    </div>
  )
}

/* ---------------- Components ---------------- */

function StrategyCard({
  title,
  data,
  accent,
}: {
  title: string
  data: TuningMethod
  accent: "sky" | "pink" | "amber"
}) {
  const color =
    accent === "sky"
      ? "text-sky-400 border-sky-500/40"
      : accent === "pink"
      ? "text-pink-400 border-pink-500/40"
      : "text-amber-400 border-amber-500/40"

  return (
    <div className={`rounded-2xl p-6 bg-white/5 border ${color} backdrop-blur-xl`}>
      <h3 className={`text-xl font-bold mb-2 ${color}`}>{title}</h3>
      <p className="text-sm text-slate-400 mb-4">{data.description}</p>

      <Metric label="Cost" value={data.cost} />
      <Metric label="Speed" value={data.speed} />
      <Metric label="Risk" value={data.risk} />

      <div className="mt-4">
        <h4 className="font-semibold mb-1">Best For</h4>
        <ul className="list-disc list-inside text-sm text-slate-300">
          {data.best_for.map(i => <li key={i}>{i}</li>)}
        </ul>
      </div>

      <div className="mt-4">
        <h4 className="font-semibold mb-1 text-red-300">Avoid When</h4>
        <ul className="list-disc list-inside text-sm text-slate-400">
          {data.avoid_when.map(i => <li key={i}>{i}</li>)}
        </ul>
      </div>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm border-b border-white/10 py-1">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}

function ResultBox({
  title,
  content,
  accent,
}: {
  title: string
  content: string
  accent: "sky" | "emerald"
}) {
  const color =
    accent === "sky" ? "text-sky-400" : "text-emerald-400"

  return (
    <div className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl">
      <h3 className={`text-lg font-semibold mb-3 ${color}`}>{title}</h3>
      <pre className="text-sm text-slate-300 whitespace-pre-wrap">
        {content}
      </pre>
    </div>
  )
}
