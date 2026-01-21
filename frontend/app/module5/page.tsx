"use client";

import { useEffect, useState } from "react";

type Answers = {
  answer_1: string;
  answer_2: string;
  answer_3: string;
};

type Rewards = {
  answer_1: number;
  answer_2: number;
  answer_3: number;
};

type Toast = {
  message: string;
  icon: string;
};

export default function Module5Page() {
  const [prompt, setPrompt] = useState("");
  const [generationId, setGenerationId] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answers | null>(null);

  const [rankings, setRankings] = useState({
    answer_1: 1,
    answer_2: 2,
    answer_3: 3
  });

  const [rewards, setRewards] = useState<Rewards | null>(null);
  const [regenerated, setRegenerated] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ---------- Toast state (NEW) ---------- */
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  /* -------------------- Helpers -------------------- */

  const getBestAnswer = () => {
    if (!answers) return null;
    const entry = Object.entries(rankings).find(([, r]) => r === 1);
    return entry ? answers[entry[0] as keyof Answers] : null;
  };

  const clearAll = () => {
    setPrompt("");
    setGenerationId(null);
    setAnswers(null);
    setRewards(null);
    setRegenerated(null);
    setRankings({
      answer_1: 1,
      answer_2: 2,
      answer_3: 3
    });
    setError(null);
  };

  /* -------------------- API Calls -------------------- */

  const generateAnswers = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setAnswers(null);
    setRewards(null);
    setRegenerated(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rlhf/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();
      setGenerationId(data.generation_id);
      setAnswers(data.answers);
    } catch {
      setError("Failed to generate responses");
    } finally {
      setLoading(false);
    }
  };

  const submitFeedback = async () => {
    if (!generationId) return;

    setSubmitting(true);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rlhf/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        generation_id: generationId,
        rankings
      })
    });

    const data = await res.json();
    setRewards(data.rewards);
    setSubmitting(false);

    /* ---------- Toast trigger (NEW) ---------- */
    setToast({
      icon: "✅",
      message: "Rankings submitted successfully"
    });
  };

  const regenerateWithFeedback = async () => {
    const best = getBestAnswer();
    if (!best) return;

    setRegenerating(true);
    setRegenerated(null);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rlhf/regenerate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        preferred_answer: best
      })
    });

    const data = await res.json();
    setRegenerated(data.output);
    setRegenerating(false);

    /* ---------- Toast trigger (NEW) ---------- */
    setToast({
      icon: "✨",
      message: "Response regenerated using Rank-1 preference"
    });
  };

  /* -------------------- UI -------------------- */

  return (
    <div
      className="
        min-h-screen text-white p-10
        bg-gradient-to-br
        from-[#2e1065]
        via-[#581c87]
        to-[#7c2d12]
      "
    >
      {/* Header */}
      <h1 className="text-4xl font-bold text-center mb-2">
        RLHF Simulation Lab
      </h1>
      <p className="text-center text-xs text-fuchsia-300/80 tracking-wide uppercase mb-4">
        Human-in-the-loop learning
      </p>
      <p className="text-center text-slate-300 max-w-3xl mx-auto mb-12">
        Rank model outputs, convert human preference into rewards,
        and regenerate answers conditioned on feedback.
      </p>

      {/* Prompt */}
      <div className="max-w-4xl mx-auto mb-10">
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Ask a question for the model…"
          className="
            w-full h-[100px] p-4 rounded-2xl
            bg-white/5 backdrop-blur
            border border-white/10
            text-sm resize-none
            focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40
          "
        />

        <button
          onClick={generateAnswers}
          disabled={loading}
          className="
            mt-4 w-full h-[48px] rounded-xl
            bg-gradient-to-r from-violet-500 to-fuchsia-500
            text-sm font-medium
            shadow-lg shadow-fuchsia-500/30
            hover:scale-[1.02]
            transition disabled:opacity-50
          "
        >
          {loading ? "Generating…" : "Generate 3 Answers"}
        </button>
      </div>

      {error && (
        <div className="text-center text-red-400 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Answers */}
      {answers && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center text-fuchsia-300">
            Rank the Responses (1 = Best)
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {Object.entries(answers).map(([key, text]) => (
              <div
                key={key}
                className="
                  bg-white/5 backdrop-blur p-5 rounded-2xl
                  border border-white/10
                  transition flex flex-col
                "
              >
                <h3 className="text-sm font-semibold text-slate-300 mb-2">
                  {key.toUpperCase()}
                </h3>

                <pre className="
                  flex-1 text-sm text-slate-200 whitespace-pre-wrap
                  overflow-y-auto max-h-[220px] pr-1
                ">
                  {text}
                </pre>

                <select
                  value={(rankings as any)[key]}
                  onChange={e =>
                    setRankings({
                      ...rankings,
                      [key]: Number(e.target.value)
                    })
                  }
                  className="
                    mt-4 h-[40px] px-3 rounded-lg
                    bg-white/10 border border-white/20
                    text-sm focus:outline-none
                  "
                >
                  {[1, 2, 3].map(r => (
                    <option key={r} value={r} className="text-black">
                      Rank {r}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <button
            onClick={submitFeedback}
            disabled={submitting}
            className="
              w-full h-[48px] rounded-xl
              bg-gradient-to-r from-amber-400 to-orange-500
              text-sm font-medium
              shadow-lg shadow-orange-500/30
              hover:scale-[1.02]
              transition disabled:opacity-50
            "
          >
            {submitting ? "Submitting Feedback…" : "Submit Rankings"}
          </button>
        </div>
      )}

      {/* Rewards + Actions */}
      {rewards && (
        <div className="
          max-w-xl mx-auto mt-10
          bg-white/5 border border-white/10
          rounded-2xl p-6 text-center
        ">
          <h3 className="text-xl font-semibold text-amber-400 mb-4">
            Reward Scores
          </h3>

          <div className="space-y-2 text-sm text-slate-300 mb-6">
            {Object.entries(rewards).map(([k, v]) => (
              <p key={k}>
                <span className="text-fuchsia-300">{k}</span>: {v}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={regenerateWithFeedback}
              disabled={regenerating}
              className="
                h-[44px] rounded-xl
                bg-gradient-to-r from-emerald-400 to-green-500
                text-sm font-medium
                shadow-lg shadow-green-500/30
                hover:scale-[1.02]
                transition disabled:opacity-50
              "
            >
              {regenerating
                ? "Regenerating with feedback…"
                : "Regenerate using Rank-1 style"}
            </button>

            <button
              onClick={clearAll}
              className="
                h-[40px] rounded-xl
                bg-white/10 border border-white/20
                text-xs text-slate-300
                hover:bg-white/20 transition
              "
            >
              Clear everything
            </button>
          </div>
        </div>
      )}

      {/* Regenerated Output */}
      {regenerated && (
        <div className="
          max-w-4xl mx-auto mt-10
          bg-white/5 border border-emerald-400/30
          rounded-2xl p-6 h-[320px] flex flex-col
        ">
          <h3 className="text-lg font-semibold text-emerald-400 mb-2">
            Regenerated Output (Feedback-Conditioned)
          </h3>

          <pre className="
            flex-1 text-sm text-slate-200
            whitespace-pre-wrap overflow-y-auto pr-2
          ">
            {regenerated}
          </pre>

          <p className="mt-3 text-xs text-slate-400">
            This response is generated by conditioning the model on your
            preferred answer — simulating RLHF without retraining.
          </p>
        </div>
      )}

      {/* ---------- Toast UI (NEW) ---------- */}
      {toast && (
        <div
          className="
            fixed bottom-6 right-6
            flex items-center gap-2
            px-4 py-3 rounded-xl
            bg-black/70 backdrop-blur
            border border-white/20
            shadow-2xl
            transition-all
          "
        >
          <span>{toast.icon}</span>
          <span className="text-sm">{toast.message}</span>
        </div>
      )}
    </div>
  );
}