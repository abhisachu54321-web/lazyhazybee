import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { artworks, type Artwork } from '../../data/artworks';
import { cameraMotion } from '../../lib/cameraMotion';

export default function ArtworkModal({artwork, onClose, onSelect, returnFocus}:{artwork:Artwork;onClose:()=>void;onSelect:(a:Artwork)=>void;returnFocus:HTMLElement|null}) {
 const dialog=useRef<HTMLDivElement>(null); const close=useRef<HTMLButtonElement>(null);
 const [imageStatus,setImageStatus]=useState<'loading'|'loaded'|'error'>('loading'); const [attempt,setAttempt]=useState(0);
 const index=artworks.findIndex(a=>a.id===artwork.id);
 useEffect(()=>{setImageStatus('loading');setAttempt(0);},[artwork.id]);
 useLayoutEffect(()=>{
  const previous=returnFocus;
  const y=window.scrollY;const body=document.body;const oldOverflow=body.style.overflow;const root=document.documentElement;const oldRootOverflow=root.style.overflow;
  cameraMotion.locked=true;cameraMotion.progress=cameraMotion.damped;body.style.overflow='hidden';root.style.overflow='hidden';close.current?.focus();
  return ()=>{body.style.overflow=oldOverflow;root.style.overflow=oldRootOverflow;window.scrollTo(0,y);cameraMotion.locked=false;previous?.focus({preventScroll:true});};
 },[]);
 useEffect(()=>{
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){event.preventDefault();onClose();return;}
   if(event.key==='ArrowRight'){event.preventDefault();onSelect(artworks[(index+1)%artworks.length]);return;}
   if(event.key==='ArrowLeft'){event.preventDefault();onSelect(artworks[(index-1+artworks.length)%artworks.length]);return;}
   if(event.key==='Tab'){
    const nodes=Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')??[]);
    if(!nodes.length){event.preventDefault();return;}
    const first=nodes[0],last=nodes[nodes.length-1];
    if(event.shiftKey && (document.activeElement===first || !dialog.current?.contains(document.activeElement))){event.preventDefault();last.focus();}
    else if(!event.shiftKey && (document.activeElement===last || !dialog.current?.contains(document.activeElement))){event.preventDefault();first.focus();}
   }
  };window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);
 },[index,onClose,onSelect]);
 return <div className="modal-backdrop" onPointerDown={e=>{if(e.target===e.currentTarget)onClose();}}>
  <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="artwork-title" aria-describedby="artwork-description" className="art-modal">
   <div className="modal-top flex items-center justify-between"><span>LAZYHAZYBEE · THE COLLECTION</span><button ref={close} className="close-modal" onClick={onClose} aria-label="Close artwork">Close <span aria-hidden="true">×</span></button></div>
   <div className="modal-content"><div className="modal-image-wrap relative flex items-center justify-center">
    {imageStatus==='loading' && <span className="image-message" role="status">Loading artwork…</span>}
    {imageStatus==='error' && <div className="image-message" role="alert">Unable to load this artwork.<br/><button onClick={()=>{setImageStatus('loading');setAttempt(v=>v+1);}}>Try again</button></div>}
    <img key={`${artwork.id}-${attempt}`} src={attempt ? `${artwork.fullSrc}${artwork.fullSrc.includes('?')?'&':'?'}retry=${attempt}` : artwork.fullSrc} alt={`${artwork.title} — placeholder artwork`} onLoad={()=>setImageStatus('loaded')} onError={()=>setImageStatus('error')} style={{visibility:imageStatus==='loaded'?'visible':'hidden'}}/>
   </div><div className="modal-details"><div className="modal-count">ARTWORK {String(index+1).padStart(2,'0')} / {artworks.length}</div><h2 id="artwork-title">{artwork.title}</h2><p className="modal-meta">{artwork.medium} <span>·</span> {artwork.year}</p><p id="artwork-description" className="modal-description">{artwork.description}</p><div className="modal-navigation flex justify-between"><button onClick={()=>onSelect(artworks[(index-1+artworks.length)%artworks.length])} aria-label="Previous artwork">← <span>Previous</span></button><button onClick={()=>onSelect(artworks[(index+1)%artworks.length])} aria-label="Next artwork"><span>Next</span> →</button></div></div></div>
  </div>
 </div>;
}
