"use client";

import { useState } from "react";

type OutputMetric = {
  length: number;
  lexical_diversity: number;
  repetition_score: number;
};

type AggregateMetrics = {
  avg_length: number;
  avg_lexical_diversity: number;
  avg_repetition_score: number;
  pairwise_similarity: number;
};

type ApiResponse = {
  outputs: string[];
  per_output_metrics: OutputMetric[];
  aggregate_metrics: AggregateMetrics;
};

export default function SamplingPage() {
  const [prompt, setPrompt] = useState("");
  const [temperature, setTemperature] = useState(1.0);
  const [topK, setTopK] = useState(50);
  const [topP, setTopP] = useState(0.9);
  const [numRuns, setNumRuns] = useState(5);

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ApiResponse | null>(null);

  const runSampling = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setData(null);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sampling/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        temperature,
        top_k: topK,
        top_p: topP,
        num_runs: numRuns,
      }),
    });

    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white
      bg-[radial-gradient(circle_at_20%_10%,_#1e293b_0%,_transparent_40%),radial-gradient(circle_at_80%_90%,_#312e81_0%,_transparent_45%),linear-gradient(180deg,_#020617,_#020617)]">

      <div className="pointer-events-none absolute top-[-20%] left-[-15%] h-[520px] w-[520px]
        rounded-full bg-cyan-400/5 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] h-[480px] w-[480px]
        rounded-full bg-violet-500/5 blur-[180px]" />

      <div className="relative z-10 px-12 py-10">

        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight">
            Sampling Analysis Dashboard
          </h1>
          <p className="mt-3 max-w-3xl text-slate-400">
            Analyze how stochastic decoding parameters affect diversity,
            repetition, and semantic similarity across multiple generations.
          </p>
        </header>

        <section className="mb-10">
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Enter a prompt to probe sampling behavior…"
            className="
              w-full h-[140px] p-5 rounded-xl
              bg-white/[0.035] backdrop-blur
              border border-white/10
              text-sm text-slate-200
              focus:outline-none focus:ring-2 focus:ring-cyan-400/40
              resize-none
            "
          />
        </section>


        <section className="grid grid-cols-12 gap-8 mb-12">

          <div className="col-span-12 lg:col-span-4 rounded-2xl
            bg-white/[0.035] backdrop-blur
            border border-white/10 p-6">
            <h2 className="text-lg font-semibold text-cyan-300 mb-4">
              Sampling Parameters
            </h2>

            <div className="space-y-4">
              {[
                ["Temperature", temperature, setTemperature, 0.1],
                ["Top-K", topK, setTopK, 1],
                ["Top-P", topP, setTopP, 0.05],
                ["Runs", numRuns, setNumRuns, 1],
              ].map(([label, value, setter, step]: any) => (
                <div key={label}>
                  <label className="text-xs text-slate-400">{label}</label>
                  <input
                    type="number"
                    step={step}
                    value={value}
                    onChange={e => setter(Number(e.target.value))}
                    className="
                      mt-1 w-full h-[44px] px-4 rounded-lg
                      bg-white/[0.03]
                      border border-white/10
                      text-sm
                      focus:outline-none focus:ring-2 focus:ring-cyan-400/40
                    "
                  />
                </div>
              ))}

              <button
                onClick={runSampling}
                disabled={loading}
                className="
                  w-full h-[46px] mt-4 rounded-lg
                  bg-gradient-to-r from-cyan-400 to-sky-300
                  text-sm font-medium text-[#020617]
                  shadow-lg shadow-cyan-500/15
                  hover:scale-[1.02]
                  active:scale-[0.98]
                  transition
                  disabled:opacity-50
                "
              >
                {loading ? "Running…" : "Run Sampling"}
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-6">
            {data &&
              [
                ["Avg Length", data.aggregate_metrics.avg_length.toFixed(1)],
                ["Lexical Diversity", data.aggregate_metrics.avg_lexical_diversity.toFixed(3)],
                ["Repetition Score", data.aggregate_metrics.avg_repetition_score.toFixed(3)],
                ["Semantic Similarity", data.aggregate_metrics.pairwise_similarity.toFixed(3)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="
                    h-[120px]
                    flex flex-col justify-center
                    rounded-2xl bg-white/[0.035] backdrop-blur
                    border border-white/10
                    text-center
                  "
                >
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-cyan-300">
                    {value}
                  </p>
                </div>
              ))}
          </div>
        </section>

        {data && (
          <section>
            <h2 className="text-xl font-semibold mb-6 text-cyan-300">
              Generated Samples
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.outputs.map((text, i) => (
                <div
                  key={i}
                  className="
                    h-[340px] flex flex-col
                    rounded-2xl bg-white/[0.035] backdrop-blur
                    border border-white/10
                    p-5
                  "
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium text-slate-200">
                      Run {i + 1}
                    </span>
                    <span className="text-xs text-slate-400">
                      len {data.per_output_metrics[i].length}
                    </span>
                  </div>

                  <pre className="
                    flex-1 overflow-y-auto
                    whitespace-pre-wrap text-sm text-slate-300
                    pr-2
                  ">
                    {text}
                  </pre>

                  <div className="mt-3 pt-3 border-t border-white/10 text-xs text-slate-400">
                    Lexical: {data.per_output_metrics[i].lexical_diversity.toFixed(3)} ·
                    Repetition: {data.per_output_metrics[i].repetition_score.toFixed(3)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}