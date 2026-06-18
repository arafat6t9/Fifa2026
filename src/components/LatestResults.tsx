import Link from "next/link";
import { getWorldCupMatches } from "@/lib/api";

export default async function LatestResults() {
  const data = await getWorldCupMatches();

  const results = data.matches
    ?.filter((match: any) => match.status === "FINISHED")
    .sort(
      (a: any, b: any) =>
        new Date(b.utcDate).getTime() -
        new Date(a.utcDate).getTime()
    )
    .slice(0, 5);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-5">
        Latest Results
      </h2>

      <div className="space-y-4">
        {results?.map((match: any) => (
          <Link
            href={`/match/${match.id}`}
            key={match.id}
            className="block"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 hover:text-blue-400 transition">
              <span className="text-white">
                {match.homeTeam?.name}
              </span>

              <span className="font-bold text-white">
                {match.score?.fullTime?.home ?? 0}
                {" : "}
                {match.score?.fullTime?.away ?? 0}
              </span>

              <span className="text-white">
                {match.awayTeam?.name}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}