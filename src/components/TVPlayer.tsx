"use client";

import ReactPlayer from "react-player";

export default function TVPlayer({
  url,
}: {
  url: string;
}) {
  return (
    <div className="w-full aspect-video max-h-[80vh] overflow-hidden">
      <ReactPlayer
        src={url}
        controls
        playing
        muted
        playsInline
        width="100%"
        height="100%"
      />
    </div>
  );
}