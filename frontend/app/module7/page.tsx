"use client"

import { useEffect, useState } from "react"

type ModelCategory = {
  cost: string
  latency: string
  privacy: string
  customization: string
  deployment: string
  control: string
  vendor_lock_in: string
  best_for: string[]
}

type ComparisonResponse = {
  open_source: ModelCategory
  closed_source: ModelCategory
}

export default function Module7ComparisonPage() {
  const [data, setData] = useState<ComparisonResponse | null>(null)

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/model-comparison`)
      .then(res => res.json())
      .then(setData)
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        Loading decision matrix...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#020617] to-[#0f172a] text-white p-12">
      
      {/* Header */}
      <h1 className="text-5xl font-bold text-center mb-6 tracking-wide">
        Open vs Closed LLMs
      </h1>

      <p className="text-center text-slate-400 max-w-4xl mx-auto mb-20">
        This dashboard compares strategic tradeoffs between self-hosted open-source
        models and managed closed-source APIs. The goal is not performance — it is
        long-term engineering and business viability.
      </p>

      {/* Comparison Grid */}
      <div className="grid lg:grid-cols-2 gap-12 mb-24">
        <GlassCard
          title="Open-Source Models"
          subtitle="Control-first architecture"
          data={data.open_source}
          accent="sky"
        />

        <GlassCard
          title="Closed-Source Models"
          subtitle="Convenience-first architecture"
          data={data.closed_source}
          accent="pink"
        />
      </div>

      {/* Decision Section */}
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-emerald-400 mb-6">
          The Real Industry Pattern
        </h2>

        <p className="text-slate-400 mb-6">
          Almost every serious AI product starts with closed-source APIs for speed,
          and eventually migrates to open-source for cost, control, and privacy.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <DecisionTile
            title="Startups"
            text="Closed-source first, open-source later."
          />
          <DecisionTile
            title="Enterprises"
            text="Open-source from day one."
          />
          <DecisionTile
            title="Research"
            text="Always open-source."
          />
        </div>
      </div>
    </div>
  )
}

/* ---------------- Components ---------------- */

function GlassCard({
  title,
  subtitle,
  data,
  accent,
}: {
  title: string
  subtitle: string
  data: ModelCategory
  accent: "sky" | "pink"
}) {
  const accentColor =
    accent === "sky"
      ? "text-sky-400 border-sky-500/40"
      : "text-pink-400 border-pink-500/40"

  return (
    <div className={`rounded-3xl p-8 bg-white/5 border ${accentColor} backdrop-blur-xl shadow-xl`}>
      <h2 className={`text-2xl font-bold mb-1 ${accentColor}`}>
        {title}
      </h2>
      <p className="text-slate-400 mb-6">{subtitle}</p>

      <div className="space-y-3">
        {Object.entries(data).map(([key, value]) =>
          key !== "best_for" ? (
            <MetricRow
              key={key}
              label={key.replace("_", " ")}
              value={value as string}
            />
          ) : null
        )}
      </div>

      <div className="mt-8">
        <h3 className="font-semibold mb-2">Best For</h3>
        <div className="flex flex-wrap gap-2">
          {data.best_for.map(item => (
            <span
              key={item}
              className="px-3 py-1 rounded-full bg-white/10 text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm border-b border-white/10 pb-2">
      <span className="capitalize text-slate-400">{label}</span>
      <span className="font-medium text-right max-w-xs">{value}</span>
    </div>
  )
}

function DecisionTile({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-[1.03] transition">
      <h3 className="text-lg font-semibold text-sky-300 mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-400">{text}</p>
    </div>
  )
}
