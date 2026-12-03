"use client";
import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Code } from 'lucide-react';

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/?;:[]{}|!@#$%^&*()_+-=';
const randomChar = () => chars[Math.floor(Math.random()*chars.length)];

export default function CyberMatrixHero() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let frame = 0;
    let lastTick = 0;
    let animation = 0;
    const tick = (time: number) => {
      if (time-lastTick > 180 && !document.hidden && tiles.length) {
        lastTick=time;
        for(let n=0;n<Math.min(7,tiles.length);n++) {
          const t=tiles[Math.floor(Math.random()*tiles.length)];
          t.textContent=randomChar();
        }
      }
      animation=requestAnimationFrame(tick);
    };
    let tiles: HTMLDivElement[] = [];
    const createGrid = () => {
      const cols = Math.min(100, Math.max(1, Math.floor(grid.clientWidth / 48)));
      const rows = Math.min(60, Math.max(1, Math.floor(grid.clientHeight / 48)));
      grid.style.setProperty('--columns', String(cols));
      grid.style.setProperty('--rows', String(rows));
      const fragment = document.createDocumentFragment();
      tiles = Array.from({length: cols*rows}, () => {
        const tile = document.createElement('div');
        tile.className = 'matrix-tile';
        tile.textContent = randomChar();
        fragment.appendChild(tile);
        return tile;
      });
      grid.replaceChildren(fragment);
    };
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const radius = Math.min(320, grid.clientWidth / 3);
        const rect = grid.getBoundingClientRect();
        const cols = Number(grid.style.getPropertyValue('--columns'));
        const rows = Number(grid.style.getPropertyValue('--rows'));
        tiles.forEach((tile,i) => {
          const x = rect.left + (i%cols+.5)*rect.width/cols;
          const y = rect.top + (Math.floor(i/cols)+.5)*rect.height/rows;
          tile.style.setProperty('--intensity', String(Math.max(0,1-Math.hypot(e.clientX-x,e.clientY-y)/radius)));
        });
      });
    };
    const leave = () => { cancelAnimationFrame(frame); tiles.forEach(t=>t.style.setProperty('--intensity','0')); };
    const click = (e: MouseEvent) => {
      const tile = e.target;
      if (!(tile instanceof HTMLElement) || !tile.classList.contains('matrix-tile')) return;
      tile.textContent = randomChar();
      if (!reduced) { tile.classList.remove('glitch'); void tile.offsetWidth; tile.classList.add('glitch'); }
    };
    const resize = new ResizeObserver(createGrid);
    resize.observe(grid);
    const hero = grid.closest('.cybrg-page') || grid.parentElement!;
    hero.addEventListener('pointermove',move);
    hero.addEventListener('pointerleave',leave);
    grid.addEventListener('click',click);
    createGrid();
    if (!reduced) animation=requestAnimationFrame(tick);
    return () => { resize.disconnect(); cancelAnimationFrame(frame); cancelAnimationFrame(animation); hero.removeEventListener('pointermove',move); hero.removeEventListener('pointerleave',leave); grid.removeEventListener('click',click); grid.replaceChildren(); };
  }, [reduced]);
  const variants = {hidden:{opacity:0,y:20},visible:(i:number)=>({opacity:1,y:0,transition:{delay:reduced?0:i*.16+.2,duration:reduced?0:.7,ease:'easeInOut' as const}})};
  const reveal = {variants,initial:reduced?false:'hidden',animate:'visible'};
  return <section id="top" className="matrix-hero relative flex min-h-[100svh] w-full items-center justify-center px-5 py-28">
    <div className="matrix-backdrop" aria-hidden="true"><div ref={gridRef} className="matrix-grid"/><div className="matrix-ambient"/><div className="matrix-scan"/></div>
    <div className="matrix-panel relative z-10 w-full max-w-3xl rounded-2xl border border-white/10 bg-black/75 px-6 py-12 text-center backdrop-blur-md sm:px-12 sm:py-16">
      <motion.div {...reveal} custom={0} className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/25 bg-green-500/10 px-4 py-2 text-xs font-mono uppercase tracking-widest text-green-300"><Code size={16}/> Cybersecurity / Systems</motion.div>
      <motion.h1 {...reveal} custom={1} className="mb-5 bg-linear-to-b from-white to-zinc-400 bg-clip-text text-6xl font-black tracking-tighter text-transparent sm:text-8xl">CYBRG<span className="text-green-400">.</span></motion.h1>
      <motion.p {...reveal} custom={2} className="mx-auto mb-3 text-xl font-semibold text-white sm:text-2xl">Understand systems. Build. Secure.</motion.p>
      <motion.p {...reveal} custom={2} className="mx-auto mb-9 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">Cybersecurity enthusiast exploring security auditing, system administration and practical tools to protect systems and data.</motion.p>
      <motion.div {...reveal} custom={3} className="flex flex-wrap justify-center gap-3"><a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-green-400 px-6 py-3 font-bold text-black transition hover:bg-green-300">Explore projects <ArrowRight size={18}/></a><a href="#resume" className="rounded-lg border border-green-400/50 px-6 py-3 font-semibold text-green-300 transition hover:border-green-400">View CV</a><a href="https://github.com/cybrg4ever" className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-green-400">GitHub</a></motion.div>
    </div>
    <div className="pointer-events-none absolute bottom-6 z-10 font-mono text-xs tracking-widest text-zinc-500">SCROLL TO EXPLORE ↓</div>
  </section>;
}
