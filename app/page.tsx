import { getRankings } from "@/lib/api";
import RankingTable from "@/components/RankingTable";
import type { RankingEntry } from "@/lib/api";

export const revalidate = 30; // ISR: revalidate every 30 seconds

export default async function HomePage() {
  let rankings: RankingEntry[] = [];
  let cached = false;
  let error: string | null = null;

  try {
    const data = await getRankings();
    rankings = data.rankings ?? [];
    cached = data.cached ?? false;
  } catch (e: unknown) {
    const err = e as { message?: string };
    error =
      err?.message ||
      "Failed to load rankings. The API server may be unreachable.";
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Leaderboard
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Top players ranked by score. Submit your score after logging in.
        </p>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-800 bg-red-950 px-5 py-4 text-sm text-red-300">
          {error}
        </div>
      ) : (
        <RankingTable rankings={rankings} cached={cached} />
      )}
    </div>
  );
}
