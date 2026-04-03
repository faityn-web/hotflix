"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Play, Pause, Lock, Crown, Volume2, Maximize2 } from "lucide-react";
import Hls from "hls.js";

interface VideoPlayerProps {
  videoUrl: string;
  bunnyVideoId: string | null;
  title: string;
}

export function VideoPlayer({
  videoUrl,
  bunnyVideoId,
  title,
}: VideoPlayerProps) {
  const { user, membership } = useAuth();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const canWatch = user && membership?.is_active;

  // ✅ FIXED: Bunny HLS URL
  const actualVideoUrl = bunnyVideoId
    ? `${process.env.NEXT_PUBLIC_BUNNY_CDN_URL}/${bunnyVideoId}/playlist.m3u8`
    : videoUrl;

  // 🎬 HLS Setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const isHls = actualVideoUrl.endsWith(".m3u8");

    let hls: Hls | null = null;

    if (isHls && Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(actualVideoUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoaded(true);
      });

      // ✅ duration fix
      hls.on(Hls.Events.LEVEL_LOADED, (_, data) => {
        if (data.details?.totalduration) {
          setDuration(data.details.totalduration);
        }
      });

      // ✅ error handling
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls?.recoverMediaError();
              break;
            default:
              hls?.destroy();
              break;
          }
        }
      });
    } else {
      // fallback (mp4)
      video.src = actualVideoUrl;

      const onLoaded = () => {
        setIsLoaded(true);
        setDuration(video.duration);
      };

      const onTime = () => {
        setCurrentTime(video.currentTime);
      };

      video.addEventListener("loadedmetadata", onLoaded);
      video.addEventListener("timeupdate", onTime);

      return () => {
        video.removeEventListener("loadedmetadata", onLoaded);
        video.removeEventListener("timeupdate", onTime);
      };
    }

    return () => {
      if (hls) hls.destroy();
    };
  }, [actualVideoUrl]);

  // 🔒 Not logged in
  if (!user) {
    return (
      <div className="aspect-video bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <Lock className="mx-auto mb-4 h-12 w-12 text-gray-400" />
          <p className="mb-3">Нэвтэрч орно уу</p>
          <Button asChild>
            <a href="/auth">Login</a>
          </Button>
        </div>
      </div>
    );
  }

  // 👑 Not subscribed
  if (!canWatch) {
    return (
      <div className="aspect-video bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <Crown className="mx-auto mb-4 h-12 w-12 text-yellow-400" />
          <p className="mb-3">VIP хэрэгтэй</p>
          <Button>Upgrade</Button>
        </div>
      </div>
    );
  }
  const libraryId = process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID;
  return (
    <div className="aspect-video bg-black relative">
      <iframe
        src={`https://iframe.mediadelivery.net/embed/${libraryId}/${bunnyVideoId}`}
        loading="lazy"
        className="w-full h-full border-0"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
