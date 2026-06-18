import Navbar from "@/components/Navbar";
import { getMatch } from "@/lib/api";
import { countryCodes } from "@/lib/countries";
import Image from "next/image";
export const dynamic = "force-dynamic";

export default async function MatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await getMatch(id);
  const match = data.match || data;

  if (!match || !match.homeTeam) {
    return (
      <>
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-8 text-white">
          Match not found
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 p-10 mb-8">

          <h1 className="text-4xl font-bold text-white mb-8">
            Match Details
          </h1>

          <div className="flex items-center justify-between">

            {/* Home Team */}
            <div className="flex flex-col items-center w-1/3">

              {countryCodes[match.homeTeam.name] && (
                <Image
                  src={`https://flagcdn.com/96x72/${countryCodes[match.homeTeam.name]}.png`}
                  alt={match.homeTeam.name}
                  width={96}
                  height={72}
                />
              )}

              <h2 className="text-3xl font-bold text-white mt-4 text-center">
                {match.homeTeam.name}
              </h2>
            </div>

            {/* Score */}
            <div className="text-center">
              <div className="text-7xl font-black text-white">
                {match.score?.fullTime?.home ?? "-"}
                <span className="mx-4">:</span>
                {match.score?.fullTime?.away ?? "-"}
              </div>

              <div className="mt-4">
                <span className="bg-white/20 backdrop-blur px-4 py-2 rounded-full text-white">
                  {match.status}
                </span>
              </div>
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center w-1/3">

              {countryCodes[match.awayTeam.name] && (
                <Image
                  src={`https://flagcdn.com/96x72/${countryCodes[match.awayTeam.name]}.png`}
                  alt={match.awayTeam.name}
                  width={96}
                  height={72}
                />
              )}

              <h2 className="text-3xl font-bold text-white mt-4 text-center">
                {match.awayTeam.name}
              </h2>
            </div>

          </div>
        </div>

        {/* Match Info */}
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">
              Match Information
            </h3>

            <p className="text-slate-300">
              Date:
              {" "}
              {new Date(match.utcDate).toLocaleString()}
            </p>

            <p className="text-slate-300 mt-3">
              Competition:
              {" "}
              {match.competition?.name}
            </p>

            <p className="text-slate-300 mt-3">
              Status:
              {" "}
              {match.status}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">
              Score Summary
            </h3>

            <p className="text-slate-300">
              Home Goals:
              {" "}
              {match.score?.fullTime?.home ?? 0}
            </p>

            <p className="text-slate-300 mt-3">
              Away Goals:
              {" "}
              {match.score?.fullTime?.away ?? 0}
            </p>
          </div>

        </div>
      </main>
    </>
  );
  <pre className="text-xs text-white overflow-auto">
  {JSON.stringify(match, null, 2)}
</pre>
}

