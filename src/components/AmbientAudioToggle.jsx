import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Shared singleton Web Audio devotional temple soundscape:
 * - Warm Tanpura shruti drone (Sa - Pa - Sa) with gentle organic breathing
 * - Serene Carnatic Raga Mohanam (S R2 G3 P D2 S) flute/venu phrases with warm delay reverb
 * - Authentic Kerala temple brass bell (Mani) shimmer on start and soft periodic chimes
 *
 * Muted by default; starts immediately on explicit user click with zero external MP3 dependencies.
 */
const templeAudioEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let delayNode = null;
  let droneNodes = [];
  let melodyTimer = null;
  let bellTimer = null;
  let stepIndex = 0;
  let isPlaying = false;
  const listeners = new Set();

  // Raga Mohanam frequencies in D major pentatonic (D4, E4, F#4, A4, B4, D5, E5, F#5)
  const NOTES = {
    D4: 293.66,
    E4: 329.63,
    Fs4: 369.99,
    A4: 440.0,
    B4: 493.88,
    D5: 587.33,
    E5: 659.25,
    Fs5: 739.99,
  };

  // Meditative ascending & descending devotional phrases
  const MELODY_SEQUENCE = [
    { freq: NOTES.D4, dur: 2.2, gap: 2.0 },
    { freq: NOTES.E4, dur: 1.6, gap: 1.4 },
    { freq: NOTES.Fs4, dur: 2.4, gap: 2.2 },
    { freq: NOTES.A4, dur: 2.8, gap: 2.5 },
    { freq: NOTES.B4, dur: 1.8, gap: 1.6 },
    { freq: NOTES.D5, dur: 3.0, gap: 2.9 },
    { freq: NOTES.B4, dur: 1.7, gap: 1.5 },
    { freq: NOTES.A4, dur: 2.6, gap: 2.8 },
    { freq: NOTES.Fs4, dur: 2.0, gap: 1.8 },
    { freq: NOTES.E4, dur: 1.9, gap: 1.7 },
    { freq: NOTES.D4, dur: 3.4, gap: 3.6 },
    { freq: NOTES.A4, dur: 2.1, gap: 1.9 },
    { freq: NOTES.B4, dur: 1.9, gap: 1.7 },
    { freq: NOTES.D5, dur: 2.4, gap: 2.1 },
    { freq: NOTES.E5, dur: 2.2, gap: 2.0 },
    { freq: NOTES.D5, dur: 2.6, gap: 2.4 },
    { freq: NOTES.A4, dur: 2.4, gap: 2.2 },
    { freq: NOTES.Fs4, dur: 2.8, gap: 3.2 },
  ];

  function notify() {
    listeners.forEach((cb) => cb(isPlaying));
  }

  function playTempleBell(volume = 0.22) {
    if (!ctx || !masterGain || !isPlaying) return;
    const now = ctx.currentTime;
    // Metallic temple bell partials (fundamental + classic bell overtones)
    const base = 587.33; // D5
    const partials = [
      { ratio: 1.0, amp: 1.0, decay: 4.2 },
      { ratio: 2.0, amp: 0.48, decay: 3.1 },
      { ratio: 2.756, amp: 0.28, decay: 2.2 },
      { ratio: 4.07, amp: 0.14, decay: 1.4 },
    ];

    partials.forEach(({ ratio, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume * amp, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(gain);
      gain.connect(masterGain);
      if (delayNode) gain.connect(delayNode);

      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }

  function playFluteNote(freq, duration) {
    if (!ctx || !masterGain || !isPlaying) return;
    const now = ctx.currentTime;

    const oscMain = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, now);

    // Soft octave warmth
    oscHarm.type = 'sine';
    oscHarm.frequency.setValueAtTime(freq * 2, now);
    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.14, now);

    // Expressive gentle gamaka/vibrato
    vibrato.type = 'sine';
    vibrato.frequency.setValueAtTime(4.8, now);
    vibratoGain.gain.setValueAtTime(freq * 0.006, now);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(oscMain.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1650, now);
    filter.Q.setValueAtTime(1.1, now);

    // Soft bansuri breath envelope
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + Math.min(0.45, duration * 0.25));
    env.gain.setValueAtTime(0.21, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscMain.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    if (delayNode) env.connect(delayNode);

    oscMain.start(now);
    oscHarm.start(now);
    vibrato.start(now);

    const stopAt = now + duration + 0.08;
    oscMain.stop(stopAt);
    oscHarm.stop(stopAt);
    vibrato.stop(stopAt);
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    const item = MELODY_SEQUENCE[stepIndex % MELODY_SEQUENCE.length];
    stepIndex += 1;
    playFluteNote(item.freq, item.dur);
    melodyTimer = window.setTimeout(scheduleNextNote, item.gap * 1000);
  }

  function start() {
    if (isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Soft dynamics compressor to keep sound warm and lush
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.ratio.setValueAtTime(3, ctx.currentTime);

      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.42, ctx.currentTime + 0.9);

      // Temple courtyard stereo-feel echo delay
      delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.setValueAtTime(0.42, ctx.currentTime);
      const delayFeedback = ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.32, ctx.currentTime);
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.setValueAtTime(1400, ctx.currentTime);

      delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayFilter.connect(masterGain);

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      // Lush Tanpura Shruti Drone (D3, A3, D4, F#4 subtle shimmer)
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.setValueAtTime(880, ctx.currentTime);
      droneFilter.connect(masterGain);

      const droneVoices = [
        { freq: 146.83, type: 'sawtooth', gain: 0.08 }, // Mandra Sa
        { freq: 220.0, type: 'triangle', gain: 0.11 },  // Pa
        { freq: 293.66, type: 'triangle', gain: 0.12 }, // Madhya Sa
        { freq: 294.4, type: 'sine', gain: 0.07 },      // Subtle detuned chorus shimmer
      ];

      droneNodes = droneVoices.map((voice) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = voice.type;
        osc.frequency.setValueAtTime(voice.freq, ctx.currentTime);
        g.gain.setValueAtTime(voice.gain, ctx.currentTime);
        osc.connect(g);
        g.connect(droneFilter);
        osc.start();
        return osc;
      });

      isPlaying = true;
      notify();

      // Immediate temple brass bell greeting + start Raga Mohanam flute melody
      playTempleBell(0.24);
      melodyTimer = window.setTimeout(scheduleNextNote, 900);
      bellTimer = window.setInterval(() => {
        playTempleBell(0.15);
      }, 14500);
    } catch {
      isPlaying = false;
      notify();
    }
  }

  function stop() {
    if (!isPlaying && !ctx) return;
    isPlaying = false;
    notify();

    if (melodyTimer) {
      window.clearTimeout(melodyTimer);
      melodyTimer = null;
    }
    if (bellTimer) {
      window.clearInterval(bellTimer);
      bellTimer = null;
    }

    const closingCtx = ctx;
    const closingGain = masterGain;
    const closingNodes = droneNodes;
    ctx = null;
    masterGain = null;
    delayNode = null;
    droneNodes = [];

    if (closingCtx && closingGain) {
      try {
        closingGain.gain.cancelScheduledValues(closingCtx.currentTime);
        closingGain.gain.setTargetAtTime(0.0001, closingCtx.currentTime, 0.15);
      } catch {
        // ignore
      }
      window.setTimeout(() => {
        closingNodes.forEach((n) => {
          try {
            n.stop();
          } catch {
            // ignore
          }
        });
        try {
          closingCtx.close();
        } catch {
          // ignore
        }
      }, 280);
    }
  }

  return {
    getState: () => isPlaying,
    toggle: () => (isPlaying ? stop() : start()),
    subscribe: (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
  };
})();

export default function AmbientAudioToggle({ compact = false }) {
  const { lang } = useLanguage();
  const [playing, setPlaying] = useState(() => templeAudioEngine.getState());

  useEffect(() => {
    return templeAudioEngine.subscribe(setPlaying);
  }, []);

  const label = playing
    ? lang === 'ml'
      ? 'ക്ഷേത്ര സംഗീതം നിശബ്ദമാക്കുക'
      : 'Mute temple music'
    : lang === 'ml'
      ? 'ഭക്തിസംഗീതം കേൾക്കുക'
      : 'Play temple music';

  return (
    <button
      type="button"
      onClick={() => templeAudioEngine.toggle()}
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
              ? 'സംഗീതം ഓൺ'
              : 'Music On'
            : lang === 'ml'
              ? 'സംഗീതം'
              : 'Music'}
        </span>
      )}
    </button>
  );
}
