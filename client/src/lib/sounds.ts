let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

function playTone(frequency: number, duration: number, volume: number, type: OscillatorType = "sine") {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

export function playStartSound(volume: number) {
  playTone(523.25, 0.15, volume * 0.4, "sine");
  setTimeout(() => playTone(659.25, 0.15, volume * 0.4, "sine"), 100);
  setTimeout(() => playTone(783.99, 0.2, volume * 0.5, "sine"), 200);
}

export function playStopSound(volume: number) {
  playTone(783.99, 0.15, volume * 0.4, "sine");
  setTimeout(() => playTone(523.25, 0.3, volume * 0.4, "sine"), 120);
}

export function playCompleteSound(volume: number) {
  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.25, volume * 0.5, "sine"), i * 150);
  });
  setTimeout(() => {
    playTone(1046.50, 0.5, volume * 0.6, "triangle");
  }, notes.length * 150);
}

export function playReminderSound(volume: number) {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      playTone(880, 0.15, volume * 0.5, "sine");
      setTimeout(() => playTone(1174.66, 0.2, volume * 0.5, "sine"), 100);
    }, i * 400);
  }
}

export function playClickSound(volume: number) {
  playTone(1200, 0.05, volume * 0.15, "square");
}

export function playTickSound(volume: number) {
  const ctx = getAudioContext();
  const bufferSize = ctx.sampleRate * 0.02;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
  }
  const source = ctx.createBufferSource();
  const gainNode = ctx.createGain();
  source.buffer = buffer;
  source.connect(gainNode);
  gainNode.connect(ctx.destination);
  gainNode.gain.setValueAtTime(volume * 0.05, ctx.currentTime);
  source.start();
}
