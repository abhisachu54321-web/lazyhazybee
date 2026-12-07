# Implementation Plan — lazyhazybee virtual gallery

**Status:** Awaiting approval. No application code has been written.

## Goal and priorities
Build a real, navigable WebGL museum, prioritizing (1) actual 3D geometry, (2) smooth native-scroll camera travel, and (3) individually clickable artwork. Use restrained ivory museum styling and locally generated placeholder artwork. Nice-to-haves will be simplified before these core requirements are compromised.

## Starting point and dependencies
The workspace is empty. Scaffold Vite + React + TypeScript and pin mutually compatible versions of React, React DOM, three, @react-three/fiber, @react-three/drei, GSAP, Tailwind CSS, Vite, and their required types/tooling. Install local fontsource serif and sans fonts. Check `npm ls` and peer dependency output after installation; resolve conflicts rather than ignoring them. Use a Vite production build compatible with Vercel's standard zero-config deployment; add `vercel.json` only if a real routing requirement makes it necessary.

## Proposed structure
```text
public/artworks/                 # locally generated thumbnail and full placeholders
scripts/generate-artworks.*      # reproducible local placeholder generation
src/
  components/
    scene/                      # Canvas, room geometry, frames, camera and lighting
    ui/                         # intro, controls, modal, fallback and accessible list
  data/artworks.ts              # typed, single source of artwork metadata
  hooks/                        # scroll, motion, media and WebGL lifecycle hooks
  lib/                          # camera path, quality tiers, utilities
  styles/                       # Tailwind and global overlay styles
  App.tsx
  main.tsx
README.md
```

## Architecture
- A fixed, full-screen R3F Canvas sits behind a native 600–800vh scroll track; no wheel/touch interception or scroll hijacking. GSAP ScrollTrigger writes normalized progress into a mutable ref. `useFrame` reads and damps that ref without React scroll-state updates. Resize, refresh and scroll restoration must preserve consistent progress.
- The museum uses simple actual meshes for corridor walls, a curved wall section, a wider turning hall, floor, ceiling, skirting, bench, labels and light fixtures. Warm ambient/hemisphere lighting, limited spotlights and baked-looking contact shadows support a quiet ivory palette. Desktop reflections are optional and quality-gated; mobile uses a cheaper floor treatment. Repeated elements can be instanced where useful.
- Define an `Artwork` interface and 12–14 varied sample entries in `src/data/artworks.ts`, including transforms and thumbnail/full paths. Generate clearly labeled images locally and mark replaceable image paths with `// REPLACE WITH REAL ARTWORK`. Frames have varied aspect ratios and black, oak or white borders, mats, depth and contact shadows. Thumbnail textures use sRGB, mipmaps and capped anisotropy; load only within a camera-distance window, and release resources appropriately. Full images load only in the modal.
- Pointer-down/up timing and movement thresholds distinguish clicks from touch or scroll gestures. The accessible modal traps focus, supports Escape and backdrop close, and restores focus and the exact scroll position on close. A text-only artwork list makes all works reachable without interacting with WebGL.
- The intro overlays a scene that is preparing behind it; its button remains disabled until the initial visible scene assets are ready, or presents an actionable error. Enter unlocks scroll after a roughly 1.5-second transition, shortened or skipped for reduced motion. A small hint disappears after the first scroll.
- Responsive quality tiers cap DPR, reduce costly effects on mobile/low-power devices and step down using PerformanceMonitor. Rendering is paused when hidden or when the modal is open where safe, with invalidation/resumption handled explicitly. Respect reduced motion.
- Detect unavailable WebGL and handle context loss/restoration. A friendly Canvas error boundary offers retry; both failures expose an accessible 2D grid backed by the same data and modal. Avoid a retry loop on repeated failures.

## Camera path design
- Lay out a long initial corridor opening into a wider hall, with a gentle turn toward a final gallery section. Define a CatmullRomCurve3 for camera positions and a second curve for look targets; sample both with `getPointAt` and damp the shared progress before sampling so the pose is a deterministic function of progress in both directions. Orient the camera toward the target and keep it at a comfortable eye height.
- Block out the walkable envelope and artwork positions together. Inspect 0%, 25%, 50%, 75%, and 100% on desktop, plus mobile/tablet aspect ratios, adjusting walls and curves to avoid geometry clipping. Ensure the end and reversed walk are continuous, without resetting the scroll position.
- A shared arc-length parameter does not guarantee equal angular velocity for two different curves; tune look targets by inspection to avoid abrupt turns. Pausing, modal closure and resizing must not cause the pose to jump.

## Milestones and verification gates
1. **M1 — Scaffold and static room.** Install and check dependencies; build a real static room with walls, floor, ceiling, a curved section, lighting and a test camera. Verify the build and browser scene before continuing.
2. **M2 — Frames and local artwork.** Generate 12–14 placeholders, define typed data, create varied 3D frames and labels, and implement thumbnail loading policy. Verify placements, local loading and visual variety in the browser.
3. **M3 — Scroll camera.** Add native scroll track, ScrollTrigger ref, damped path and gentle turn. Verify forward/reverse travel and all five specified scroll positions, including clipping checks.
4. **M4 — Artwork interaction.** Add pointer gesture thresholds, hover feedback, shared modal, focus management and exact scroll restoration. Verify every artwork's mapping and representative mouse/touch/drag scenarios.
5. **M5 — Intro and loading/error states.** Add preload indicator, transition, scroll lock/hint and actionable loading errors. Verify entrance and transitions without camera reset.
6. **M6 — Mobile, accessibility and fallback.** Add quality tiers, reduced motion, context handling, error boundary, 2D fallback and screen-reader list. Verify 390×844, a tablet viewport, reduced motion, touch and simulated WebGL failure.
7. **M7 — Final audit.** Run production build and dependency checks; inspect browser console and performance; measure gzipped production chunks and warn if the main chunk exceeds about 1 MB. Capture representative screenshots or recordings and document results, limitations and real-image replacement instructions.

After each milestone, verify what is actually available to test and report passes and failures before proceeding. Use browser automation/screenshots where the environment supports it; do not claim browser verification if it cannot be performed. Record any compromises or unfinished items explicitly.

## Risks and trade-offs
- Reflection and shadow effects may be expensive on mobile; simplify or disable them before reducing usability or core navigation.
- Browser WebGL support in automated environments can differ from user devices; report the actual test environment and distinguish simulation from hardware verification.
- Lazy texture loading, entrance locking, modal scroll locking and demand rendering interact with scroll restoration; verify these transitions explicitly, not just in isolation.
- Locally generated samples are placeholders, not the artist's actual work. The README will explain thumbnail sizes up to 1024px and modal images up to 2400px, preserving artwork aspect ratios.
