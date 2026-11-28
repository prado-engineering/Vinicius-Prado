"use client";

import { useEffect, useRef, useState } from "react";

export default function LighthouseMedia({ playLabel, pauseLabel }: {
  playLabel: string;
  pauseLabel: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const basePath = process.env.NEXT_PUBLIC_REPO_NAME
    ? `/${process.env.NEXT_PUBLIC_REPO_NAME.replace(/^\//, "")}`
    : "";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!preference.matches) void video.play().catch(() => {});
    const pauseOnPreference = (event: MediaQueryListEvent) => {
      if (event.matches) video.pause();
    };
    preference.addEventListener("change", pauseOnPreference);
    return () => preference.removeEventListener("change", pauseOnPreference);
  }, []);

  function toggleVideo() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <>
      <div className="fixed inset-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 w-full h-full object-cover opacity-75 mix-blend-luminosity bg-navy-950"
          aria-hidden="true"
        >
          <source src={`${basePath}/videos/lighthouse-storm.mp4`} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-navy-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-transparent to-transparent" />
      </div>
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={playing ? pauseLabel : playLabel}
        className="fixed z-[60] bottom-4 right-4 w-11 h-11 grid place-items-center rounded-full bg-navy-950/85 border border-navy-500 text-navy-100 backdrop-blur-md"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </>
  );
}
