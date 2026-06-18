const fs = require("fs");

const content = fs.readFileSync("playlist.m3u", "utf8");

const lines = content.split("\n");

const channels = [];

for (let i = 0; i < lines.length; i++) {
  if (lines[i].startsWith("#EXTINF")) {
    const name = lines[i].split(",").pop().trim();
    const url = lines[i + 1]?.trim();

    if (url?.startsWith("http")) {
      channels.push({
        id: name
          .toLowerCase()
          .replace(/[^\w]+/g, "-"),
        name,
        url,
      });
    }
  }
}

fs.writeFileSync(
  "public/channels.json",
  JSON.stringify(channels, null, 2)
);

console.log(`${channels.length} channels exported`);