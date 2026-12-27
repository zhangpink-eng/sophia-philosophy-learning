import type { ArtworkAudioMotif } from '../types/philosophy';

export interface AudioPlaybackCallbacks {
  onStep?: (noteIndex: number, label: string | undefined, progress: number) => void;
  onEnd?: () => void;
}

let activeCtx: AudioContext | null = null;
let stopTimer: number | null = null;
let stepTimers: number[] = [];

export function stopVocalMotif(): void {
  if (stopTimer !== null) {
    window.clearTimeout(stopTimer);
    stopTimer = null;
  }
  stepTimers.forEach((id) => window.clearTimeout(id));
  stepTimers = [];
  if (activeCtx) {
    try {
      activeCtx.close();
    } catch {
      // ignore close errors
    }
    activeCtx = null;
  }
}

export function playVocalMotif(
  motif: ArtworkAudioMotif,
  callbacks: AudioPlaybackCallbacks = {},
): boolean {
  stopVocalMotif();
  if (typeof window === 'undefined') return false;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return false;

  const ctx = new AudioCtx();
  activeCtx = ctx;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.28, ctx.currentTime);
  master.connect(ctx.destination);

  // Subtle warm lowpass filter so synthesized tones sound classical and gentle
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(
    motif.voiceStyle === 'choir' ? 1400 : motif.voiceStyle === 'organ' ? 1850 : motif.voiceStyle === 'strings' ? 1600 : 2400,
    ctx.currentTime,
  );
  filter.connect(master);

  const totalDuration = motif.notes.reduce((sum, n) => sum + n.duration, 0);
  let cursor = 0.08;

  motif.notes.forEach((evt, idx) => {
    const startAt = ctx.currentTime + cursor;
    const dur = Math.max(0.12, evt.duration);

    if (evt.freqs.length > 0) {
      const perVoiceGain = Math.min(0.45, 0.85 / evt.freqs.length);
      evt.freqs.forEach((freq) => {
        const osc = ctx.createOscillator();
        const osc2 = motif.voiceStyle === 'choir' || motif.voiceStyle === 'organ' || motif.voiceStyle === 'strings'
          ? ctx.createOscillator()
          : null;
        const g = ctx.createGain();

        if (motif.voiceStyle === 'choir') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, startAt);
          if (osc2) {
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(freq * 1.003, startAt);
          }
          g.gain.setValueAtTime(0.0001, startAt);
          g.gain.linearRampToValueAtTime(perVoiceGain, startAt + Math.min(0.18, dur * 0.3));
          g.gain.setValueAtTime(perVoiceGain * 0.85, startAt + dur * 0.72);
          g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur + 0.06);
        } else if (motif.voiceStyle === 'organ') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, startAt);
          if (osc2) {
            osc2.type = 'triangle';
            osc2.frequency.setValueAtTime(freq * 2, startAt);
          }
          g.gain.setValueAtTime(0.0001, startAt);
          g.gain.linearRampToValueAtTime(perVoiceGain * 0.55, startAt + 0.04);
          g.gain.setValueAtTime(perVoiceGain * 0.5, startAt + dur * 0.9);
          g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur + 0.05);
        } else if (motif.voiceStyle === 'strings') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, startAt);
          if (osc2) {
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(freq * 0.998, startAt);
          }
          g.gain.setValueAtTime(0.0001, startAt);
          g.gain.linearRampToValueAtTime(perVoiceGain * 0.45, startAt + Math.min(0.16, dur * 0.25));
          g.gain.setValueAtTime(perVoiceGain * 0.4, startAt + dur * 0.8);
          g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur + 0.12);
        } else {
          // piano
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, startAt);
          g.gain.setValueAtTime(0.0001, startAt);
          g.gain.linearRampToValueAtTime(perVoiceGain, startAt + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur + 0.22);
        }

        osc.connect(g);
        if (osc2) {
          const subGain = ctx.createGain();
          subGain.gain.setValueAtTime(0.35, startAt);
          osc2.connect(subGain);
          subGain.connect(g);
        }
        g.connect(filter);

        osc.start(startAt);
        osc.stop(startAt + dur + 0.28);
        if (osc2) {
          osc2.start(startAt);
          osc2.stop(startAt + dur + 0.28);
        }
      });
    }

    const delayMs = Math.max(0, Math.round(cursor * 1000));
    const progress = totalDuration > 0 ? Math.min(1, (cursor - 0.08 + dur) / totalDuration) : 1;
    const tId = window.setTimeout(() => {
      callbacks.onStep?.(idx, evt.label, progress);
    }, delayMs);
    stepTimers.push(tId);

    cursor += dur;
  });

  stopTimer = window.setTimeout(() => {
    stopVocalMotif();
    callbacks.onEnd?.();
  }, Math.round((cursor + 0.35) * 1000));

  return true;
}
