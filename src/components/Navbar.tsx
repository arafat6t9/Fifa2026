import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex gap-8">
        <Link href="/" className="text-white hover:text-cyan-400">
          Home
        </Link>

        <Link href="/fixtures" className="text-white hover:text-cyan-400">
          Fixtures
        </Link>

        <Link href="/live" className="text-white hover:text-cyan-400">
          Live
        </Link>

        <Link href="/results" className="text-white hover:text-cyan-400">
          Results
        </Link>

        <Link href="/standings" className="text-white hover:text-cyan-400">
          Standings
        </Link>

        <Link href="/tv" className="text-white hover:text-cyan-400">
          TV
        </Link>
      </div>
    </nav>
  );
}