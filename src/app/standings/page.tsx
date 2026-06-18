import Navbar from "@/components/Navbar";
import { getStandings } from "@/lib/standings";

export const dynamic = "force-dynamic";

export default async function StandingsPage() {
  const data = await getStandings();

  return (
    <>
      <Navbar />

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">
          Group Standings
        </h1>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {data.standings?.map((group: any) => (
            <div
              key={group.group}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
            >
              <div className="bg-slate-800 px-6 py-4">
                <h2 className="text-xl font-bold text-white">
                  {group.group}
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-white table-auto">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="p-3 text-left">Team</th>
                      <th className="px-2">P</th>
                      <th className="px-2">W</th>
                      <th className="px-2">D</th>
                      <th className="px-2">L</th>
                      <th className="px-2">GF</th>
                      <th className="px-2">GA</th>
                      <th className="px-2">GD</th>
                      <th className="px-2">Pts</th>
                    </tr>
                  </thead>

                  <tbody>
                    {group.table.map((team: any) => (
                      <tr
                        key={team.team.id}
                        className="border-b border-slate-800 hover:bg-slate-800"
                      >
                        <td className="p-3 font-medium">
                          {team.team.name}
                        </td>

                        <td className="px-2 text-center">
                          {team.playedGames}
                        </td>
                        <td>{team.won}</td>
                        <td>{team.draw}</td>
                        <td>{team.lost}</td>

                        <td>{team.goalsFor}</td>

                        <td>{team.goalsAgainst}</td>

                        <td
                          className={
                            team.goalDifference > 0
                              ? "text-green-400"
                              : team.goalDifference < 0
                              ? "text-red-400"
                              : ""
                          }
                        >
                          {team.goalDifference > 0 ? "+" : ""}
                          {team.goalDifference}
                        </td>

                        <td className="font-bold text-yellow-400">
                          {team.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}