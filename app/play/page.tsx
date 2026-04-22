"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { postScore, getToken } from "@/lib/api";

export default function PlayPage() {
  const router = useRouter();
  const [score, setScore] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Redirect to login if no token
    const token = getToken();
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }

    const numScore = parseInt(score, 10);
    if (isNaN(numScore) || numScore < 0) {
      setError("Please enter a valid score (0 or above).");
      return;
    }

    setLoading(true);

    try {
      await postScore(numScore, token);
      setSuccess(true);
      // Redirect to ranking after 1.5 seconds
      setTimeout(() => router.push("/"), 1500);
    } catch (e: unknown) {
      const err = e as { message?: string };
      setError(err?.message || "Failed to submit score. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-2 text-2xl font-bold text-white">Submit Score</h1>
      <p className="mb-6 text-sm text-gray-400">
        Enter your score to appear on the leaderboard.
      </p>

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-gray-700 bg-gray-800 p-6 space-y-5"
      >
        {error && (
          <div className="rounded bg-red-950 border border-red-800 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded bg-green-950 border border-green-700 px-4 py-3 text-sm text-green-300">
            Score submitted. Redirecting to leaderboard...
          </div>
        )}

        <div>
          <label
            htmlFor="score"
            className="block mb-1 text-sm font-medium text-gray-300"
          >
            Your Score
          </label>
          <input
            id="score"
            type="number"
            min={0}
            required
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="w-full rounded border border-gray-600 bg-gray-900 px-3 py-3 text-center text-2xl font-mono font-bold text-white placeholder-gray-600 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500"
            placeholder="0"
          />
        </div>

        <button
          type="submit"
          disabled={loading || success}
          className="w-full rounded bg-yellow-500 py-2.5 font-semibold text-gray-900 hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Submitting..." : "Submit Score"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-500">
        Scores are saved with your account and shown on the leaderboard.
      </p>
    </div>
  );
}
