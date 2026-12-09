import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Line, MeshReflectorMaterial } from '@react-three/drei';
import { CanvasTexture, DoubleSide, Object3D, SRGBColorSpace, Vector3 } from 'three';
import { CAMERA_DAMPING, positionCurve, targetCurve } from '../../lib/cameraPath';
import { cameraMotion } from '../../lib/cameraMotion';
import { CORRIDOR_EXTRA, type Artwork } from '../../data/artworks';
import Artworks, { loadedThumbnailCount } from './Artworks';

function Box({position, size, color = '#f6f3ed', roughness = 1}: {position: [number,number,number], size: [number,number,number], color?: string, roughness?: number}) {
 return <mesh position={position} receiveShadow castShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={roughness}/></mesh>;
}

function BenchShadow() {
 const texture = useMemo(() => {
  const canvas = document.createElement('canvas'); canvas.width = 128; canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64,64,4,64,64,64);
  gradient.addColorStop(0,'rgba(55,48,39,0.28)'); gradient.addColorStop(0.45,'rgba(55,48,39,0.13)'); gradient.addColorStop(1,'rgba(55,48,39,0)');
  ctx.fillStyle = gradient; ctx.fillRect(0,0,128,128);
  const result = new CanvasTexture(canvas); result.colorSpace = SRGBColorSpace; return result;
 }, []);
 useEffect(() => () => texture.dispose(), [texture]);
 return <mesh position={[0,0.014,-18.5-CORRIDOR_EXTRA]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[3.2,1.5]}/><meshBasicMaterial map={texture} transparent depthWrite={false}/></mesh>;
}

function Room() {
 const targets = useMemo(() => [new Object3D(), new Object3D()], []);
 const desktop = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px) and (pointer: fine)').matches, []);
 return <>
  <color attach="background" args={['#e9e6df']}/><fog attach="fog" args={['#e9e6df', 23 + CORRIDOR_EXTRA, 43 + CORRIDOR_EXTRA]}/>
  <hemisphereLight args={['#fffaf2', '#c7bfb1', 2.0]}/>
  <ambientLight intensity={0.35} color="#fff6e8" />
  {/* Broad, low-cost pools of warm light across the corridor and hall. */}
  <pointLight position={[0,3.6,4]} intensity={24} distance={13} decay={2} color="#fff2dd"/>
  <pointLight position={[0,3.6,-5]} intensity={22} distance={13} decay={2} color="#fff4e3"/>
  <pointLight position={[0,3.6,-15-CORRIDOR_EXTRA]} intensity={26} distance={16} decay={2} color="#fff5e8"/>
  <pointLight position={[2,3.6,-21-CORRIDOR_EXTRA]} intensity={16} distance={12} decay={2} color="#fff5e8"/>
  {/* Two shadow-casting spots supplement the broad light, within the lighting budget. */}
  <primitive object={targets[0]} position={[0,0,-8]}/><primitive object={targets[1]} position={[0,0,-18.5-CORRIDOR_EXTRA]}/>
  <spotLight position={[0,3.75,-7]} target={targets[0]} intensity={18} angle={0.65} penumbra={1} distance={12} castShadow shadow-mapSize={[512,512]} shadow-bias={-0.0005}/>
  <spotLight position={[0,3.75,-18-CORRIDOR_EXTRA]} target={targets[1]} intensity={18} angle={0.7} penumbra={1} distance={12} castShadow shadow-mapSize={[512,512]} shadow-bias={-0.0005}/>
  {Array.from({length:Math.ceil(CORRIDOR_EXTRA/8)},(_,i)=><pointLight key={i} position={[0,3.6,-10-i*8]} intensity={22} distance={13} decay={2} color="#fff4e3"/>)}
  {/* Corridor is 3.5m wide and 4m high. The open end connects to a 10m hall. */}
  <Box position={[0,-0.12,-2-CORRIDOR_EXTRA/2]} size={[3.5,0.24,20+CORRIDOR_EXTRA]} color="#d3d0c8" roughness={0.7}/>
  <Box position={[0,-0.12,-18-CORRIDOR_EXTRA]} size={[10,0.24,12]} color="#d3d0c8" roughness={0.7}/>
  {/* A low-resolution reflective finish on desktop; matte on mobile. The two planes do not overlap. */}
  {desktop && <>{[[0,-2-CORRIDOR_EXTRA/2,3.5,20+CORRIDOR_EXTRA],[0,-18-CORRIDOR_EXTRA,10,12]].map(([x,z,w,d]) => <mesh key={z} position={[x,0.003,z]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[w,d]}/><MeshReflectorMaterial resolution={256} blur={[100,40]} mixBlur={1} mixStrength={0.12} mirror={0.05} roughness={0.82} color="#d3d0c8" metalness={0.05}/></mesh>)}</>}
  <Box position={[0,2,8.1]} size={[3.7,4,0.2]}/>
  <Box position={[-1.85,2,-2-CORRIDOR_EXTRA/2]} size={[0.2,4,20+CORRIDOR_EXTRA]} />
  <Box position={[1.85,2,-2-CORRIDOR_EXTRA/2]} size={[0.2,4,20+CORRIDOR_EXTRA]} />
  <Box position={[0,4.1,-2-CORRIDOR_EXTRA/2]} size={[3.7,0.2,20+CORRIDOR_EXTRA]} color="#f1eee8" />
  <Box position={[0,4.1,-18-CORRIDOR_EXTRA]} size={[10.2,0.2,12]} color="#f1eee8" />
  <Box position={[-5.1,2,-17.325-CORRIDOR_EXTRA]} size={[0.2,4,10.65]} />
  <Box position={[5.1,2,-18-CORRIDOR_EXTRA]} size={[0.2,4,12]} />
  <Box position={[0.675,2,-24.1-CORRIDOR_EXTRA]} size={[8.65,4,0.2]} color="#f2efe8" />
  {/* Hall shoulders preserve an open 3.5m entrance. */}
  <Box position={[-3.4,2,-12-CORRIDOR_EXTRA]} size={[3.2,4,0.2]}/><Box position={[3.4,2,-12-CORRIDOR_EXTRA]} size={[3.2,4,0.2]}/>
  <Box position={[-1.72,0.07,-2-CORRIDOR_EXTRA/2]} size={[0.06,0.14,20+CORRIDOR_EXTRA]} color="#e2ded6"/><Box position={[1.72,0.07,-2-CORRIDOR_EXTRA/2]} size={[0.06,0.14,20+CORRIDOR_EXTRA]} color="#e2ded6"/>
  {/* White recessed luminous strips rather than hard-edged ceiling lamps. */}
  {[4,-5,...Array.from({length:Math.ceil(CORRIDOR_EXTRA/8)},(_,i)=>-10-i*8),-15-CORRIDOR_EXTRA,-21-CORRIDOR_EXTRA].map(z => <mesh key={z} position={[0,3.985,z]} rotation={[Math.PI/2,0,0]}><planeGeometry args={[0.24,2.6]}/><meshBasicMaterial color="#fffaf0" side={DoubleSide}/></mesh>)}
  {/* Quarter-circle joins the left and back walls at their inner faces. */}
  <mesh position={[-3.65,2,-22.65-CORRIDOR_EXTRA]} receiveShadow><cylinderGeometry args={[1.35,1.35,4,32,1,true,Math.PI,Math.PI/2]}/><meshStandardMaterial color="#f3f0e9" roughness={1} side={DoubleSide}/></mesh>
  <ContactShadows position={[0,0.01,-18.5-CORRIDOR_EXTRA]} scale={4} resolution={256} opacity={0.3} blur={2.5} far={3} frames={1}/>
  <BenchShadow/>
  {/* Restrained oak bench in the open hall. */}
  <Box position={[0,0.46,-18.5-CORRIDOR_EXTRA]} size={[2.1,0.12,0.55]} color="#b3a591" roughness={0.85}/>
  <Box position={[-0.72,0.22,-18.5-CORRIDOR_EXTRA]} size={[0.09,0.44,0.42]} color="#a99b88"/><Box position={[0.72,0.22,-18.5-CORRIDOR_EXTRA]} size={[0.09,0.44,0.42]} color="#a99b88"/>
 </>;
}

