import Navbar from "@/components/Navbar";
import { getWorldCupMatches } from "@/lib/api";
import { countryCodes } from "@/lib/countries";
import Image from "next/image";
import Link from "next/link";
export const dynamic = "force-dynamic";

export default async function ResultsPage() {
  const data = await getWorldCupMatches();

  const results = data.matches
    ?.filter((match: any) => match.status === "FINISHED")
    .sort(
      (a: any, b: any) =>
        new Date(b.utcDate).getTime() -
        new Date(a.utcDate).getTime()
    );

  return (
    <>
      <Navbar />

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">
          Match Results
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {results?.map((match: any) => (
            <Link
              href={`/match/${match.id}`}
              key={match.id}
              className="block"
            >
              <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-md hover:shadow-xl hover:border-green-500 transition-all duration-300 p-6 cursor-pointer">

                <div className="flex items-center justify-between">

                  {/* HOME TEAM */}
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
                    <div className="text-3xl font-bold text-white">
                      {match.score?.fullTime?.home ?? "-"}
                      <span className="mx-3">:</span>
                      {match.score?.fullTime?.away ?? "-"}
                    </div>

                    <div className="mt-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-green-600">
                        FINISHED
                      </span>
                    </div>
                  </div>

                  {/* AWAY TEAM */}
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
                  {new Date(match.utcDate).toLocaleString()}
                </div>

              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}