"use client"

import { useEffect, useState } from "react"

type Model = {
  name: string
  architecture: string
  open_source: boolean
  context_window: number
  training_objective: string
  inference_strategy: string
  alignment_method: string
  strengths: string
  limitations: string
  best_use_cases: string
  memory_behavior: string
  latency_profile: string
}

export default function Module1Page() {
  const [models, setModels] = useState<Model[]>([])
  const [selected, setSelected] = useState<Model | null>(null)

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/architectures`)
      .then(res => res.json())
      .then(data => setModels(data))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#7c2d12] text-white p-10">

      <h1 className="text-4xl font-bold mb-12 text-center tracking-wide">
        LLM Architecture Explorer
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {models.map(model => (
          <div
            key={model.name}
            onClick={() => setSelected(model)}
            className="cursor-pointer rounded-2xl p-6 backdrop-blur-xl bg-white/5 border border-white/10 shadow-lg hover:shadow-sky-500/30 hover:scale-[1.03] transition duration-300"
          >
            <h2 className="text-2xl font-semibold mb-2">{model.name}</h2>

            <div className="text-sm text-slate-300 space-y-1">
              <p><span className="text-sky-400">Architecture:</span> {model.architecture}</p>
              <p><span className="text-sky-400">Open Source:</span> {model.open_source ? "Yes" : "No"}</p>
              <p><span className="text-sky-400">Context Window:</span> {model.context_window}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center backdrop-blur-sm">

          <div className="bg-[#020617] text-white p-8 rounded-2xl w-[700px] shadow-2xl border border-white/10 animate-fade-in">

            <h2 className="text-3xl font-bold mb-4 text-sky-400">{selected.name}</h2>

            <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">

              <p><b>Training:</b> {selected.training_objective}</p>
              <p><b>Inference:</b> {selected.inference_strategy}</p>
              <p><b>Alignment:</b> {selected.alignment_method}</p>
              <p><b>Latency:</b> {selected.latency_profile}</p>
              <p><b>Memory:</b> {selected.memory_behavior}</p>

              <div className="col-span-2">
                <p><b>Strengths:</b> {selected.strengths}</p>
                <p><b>Limitations:</b> {selected.limitations}</p>
                <p><b>Use Cases:</b> {selected.best_use_cases}</p>
              </div>

            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 px-5 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="mt-20">
        <h2 className="text-3xl font-bold mb-6 text-center text-sky-400">
          Architecture Comparison
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg">
          <table className="min-w-full text-sm text-slate-300">
            <thead className="bg-white/10 text-sky-300">
              <tr>
                <th className="px-6 py-3 text-left">Model</th>
                <th className="px-6 py-3 text-left">Architecture</th>
                <th className="px-6 py-3 text-left">Context Window</th>
                <th className="px-6 py-3 text-left">Alignment</th>
                <th className="px-6 py-3 text-left">Open Source</th>
              </tr>
            </thead>

            <tbody>
              {models.map(model => (
                <tr key={model.name} className="border-t border-white/10 hover:bg-white/10 transition">
                  <td className="px-6 py-3">{model.name}</td>
                  <td className="px-6 py-3">{model.architecture}</td>
                  <td className="px-6 py-3">{model.context_window}</td>
                  <td className="px-6 py-3">{model.alignment_method}</td>
                  <td className="px-6 py-3">{model.open_source ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-24">

    <h2 className="text-3xl font-bold text-center text-sky-400 mb-10">
        Understanding LLM Architectures
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-lg">
        <h3 className="text-xl font-semibold text-pink-300 mb-2">Decoder-Only</h3>
        <p className="text-sm text-slate-300">
            These models generate text one token at a time using previous tokens.
            They are excellent for chat, reasoning, and code generation.
            Examples: GPT, Claude, LLaMA.
        </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-lg">
        <h3 className="text-xl font-semibold text-pink-300 mb-2">Encoder-Decoder</h3>
        <p className="text-sm text-slate-300">
            These models first encode the entire input and then generate outputs.
            They are best for structured tasks like translation and summarization.
            Example: FLAN-T5.
        </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-lg">
        <h3 className="text-xl font-semibold text-pink-300 mb-2">Multimodal Hybrid</h3>
        <p className="text-sm text-slate-300">
            These models use multiple encoders (for images, audio, video) and a
            decoder-only transformer for text generation. This allows understanding
            across modalities. Example: Gemini.
        </p>
        </div>

    </div>

    <div className="mt-10 text-center text-sm text-slate-400">
        The architecture type decides how the model understands input, remembers context, and generates output.
    </div>

    </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  )
}