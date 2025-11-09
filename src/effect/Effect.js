import { useEffect, useState, useRef } from "react";

function VideoPlayer({ src, isPlaying }) {
  const ref = useRef(null);
  useEffect(() => {
    if (isPlaying) {
      ref.current.play(); // Calling these while rendering isn't allowed.
    } else {
      ref.current.pause(); // Also, this crashes.
    }
  }, [isPlaying]);

  return <video ref={ref} src={src} loop playsInline />;
}

export default function Effect() {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "500px",
        gap: "30px",
      }}
    >
      <VideoPlayer
        isPlaying={isPlaying}
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
      />
      <button onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
}
