import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cameraMotion } from '../lib/cameraMotion';

gsap.registerPlugin(ScrollTrigger);
const storageKey = () => `gallery-scroll:${location.pathname}`;
const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
const storeProgress = (value: number) => { try { sessionStorage.setItem(storageKey(), String(value)); } catch { /* Storage can be unavailable in private contexts. */ } };

export function useGalleryScroll(track: RefObject<HTMLElement>) {
 useLayoutEffect(() => {
  if (!track.current) return;
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  let restored: number | null = null;
  if (navigation?.type === 'reload' || navigation?.type === 'back_forward') {
   try { const saved = sessionStorage.getItem(storageKey()); if (saved !== null && Number.isFinite(Number(saved))) restored = gsap.utils.clamp(0, 1, Number(saved)); } catch { /* Fall back to native scroll position. */ }
  }
  if (restored !== null) window.scrollTo(0, Math.round(restored * maxScroll()));
  const initial = gsap.utils.clamp(0, 1, window.scrollY / maxScroll());
  cameraMotion.progress = initial;
  cameraMotion.damped = initial;
  cameraMotion.initialized = true;
  const hint = document.querySelector<HTMLElement>('.scroll-hint');
  let resizing = true; let resizeFrame = 0;
  let viewportWidth = window.innerWidth, viewportHeight = window.innerHeight;
  const update = (value: number) => {
   if (resizing || cameraMotion.locked || window.innerWidth !== viewportWidth || window.innerHeight !== viewportHeight) return;
   cameraMotion.progress = value;
   storeProgress(value);
   if (hint) hint.style.opacity = value > 0.005 ? '0' : '1';
  };
  const trigger = ScrollTrigger.create({
   trigger: track.current, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
   onUpdate: self => update(self.progress), onRefresh: self => update(self.progress),
  });
  ScrollTrigger.update();
  resizing = false;
  cameraMotion.progress = initial;
  cameraMotion.damped = initial;
  storeProgress(initial);
  const onResize = () => {
   const preserved = cameraMotion.progress;
   resizing = true;
   window.clearTimeout(resizeFrame);
   resizeFrame = window.setTimeout(() => {
    window.scrollTo(0, Math.round(preserved * maxScroll()));
    ScrollTrigger.refresh();
    viewportWidth = window.innerWidth; viewportHeight = window.innerHeight;
    resizing = false;
    update(trigger.progress);
   }, 120);
  };
  const onPageHide = () => storeProgress(cameraMotion.progress);
  window.addEventListener('resize', onResize, true);
  window.addEventListener('pagehide', onPageHide);
  return () => { window.clearTimeout(resizeFrame); window.removeEventListener('resize', onResize, true); window.removeEventListener('pagehide', onPageHide); trigger.kill(); cameraMotion.initialized = false; };
 }, [track]);
}
