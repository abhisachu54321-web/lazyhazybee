import manifest from './artworkManifest.json';

export interface Artwork {
  id: string; thumbSrc: string; fullSrc: string;
  width: number; height: number;
  position: [number, number, number]; rotation: [number, number, number];
}
// The final two works occupy the straight right hall wall. Additional works
// extend the corridor, rather than crowding the walls or the curved section.
export const HALL_COUNT = Math.min(2, Math.floor(manifest.length / 2));
export const CORRIDOR_COUNT = manifest.length - HALL_COUNT;
export const CORRIDOR_EXTRA = Math.max(0, (Math.ceil(CORRIDOR_COUNT / 2) - 6) * 2.6);
const MAT_AND_BORDER = 0.09; // metres on each side of the actual image
export const artworks: Artwork[] = manifest.map((image, index) => {
 const ratio = image.width / image.height;
 const imageH = Math.min(0.88, 1.02 / ratio);
 const imageW = imageH * ratio;
 const width = imageW + MAT_AND_BORDER * 2;
 const height = imageH + MAT_AND_BORDER * 2;
 const isHall = index >= CORRIDOR_COUNT;
 const y = 1.53 + [0,0.05,0.02,0.07][index % 4];
 if (isHall) {
  const hallIndex = index - CORRIDOR_COUNT;
  return {id:image.id,thumbSrc:image.thumbSrc,fullSrc:image.fullSrc,width,height,
   position:[4.985,y,-16 - CORRIDOR_EXTRA - hallIndex*4],rotation:[0,-Math.PI/2,0]};
 }
 const side = index % 2; const slot = Math.floor(index / 2);
 const countOnWall = Math.ceil((CORRIDOR_COUNT - side) / 2);
 // A minimum 2.6m centre spacing for a maximum 1.2m-wide frame.
 const z = countOnWall <= 1 ? -3-CORRIDOR_EXTRA/2 : 4 - slot*(14+CORRIDOR_EXTRA)/(countOnWall-1);
 return {id:image.id,thumbSrc:image.thumbSrc,fullSrc:image.fullSrc,width,height,
  position:[side ? 1.735 : -1.735,y,z],rotation:[0,side ? -Math.PI/2 : Math.PI/2,0]};
});
