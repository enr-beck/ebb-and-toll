/* All sounds are made here, there are no files: the sea in the background, and short tones. */
import type { EffectKind } from './rules.ts';

let context: AudioContext | null = null;
let sea: GainNode | null = null;
let isOn = false;

/* Four seconds of noise that swell like waves, again and again */
function startSea(audio: AudioContext) {
  const buffer = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate);
  const data = buffer.getChannelData(0);
  let value = 0;
  for (let i = 0; i < data.length; i++) {
    value = (value + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = value * 3.5 * Math.min(1, i / 4000, (data.length - i) / 4000);
  }
  const noise = new AudioBufferSourceNode(audio, { buffer, loop: true });
  const waves = new GainNode(audio, { gain: 0.6 });
  const swell = new OscillatorNode(audio, { frequency: 0.11 });
  const volume = new GainNode(audio);
  swell.connect(new GainNode(audio, { gain: 0.35 })).connect(waves.gain);
  noise.connect(waves).connect(volume).connect(audio.destination);
  noise.start();
  swell.start();
  return volume;
}

/* Browsers only allow sounds after a click, so this is called with every one. */
export function useSound(on: boolean) {
  isOn = on;
  if (!on) {
    if (sea) sea.gain.value = 0;
    return;
  }
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') void context.resume();
    sea ??= startSea(context);
    sea.gain.value = 0.1;
  } catch {
    context = null;
  }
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
  if (!context || !isOn) return;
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
