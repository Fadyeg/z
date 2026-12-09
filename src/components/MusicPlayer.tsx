"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Music, Pause, Play, Upload, Volume2 } from "lucide-react";

const YOUTUBE_VIDEO_ID = "IGLNZIUCMNE";
const DEFAULT_TRACK_TITLE = "أوقات أشوف ملامحك";

export interface MusicPlayerHandle {
  startPlayback: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
  getIframe?: () => HTMLIFrameElement;
}

const MusicPlayer = forwardRef<MusicPlayerHandle>(function MusicPlayer(_, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const ytContainerRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const pendingPlayRef = useRef(false);

  const [mode, setMode] = useState<"youtube" | "audio">("youtube");
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [trackName, setTrackName] = useState(DEFAULT_TRACK_TITLE);
  const [isPlaying, setIsPlaying] = useState(false);

  // Initialize YouTube IFrame Player for "أوقات أشوف ملامحك - فرقة المصريين"
  useEffect(() => {
    if (mode !== "youtube") return;

    const initPlayer = () => {
      if (!ytContainerRef.current || !window.YT?.Player || ytPlayerRef.current)
        return;

      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          origin: typeof window !== "undefined" ? window.location.origin : "",
        },
        events: {
          onReady: (event) => {
            const iframe = event.target.getIframe?.();
            if (iframe) {
              iframe.setAttribute(
                "referrerpolicy",
                "strict-origin-when-cross-origin"
              );
              iframe.setAttribute("allow", "autoplay; encrypted-media");
            }
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;
            if (event.data === playingState) {
              setIsPlaying(true);
            } else if (event.data === pausedState) {
              setIsPlaying(false);
            } else if (event.data === endedState) {
              ytPlayerRef.current?.playVideo();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
    }
  }, [mode]);

  const startPlayback = () => {
    if (mode === "audio" && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else if (ytPlayerRef.current) {
      ytPlayerRef.current.playVideo();
      setIsPlaying(true);
    } else {
      pendingPlayRef.current = true;
    }
  };

  useImperativeHandle(ref, () => ({
    startPlayback,
  }));

  const togglePlay = () => {
    if (mode === "audio" && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      return;
    }

    if (isPlaying) {
      ytPlayerRef.current?.pauseVideo();
      setIsPlaying(false);
    } else {
      startPlayback();
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    ytPlayerRef.current?.pauseVideo();
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, "");
    setAudioSrc(url);
    setTrackName(cleanName || DEFAULT_TRACK_TITLE);
    setMode("audio");

    window.setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.load();
        if (isPlaying) {
          audioRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        }
      }
    }, 50);
  };

  return (
    <>
      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          loop
          className="hidden"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      {/* Hidden off-screen YouTube embed (not display:none so audio plays cleanly) */}
      {mode === "youtube" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -bottom-32 -left-32 h-16 w-16 overflow-hidden opacity-0"
        >
          <div ref={ytContainerRef} />
        </div>
      )}

      <div className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5">
        <div className="glass flex items-center gap-2.5 rounded-full px-3.5 py-2 shadow-lg">
          <label
            aria-label="رفع أغنية"
            title="رفع أغنية من جهازك"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-blush transition hover:bg-primary/30 hover:text-white"
          >
            <Upload className="h-3.5 w-3.5" />
            <input
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={handleUpload}
            />
          </label>

          <span className="max-w-[155px] truncate text-xs font-semibold text-foreground/95 sm:max-w-[200px]">
            {trackName}
          </span>

          {isPlaying ? (
            <Volume2 className="h-4 w-4 animate-pulse text-gold" />
          ) : (
            <Music className="h-4 w-4 text-gold" />
          )}
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
          className="glow-rose flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-white" />
          ) : (
            <Play className="h-5 w-5 fill-white -mr-0.5" />
          )}
        </button>
      </div>
    </>
  );
});

export default MusicPlayer;
