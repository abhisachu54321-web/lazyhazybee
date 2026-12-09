# lazyhazybee virtual gallery

Install with `npm install`, run `npm run dev`, and build with `npm run build`. Node.js 20.19+ or 22.12+ is required by Vite 7. The current build is a scroll-driven 3D gallery with an artwork viewer; the intro screen and WebGL fallback have not yet been implemented.

## Processing artwork
The originals are in `uploads/` and are not modified by the processing script. For a new collection, place source images in `artist-images/` (or supply a directory as the script argument). Install the script dependency with `python3 -m pip install -r scripts/requirements.txt`, then run:

```sh
python3 scripts/process-artworks.py                 # artist-images/, or uploads/ if absent
python3 scripts/process-artworks.py /path/to/images # explicit source directory
```

The script reads every supported image, handles EXIF orientation, preserves the entire image and its aspect ratio, produces optimized WebP thumbnails (longest side ≤1024px) and full images (longest side ≤2400px), and writes `src/data/artworkManifest.json`. It reports dimensions and sizes; originals are never overwritten. Re-run it after adding or removing images, then rebuild. Stale generated WebPs are removed from the two derivative directories. Source names are sanitized, and collisions stop the script. `src/data/artworks.ts` derives frames and layout from the manifest; the corridor and camera track grow when more wall space is required.

## Navigation
Use native page scroll or touch to walk. In development, press **D** for the camera debug display. Path control points, scroll height and damping are in `src/lib/cameraPath.ts`. Artwork thumbnails load within 15m and unload beyond 17m. The viewer loads a separate full-size image only on opening. Use the keyboard-accessible artwork list, Tab, Escape and arrow keys to navigate the viewer.
