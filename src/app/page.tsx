import Link from "next/link";
import Navbar from "@/components/Navbar";
import NextMatch from "@/components/NextMatch";
import LatestResults from "@/components/LatestResults";

export const dynamic = "force-dynamic";

export default async function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="max-w-[1600px] mx-auto px-6 py-8">
        <h1 className="text-5xl font-bold mb-2">
          FIFA World Cup 2026
        </h1>

        <p className="text-slate-400 mb-8">
          Fixtures, Results, Standings and Live Scores
        </p>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <NextMatch />
          </div>

          <LatestResults />
        </div>

        {/* Hero Buttons */}
        <div className="flex gap-4 mt-6 mb-10">
          <Link
            href="/fixtures"
            className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold transition"
          >
            View Fixtures
          </Link>

          <Link
            href="/standings"
            className="bg-slate-800 hover:bg-slate-700 px-5 py-3 rounded-lg font-semibold transition"
          >
            View Standings
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <Link
            href="/fixtures"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="font-bold text-xl">
              Fixtures
            </h3>

            <p className="text-slate-400 mt-2">
              Upcoming matches
            </p>
          </Link>

          <Link
            href="/live"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="font-bold text-xl">
              Live Scores
            </h3>

            <p className="text-slate-400 mt-2">
              Real-time match updates
            </p>
          </Link>

          <Link
            href="/results"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="font-bold text-xl">
              Results
            </h3>

            <p className="text-slate-400 mt-2">
              Completed matches
            </p>
          </Link>

          <Link
            href="/standings"
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="font-bold text-xl">
              Standings
            </h3>

            <p className="text-slate-400 mt-2">
              Group tables
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}