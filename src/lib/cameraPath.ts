import { CatmullRomCurve3, Vector3 } from 'three';

// All dimensions are metres. Edit these paired positions and look targets together.
// The path is previewed in the dev-only debug view; scroll driving arrives in M3.
export const CAMERA_PATH_POINTS = [
  { position: [0, 1.6, 7], target: [0, 1.65, -3] }, // Entrance: straight down the corridor
  { position: [0, 1.6, 0], target: [0, 1.65, -10] }, // Mid corridor
  { position: [0, 1.6, -9], target: [0.4, 1.65, -18] }, // Approach the open hall
  { position: [0.5, 1.6, -15], target: [3.8, 1.65, -21] }, // Begin the gentle right turn
  { position: [2.8, 1.6, -19], target: [4.8, 1.65, -22] }, // Hall: look toward the right wall
] as const;

export const SCROLL_TRACK_VH = 700; // Applied in M3; native scroll, no input trapping.
export const CAMERA_DAMPING = 0.1; // Per-frame reference lerp; frame-rate adjustment in M3.
export const positionCurve = new CatmullRomCurve3(CAMERA_PATH_POINTS.map(p => new Vector3(...p.position)));
export const targetCurve = new CatmullRomCurve3(CAMERA_PATH_POINTS.map(p => new Vector3(...p.target)));
