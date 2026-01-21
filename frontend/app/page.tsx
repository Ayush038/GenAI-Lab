"use client"

import Link from "next/link"

const modules = [
  { id: 1, title: "LLM Architectures", desc: "GPT, Claude, Gemini, LLaMA explained", path: "/module1" },
  { id: 2, title: "Decoder vs Encoder", desc: "How generation really works", path: "/module2" },
  { id: 3, title: "Context Window", desc: "Token limits & truncation", path: "/module3" },
  { id: 4, title: "Sampling Lab", desc: "Temperature, Top-K, Top-P", path: "/module4" },
  { id: 5, title: "RLHF Simulation", desc: "Human feedback loop", path: "/module5" },
  { id: 6, title: "Evaluation Metrics", desc: "BLEU, ROUGE, embeddings", path: "/module6" },
  { id: 7, title: "Open vs Closed", desc: "System tradeoffs", path: "/module7" },
  { id: 8, title: "Model Tuning", desc: "Prompt vs LoRA vs FT", path: "/module8" },
]

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Ambient gradient orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-sky-500/25 rounded-full blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-pink-500/25 rounded-full blur-[140px]" />
      <div className="absolute top-40 right-1/3 w-[400px] h-[400px] bg-emerald-500/20 rounded-full blur-[140px]" />

      <div className="relative z-10 flex flex-col items-center px-10 py-20 max-w-7xl mx-auto">

        {/* Hero */}
        <div className="text-center mb-24">
          <h1 className="text-6xl md:text-7xl font-bold gradient-text mb-6 drop-shadow-[0_0_60px_rgba(56,189,248,0.6)]">
            LLM Research Lab
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            A full-stack GenAI engineering platform to understand how large language
            models actually work — from architecture and inference to evaluation,
            feedback, system tradeoffs, and customization strategies.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 w-full">
          {modules.map(m => (
            <Link key={m.id} href={m.path} className="relative group">

              {/* Soft glow (does NOT capture mouse) */}
              <div className="pointer-events-none absolute -inset-[2px] rounded-2xl 
                bg-gradient-to-br from-sky-500/20 via-pink-500/20 to-emerald-500/20 
                blur-md" />

              {/* Neon border on hover */}
              <div className="pointer-events-none absolute -inset-[2px] rounded-2xl 
                bg-gradient-to-br from-sky-500 via-pink-500 to-emerald-500 
                opacity-0 blur-sm group-hover:opacity-100 transition" />

              {/* Actual clickable card */}
              <div className="
                relative z-10
                border border-white/20 rounded-2xl
                p-6 h-full
                transition-all duration-300
                group-hover:scale-[1.07]
                group-hover:shadow-[0_0_60px_rgba(56,189,248,0.35)]
              ">

                {/* Inner glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl 
                  shadow-[inset_0_0_40px_rgba(255,255,255,0.05)]" />

                {/* Light sweep */}
                <div className="
                  pointer-events-none absolute inset-0 rounded-2xl
                  bg-gradient-to-r from-transparent via-white/10 to-transparent
                  opacity-0 group-hover:opacity-100
                  translate-x-[-100%] group-hover:translate-x-[100%]
                  transition-all duration-700
                " />

                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sky-400 font-semibold">
                      Module {m.id}
                    </span>
                    <span className="text-slate-500 group-hover:text-white transition">
                      →
                    </span>
                  </div>

                  <h2 className="text-xl font-bold mb-2">
                    {m.title}
                  </h2>

                  <p className="text-sm text-slate-400">
                    {m.desc}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-24 text-center text-slate-400 text-sm max-w-3xl">
          Built as a professional-grade GenAI engineering lab using FastAPI,
          HuggingFace, and Next.js. Focused on real system design, not just API calls.
        </div>
      </div>
    </div>
  )
}