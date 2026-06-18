import { getWorldCupMatches } from "@/lib/api";

export default async function NextMatch() {
  const data = await getWorldCupMatches();

  const nextMatch = data.matches.find(
    (match: any) =>
      match.status === "TIMED" ||
      match.status === "SCHEDULED"
  );

  if (!nextMatch) return null;

  const matchDate = new Date(nextMatch.utcDate);

  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-700 text-white rounded-2xl p-8 shadow-lg">
      <p className="uppercase text-sm tracking-wider opacity-80">
        Next Match
      </p>

      <h2 className="text-4xl font-bold mt-4">
        {nextMatch.homeTeam.name}
      </h2>

      <p className="text-xl my-3">vs</p>

      <h2 className="text-4xl font-bold">
        {nextMatch.awayTeam.name}
      </h2>

      <p className="mt-6 text-lg">
        {matchDate.toLocaleString()}
      </p>
    </div>
  );
}