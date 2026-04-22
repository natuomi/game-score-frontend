import type { RankingEntry } from "@/lib/api";

interface Props {
  rankings: RankingEntry[];
  cached: boolean;
}

function rankColor(rank: number): string {
  if (rank === 1) return "text-yellow-400 font-bold";
  if (rank === 2) return "text-gray-300 font-bold";
  if (rank === 3) return "text-amber-600 font-bold";
  return "text-gray-400";
}

function rankBadge(rank: number): string {
  if (rank === 1) return "bg-yellow-500 text-gray-900";
  if (rank === 2) return "bg-gray-400 text-gray-900";
  if (rank === 3) return "bg-amber-700 text-white";
  return "bg-gray-700 text-gray-300";
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function RankingTable({ rankings, cached }: Props) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Ranking</h2>
        <span
          className={`rounded px-2 py-0.5 text-xs font-mono ${
            cached
              ? "bg-green-900 text-green-300"
              : "bg-gray-700 text-gray-400"
          }`}
        >
          {cached ? "cached: true" : "cached: false"}
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700 bg-gray-800 text-left text-xs uppercase tracking-wider text-gray-400">
              <th className="px-4 py-3 w-16">Rank</th>
              <th className="px-4 py-3">Player</th>
              <th className="px-4 py-3 text-right">Score</th>
              <th className="px-4 py-3 text-right hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {rankings.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  No scores yet. Be the first to play.
                </td>
              </tr>
            ) : (
              rankings.map((entry) => (
                <tr
                  key={`${entry.rank}-${entry.player_name}`}
                  className="border-b border-gray-800 bg-gray-900 hover:bg-gray-800 transition-colors"
                >
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${rankBadge(entry.rank)}`}
                    >
                      {entry.rank}
                    </span>
                  </td>
                  <td className={`px-4 py-3 ${rankColor(entry.rank)}`}>
                    {entry.player_name}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono text-base ${rankColor(entry.rank)}`}
                  >
                    {entry.score.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-500 hidden sm:table-cell">
                    {formatDate(entry.created_at)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
