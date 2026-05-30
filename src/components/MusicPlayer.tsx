import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Heart, ListMusic, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePlayer } from '@/hooks/usePlayer';
import { formatDuration, parseDurationToSeconds } from '@/data';
import { toast } from 'sonner';

export default function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    volume,
    progress,
    isShuffle,
    isRepeat,
    likedSongs,
    togglePlay,
    nextSong,
    prevSong,
    setVolume,
    setProgress,
    toggleShuffle,
    toggleRepeat,
    toggleLike
  } = usePlayer();

  const [isMuted, setIsMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const [duration, setDuration] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const skipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastLoadedSrcRef = useRef<string | null>(null);
  const prevVol = useRef(volume);

  const isLiked = currentSong ? likedSongs.includes(currentSong.id) : false;
  const currentTime = Math.floor((progress / 100) * duration);

  // Sync initial duration estimate when song changes
  useEffect(() => {
    if (currentSong) {
      setDuration(parseDurationToSeconds(currentSong.duration));
    }
  }, [currentSong]);

  // 1. Synchronize plays/pauses & src loading
  useEffect(() => {
    if (!audioRef.current || !currentSong) return;

    const audio = audioRef.current;
    const isNewSong = lastLoadedSrcRef.current !== currentSong.audio;

    if (isNewSong) {
      // Clear skip timeout if new song loads
      if (skipTimeoutRef.current) {
        clearTimeout(skipTimeoutRef.current);
        skipTimeoutRef.current = null;
      }

      setAudioError(null);
      setIsBuffering(true);

      audio.pause();
      
      // Remove accidental '#' from audio URLs
      const cleanSrc = currentSong.audio.split('#')[0];
      audio.src = cleanSrc;

      // Log required format
      console.log(currentSong.audio);
      console.log(`[Audio Debug] load - loading song: "${currentSong.title}" from source: ${cleanSrc}`);
      
      audio.load();

      // Requirement: Force audio volume to 100% (volume = 1) on load and remove muted state
      audio.volume = 1;
      audio.muted = false;

      // Update state to match loaded settings
      setVolume(100);
      setIsMuted(false);

      lastLoadedSrcRef.current = currentSong.audio;
    }

    const playAudio = async () => {
      try {
        console.log(`[Audio Debug] play - playing: "${currentSong.title}"`);
        await audio.play();
        console.log("[Audio Debug] Playback started successfully");
        setIsBuffering(false);
      } catch (err: unknown) {
        const error = err as Error;
        console.error("[Audio Debug] Playback failed:", error);
        if (error && error.name === "NotAllowedError") {
          console.warn("[Audio Debug] Autoplay blocked by browser. Setting isPlaying to false.");
          usePlayer.setState({ isPlaying: false });
          toast.warning("Playback blocked by browser. Click Play to start listening!");
        }
        setIsBuffering(false);
      }
    };

    if (isPlaying) {
      playAudio();
    } else {
      audio.pause();
      console.log("[Audio Debug] Audio paused");
    }
  }, [currentSong, isPlaying, setVolume]);

  // 2. Synchronize Volume & Muted state updates
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume / 100;
    audioRef.current.muted = isMuted;
    console.log(`[Audio Debug] volumeSync - volume: ${audioRef.current.volume}, muted: ${audioRef.current.muted}`);
  }, [volume, isMuted]);

  // 3. Audio Cleanups on unmount
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (skipTimeoutRef.current) {
        clearTimeout(skipTimeoutRef.current);
      }
      if (audio) {
        audio.pause();
        audio.src = "";
      }
    };
  }, []);

  // Event handlers
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      if (audioRef.current.duration) {
        setDuration(audioRef.current.duration);
      }
      console.log(`[Audio Debug] loadedmetadata - source: ${audioRef.current.src}, duration: ${audioRef.current.duration}s`);
      setIsBuffering(false);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current && duration > 0) {
      const current = audioRef.current.currentTime;
      const prog = (current / duration) * 100;
      setProgress(prog);
      console.log(`[Audio Debug] timeupdate - currentTime: ${current.toFixed(1)}s, progress: ${prog.toFixed(1)}%, volume: ${audioRef.current.volume}, muted: ${audioRef.current.muted}`);
    }
  };

  const handleSongEnd = () => {
    console.log("[Audio Debug] ended - song finished");
    if (isRepeat) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(err => console.error("Playback restart failed:", err));
      }
    } else {
      nextSong();
    }
  };

  const handleAudioError = () => {
    const error = audioRef.current?.error;
    let message = "Song file missing";
    if (error) {
      switch (error.code) {
        case 1: // MEDIA_ERR_ABORTED
          message = "Playback aborted";
          break;
        case 2: // MEDIA_ERR_NETWORK
          message = "Network error: Audio failed to load";
          break;
        case 3: // MEDIA_ERR_DECODE
          message = "Corrupted file: Audio failed to play";
          break;
        case 4: // MEDIA_ERR_SRC_NOT_SUPPORTED
          message = "Song file missing";
          break;
      }
    }
    console.error(`[Audio Debug] error - code: ${error?.code || 'unknown'} - details:`, error);
    setAudioError(message);
    toast.error(`${message}: "${currentSong?.title}"`);
    setIsBuffering(false);

    // Auto-skip invalid song after 2 seconds
    if (skipTimeoutRef.current) clearTimeout(skipTimeoutRef.current);
    skipTimeoutRef.current = setTimeout(() => {
      nextSong();
    }, 2000);
  };

  // Actions
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    audioRef.current.currentTime = newTime;
    setProgress(percent * 100);
    console.log(`[Audio Debug] seek - clicked position: ${(percent * 100).toFixed(1)}%, newTime: ${newTime.toFixed(1)}s`);
  };

  const handleMute = () => {
    if (isMuted) {
      const restoreVol = prevVol.current > 0 ? prevVol.current : 70;
      setVolume(restoreVol);
      setIsMuted(false);
    } else {
      prevVol.current = volume;
      setVolume(0);
      setIsMuted(true);
    }
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const v = ((e.clientX - rect.left) / rect.width) * 100;
    const clampedV = Math.max(0, Math.min(100, v));
    setVolume(clampedV);
    setIsMuted(clampedV === 0);
    console.log(`[Audio Debug] setVolume - volume: ${clampedV.toFixed(0)}%`);
  };

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ y: 90 }}
      animate={{ y: 0 }}
      className="shrink-0 h-[90px] bg-card border-t border-border flex items-center px-4 gap-4 z-50 select-none"
    >
      {/* Hidden HTML5 Audio Element */}
      <audio
        ref={audioRef}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleSongEnd}
        onError={() => {
          console.error("Audio failed:", currentSong?.audio);
          handleAudioError();
        }}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        onLoadStart={() => setIsBuffering(true)}
      />

      {/* Song Info */}
      <div className="flex items-center gap-3 w-[260px] min-w-0">
        <div
          className="w-14 h-14 rounded-lg shrink-0 shadow-md relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${currentSong.color}, ${currentSong.color2})` }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-black/30 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white/60" />
            </div>
          </div>
          {isPlaying && !isBuffering && !audioError && (
            <div className="absolute bottom-1 left-1 right-1 flex items-end justify-center gap-0.5 h-3">
              {[1, 2, 3, 4].map(i => (
                <motion.div
                  key={i}
                  className="w-0.5 bg-white/80 rounded-full"
                  animate={{ height: ['30%', '100%', '50%', '80%', '30%'] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground truncate">{currentSong.title}</p>
          {audioError ? (
            <p className="text-xs text-destructive font-medium truncate">{audioError}</p>
          ) : (
            <p className="text-xs text-muted-foreground truncate">{currentSong.artist}</p>
          )}
        </div>
        <button
          onClick={() => toggleLike(currentSong.id)}
          className={`shrink-0 transition-all hover:scale-110 active:scale-95 ${isLiked ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center gap-2 max-w-[600px] mx-auto">
        <div className="flex items-center gap-5">
          <button
            onClick={toggleShuffle}
            className={`transition-all hover:scale-110 ${isShuffle ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <Shuffle className="w-4 h-4" />
          </button>
          <button onClick={prevSong} className="text-muted-foreground hover:text-foreground transition-all hover:scale-110 active:scale-95">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button
            onClick={togglePlay}
            disabled={!!audioError}
            className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-md disabled:opacity-50"
          >
            {isBuffering ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-4 h-4 border-2 border-background border-t-transparent rounded-full"
              />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>
          <button onClick={nextSong} className="text-muted-foreground hover:text-foreground transition-all hover:scale-110 active:scale-95">
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
          <button
            onClick={toggleRepeat}
            className={`transition-all hover:scale-110 ${isRepeat ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
          >
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono w-9 text-right">{formatDuration(currentTime)}</span>
          <div
            className="flex-1 relative h-1 bg-muted rounded-full group cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="absolute left-0 top-0 h-full bg-foreground rounded-full group-hover:bg-primary transition-colors"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              style={{ left: `calc(${progress}% - 6px)` }}
            />
          </div>
          <span className="text-xs text-muted-foreground font-mono w-9">{formatDuration(duration)}</span>
        </div>
      </div>

      {/* Volume & Extra */}
      <div className="w-[200px] flex items-center justify-end gap-3">
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <ListMusic className="w-4 h-4" />
        </button>
        <button onClick={handleMute} className="text-muted-foreground hover:text-foreground transition-colors">
          {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <div
          className="w-24 relative h-1 bg-muted rounded-full group cursor-pointer"
          onClick={handleVolumeClick}
        >
          <div
            className="absolute left-0 top-0 h-full bg-foreground rounded-full group-hover:bg-primary transition-colors"
            style={{ width: `${isMuted ? 0 : volume}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `calc(${isMuted ? 0 : volume}% - 6px)` }}
          />
        </div>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
