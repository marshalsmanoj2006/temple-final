import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { siteInfo } from '../data/templeData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Shared singleton HTML5 audio player for the official Orkkatteri temple devotional song.
 * - Attempts automatic playback on site open with smooth golden fade-in
 * - If the browser's autoplay policy blocks audio before interaction, automatically
 *   starts on the visitor's very first tap/click/keypress anywhere on the page
 * - Respects explicit mute immediately (never restarts once the user mutes)
 * - Synchronized across desktop header and mobile menu controls
 */
const TARGET_VOLUME = 0.75;

export const templeSongPlayer = (() => {
  let audio = null;
  let fadeFrame = null;
  let isPlaying = false;
  let userMuted = false;
  let autoInitBound = false;
  const listeners = new Set();

  function notify() {
    listeners.forEach((cb) => cb(isPlaying));
  }

  function cancelFade() {
    if (fadeFrame !== null) {
      window.cancelAnimationFrame(fadeFrame);
      fadeFrame = null;
    }
  }

  function ensureAudio() {
    if (!audio) {
      audio = new Audio(siteInfo.templeAudio || '/audio/temple-song.mp3');
      audio.loop = true;
      audio.preload = 'metadata';
      audio.volume = 0;

      audio.addEventListener('ended', () => {
        if (!audio.loop) {
          isPlaying = false;
          notify();
        }
      });

      audio.addEventListener('error', () => {
        isPlaying = false;
        notify();
      });
    }
    return audio;
  }

  function fadeVolume(target, durationMs, onDone) {
    cancelFade();
    const el = ensureAudio();
    const startVol = el.volume;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      el.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * progress));
      if (progress < 1) {
        fadeFrame = window.requestAnimationFrame(step);
      } else {
        fadeFrame = null;
        if (onDone) onDone();
      }
    }

    fadeFrame = window.requestAnimationFrame(step);
  }

  function removeUnlockListeners() {
    if (!autoInitBound) return;
    autoInitBound = false;
    window.removeEventListener('pointerdown', handleFirstInteraction, true);
    window.removeEventListener('keydown', handleFirstInteraction, true);
  }

  function handleFirstInteraction(e) {
    if (userMuted || isPlaying) {
      removeUnlockListeners();
      return;
    }
    // If the user directly clicked the mute/unmute toggle itself, let toggle() handle it
    if (
      e?.target instanceof Element &&
      e.target.closest('[data-temple-audio-toggle="true"]')
    ) {
      removeUnlockListeners();
      return;
    }
    removeUnlockListeners();
    start();
  }

  async function start() {
    userMuted = false;
    const el = ensureAudio();
    cancelFade();
    try {
      el.volume = 0.02;
      await el.play();
      isPlaying = true;
      removeUnlockListeners();
      notify();
      fadeVolume(TARGET_VOLUME, 750);
      return true;
    } catch {
      isPlaying = false;
      notify();
      return false;
    }
  }

  function stop(explicitByUser = true) {
    if (explicitByUser) {
      userMuted = true;
      removeUnlockListeners();
    }
    if (!audio) return;
    isPlaying = false;
    notify();
    fadeVolume(0, 320, () => {
      if (audio && !isPlaying) {
        audio.pause();
      }
    });
  }

  async function initAutoPlay() {
    if (userMuted || isPlaying) return;
    const started = await start();
    if (!started && !userMuted && !autoInitBound) {
      autoInitBound = true;
      window.addEventListener('pointerdown', handleFirstInteraction, {
        capture: true,
        passive: true,
      });
      window.addEventListener('keydown', handleFirstInteraction, {
        capture: true,
      });
    }
  }

  return {
    getState: () => isPlaying,
    toggle: () => (isPlaying ? stop(true) : start()),
    initAutoPlay,
    subscribe: (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
  };
})();

export default function AmbientAudioToggle({ compact = false }) {
  const { lang } = useLanguage();
  const [playing, setPlaying] = useState(() => templeSongPlayer.getState());

  useEffect(() => {
    return templeSongPlayer.subscribe(setPlaying);
  }, []);

  const label = playing
    ? lang === 'ml'
      ? 'ഭക്തിഗാനം നിശബ്ദമാക്കുക'
      : 'Mute temple song'
    : lang === 'ml'
      ? 'ഭക്തിഗാനം കേൾക്കുക'
      : 'Play temple song';

  return (
    <button
      type="button"
      data-temple-audio-toggle="true"
      onClick={() => templeSongPlayer.toggle()}
      aria-pressed={playing}
      aria-label={label}
      title={label}
      className={`relative inline-flex items-center justify-center gap-1.5 rounded-full border transition-all duration-200 ${
        playing
          ? 'border-gold bg-gold/25 text-gold-light shadow-goldGlow'
          : 'border-gold/35 bg-maroon-dark/45 text-ivory/85 hover:border-gold hover:text-gold-light'
      } ${compact ? 'h-9 w-9' : 'px-3.5 py-1.5 text-xs font-semibold'}`}
    >
      {playing ? (
        <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {playing && compact && (
        <span
          className="pointer-events-none absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold-light animate-pulse"
          aria-hidden="true"
        />
      )}
      {!compact && (
        <span>
          {playing
            ? lang === 'ml'
              ? 'ഭക്തിഗാനം ഓൺ'
              : 'Song On'
            : lang === 'ml'
              ? 'ഭക്തിഗാനം'
              : 'Temple Song'}
        </span>
      )}
    </button>
  );
}
