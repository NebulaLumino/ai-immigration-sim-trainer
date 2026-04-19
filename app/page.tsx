"use client";
import { useState } from "react";

const INTERVIEWS = ["Tourist Visa (B1/B2)", "Student Visa (F1)", "Work Visa (H1B/L1)", "Permanent Residency Interview", "Customs Declaration", "Returning Resident"];

export default function Home() {
  const [country, setCountry] = useState("");
  const [interviewContext, setInterviewContext] = useState(INTERVIEWS[0]);
  const [documents, setDocuments] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!country.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country, interviewContext, documents }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");
      setResult(data.result || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 text-indigo-400">🎯 Immigration Sim Trainer</h1>
          <p className="text-gray-400 text-lg">Practice visa & customs interviews with confidence</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Destination Country</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. USA, Canada, UK, Australia"
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Interview Context</label>
            <select
              value={interviewContext}
              onChange={(e) => setInterviewContext(e.target.value)}
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition appearance-none"
            >
              {INTERVIEWS.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Supporting Documents Available</label>
            <input
              type="text"
              value={documents}
              onChange={(e) => setDocuments(e.target.value)}
              placeholder="e.g. Invitation letter, bank statements, itinerary, employment letter"
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⚙️</span>
                Preparing simulation...
              </>
            ) : (
              "🎯 Start Practice Interview"
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
            <h2 className="text-xl font-semibold text-indigo-400 mb-4">Interview Simulation</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
