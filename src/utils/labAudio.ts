// Pure Web Audio API tactile clinical sound synthesizer (zero external audio files)
// Strictly deferred: AudioContext is NEVER instantiated at startup or module evaluation,
// only lazily created after a real user interaction gesture.

import { safeLocalStorage } from './safeStorage';

const SOUND_PREF_KEY = 'lab_guide_sound_enabled';

let sharedAudioCtx: AudioContext | null = null;
let soundEnabledCache: boolean | null = null;
let hasUserInteracted = false;
let gestureListenersAttached = false;

function ensureGestureUnlockListener(): void {
  if (gestureListenersAttached || typeof window === 'undefined') return;
  gestureListenersAttached = true;

  const markInteracted = () => {
    hasUserInteracted = true;
    try {
      window.removeEventListener('pointerdown', markInteracted, true);
      window.removeEventListener('keydown', markInteracted, true);
      window.removeEventListener('touchstart', markInteracted, true);
    } catch {
      // Ignore listener teardown errors
    }
  };

  try {
    window.addEventListener('pointerdown', markInteracted, { capture: true, passive: true });
    window.addEventListener('keydown', markInteracted, { capture: true, passive: true });
    window.addEventListener('touchstart', markInteracted, { capture: true, passive: true });
  } catch {
    try {
      window.addEventListener('touchstart', markInteracted, true);
    } catch {
      // Ignore
    }
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  ensureGestureUnlockListener();
  if (!hasUserInteracted) return null;

  try {
    const win = window as Window & {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const AudioCtx =
      ('AudioContext' in window && win.AudioContext) ||
      ('webkitAudioContext' in window && win.webkitAudioContext) ||
      null;
    if (typeof AudioCtx !== 'function') return null;

    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx && sharedAudioCtx.state === 'suspended' && typeof sharedAudioCtx.resume === 'function') {
      const resumeResult = sharedAudioCtx.resume();
      if (resumeResult && typeof resumeResult.catch === 'function') {
        resumeResult.catch(() => {});
      }
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function isLabAudioEnabled(): boolean {
  if (soundEnabledCache !== null) return soundEnabledCache;
  if (typeof window === 'undefined') return true;
  try {
    const saved = safeLocalStorage.getItem(SOUND_PREF_KEY);
    soundEnabledCache = saved === null ? true : saved === 'true';
    return soundEnabledCache;
  } catch {
    soundEnabledCache = true;
    return true;
  }
}

export function setLabAudioEnabled(enabled: boolean): void {
  hasUserInteracted = true;
  soundEnabledCache = enabled;
  if (typeof window === 'undefined') return;
  safeLocalStorage.setItem(SOUND_PREF_KEY, enabled ? 'true' : 'false');
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  peakGain: number,
  type: OscillatorType = 'sine',
  delaySec: number = 0
) {
  if (!isLabAudioEnabled()) return;
  hasUserInteracted = true;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Gracefully ignore browser autoplay lock before gesture
  }
}

export function playLabClickTone() {
  playTone(520, 420, 0.045, 0.035, 'triangle');
}

export function playLabStepTone() {
  playTone(620, 880, 0.08, 0.045, 'sine');
}

export function playLabSuccessChord() {
  if (!isLabAudioEnabled()) return;
  // Clean major triad crystal chime (C5 -> E5 -> G5)
  playTone(523.25, 523.25, 0.16, 0.05, 'sine', 0);
  playTone(659.25, 659.25, 0.18, 0.05, 'sine', 0.06);
  playTone(783.99, 783.99, 0.28, 0.055, 'sine', 0.12);
}
