import fs from 'fs';
import path from 'path';

// Tiny 1-second silent MP3 in base64
const SILENT_MP3_BASE64 = 'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU2LjM2LjEwMAAAAAAAAAAAAAAA//OEAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAEAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDV1dXV1dXV1dXV1dXV1dXV1dXV1dXV1dXV6urq6urq6urq6urq6urq6urq6urq6urq6v////////////////////////////////8AAAAATGF2YzU2LjQxAAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//MUZAAAAAGkAAAAAAAAA0gAAAAATEFN//MUZAMAAAGkAAAAAAAAA0gAAAAARTMu//MUZAYAAAGkAAAAAAAAA0gAAAAAOTku//MUZAkAAAGkAAAAAAAAA0gAAAAANVVV';
const mp3Buffer = Buffer.from(SILENT_MP3_BASE64, 'base64');

// Tiny 1x1 black PNG in base64
const TINY_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const pngBuffer = Buffer.from(TINY_PNG_BASE64, 'base64');

const songsDir = path.join('public', 'songs');
const imagesDir = path.join('public', 'images');

if (!fs.existsSync(songsDir)) {
  fs.mkdirSync(songsDir, { recursive: true });
}
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Production-safe filenames mapped to their song IDs
const songFileNames = {
  s1: 'midnight-dreams.mp3',
  s2: 'neon-lights.mp3',
  s3: 'golden-hour.mp3',
  s4: 'street-hustle.mp3',
  s5: 'ocean-drive.mp3',
  s6: 'broken-strings.mp3',
  s7: 'lost-in-bass.mp3',
  s8: 'velvet-sky.mp3',
  s9: 'thunder-road.mp3',
  s10: 'blue-lagoon.mp3',
  s11: 'fire-and-ice.mp3',
  s12: 'trap-nation.mp3',
  s13: 'sunrise-melody.mp3',
  s14: 'digital-love.mp3',
  s15: 'gravity-pull.mp3',
  s16: 'night-owl.mp3',
  s17: 'rebel-yell.mp3',
  s18: 'smooth-jazz.mp3',
  s19: 'planet-b.mp3',
  s20: 'summer-rain.mp3',
  s21: 'sitare.mp3',
  s22: 'kesariya.mp3',
  s23: 'tum-hi-ho.mp3',
  s24: 'channa-mereya.mp3',
  s25: 'raabta.mp3',
};

// Generate valid MP3 files and JPG cover artwork for all 25 tracks
Object.entries(songFileNames).forEach(([id, filename]) => {
  const songPath = path.join(songsDir, filename);
  fs.writeFileSync(songPath, mp3Buffer);

  const imageName = filename.replace('.mp3', '.jpg');
  const imagePath = path.join(imagesDir, imageName);
  fs.writeFileSync(imagePath, pngBuffer);
});

console.log('Successfully generated all 25 production-safe MP3 files in public/songs/');
console.log('Successfully generated all 25 production-safe JPG cover images in public/images/');
