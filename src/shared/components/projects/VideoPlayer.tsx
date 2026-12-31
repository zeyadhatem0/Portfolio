"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaCompress,
  FaExpand,
  FaPause,
  FaPlay,
  FaVolumeHigh,
  FaVolumeXmark,
} from "react-icons/fa6";

interface Props {
  src: string;
  title: string;
  poster: string;
}

const speeds = [0.5, 1, 1.25, 1.5, 2];

const controlButton =
  "flex h-8 min-w-8 items-center justify-center rounded-lg px-1.5 transition hover:bg-white/20 active:scale-90 focus-visible:outline-2 focus-visible:outline-white";

// يحول الثواني لشكل 1:05 أو 1:02:09
function formatTime(seconds: number) {
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

export default function VideoPlayer({ src, title, poster }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [ratio, setRatio] = useState(16 / 9);

  const updateMetadata = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.videoWidth && video.videoHeight) {
      setRatio(video.videoWidth / video.videoHeight);
    }
    if (Number.isFinite(video.duration)) {
      setDuration(video.duration);
    }
  };

  useEffect(() => {
    // لو بيانات الفيديو اتحملت قبل ما React يشتغل
    updateMetadata();

    const onFullscreenChange = () =>
      setIsFullscreen(document.fullscreenElement === containerRef.current);

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  const seek = (time: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = time;
    setCurrentTime(time);
  };

  const changeSpeed = () => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) video.muted = !video.muted;
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (container?.requestFullscreen) {
      container.requestFullscreen();
    } else {
      video?.webkitEnterFullscreen?.();
    }
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="group relative max-h-[70vh] w-full overflow-hidden rounded-xl bg-black shadow-lg ring-1 ring-current/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-indigo-500/20"
      style={{ aspectRatio: ratio }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        aria-label={title}
        onClick={togglePlay}
        onLoadedMetadata={updateMetadata}
        onDurationChange={updateMetadata}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onRateChange={(e) => setSpeed(e.currentTarget.playbackRate)}
        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 h-full w-full cursor-pointer object-contain"
      />

      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play video"
          className="absolute left-[calc(50%-2rem)] top-[calc(50%-2rem)] flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600/90 text-white shadow-lg shadow-indigo-500/40 transition hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
        >
          <FaPlay aria-hidden="true" className="ml-1 text-xl" />
        </button>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-2 pt-8 text-white transition-opacity duration-300 ${
          isPlaying
            ? "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100"
            : ""
        }`}
      >
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Seek"
          aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
          className="block h-1.5 w-full cursor-pointer accent-indigo-500"
        />

        <div className="mt-1 flex items-center gap-1 text-xs sm:text-sm">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className={controlButton}
          >
            {isPlaying ? (
              <FaPause aria-hidden="true" />
            ) : (
              <FaPlay aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className={controlButton}
          >
            {isMuted ? (
              <FaVolumeXmark aria-hidden="true" />
            ) : (
              <FaVolumeHigh aria-hidden="true" />
            )}
          </button>

          <span className="whitespace-nowrap tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={changeSpeed}
            aria-label={`Playback speed ${speed}x`}
            className={`${controlButton} ml-auto font-semibold`}
          >
            {speed}x
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className={controlButton}
          >
            {isFullscreen ? (
              <FaCompress aria-hidden="true" />
            ) : (
              <FaExpand aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
