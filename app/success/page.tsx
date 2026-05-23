"use client";
import { useEffect } from "react";

export default function Success() {
  useEffect(() => {
    try {
      localStorage.setItem("jobfit_uses", "0");
      localStorage.setItem("jobfit_unlocked", "1");
    } catch {}
  }, []);
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-neutral-50">
      <div className="max-w-lg text-center bg-white rounded-2xl border border-black/5 shadow-sm p-10">
        <div className="text-5xl">🎉</div>
        <h1 className="mt-4 text-3xl font-bold">You&apos;re in.</h1>
        <p className="mt-3 text-neutral-600">
          Payment received. Unlimited tailored cover letters are unlocked on this device.
        </p>
        <a
          href="/"
          className="inline-block mt-6 bg-black text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90"
        >
          Back to the app
        </a>
        <p className="mt-6 text-xs text-neutral-500">
          Questions? Use the contact link in the footer.
        </p>
      </div>
    </main>
  );
}
