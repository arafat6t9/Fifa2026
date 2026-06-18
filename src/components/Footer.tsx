export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-black py-6">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-slate-400 text-sm">
          FIFA World Cup 2026 Portal © {new Date().getFullYear()}
        </p>

        <p className="text-slate-500 text-xs mt-2">
          Designed & Developed by{" "}
          <a
            href="https://arafatchy.iam.bd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300"
          >
            Arafat Chowdhury
          </a>
        </p>
      </div>
    </footer>
  );
}