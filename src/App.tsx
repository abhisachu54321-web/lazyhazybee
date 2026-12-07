import { useEffect, useRef, useState } from 'react';
import Gallery from './components/scene/Gallery';
import { useGalleryScroll } from './hooks/useGalleryScroll';
import { SCROLL_TRACK_VH } from './lib/cameraPath';

export default function App() {
 const [debug,setDebug] = useState(false);
 const track = useRef<HTMLElement>(null);
 const info = useRef<HTMLPreElement>(null);
 useGalleryScroll(track);
 useEffect(() => { if (!import.meta.env.DEV) return; const onKey=(e:KeyboardEvent)=> { if (e.key.toLowerCase()==='d' && !e.repeat && !(e.target instanceof HTMLInputElement)) setDebug(v=>!v); }; window.addEventListener('keydown', onKey); return ()=>window.removeEventListener('keydown',onKey); }, []);
 return <main className="gallery-shell">
   <div className="canvas-wrap"><Gallery debug={debug} debugInfo={info}/></div>
   <section ref={track} className="scroll-track" style={{height:`${SCROLL_TRACK_VH}vh`}} aria-label="Scroll to walk through the gallery"/>
   <header className="site-header"><div className="wordmark">lazyhazybee<span className="wordmark-dot">.</span></div><div className="header-right"><span className="header-line"/>THE VIRTUAL GALLERY</div></header>
   <div className="scroll-hint">SCROLL TO WALK <span>↓</span></div>
   <div className="bottom-bar"><span>AN ARTIST'S WORLD, IN PROGRESS</span><span className="bottom-right">MILESTONE 03 <span className="bottom-separator">/</span> THE WALK</span></div>
   {import.meta.env.DEV && debug && <aside className="debug" aria-label="Camera path debug"><strong>CAMERA DEBUG · D TO CLOSE</strong><pre ref={info}/><div><span className="red">●</span> position curve &nbsp; <span className="teal">●</span> target curve</div></aside>}
 </main>;
}
