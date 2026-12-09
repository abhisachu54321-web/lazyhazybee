#!/usr/bin/env python3
"""Generate deterministic local WebP derivatives and a dimension manifest.
Usage: python scripts/process-artworks.py [source-directory]
Defaults to artist-images/ when present, otherwise uploads/. Originals are untouched.
Requires Pillow (pip install -r scripts/requirements.txt).
"""
from pathlib import Path
from PIL import Image, ImageOps
import json, re, sys

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else root / ('artist-images' if (root / 'artist-images').is_dir() else 'uploads')
if source == (root / 'public' / 'artworks').resolve() or (root / 'public' / 'artworks').resolve() in source.parents:
 raise SystemExit('Source must not be inside public/artworks; originals are never modified.')
if not source.is_dir(): raise SystemExit(f'Image directory not found: {source}')
paths = sorted(p for p in source.iterdir() if p.is_file() and p.suffix.lower() in {'.jpg','.jpeg','.png','.webp','.tif','.tiff','.bmp'})
if not paths: raise SystemExit(f'No supported images in {source}')
out = root / 'public' / 'artworks'
thumb = out / 'thumbs'; full = out / 'full'
thumb.mkdir(parents=True, exist_ok=True); full.mkdir(parents=True, exist_ok=True)
entries=[]; used=set()
for p in paths:
 name = re.sub(r'[^a-z0-9]+', '-', p.stem.lower()).strip('-') or 'artwork'
 if name in used: raise SystemExit(f'Filename collision after sanitization: {p.name}')
 used.add(name)
 with Image.open(p) as original:
  image = ImageOps.exif_transpose(original).convert('RGB')
  w,h=image.size
  outputs=[]
  for folder,limit,quality in [(thumb,1024,82),(full,2400,88)]:
   copy=image.copy(); copy.thumbnail((limit,limit), Image.Resampling.LANCZOS)
   target=folder / (name+'.webp'); copy.save(target,'WEBP',quality=quality,method=6)
   outputs.append((copy.size,target.stat().st_size))
  print(f'{p.name}: original {w}x{h} ({p.stat().st_size:,} bytes) -> thumbnail {outputs[0][0][0]}x{outputs[0][0][1]} ({outputs[0][1]:,} bytes); full {outputs[1][0][0]}x{outputs[1][0][1]} ({outputs[1][1]:,} bytes)')
  entries.append({'id':name,'width':w,'height':h,'thumbSrc':f'/artworks/thumbs/{name}.webp','fullSrc':f'/artworks/full/{name}.webp'})
# Remove only stale generated WebP derivatives, never files in the source folder.
for folder in (thumb, full):
 for p in folder.glob('*.webp'):
  if p.stem not in used: p.unlink()
manifest = root / 'src' / 'data' / 'artworkManifest.json'
manifest.write_text(json.dumps(entries,indent=2)+'\n',encoding='utf-8')
print(f'Generated {len(entries)} entries in {manifest.relative_to(root)}')
