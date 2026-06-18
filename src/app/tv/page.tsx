import Link from "next/link";
import Navbar from "@/components/Navbar";
import fs from "fs";
import path from "path";

export default async function TVPage() {
const filePath = path.join(
process.cwd(),
"public",
"channels.json"
);

const fileContents = fs.readFileSync(
filePath,
"utf8"
);

const channels = JSON.parse(fileContents);

return (
  <main className="max-w-[1600px] mx-auto px-6 py-8">
    <h1 className="text-4xl font-bold text-white mb-8">
      Live TV Channels
    </h1>

    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
      {channels.map((channel: any, index: number) => (
        <Link
        key={`${channel.id}-${index}`}
        href={`/tv/${channel.id}`}
        >
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-blue-500 transition cursor-pointer h-full">
            <div className="flex items-center justify-center h-20">
              <span className="text-center text-white font-medium">
                {channel.name}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </main>
);
}
