import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import VoicePill from './VoicePill';

const PLAY_EVENT = 'divine-voice-play';

/**
 * Divine Voice play control — real mp3 + waveform pill.
 * Tap to play, tap again to stop.
 */
export default function MediaAudioPlay({ src, label = 'Play audio' }) {
  const id = useId();
  const audioRef = useRef(null);
  const startRef = useRef(null);
  const stopRef = useRef(null);
  const [pillKey, setPillKey] = useState(0);
  const [error, setError] = useState('');

  const resetPill = useCallback(() => {
    setPillKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const onOtherPlay = (e) => {
      if (e.detail?.id === id) return;
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
      resetPill();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(PLAY_EVENT, onOtherPlay);
  }, [id, resetPill]);

  startRef.current = () => {
    setError('');
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: { id } }));
    const audio = audioRef.current;
    if (!audio || !src) {
      setError('Audio missing');
      resetPill();
      return;
    }
    try {
      audio.currentTime = 0;
    } catch {
      /* ignore seek errors before loaded */
    }
    const playPromise = audio.play();
    if (playPromise?.catch) {
      playPromise.catch((err) => {
        setError(err?.message || 'Play failed');
        resetPill();
      });
    }
  };

  stopRef.current = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="media-audio-play-wrap">
      <audio
        ref={audioRef}
        src={src}
        preload="auto"
        playsInline
        onEnded={resetPill}
        onError={() => setError('Audio failed to load')}
      />
      <VoicePill
        key={pillKey}
        className="media-audio-voice-pill"
        accentColor="#ffffff"
        iconColor="#ecfeff"
        background="#0e7490"
        size={42}
        shape="pill"
        reach={12}
        showTime
        waveform
        slideToCancel={false}
        mode="toggle"
        reactive="simulated"
        sensitivity={1.35}
        floor={0.18}
        openDuration={220}
        pressScale={0.96}
        ariaLabel={label}
        onStart={() => startRef.current?.()}
        onStop={() => stopRef.current?.()}
      />
      {error ? (
        <span className="media-audio-error" role="status">
          {error}
        </span>
      ) : null}
    </div>
  );
}