function DebugLines({enabled}: {enabled: boolean}) {
 const lines = useMemo(() => ({position: positionCurve.getPoints(100), target: targetCurve.getPoints(100)}), []);
 if (!enabled) return null;
 return <><Line points={lines.position} color="#bc6145" lineWidth={3}/><Line points={lines.target} color="#3b8581" lineWidth={3}/></>;
}
function CameraSetup({debug, debugInfo}: {debug:boolean; debugInfo:RefObject<HTMLPreElement>}) {
 const {camera, size} = useThree(); const elapsed = useRef(0);
 useEffect(() => {
  if ('fov' in camera) {
   // Preserve desktop framing. In portrait, aim for 72° horizontal, while
   // capping vertical FOV at 108° to limit extreme wide-angle distortion.
   const aspect = size.width / size.height;
   const portraitFov = 2 * Math.atan(Math.tan(72 * Math.PI / 360) / aspect) * 180 / Math.PI;
   camera.fov = aspect < 1 ? Math.max(54, Math.min(108, portraitFov)) : 54;
   camera.updateProjectionMatrix();
  }
 }, [camera, size.width, size.height]);
 const target = useMemo(() => new Vector3(), []);
 const position = useMemo(() => new Vector3(), []);
 useFrame((_, delta) => {
  if (!cameraMotion.initialized) return;
  const alpha = 1 - Math.pow(1 - CAMERA_DAMPING, Math.min(delta, 0.1) * 60);
  if (!cameraMotion.locked) cameraMotion.damped += (cameraMotion.progress - cameraMotion.damped) * alpha;
  if (!cameraMotion.locked && Math.abs(cameraMotion.progress-cameraMotion.damped) < 0.000001) cameraMotion.damped = cameraMotion.progress;
  positionCurve.getPointAt(cameraMotion.damped, position);
  targetCurve.getPointAt(cameraMotion.damped, target);
  camera.position.copy(position); camera.lookAt(target);
  elapsed.current += delta;
  if (debug && debugInfo.current && elapsed.current >= 0.25) {
   elapsed.current = 0;
   debugInfo.current.textContent = `Progress  ${cameraMotion.progress.toFixed(4)}\nDamped    ${cameraMotion.damped.toFixed(4)}\nCamera    ${position.x.toFixed(2)}, ${position.y.toFixed(2)}, ${position.z.toFixed(2)} m\nLook at   ${target.x.toFixed(2)}, ${target.y.toFixed(2)}, ${target.z.toFixed(2)} m\nTextures  ${loadedThumbnailCount.current}`;
  }
 });
 return null;
}
export default function Gallery({debug, debugInfo, onOpen}: {debug:boolean; debugInfo:RefObject<HTMLPreElement>; onOpen:(artwork:Artwork,returnFocus:HTMLElement|null)=>void}) {
 return <Canvas shadows frameloop="always" dpr={[1, 2]} camera={{position:[0,1.6,7], fov:54, near:0.1, far:70}} gl={{antialias:true}}><Room/><Artworks onOpen={onOpen}/><CameraSetup debug={debug} debugInfo={debugInfo}/><DebugLines enabled={debug}/></Canvas>;
}
