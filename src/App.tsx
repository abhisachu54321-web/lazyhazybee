import { useEffect, useState } from 'react';
import Gallery from './components/scene/Gallery';

export default function App() {
 const [debug,setDebug] = useState(false); const [info,setInfo] = useState('');
 useEffect(() => { if (!import.meta.env.DEV) return; const onKey=(e:KeyboardEvent)=> { if (e.key.toLowerCase()==='d' && !e.repeat && !(e.target instanceof HTMLInputElement)) setDebug(v=>!v); }; window.addEventListener('keydown', onKey); return ()=>window.removeEventListener('keydown',onKey); }, []);
 return <main className="gallery-shell">
   <div className="canvas-wrap"><Gallery debug={debug} onDebug={setInfo}/></div>
   <header className="site-header"><div className="wordmark">lazyhazybee<span className="wordmark-dot">.</span></div><div className="header-right"><span className="header-line"/>THE VIRTUAL GALLERY</div></header>
   <div className="corner-note"><span className="note-index">02 / THE COLLECTION</span><h1>A world of<br/><em>little wonders.</em></h1><p>A first look at the collection.<br/>The walk through the gallery is coming next.</p></div>
   <div className="bottom-bar"><span>AN ARTIST'S WORLD, IN PROGRESS</span><span className="bottom-right">MILESTONE 02 <span className="bottom-separator">/</span> THE COLLECTION</span></div>
   {import.meta.env.DEV && debug && <aside className="debug" aria-label="Camera path debug"><strong>CAMERA DEBUG · D TO CLOSE</strong><pre>{info}</pre><div><span className="red">●</span> position curve &nbsp; <span className="teal">●</span> target curve</div></aside>}
 </main>;
}
