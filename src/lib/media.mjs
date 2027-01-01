import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Only assets approved for public display belong here and in public/media.
const approved = new Set([
  'world-800.webp', 'world-1600.webp',
  'ecology-800.webp', 'ecology-1400.webp',
  'tiger.jpg', 'tiger.mp4',
  'world-input-a.webp', 'world-input-b.webp',
  'swallow.jpg', 'swallow.mp4',
  'behaviour-sound.jpg', 'behaviour-sound.mp4', 'behaviour-sound.en.vtt',
]);
export function hasAsset(name) {
  return approved.has(name) && existsSync(resolve('public/media', name));
}
export function hasVideo(name) { return hasAsset(`${name}.mp4`) && hasAsset(`${name}.jpg`); }
