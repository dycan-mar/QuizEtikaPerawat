/**
 * SoundManager — Hybrid audio engine for JEJAK ETIKA
 * Priority 1: Real WAV files from /audio/ (CC0, Juhani Junkala)
 * Priority 2: Web Audio API synthesized tones (100% offline fallback)
 *
 * License for WAV files: CC0 (Public Domain)
 * Source: "The Essential Retro Video Game Sound Effects Collection [512 sounds]"
 * Author: Juhani Junkala — https://opengameart.org/content/512-sound-effects-8-bit-style
 */

let _ctx = null;
const _audioCache = {};
let _muted = false;
let _volume = 0.75; // 0 - 1

function getCtx() {
  if (!_ctx) {
    _ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return _ctx;
}

async function loadAudio(url) {
  if (_audioCache[url]) return _audioCache[url];
  try {
    const ctx = getCtx();
    const response = await fetch(url);
    if (!response.ok) throw new Error('not found');
    const buffer = await response.arrayBuffer();
    const decoded = await ctx.decodeAudioData(buffer);
    _audioCache[url] = decoded;
    return decoded;
  } catch {
    return null;
  }
}

async function playFile(url, vol = 0.6) {
  if (_muted) return;
  try {
    const ctx = getCtx();
    if (ctx.state === 'suspended') await ctx.resume();
    const buffer = await loadAudio(url);
    if (!buffer) return false;

    const source = ctx.createBufferSource();
    const gainNode = ctx.createGain();
    gainNode.gain.value = vol * _volume;
    source.buffer = buffer;
    source.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start(0);
    return true;
  } catch {
    return false;
  }
}

function playTone({ freq = 440, duration = 0.15, type = 'sine', volume = 0.3, decay = 0.12 }) {
  if (_muted) return;
  try {
    const ctx = getCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume * _volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration + decay);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration + decay + 0.05);
  } catch { /* silent */ }
}

async function play(wavPath, synthFn) {
  const played = await playFile(wavPath);
  if (!played) synthFn();
}

export const SoundManager = {
  setMuted(val) { _muted = val; },
  isMuted() { return _muted; },
  setVolume(val) { _volume = Math.max(0, Math.min(1, val)); },
  getVolume() { return _volume; },

  resume() {
    if (_ctx && _ctx.state === 'suspended') _ctx.resume();
  },

  click() {
    play('/audio/interaction/click.wav', () =>
      playTone({ freq: 800, duration: 0.04, type: 'square', volume: 0.15, decay: 0.04 })
    );
  },

  hover() {
    play('/audio/interaction/hover.wav', () =>
      playTone({ freq: 1200, duration: 0.03, type: 'sine', volume: 0.07, decay: 0.03 })
    );
  },

  select() {
    play('/audio/interaction/select.wav', () =>
      playTone({ freq: 660, duration: 0.08, type: 'sine', volume: 0.18, decay: 0.06 })
    );
  },

  correct() {
    play('/audio/feedback/correct.wav', () => {
      const freqs = [523, 659, 784, 1047];
      freqs.forEach((f, i) => {
        setTimeout(() => playTone({ freq: f, duration: 0.18, type: 'sine', volume: 0.3, decay: 0.15 }), i * 90);
      });
    });
  },

  wrong() {
    play('/audio/feedback/wrong.wav', () => {
      playTone({ freq: 196, duration: 0.25, type: 'sawtooth', volume: 0.2, decay: 0.2 });
      setTimeout(() => playTone({ freq: 150, duration: 0.2, type: 'sawtooth', volume: 0.15, decay: 0.15 }), 200);
    });
  },

  partial() {
    play('/audio/feedback/partial.wav', () => {
      playTone({ freq: 440, duration: 0.1, type: 'triangle', volume: 0.2, decay: 0.1 });
      setTimeout(() => playTone({ freq: 350, duration: 0.1, type: 'triangle', volume: 0.15, decay: 0.1 }), 150);
    });
  },

  levelComplete() {
    play('/audio/feedback/level-complete.wav', () => {
      [523, 659, 784, 1047, 1319].forEach((freq, i) => {
        setTimeout(() => playTone({ freq, duration: 0.3, type: 'sine', volume: 0.35, decay: 0.2 }), i * 100);
      });
    });
  },

  victoryFanfare() {
    play('/audio/feedback/victory-fanfare.mp3', () => {
      [523, 659, 784, 1047, 1319, 1568].forEach((freq, i) => {
        setTimeout(() => playTone({ freq, duration: 0.35, type: 'triangle', volume: 0.32, decay: 0.25 }), i * 110);
      });
    });
  },

  badge() {
    play('/audio/feedback/badge.wav', () => {
      [523, 587, 659, 784, 1047].forEach((f, i) => {
        setTimeout(() => playTone({ freq: f, duration: 0.22, type: 'sine', volume: 0.32, decay: 0.18 }), i * 110);
      });
    });
  },

  unlock() {
    play('/audio/interaction/unlock.wav', () => {
      for (let i = 0; i < 8; i++) {
        setTimeout(() => playTone({ freq: 400 + i * 80, duration: 0.08, type: 'sine', volume: 0.22, decay: 0.06 }), i * 50);
      }
    });
  },

  letterPlace() {
    play('/audio/interaction/letter-place.wav', () =>
      playTone({ freq: 1000, duration: 0.06, type: 'sine', volume: 0.2, decay: 0.05 })
    );
  },

  letterRemove() {
    play('/audio/interaction/click.wav', () =>
      playTone({ freq: 700, duration: 0.06, type: 'sine', volume: 0.15, decay: 0.05 })
    );
  },

  pageTransition() {
    play('/audio/interaction/page-transition.wav', () => {
      [330, 440, 554].forEach((f, i) => {
        setTimeout(() => playTone({ freq: f, duration: 0.15, type: 'sine', volume: 0.18, decay: 0.1 }), i * 30);
      });
    });
  },

  objectClick() {
    play('/audio/interaction/object-click.wav', () =>
      playTone({ freq: 550, duration: 0.1, type: 'triangle', volume: 0.2, decay: 0.08 })
    );
  },

  clueCollect() {
    play('/audio/interaction/clue-collect.wav', () => {
      [659, 784, 1047].forEach((f, i) => {
        setTimeout(() => playTone({ freq: f, duration: 0.2, type: 'sine', volume: 0.25, decay: 0.12 }), i * 60);
      });
    });
  },
};
