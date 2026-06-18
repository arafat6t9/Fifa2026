import Navbar from "@/components/Navbar";
import { getWorldCupMatches } from "@/lib/api";
import { countryCodes } from "@/lib/countries";
import Image from "next/image";
import Link from "next/link";
export const dynamic = "force-dynamic";

export default async function FixturesPage() {
  const data = await getWorldCupMatches();

  const fixtures = data.matches
    ?.filter(
      (match: any) =>
        match.status === "TIMED" ||
        match.status === "SCHEDULED" ||
        match.status === "IN_PLAY"
    )
    .sort(
      (a: any, b: any) =>
        new Date(a.utcDate).getTime() -
        new Date(b.utcDate).getTime()
    )
    .slice(0, 20);

  return (
    <>
      <Navbar />

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">
          World Cup 2026 Fixtures
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {fixtures?.map((match: any) => (
            <Link
              href={`/match/${match.id}`}
              key={match.id}
              className="block"
            >
              <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-md hover:shadow-xl hover:border-blue-500 transition-all duration-300 p-6 cursor-pointer">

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
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                          match.status === "FINISHED"
                            ? "bg-green-600"
                            : match.status === "IN_PLAY"
                            ? "bg-red-600"
                            : "bg-blue-600"
                        }`}
                      >
                        {match.status}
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