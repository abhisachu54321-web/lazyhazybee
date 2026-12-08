import { useEffect, useRef, useState } from 'react';
import Gallery from './components/scene/Gallery';
import ArtworkModal from './components/ui/ArtworkModal';
import { artworks, type Artwork } from './data/artworks';
import { useGalleryScroll } from './hooks/useGalleryScroll';
import { SCROLL_TRACK_VH } from './lib/cameraPath';

export default function App() {
 const [debug,setDebug] = useState(false);
 const [selected,setSelected] = useState<Artwork|null>(null);
 const returnFocus = useRef<HTMLElement|null>(null);
 const track = useRef<HTMLElement>(null);
 const info = useRef<HTMLPreElement>(null);
 useGalleryScroll(track);
 useEffect(() => { if (!import.meta.env.DEV) return; const onKey=(e:KeyboardEvent)=> { if (e.key.toLowerCase()==='d' && !e.repeat && !(e.target instanceof HTMLInputElement)) setDebug(v=>!v); }; window.addEventListener('keydown', onKey); return ()=>window.removeEventListener('keydown',onKey); }, []);
 return <main className="gallery-shell">
   <div className="canvas-wrap"><Gallery debug={debug} debugInfo={info} onOpen={(artwork,focus)=>{returnFocus.current=focus;setSelected(artwork);}}/></div>
   <section ref={track} className="scroll-track" style={{height:`${SCROLL_TRACK_VH}vh`}} aria-label="Scroll to walk through the gallery"/>
   <header className="site-header"><div className="wordmark">lazyhazybee<span className="wordmark-dot">.</span></div><div className="header-right"><span className="header-line"/>THE VIRTUAL GALLERY</div></header>
   <div className="scroll-hint">SCROLL TO WALK <span>↓</span></div>
   <div className="bottom-bar"><span>AN ARTIST'S WORLD, IN PROGRESS</span><span className="bottom-right">MILESTONE 04 <span className="bottom-separator">/</span> THE COLLECTION</span></div>
   <nav className="artwork-access" aria-label="Artwork list"><h2>Artwork list</h2><ul>{artworks.map(artwork=><li key={artwork.id}><button onClick={event=>{returnFocus.current=event.currentTarget;setSelected(artwork);}}>{artwork.title} — {artwork.medium}, {artwork.year}</button></li>)}</ul></nav>
   {selected && <ArtworkModal returnFocus={returnFocus.current} artwork={selected} onClose={()=>setSelected(null)} onSelect={setSelected}/>}
   {import.meta.env.DEV && debug && <aside className="debug" aria-label="Camera path debug"><strong>CAMERA DEBUG · D TO CLOSE</strong><pre ref={info}/><div><span className="red">●</span> position curve &nbsp; <span className="teal">●</span> target curve</div></aside>}
 </main>;
}
