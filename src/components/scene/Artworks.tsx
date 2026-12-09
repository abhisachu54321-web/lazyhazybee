import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { CanvasTexture, LinearMipmapLinearFilter, SRGBColorSpace, Texture, TextureLoader, Vector3, Group } from 'three';
import { artworks, type Artwork } from '../../data/artworks';

// Load when closer than 15m, release after moving beyond 17m. Avoid boundary thrashing.
export const THUMB_LOAD_DISTANCE = 15;
export const THUMB_UNLOAD_DISTANCE = 17;
export const loadedThumbnailCount = { current: 0 };

function Frame({artwork, shadow, onOpen, index}: {artwork:Artwork; shadow: Texture; index:number; onOpen:(a:Artwork,returnFocus:HTMLElement|null)=>void}) {
 const [hover,setHover]=useState(false);
 const press=useRef<{x:number;y:number;time:number;scroll:number;id:number;moved:boolean;focus:HTMLElement|null}|null>(null);
 useEffect(()=>{
  const move=(e:PointerEvent)=>{const p=press.current;if(p && p.id===e.pointerId && Math.hypot(e.clientX-p.x,e.clientY-p.y)>=8)p.moved=true;};
  const cancel=()=>{if(press.current)press.current.moved=true;};
  window.addEventListener('pointermove',move,{passive:true});window.addEventListener('scroll',cancel,{passive:true});window.addEventListener('wheel',cancel,{passive:true});window.addEventListener('pointercancel',cancel,{passive:true});
  return ()=>{window.removeEventListener('pointermove',move);window.removeEventListener('scroll',cancel);window.removeEventListener('wheel',cancel);window.removeEventListener('pointercancel',cancel);document.body.style.cursor='';};
 },[]);
 const down=(e:ThreeEvent<PointerEvent>)=>{e.stopPropagation();const n=e.nativeEvent;press.current={x:n.clientX,y:n.clientY,time:performance.now(),scroll:window.scrollY,id:n.pointerId,moved:false,focus:document.activeElement instanceof HTMLElement ? document.activeElement : null};if(n.pointerType!=='mouse')(e.target as EventTarget & {setPointerCapture:(id:number)=>void}|null)?.setPointerCapture(n.pointerId);};
 const up=(e:ThreeEvent<PointerEvent>)=>{e.stopPropagation();const n=e.nativeEvent,p=press.current;press.current=null;if(p && p.id===n.pointerId && !p.moved && Math.hypot(n.clientX-p.x,n.clientY-p.y)<8 && performance.now()-p.time<300 && Math.abs(window.scrollY-p.scroll)<1){const id=e.eventObject.userData.artworkId as string|undefined;const selected=id ? artworks.find(item=>item.id===id) : undefined;if(selected)onOpen(selected,p.focus);}if(n.pointerType!=='mouse'){const target=e.target as EventTarget & {hasPointerCapture:(id:number)=>boolean;releasePointerCapture:(id:number)=>void}|null;if(target?.hasPointerCapture(n.pointerId))target.releasePointerCapture(n.pointerId);}};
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
 const w=artwork.width,h=artwork.height; const border=0.035;const mat=0.055;
 const frameColor=['#252620','#a88761','#d8d2c6'][index%3];
 return <group name={`artwork-${artwork.id}`} userData={{artworkId:artwork.id}} ref={group} position={artwork.position} rotation={artwork.rotation} onPointerDown={down} onPointerUp={up} onPointerOver={e=>{if(e.nativeEvent.pointerType==='mouse'){e.stopPropagation();setHover(true);document.body.style.cursor='pointer';}}} onPointerOut={e=>{if(e.nativeEvent.pointerType==='mouse'){setHover(false);document.body.style.cursor='';}}}>
  {hover && <mesh position={[0,0,0.081]}><planeGeometry args={[w,h]}/><meshBasicMaterial color="#fffaf0" transparent opacity={0.10} depthWrite={false}/></mesh>}
  {/* Soft shadow plane and recessed back provide physical depth. */}
  <mesh position={[0,-0.008,0.002]}><planeGeometry args={[w+0.05,h+0.05]}/><meshBasicMaterial map={shadow} transparent opacity={index%3 === 2 ? 0.5 : 0.3} depthWrite={false}/></mesh>
  <mesh position={[0,0,0.04]} castShadow><boxGeometry args={[w,h,0.065]}/><meshStandardMaterial color={frameColor} roughness={0.8}/></mesh>
  <mesh position={[0,0,0.074]}><planeGeometry args={[w-border*2,h-border*2]}/><meshStandardMaterial color="#f4f0e5" roughness={1}/></mesh>
  <mesh name={`image-${artwork.id}`} position={[0,0,0.077]}><planeGeometry args={[w-2*(border+mat),h-2*(border+mat)]}/>{texture ? <meshBasicMaterial map={texture} toneMapped={false}/> : <meshStandardMaterial color="#d5cfc2"/>}</mesh>
 </group>;
}
export default function Artworks({onOpen}:{onOpen:(a:Artwork,returnFocus:HTMLElement|null)=>void}){
 const shadow = useMemo(()=>{const c=document.createElement('canvas');c.width=256;c.height=256;const ctx=c.getContext('2d')!;ctx.shadowColor='rgba(54,49,43,0.7)';ctx.shadowBlur=16;ctx.fillStyle='rgba(54,49,43,0.45)';ctx.fillRect(19,19,218,218);return new CanvasTexture(c);},[]);
 useEffect(()=>()=>shadow.dispose(),[shadow]);
 return <>{artworks.map((a,index)=><Frame key={a.id} artwork={a} shadow={shadow} onOpen={onOpen} index={index}/>)}</>;
}
