// Generates the notification beep asset if it is missing.
// The original .wav was never committed to the repository, so a fresh
// clone could not bundle. This keeps `npm install` self-contained.
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'assets', 'sound', 'mixkit-retro-game-notification-212.wav');
if (!fs.existsSync(out)) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const sr = 44100, dur = 0.25, n = Math.floor(sr * dur);
  const data = Buffer.alloc(44 + n * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + n * 2, 4); data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
  data.writeUInt32LE(sr, 24); data.writeUInt32LE(sr * 2, 28); data.writeUInt16LE(2, 32);
  data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.round(12000 * Math.sin(2 * Math.PI * 880 * i / sr) * (1 - i / n));
    data.writeInt16LE(v, 44 + i * 2);
  }
  fs.writeFileSync(out, data);
}
