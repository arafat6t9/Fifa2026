import Navbar from "@/components/Navbar";
import { getWorldCupMatches } from "@/lib/api";
import { countryCodes } from "@/lib/countries";
import Image from "next/image";
import Link from "next/link";
export const dynamic = "force-dynamic";

export const revalidate = 30;

export default async function LivePage() {
  const data = await getWorldCupMatches();

  const liveMatches = data.matches.filter(
    (match: any) =>
      match.status === "IN_PLAY" ||
      match.status === "LIVE" ||
      match.status === "PAUSED"
  );

  return (
    <>
      <Navbar />

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white">
            Live Scores
          </h1>

          <span className="text-slate-400 text-sm">
            Auto refresh every 30 seconds
          </span>
        </div>

        {liveMatches.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center">
            <div className="text-6xl mb-4">⚽</div>

            <h2 className="text-2xl font-bold text-white">
              No Live Matches
            </h2>

            <p className="text-slate-400 mt-2">
              Check back when a World Cup match is in progress.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {liveMatches.map((match: any) => (
              <Link
                href={`/match/${match.id}`}
                key={match.id}
                className="block"
              >
                <div className="bg-slate-900 border border-red-700 rounded-xl shadow-md hover:shadow-xl hover:border-red-500 transition-all duration-300 p-6 cursor-pointer">

                  <div className="flex justify-center mb-4">
                    <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                      🔴 LIVE
                    </span>
                  </div>

                  <div className="flex items-center justify-between">

                    {/* HOME */}
                    <div className="w-1/3 overflow-hidden">
                      <div className="flex items-center gap-2">
                        {countryCodes[match.homeTeam?.name] && (
                          <Image
                            src={`https://flagcdn.com/24x18/${countryCodes[match.homeTeam?.name]}.png`}
                            alt={match.homeTeam?.name}
                            width={24}
                            height={18}
                          />
                        )}

                        <p className="text-white font-semibold truncate">
                          {match.homeTeam?.name}
                        </p>
                      </div>
                    </div>

                    {/* SCORE */}
                    <div className="text-center">
                      <div className="text-4xl font-black text-white">
                        {match.score?.fullTime?.home ?? 0}
                        <span className="mx-3">:</span>
                        {match.score?.fullTime?.away ?? 0}
                      </div>
                    </div>

                    {/* AWAY */}
                    <div className="w-1/3 overflow-hidden">
                      <div className="flex items-center justify-end gap-2">
                        <p className="text-white font-semibold truncate">
                          {match.awayTeam?.name}
                        </p>

                        {countryCodes[match.awayTeam?.name] && (
                          <Image
                            src={`https://flagcdn.com/24x18/${countryCodes[match.awayTeam?.name]}.png`}
                            alt={match.awayTeam?.name}
                            width={24}
                            height={18}
                          />
                        )}
                      </div>
                    </div>

                  </div>

                  <div className="mt-4 border-t border-slate-700 pt-3 text-sm text-slate-400">
                    Last Updated: {new Date().toLocaleString()}
                  </div>

                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}