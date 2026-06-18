import Navbar from "@/components/Navbar";
import TVPlayer from "@/components/TVPlayer";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";

export default async function ChannelPage({
params,
}: {
params: Promise<{ id: string }>;
}) {
const { id } = await params;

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

const channel = channels.find(
(c: any) => c.id === id
);

if (!channel) {
notFound();
}

return (
  <main className="max-w-[1800px] mx-auto px-4 pt-4 pb-0">
    <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-white">
            {channel.name}
        </h1>

    <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full">
        LIVE
    </span>
    </div>

    <div className="overflow-hidden rounded-xl border border-slate-800">
        <TVPlayer url={channel.url} />
    </div>
  </main>
);
}
