import { CatmullRomCurve3, Vector3 } from 'three';
import { CORRIDOR_EXTRA } from '../data/artworks';

// All coordinates are metres, at eye height. Each row pairs a camera position
// with an independently sampled look-target point. Edit the walk here only.
export const CAMERA_PATH_POINTS = [
  { position: [0, 1.6, 7],      target: [0, 1.6, -3] },       // Entrance, down the corridor
  { position: [0, 1.6, 3],      target: [-0.65, 1.6, -7] },  // Gentle glance left
  { position: [0, 1.6, -2],     target: [0.65, 1.6, -11] },  // Then right
  { position: [0, 1.6, -7],     target: [1.0, 1.6, -15] }, // Approach the hall
  { position: [0, 1.6, -12],    target: [3.0, 1.6, -17] },   // Cross the hall threshold
  { position: [0.5, 1.6, -15],  target: [3.2, 1.6, -18.5] },     // Bend right, before the bench
  { position: [1.45, 1.6, -16.5], target: [4.2, 1.6, -19.5] },   // Pass the bench on its right
  { position: [1.7, 1.6, -17.35],  target: [4.7, 1.6, -20] }, // Continue the turn
  { position: [1.8, 1.6, -17.75], target: [4.85, 1.6, -20.05] }, // Ease the final look
  { position: [1.9, 1.6, -18.1],target: [4.985, 1.6, -20.25] }, // Finish toward the hall collection
] as const;

export const SCROLL_TRACK_VH = 700 + CORRIDOR_EXTRA * 18; // Native page scroll height; change in one place.
export const CAMERA_DAMPING = 0.1; // Lerp factor at 60fps; adjusted for frame time.
const shifted = CAMERA_PATH_POINTS.map((p, i) => ({
 position: new Vector3(p.position[0],p.position[1],p.position[2]-(i>=4 ? CORRIDOR_EXTRA : 0)),
 target: new Vector3(p.target[0],p.target[1],p.target[2]-(i>=4 ? CORRIDOR_EXTRA : 0)),
}));
if (CORRIDOR_EXTRA > 0) shifted.splice(4,0,{position:new Vector3(0,1.6,-7-CORRIDOR_EXTRA),target:new Vector3(1,1.6,-15-CORRIDOR_EXTRA)});
export const positionCurve = new CatmullRomCurve3(shifted.map(p => p.position));
export const targetCurve = new CatmullRomCurve3(shifted.map(p => p.target));
