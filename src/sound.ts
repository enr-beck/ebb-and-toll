/* All sounds are made here, there are no files: the sea and the gulls in the background, and short tones. */
import type { EffectKind } from './rules.ts';

let context: AudioContext | null = null;
/* What the player has chosen in the settings */
interface Settings {
  sound: boolean;
  backgroundSound: boolean;
}
let settings: Settings = { sound: false, backgroundSound: false };
/* Another window can be in front although the page is still visible, for example next to it. */
let hasFocus = true;

const isAudible = () =>
  settings.sound && (settings.backgroundSound || (hasFocus && !document.hidden));

/* Twelve seconds of noise that swell like waves, again and again. What comes after the end fades out over
   the beginning, so that the noise has no gap where it starts again. */
function startSea(audio: AudioContext) {
  const buffer = audio.createBuffer(1, audio.sampleRate * 12, audio.sampleRate);
  const data = buffer.getChannelData(0);
  const { length } = data;
  const fade = audio.sampleRate;
  let value = 0;
  for (let i = 0; i < length + fade; i++) {
    value = (value + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    const share = i < length ? Math.min(1, i / fade) : 1 - (i - length) / fade;
    data[i % length] = (data[i % length] ?? 0) + value * 3.5 * Math.sqrt(share);
  }
  const noise = new AudioBufferSourceNode(audio, { buffer, loop: true });
  const waves = new GainNode(audio, { gain: 0.6 });
  const swell = new OscillatorNode(audio, { frequency: 0.11 });
  const volume = new GainNode(audio, { gain: 0.1 });
  swell.connect(new GainNode(audio, { gain: 0.35 })).connect(waves.gain);
  noise.connect(waves).connect(volume).connect(audio.destination);
  noise.start();
  swell.start();
}

/* Now and then a distant gull calls several times in a row, each call rising quickly and falling slowly.
   The pause before it is part of the clock of all sounds, so that gulls do not pile up while that is
   stopped. */
function startGulls(audio: AudioContext) {
  const start = audio.currentTime + 6 + Math.random() * 14;
  const calls = 3 + Math.floor(Math.random() * 5);
  const usualPitch = 0.85 + Math.random() * 0.3;
  const loudest = 0.02 + Math.random() * 0.025;
  const voice = new OscillatorNode(audio, { type: 'sawtooth' });
  const volume = new GainNode(audio, { gain: 0 });
  let at = start;
  for (let i = 0; i < calls; i++) {
    /* No two calls are quite the same. */
    const pitch = usualPitch * (0.95 + Math.random() * 0.1);
    voice.frequency.setValueAtTime(900 * pitch, at);
    voice.frequency.exponentialRampToValueAtTime(1500 * pitch, at + 0.08);
    voice.frequency.exponentialRampToValueAtTime(800 * pitch, at + 0.38);
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(loudest * (0.4 + Math.random() * 0.6), at + 0.06);
    volume.gain.linearRampToValueAtTime(0, at + 0.38);
    /* Mostly close together, sometimes with a longer pause */
    at += 0.42 + Math.random() ** 2 * 1.3;
  }
  voice
    .connect(new BiquadFilterNode(audio, { type: 'bandpass', frequency: 1800 }))
    .connect(volume)
    .connect(new StereoPannerNode(audio, { pan: Math.random() * 1.6 - 0.8 }))
    .connect(audio.destination);
  voice.onended = () => startGulls(audio);
  voice.start(start);
  voice.stop(at);
}

/* Stopping the clock of all sounds silences them, and later they go on where they were. The state of the
   context lags behind, so it is no help in deciding whether there is something to do. */
async function update() {
  try {
    if (!isAudible()) return await context?.suspend();
    if (!context) {
      context = new AudioContext();
      startSea(context);
      startGulls(context);
    }
    await context.resume();
  } catch {
    /* Without sounds the game goes on, and the next input tries again. */
  }
}
export function useSound(chosen: Settings) {
  settings = chosen;
  void update();
}

/* Most browsers only allow sounds after an input, and some phones stop them in between. So every input
   tries again, wherever it is. */
const INPUTS = ['pointerdown', 'pointerup', 'click', 'keydown'];
export function startSound(chosen: Settings) {
  const focus = (value: boolean) => () => {
    hasFocus = value;
    void update();
  };
  for (const input of INPUTS) addEventListener(input, focus(true), true);
  addEventListener('focus', focus(true));
  addEventListener('blur', focus(false));
  document.addEventListener('visibilitychange', () => {
    hasFocus = document.hasFocus();
    void update();
  });
  hasFocus = document.hasFocus();
  useSound(chosen);
}

interface Tone {
  from: number;
  to?: number;
  seconds: number;
  volume: number;
  type?: OscillatorType;
  delay?: number;
}
function tone({ from, to = from, seconds, volume, type = 'sine', delay = 0 }: Tone) {
  if (!context || !isAudible()) return;
  const start = context.currentTime + delay;
  const oscillator = new OscillatorNode(context, { type });
  const gain = new GainNode(context);
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + seconds);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds);
}

const SOUNDS: Partial<Record<EffectKind | 'card', Tone[]>> = {
  damage: [
    { from: 150, to: 50, seconds: 0.16, volume: 0.22, type: 'triangle' },
    { from: 90, to: 40, seconds: 0.1, volume: 0.05, type: 'square' },
  ],
  block: [{ from: 420, to: 300, seconds: 0.1, volume: 0.09, type: 'triangle' }],
  heal: [{ from: 520, to: 660, seconds: 0.2, volume: 0.08 }],
  gold: [
    { from: 1250, seconds: 0.1, volume: 0.07 },
    { from: 1650, seconds: 0.18, volume: 0.07, delay: 0.07 },
  ],
  /* The overtones of a bell */
  bell: [1, 2.01, 2.76, 4.1].map((overtone, i) => ({
    from: 196 * overtone,
    seconds: 2.4 / (i + 1),
    volume: 0.17 / (i + 1),
  })),
  tide: [{ from: 110, to: 240, seconds: 1.1, volume: 0.15 }],
  card: [{ from: 700, to: 420, seconds: 0.05, volume: 0.05, type: 'triangle' }],
  death: [{ from: 220, to: 45, seconds: 0.5, volume: 0.05, type: 'sawtooth' }],
};
export const sound = (kind: EffectKind | 'card') => SOUNDS[kind]?.forEach(tone);
