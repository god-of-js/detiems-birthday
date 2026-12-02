"use client";

import { useEffect, useRef, useState } from "react";
import { playlist } from "@/data/playlist";

const playableTracks = playlist.filter((track) => track.src);

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const current = playableTracks[index];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) {
      return;
    }

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        setNeedsGesture(false);
      } catch {
        setNeedsGesture(true);
        setIsPlaying(false);
      }
    };

    void tryPlay();

    const onInteract = () => {
      void tryPlay();
    };
    window.addEventListener("pointerdown", onInteract, { once: true });
    return () => window.removeEventListener("pointerdown", onInteract);
  }, [current]);

  if (!current) {
    return (
      <div className="fixed top-4 right-4 z-40 rounded-full border border-envelope/20 bg-letter/90 px-3 py-2 text-xs text-foreground/60 shadow-sm backdrop-blur-sm">
        Music will play here
      </div>
    );
  }

  async function startPlayback() {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    try {
      await audio.play();
      setIsPlaying(true);
      setNeedsGesture(false);
    } catch {
      setNeedsGesture(true);
    }
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  }

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2 rounded-full border border-envelope/15 bg-letter/92 px-3 py-2 text-foreground shadow-[0_6px_18px_rgba(37,74,53,0.12)] backdrop-blur-sm">
      <audio
        ref={audioRef}
        src={current.src}
        muted={muted}
        onEnded={() => {
          setIndex((currentIndex) => {
            if (currentIndex + 1 < playableTracks.length) {
              return currentIndex + 1;
            }
            setIsPlaying(false);
            return currentIndex;
          });
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {needsGesture && !isPlaying ? (
        <button
          type="button"
          onClick={() => void startPlayback()}
          className="text-xs tracking-wide text-envelope uppercase"
        >
          Play music
        </button>
      ) : (
        <p className="max-w-[9rem] truncate text-xs text-foreground/70">
          {current.title}
          {current.artist ? ` · ${current.artist}` : ""}
        </p>
      )}

      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={muted}
        aria-label={muted ? "Unmute music" : "Mute music"}
        className="flex h-8 w-8 items-center justify-center rounded-full text-envelope hover:bg-envelope/8"
      >
        {muted ? <MutedIcon /> : <SoundIcon />}
      </button>
    </div>
  );
}

function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 10v4h3l4 3V7L7 10H4zm11.5 2a3.5 3.5 0 0 0-1.8-3.1v6.2A3.5 3.5 0 0 0 15.5 12z"
      />
    </svg>
  );
}

function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 10v4h3l4 3V7L7 10H4zm12.7-1.3 1.4 1.4-2.1 2.1 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1-2.1-2.1 1.4-1.4 2.1 2.1 2.1-2.1z"
      />
    </svg>
  );
}
