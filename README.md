# lazyhazybee virtual gallery

## M1: static room
Install with `npm install`, run `npm run dev`, and build with `npm run build`. This milestone is a real static Three.js scene; navigation, artwork, intro and fallback are not yet implemented. In development, press **D** to toggle the camera debug overlay and the position (terracotta) and target (teal) curves. Control points and future scroll/damping constants are in `src/lib/cameraPath.ts`. Scene dimensions use metres.

## Artwork placeholders
Run `node scripts/generate-artworks.mjs` to recreate the 14 local SVG placeholders. Metadata and all replaceable paths are in `src/data/artworks.ts`; each path is marked `// REPLACE WITH REAL ARTWORK`. Replace each thumbnail and full path with locally stored original images, preserving the frame aspect ratio. Recommended thumbnail size is at most 1024px on the longest edge; full images can be up to 2400px. M2 uses the same small local SVG for both paths; full-size images will load only when the future detail modal opens.

## M3: scroll walk
Use native page scroll or touch to walk. `SCROLL_TRACK_VH`, `CAMERA_DAMPING`, and the paired metre-scale control points live in `src/lib/cameraPath.ts`. In development, press **D** for raw/damped progress, the live camera and target, the thumbnail count, and both path lines. Scroll position is stored per path in session storage for reload/back-forward restoration; resize preserves the normalized position. The current thumbnail window loads within 10m and unloads beyond 12m.

Vite 7 requires Node.js 20.19+ or 22.12+.
