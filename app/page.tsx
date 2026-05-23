"use client";

import { useEffect, useState } from "react";

const FREE_USES = 1;
const STORAGE_KEY = "jobfit_uses";

export default function Home() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [tone, setTone] = useState("professional");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  const [uses, setUses] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const n = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    setUses(Number.isFinite(n) ? n : 0);
    setUnlocked(localStorage.getItem("jobfit_unlocked") === "1");
  }, []);

  const paywalled = !unlocked && uses >= FREE_USES;
  const checkoutUrl = process.env.NEXT_PUBLIC_STRIPE_CHECKOUT_URL || "#";

  async function generate() {
    setErr("");
    if (!resume.trim() || !job.trim()) {
      setErr("Paste both your resume and the job description.");
      return;
    }
    if (paywalled) {
      window.location.href = checkoutUrl;
      return;
    }
    setLoading(true);
    setOut("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, job, tone }),
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Generation failed");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setOut(acc);
      }
      const next = uses + 1;
      setUses(next);
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch (e: any) {
      setErr(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen">
      <nav className="border-b border-black/5 bg-white/70 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="font-bold text-lg">JobFit<span className="gradient-text">AI</span></div>
          <a
            href={checkoutUrl}
            className="text-sm font-medium bg-ink text-white px-4 py-2 rounded-lg hover:opacity-90"
          >
            Upgrade — $9
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-4xl px-6 pt-16 pb-10 text-center">
        <div className="inline-block text-xs font-medium bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full mb-5">
          ⚡ 15-second tailored cover letters
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
          Land interviews <span className="gradient-text">3× faster</span>
        </h1>
        <p className="mt-5 text-lg text-neutral-600 max-w-2xl mx-auto">
          Paste your resume and a job description. Get a recruiter-grade cover letter that beats the ATS — instantly.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-black/5 shadow-sm p-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Your resume</label>
            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste your resume text here…"
              className="mt-2 w-full h-56 p-3 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm"
            />
          </div>
          <div className="bg-white rounded-2xl border border-black/5 shadow-sm p-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Job description</label>
            <textarea
              value={job}
              onChange={(e) => setJob(e.target.value)}
              placeholder="Paste the job posting here…"
              className="mt-2 w-full h-56 p-3 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="bg-white border border-black/10 rounded-lg px-3 py-2 text-sm"
          >
            <option value="professional">Professional</option>
            <option value="enthusiastic">Enthusiastic</option>
            <option value="concise">Concise</option>
            <option value="story-driven">Story-driven</option>
          </select>
          <button
            onClick={generate}
            disabled={loading}
            className="bg-ink text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Generating…" : paywalled ? "Upgrade to continue — $9" : "Generate cover letter"}
          </button>
          <div className="text-xs text-neutral-500">
            {unlocked
              ? "✓ Unlimited unlocked"
              : paywalled
                ? "Free trial used"
                : `${FREE_USES - uses} free generation${FREE_USES - uses === 1 ? "" : "s"} left`}
          </div>
        </div>

        {err && <div className="mt-4 text-sm text-red-600">{err}</div>}

        {out && (
          <div className="mt-8 bg-white rounded-2xl border border-black/5 shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Your cover letter</div>
              <button
                onClick={() => navigator.clipboard.writeText(out)}
                className="text-xs font-medium bg-neutral-100 hover:bg-neutral-200 px-3 py-1.5 rounded-md"
              >
                Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{out}</pre>
          </div>
        )}

        <div className="mt-20 grid md:grid-cols-3 gap-6 text-center">
          {[
            ["⚡", "15 seconds", "Faster than writing a tweet."],
            ["🎯", "ATS-optimized", "Mirrors the keywords recruiters scan for."],
            ["🧠", "Recruiter-grade", "Trained on what hiring managers actually want."],
          ].map(([icon, title, body]) => (
            <div key={title} className="bg-white rounded-2xl border border-black/5 p-6">
              <div className="text-3xl">{icon}</div>
              <div className="mt-2 font-semibold">{title}</div>
              <div className="text-sm text-neutral-600 mt-1">{body}</div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-ink text-white rounded-3xl p-10 text-center">
          <div className="text-3xl font-bold">Unlimited cover letters — $9</div>
          <p className="mt-2 text-neutral-300">One-time payment. No subscription. Keep your job hunt moving.</p>
          <a
            href={checkoutUrl}
            className="inline-block mt-6 bg-emerald-500 hover:bg-emerald-400 text-ink font-bold px-8 py-3 rounded-lg"
          >
            Get unlimited access
          </a>
        </div>

        <footer className="mt-16 text-center text-xs text-neutral-500 space-x-4">
          <span>© {new Date().getFullYear()} JobFit AI</span>
          <a href="/terms" className="hover:underline">Terms</a>
          <a href="/privacy" className="hover:underline">Privacy</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </footer>
      </section>
    </main>
  );
}
