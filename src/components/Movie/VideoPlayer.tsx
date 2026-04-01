"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Play, Lock, Crown, Volume2, Maximize2 } from "lucide-react";
import Hls from "hls.js";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
}

export function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [hlsInstance, setHlsInstance] = useState<Hls | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { user, membership } = useAuth();

  const canWatch = user && membership?.is_active;

  // HLS Streaming Setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Check if URL is HLS (.m3u8)
    const isHls = videoUrl.includes(".m3u8");

    let hls: Hls | null = null;

    if (isHls && Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 90,
      });

      hls.loadSource(videoUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log("HLS manifest parsed, ready to play");
        setIsLoaded(true);
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error("HLS error:", data);
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls?.recoverMediaError();
              break;
          }
        }
      });

      setHlsInstance(hls);
    } else {
      // Fallback to native video
      video.src = videoUrl;

      const handleLoadedMetadata = () => {
        setIsLoaded(true);
        setDuration(video.duration);
      };

      const handleTimeUpdate = () => {
        setCurrentTime(video.currentTime);
      };

      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      video.addEventListener("timeupdate", handleTimeUpdate);

      return () => {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
        video.removeEventListener("timeupdate", handleTimeUpdate);
      };
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [videoUrl]);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
    }
  };

  const handleSeek = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!user) {
    return (
      <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
        <div className="text-center text-white">
          <Lock className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">Нэвтэрч орно уу</h3>
          <p className="text-gray-400 mb-4">
            Кино үзэхийн тулд нэвтрэх шаардлагатай
          </p>
          <Button asChild>
            <a href="/auth">Нэвтрэх</a>
          </Button>
        </div>
      </div>
    );
  }

  if (!canWatch) {
    return (
      <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
        <div className="text-center text-white">
          <Crown className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
          <h3 className="text-xl font-semibold mb-2">Гишүүн болоод үзнэ үү</h3>
          <p className="text-gray-400 mb-4">
            Энэхүү кино үзэхийн тулд гишүүнчлэл шаардлагатай
          </p>
          <Button className="bg-yellow-500 hover:bg-yellow-600">
            Гишүүн болох
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
      <video
        ref={videoRef}
        className="w-full h-full"
        preload="metadata"
        crossOrigin="anonymous"
        playsInline
        controls={false}
      >
        {/* HLS will handle the source dynamically */}
        Таны браузер видео тоглуулах боломжгүй байна.
      </video>

      {/* Custom Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        {/* Progress Bar */}
        <div className="mb-3">
          <div className="bg-gray-600 h-1 rounded-full overflow-hidden">
            <div
              className="bg-red-600 h-full transition-all duration-100"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-white mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={isPlaying ? handlePause : handlePlay}
            >
              <Play className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-white" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={() => videoRef.current?.requestFullscreen()}
          >
            <Maximize2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2" />
            <p>Ачаалж байна...</p>
          </div>
        </div>
      )}
    </div>
  );
}
