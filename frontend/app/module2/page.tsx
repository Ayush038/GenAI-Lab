"use client"

import { useState } from "react"

type Result = {
  decoder_only: string
  encoder_decoder: string
}

const tasks = [
  "summarize",
  "answer the question",
  "translate English to French"
]

export default function Module2Page() {
  const [prompt, setPrompt] = useState("")
  const [task, setTask] = useState(tasks[0])
  const [result, setResult] = useState<Result | null>(null)
  const [loading, setLoading] = useState(false)

  const [decoderText, setDecoderText] = useState("")
  const [encoderText, setEncoderText] = useState("")

  const typeWriter = (
    text: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (!text) return

    setter(text.charAt(0))
    let i = 0

    const interval = setInterval(() => {
      if (i >= text.length) {
        clearInterval(interval)
        return
      }
      setter(prev => prev + text.charAt(i))
      i++
    }, 15)
  }

  const runComparison = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setResult(null)
    setDecoderText("")
    setEncoderText("")

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/playground/compare`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, task })
    })

    const data: Result = await res.json()
    setResult(data)

    typeWriter(data.decoder_only, setDecoderText)
    typeWriter(data.encoder_decoder, setEncoderText)

    setLoading(false)
  }

  const clearAll = () => {
    setPrompt("")
    setResult(null)
    setDecoderText("")
    setEncoderText("")
    setTask(tasks[0])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] text-white p-10 flex flex-col">

      <h1 className="text-4xl font-bold text-center mb-10">
        Decoder vs Encoder–Decoder Playground
      </h1>

      <div className="flex justify-center gap-3 mb-12 items-center">
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Enter your prompt…"
          className="
            w-[420px] h-[48px] px-4 py-2
            rounded-xl bg-white/10 backdrop-blur
            border border-white/20 text-sm
            resize-none focus:outline-none
            focus:ring-2 focus:ring-sky-400/40
            transition
          "
        />

        <select
          value={task}
          onChange={e => setTask(e.target.value)}
          className="
            h-[48px] px-4 rounded-xl
            bg-white/10 backdrop-blur
            border border-white/20 text-sm
            focus:outline-none
            focus:ring-2 focus:ring-pink-400/40
            transition
          "
        >
          {tasks.map(t => (
            <option key={t} value={t} className="text-black">
              {t}
            </option>
          ))}
        </select>

        <button
          onClick={runComparison}
          disabled={loading}
          className="
            h-[48px] px-6 rounded-xl
            bg-gradient-to-r from-sky-500 to-cyan-400
            text-sm font-medium
            shadow-lg shadow-sky-500/20
            hover:scale-[1.03]
            active:scale-[0.97]
            transition
            disabled:opacity-50
          "
        >
          {loading ? "Running…" : "Compare"}
        </button>

        <button
          onClick={clearAll}
          className="
            h-[48px] px-5 rounded-xl
            bg-gradient-to-r from-slate-700 to-slate-600
            text-sm border border-white/10
            hover:scale-[1.03]
            transition
          "
        >
          Clear
        </button>
      </div>

      <div className="flex-grow flex items-center justify-center">

        {!loading && !result && (
          <div className="w-full max-w-xl rounded-2xl p-10 bg-white/5 backdrop-blur border border-white/10 shadow-xl text-center">
            <h2 className="text-2xl font-semibold text-sky-400 mb-3">
              Start the Comparison
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              Enter a prompt, choose a task, and compare how different LLM
              architectures generate responses.
            </p>

            <div className="grid grid-cols-3 gap-3 text-xs text-slate-300">
              <div className="bg-white/5 rounded-lg p-3">
                Summarize
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                Answer Question
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                Translate
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="w-full max-w-xl rounded-2xl p-8 bg-white/5 backdrop-blur border border-white/10 shadow-xl text-center animate-pulse">
            <h2 className="text-xl font-semibold text-sky-400 mb-2">
              Generating responses…
            </h2>
            <p className="text-sm text-slate-400">
              Comparing decoder-only and encoder–decoder models.
            </p>
          </div>
        )}

        {!loading && result && (
          <div className="w-full">

            <div className="grid md:grid-cols-2 gap-8">

              <div className="rounded-2xl p-6 bg-white/5 backdrop-blur border border-white/10 shadow-xl h-[380px] flex flex-col">
                <h2 className="text-xl font-semibold text-sky-400">
                  Decoder-Only (distilgpt2)
                </h2>
                <p className="text-sm text-slate-400 mb-3">
                  Autoregressive continuation
                </p>

                <pre className="
                  flex-1 overflow-y-auto
                  whitespace-pre-wrap text-sm text-slate-200
                  pr-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent
                ">
                  {decoderText}
                </pre>
              </div>

              <div className="rounded-2xl p-6 bg-white/5 backdrop-blur border border-white/10 shadow-xl h-[380px] flex flex-col">
                <h2 className="text-xl font-semibold text-pink-400">
                  Encoder–Decoder (FLAN-T5)
                </h2>
                <p className="text-sm text-slate-400 mb-3">
                  Task-aware generation
                </p>

                <pre className="
                  flex-1 overflow-y-auto
                  whitespace-pre-wrap text-sm text-slate-200
                  pr-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent
                ">
                  {encoderText}
                </pre>
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-6">
              <div className="text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="font-semibold text-sky-400 mb-1">
                  Why is this output long?
                </p>
                <p>
                  Decoder-only models generate text sequentially without
                  understanding the task intent, which often leads to verbose
                  and loosely structured responses.
                </p>
              </div>

              <div className="text-xs text-slate-400 bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="font-semibold text-pink-400 mb-1">
                  Why is this output concise?
                </p>
                <p>
                  Encoder–decoder models interpret the full input first, then
                  generate a response tailored specifically to the task.
                </p>
              </div>
            </div>

          </div>
        )}
      </div>

      <div className="mt-10 text-center text-xs text-slate-400 max-w-3xl mx-auto">
        <p>
          This comparison highlights architectural differences between language
          models. Output behavior varies by design and training objective.
        </p>
      </div>

    </div>
  )
}