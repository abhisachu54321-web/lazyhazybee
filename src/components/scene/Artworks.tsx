import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CanvasTexture, LinearMipmapLinearFilter, SRGBColorSpace, Texture, TextureLoader, Vector3, Group } from 'three';
import { artworks, type Artwork } from '../../data/artworks';

// Load when closer than 10m, release after moving beyond 12m. Avoid boundary thrashing.
export const THUMB_LOAD_DISTANCE = 10;
export const THUMB_UNLOAD_DISTANCE = 12;
export const loadedThumbnailCount = { current: 0 };

function Label({ artwork }: { artwork: Artwork }) {
 const tex = useMemo(() => {
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=200;
  const ctx=canvas.getContext('2d')!;ctx.fillStyle='#f6f3ed';ctx.fillRect(0,0,512,200);
  ctx.fillStyle='#24231f';ctx.font='bold 44px sans-serif';ctx.fillText(artwork.title,15,58,480);
  ctx.fillStyle='#4d4b43';ctx.font='38px sans-serif';ctx.fillText(artwork.medium,15,106,480);ctx.fillText(String(artwork.year),15,148);
  const t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;return t;
 },[artwork]);
 useEffect(()=>()=>tex.dispose(),[tex]);
 const curved=artwork.width<0.5; const labelW=curved ? 0.34 : 0.27;
 const offset=artwork.width/2+labelW/2+0.055;
 // On the curved wall, place and orient the label on its own tangent, rather
 // than extending a large flat label through the wall or floating it forward.
 const angle=curved ? offset/1.35 : 0;
 const x=curved ? 1.35*Math.sin(angle) : offset;
 const z=curved ? 1.35*(1-Math.cos(angle)) : 0.016;
 return <mesh position={[x,-artwork.height/2+0.09,z]} rotation={[0,-angle,0]}><planeGeometry args={[labelW,labelW*200/512]}/><meshBasicMaterial map={tex} toneMapped={false}/></mesh>;
}
function Frame({artwork, shadow}: {artwork:Artwork; shadow: Texture}) {
 const [near,setNear]=useState(false); const [texture,setTexture]=useState<Texture|null>(null);
 const nearRef=useRef(false); const clock=useRef(0); const group=useRef<Group>(null);
 const {gl}=useThree(); const world=useMemo(()=>new Vector3(),[]);
 useFrame(({camera},delta)=>{
  clock.current+=delta;if(clock.current<0.2)return;clock.current=0;
  if(!group.current)return;group.current.getWorldPosition(world);const distance=camera.position.distanceTo(world);
  const next=nearRef.current ? distance<THUMB_UNLOAD_DISTANCE : distance<THUMB_LOAD_DISTANCE;
  if(next!==nearRef.current){nearRef.current=next;setNear(next);}
 });
 useEffect(()=>{
  if(!near)return;let cancelled=false;let loaded:Texture|null=null;
  const loader=new TextureLoader();
  loader.load(artwork.thumbSrc,t=>{
   if(cancelled){t.dispose();return;}
   t.colorSpace=SRGBColorSpace;t.generateMipmaps=true;t.minFilter=LinearMipmapLinearFilter;
   t.anisotropy=Math.min(gl.capabilities.getMaxAnisotropy(),4);t.needsUpdate=true;loaded=t;loadedThumbnailCount.current++;setTexture(t);
  },undefined,err=>console.error(`Failed to load thumbnail ${artwork.id}`,err));
  return ()=>{cancelled=true;if(loaded){loaded.dispose();loadedThumbnailCount.current--;loaded=null;}setTexture(null);};
 },[near,artwork,gl]);
 const w=artwork.width,h=artwork.height; const border=artwork.width<0.5?0.018:0.035;const mat=artwork.width<0.5?0.018:0.055;
 const frameColor={black:'#252620',oak:'#a88761',white:'#d8d2c6'}[artwork.frame];
 return <group name={`artwork-${artwork.id}`} ref={group} position={artwork.position} rotation={artwork.rotation}>
  {/* Soft shadow plane and recessed back provide physical depth. */}
  <mesh position={[0,-0.008,0.002]}><planeGeometry args={[w+0.05,h+0.05]}/><meshBasicMaterial map={shadow} transparent opacity={artwork.frame === 'white' ? 0.5 : 0.3} depthWrite={false}/></mesh>
  <mesh position={[0,0,0.04]} castShadow><boxGeometry args={[w,h,0.065]}/><meshStandardMaterial color={frameColor} roughness={0.8}/></mesh>
  <mesh position={[0,0,0.074]}><planeGeometry args={[w-border*2,h-border*2]}/><meshStandardMaterial color="#f4f0e5" roughness={1}/></mesh>
  <mesh name={`image-${artwork.id}`} position={[0,0,0.077]}><planeGeometry args={[w-2*(border+mat),h-2*(border+mat)]}/>{texture ? <meshBasicMaterial map={texture} toneMapped={false}/> : <meshStandardMaterial color="#d5cfc2"/>}</mesh>
  <Label artwork={artwork}/>
 </group>;
}
export default function Artworks(){
 const shadow = useMemo(()=>{const c=document.createElement('canvas');c.width=256;c.height=256;const ctx=c.getContext('2d')!;ctx.shadowColor='rgba(54,49,43,0.7)';ctx.shadowBlur=16;ctx.fillStyle='rgba(54,49,43,0.45)';ctx.fillRect(19,19,218,218);return new CanvasTexture(c);},[]);
 useEffect(()=>()=>shadow.dispose(),[shadow]);
 return <>{artworks.map(a=><Frame key={a.id} artwork={a} shadow={shadow}/>)}</>;
}
