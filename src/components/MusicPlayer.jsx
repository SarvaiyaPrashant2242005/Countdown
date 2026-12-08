import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

/**
 * Compulsory background soundtrack controller (no visible floating widget).
 * Plays `/audio/wedding-theme.mp3` at full volume (1.0) without mute or volume-reduction
 * controls, starting on the visitor's tap and continuing uninterrupted across all sections.
 */
export const MusicPlayer = forwardRef(function MusicPlayer({ config }, ref) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.muted = false;
      audio.volume = 1;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      start: () => {
        startPlayback();
      },
    }),
    [startPlayback]
  );

  // Enforce full volume and unmuted state at all times
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const enforceFullAudio = () => {
      if (audio.muted) audio.muted = false;
      if (audio.volume !== 1) audio.volume = 1;
    };

    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('volumechange', enforceFullAudio);
    audio.addEventListener('play', handlePlay);
    return () => {
      audio.removeEventListener('volumechange', enforceFullAudio);
      audio.removeEventListener('play', handlePlay);
    };
  }, []);

  // Backup listener: start on the very first user gesture if not yet playing
  useEffect(() => {
    if (isPlaying) return undefined;
    const onFirstGesture = () => {
      startPlayback();
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [isPlaying, startPlayback]);

  return <audio ref={audioRef} src={config.music.src} loop preload="auto" playsInline />;
});

export default MusicPlayer;
