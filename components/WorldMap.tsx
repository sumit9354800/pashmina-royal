'use client';
import { useEffect, useRef, useState } from 'react';
import { COUNTRIES } from '@/lib/data';
type M = { W: number; H: number; land: string; hi: string; ind: string; pins: { c: string; x: number; y: number }[]; origin: { x: number; y: number } };
export default function WorldMap({ map, list = true }: { map: M; list?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false), [act, setAct] = useState(-1);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrawn(true); io.disconnect(); } }, { threshold: .25 }); io.observe(el); return () => io.disconnect(); }, []);
  const o = map.origin;
  return (
    <>
      <div className="map rv" onMouseLeave={() => setAct(-1)}>
        <svg ref={ref} viewBox={`0 0 ${map.W} ${map.H}`} role="img" aria-label="World map highlighting India and the 15 countries we ship to">
          <path d={map.land} stroke="#fff" strokeOpacity=".16" strokeWidth="3.2" strokeLinecap="round" />
          <path d={map.hi} stroke="#9FB3CF" strokeOpacity=".85" strokeWidth="3.2" strokeLinecap="round" />
          <path d={map.ind} stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
          {map.pins.map((p, i) => { const mx = (o.x + p.x) / 2, d = Math.hypot(p.x - o.x, p.y - o.y), my = Math.min(o.y, p.y) - d * .28, on = i === act;
            return <path key={'a' + i} className="arc" d={`M${o.x} ${o.y}Q${mx} ${my} ${p.x} ${p.y}`} fill="none" stroke={on ? '#fff' : '#C9D4E3'} strokeOpacity={on ? 1 : .35} strokeWidth={on ? 1.6 : 1} pathLength={1} strokeDasharray={1} strokeDashoffset={drawn ? 0 : 1} style={{ transitionDelay: `${i * .08}s` }} />; })}
          {map.pins.map((p, i) => <g key={'p' + i} onMouseEnter={() => setAct(i)} style={{ cursor: 'pointer' }}><circle cx={p.x} cy={p.y} r="10" fill="#9FB3CF" fillOpacity=".18" /><circle cx={p.x} cy={p.y} r={i === act ? 6 : 3.4} fill="#fff" /></g>)}
          <circle cx={o.x} cy={o.y} r="14" fill="#fff" fillOpacity=".15"><animate attributeName="r" values="8;20;8" dur="3.2s" repeatCount="indefinite" /></circle>
          <circle cx={o.x} cy={o.y} r="5" fill="#fff" />
        </svg>
      </div>
      <div className="legend"><span><i style={{ background: '#fff' }} />India — home</span><span><i style={{ background: '#9FB3CF' }} />Countries we ship to</span></div>
      {list && <ul className="clist" onMouseLeave={() => setAct(-1)}>{COUNTRIES.map((c, i) => <li key={c[0]} className={i === act ? 'on' : ''} onMouseEnter={() => setAct(i)}><span>{c[0]}</span><div><b>{c[1]}</b><small>{c[2]}</small></div></li>)}</ul>}
    </>
  );
}
