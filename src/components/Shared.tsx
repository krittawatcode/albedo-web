'use client';

import { useState, CSSProperties, ReactNode } from 'react';

export const IceMark = ({ color = '#1c69d4', size = 36 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <line x1="18" y1="2" x2="18" y2="34" stroke={color} strokeWidth="1.5"/>
    <line x1="2" y1="18" x2="34" y2="18" stroke={color} strokeWidth="1.5"/>
    <line x1="7" y1="7" x2="29" y2="29" stroke={color} strokeWidth="1.5"/>
    <line x1="29" y1="7" x2="7" y2="29" stroke={color} strokeWidth="1.5"/>
    <circle cx="18" cy="18" r="4" fill={color}/>
    <circle cx="18" cy="2" r="2" fill={color}/>
    <circle cx="18" cy="34" r="2" fill={color}/>
    <circle cx="2" cy="18" r="2" fill={color}/>
    <circle cx="34" cy="18" r="2" fill={color}/>
  </svg>
);

export const Btn = ({
  children,
  primary,
  onClick,
  onDark,
}: {
  children: ReactNode;
  primary?: boolean;
  onClick?: () => void;
  onDark?: boolean;
}) => {
  const [hover, setHover] = useState(false);
  const accent = 'var(--color-accent, #1c69d4)';
  const accentHover = 'var(--color-accent-focus, #0653b6)';
  const base: CSSProperties = {
    fontFamily: "'Kanit', sans-serif",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    padding: '14px 32px',
    border: '1px solid',
    cursor: 'pointer',
    transition: 'all 150ms ease',
    borderRadius: 0,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
  };
  let style: CSSProperties;
  if (primary) {
    style = { ...base, borderColor: accent, background: hover ? accentHover : accent, color: '#fff' };
  } else if (onDark) {
    style = { ...base, borderColor: '#fff', background: hover ? '#fff' : 'transparent', color: hover ? '#0a1929' : '#fff' };
  } else {
    style = { ...base, borderColor: '#262626', background: hover ? '#262626' : 'transparent', color: hover ? '#fff' : '#262626' };
  }
  return (
    <button
      style={style}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {children}
      <span style={{ display: 'inline-block', transform: hover ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 150ms ease' }}>→</span>
    </button>
  );
};

export const Eyebrow = ({ children, color }: { children: ReactNode; color?: string }) => (
  <div style={{
    fontFamily: "'Kanit', sans-serif",
    fontSize: 11,
    fontWeight: 900,
    color: color || 'var(--color-accent, #1c69d4)',
    letterSpacing: '0.24em',
    textTransform: 'uppercase',
    marginBottom: 16,
  }}>{children}</div>
);

export const SectionHeading = ({
  children,
  light,
  size = 44,
  style,
}: {
  children: ReactNode;
  light?: boolean;
  size?: number;
  style?: CSSProperties;
}) => (
  <div style={{
    fontFamily: "'Kanit', sans-serif",
    fontSize: size,
    fontWeight: 300,
    color: light ? '#fff' : '#262626',
    lineHeight: 1.15,
    letterSpacing: '0.01em',
    whiteSpace: 'pre-line',
    ...style,
  }}>{children}</div>
);

type IcePhotoType =
  | 'iceFactory' | 'iceBlocks' | 'tubeIce' | 'flakeIce' | 'truck'
  | 'festival' | 'supermarket' | 'restaurant' | 'export' | 'river'
  | 'machinery' | 'lab' | 'dry' | 'logistics' | 'hotel';

type Tone = 'blue' | 'night' | 'dawn';

const PALETTES = {
  blue:  { bg0: '#0a1929', bg1: '#102a43', bg2: '#1e4a7a', fog: '#2b5c8f', ice: '#bfe3ff', accent: '#1c69d4', hi: '#e8f4fd' },
  night: { bg0: '#05111f', bg1: '#0a1929', bg2: '#132b43', fog: '#1a3557', ice: '#8cb8dd', accent: '#1c69d4', hi: '#d6eaf8' },
  dawn:  { bg0: '#0f2338', bg1: '#1a3557', bg2: '#2a5580', fog: '#4478a8', ice: '#e3f2fd', accent: '#1c69d4', hi: '#fff' },
};

const IceScene = ({ type, tone }: { type: IcePhotoType; tone: Tone }) => {
  const p = PALETTES[tone] || PALETTES.blue;

  switch (type) {
    case 'iceFactory':
      return (
        <>
          <rect width="800" height="400" fill={`url(#sky-${tone})`}/>
          <rect x="120" y="180" width="240" height="180" fill={p.bg0}/>
          <rect x="360" y="140" width="200" height="220" fill="#050d18"/>
          <rect x="560" y="200" width="140" height="160" fill={p.bg0}/>
          <rect x="380" y="80" width="28" height="80" fill="#050d18"/>
          <rect x="440" y="60" width="28" height="100" fill="#050d18"/>
          <rect x="500" y="100" width="24" height="60" fill="#050d18"/>
          <ellipse cx="394" cy="60" rx="40" ry="18" fill={p.ice} opacity="0.2"/>
          <ellipse cx="454" cy="40" rx="48" ry="20" fill={p.ice} opacity="0.18"/>
          <ellipse cx="512" cy="80" rx="34" ry="16" fill={p.ice} opacity="0.15"/>
          {[...Array(8)].map((_,i) => <rect key={i} x={140+i*28} y="210" width="14" height="18" fill={p.accent} opacity="0.35"/>)}
          {[...Array(6)].map((_,i) => <rect key={i} x={380+i*32} y="170" width="18" height="22" fill={p.accent} opacity="0.25"/>)}
          {[...Array(5)].map((_,i) => <rect key={i} x={580+i*24} y="230" width="12" height="16" fill={p.accent} opacity="0.3"/>)}
          <rect y="360" width="800" height="40" fill="#030812"/>
          <rect width="800" height="400" fill={`url(#fog-${tone})`} opacity="0.4"/>
        </>
      );
    case 'iceBlocks':
      return (
        <>
          <rect width="800" height="400" fill={p.bg1}/>
          {[0,1,2].map(row => [0,1,2,3,4].map(col => {
            const x = 80 + col*140 + row*30;
            const y = 60 + row*100;
            return <g key={`${row}-${col}`} opacity={0.85 - row*0.1}>
              <rect x={x} y={y} width="110" height="90" fill={p.ice} opacity="0.9"/>
              <rect x={x} y={y} width="110" height="90" fill={`url(#block-${tone})`}/>
              <rect x={x} y={y} width="110" height="8" fill="#fff" opacity="0.5"/>
              <rect x={x} y={y} width="4" height="90" fill="#fff" opacity="0.4"/>
            </g>;
          }))}
          <rect width="800" height="400" fill={`url(#fog-${tone})`} opacity="0.3"/>
        </>
      );
    case 'tubeIce':
      return (
        <>
          <rect width="800" height="400" fill={p.bg2}/>
          {[...Array(60)].map((_, i) => {
            const x = 50 + (i % 10) * 72 + (Math.floor(i/10) % 2) * 36;
            const y = 60 + Math.floor(i / 10) * 50;
            return <g key={i}>
              <ellipse cx={x+28} cy={y+10} rx="26" ry="8" fill={p.ice} opacity="0.9"/>
              <rect x={x+2} y={y+10} width="52" height="40" fill={p.ice} opacity="0.9"/>
              <ellipse cx={x+28} cy={y+50} rx="26" ry="8" fill={p.hi} opacity="0.7"/>
              <rect x={x+10} y={y+12} width="4" height="36" fill="#fff" opacity="0.6"/>
            </g>;
          })}
          <rect width="800" height="400" fill={`url(#fog-${tone})`} opacity="0.35"/>
        </>
      );
    case 'flakeIce':
      return (
        <>
          <rect width="800" height="400" fill={p.bg2}/>
          {[...Array(200)].map((_,i) => {
            const x = (i*37) % 800;
            const y = 80 + Math.floor(i/20)*15 + (i%5)*4;
            return <rect key={i} x={x} y={y} width={6+(i%4)*3} height={3} fill={p.ice} opacity={0.5 + (i%5)*0.1}/>;
          })}
          <path d="M 480 240 Q 520 220 580 240 L 580 320 Q 540 340 480 320 Z" fill="#2a2a2a"/>
          <rect width="800" height="400" fill={`url(#fog-${tone})`} opacity="0.3"/>
        </>
      );
    case 'truck':
      return (
        <>
          <rect width="800" height="400" fill={`url(#sky-${tone})`}/>
          <rect y="280" width="800" height="120" fill="#030812"/>
          <rect x="200" y="170" width="320" height="140" fill="#e8f4fd"/>
          <rect x="200" y="170" width="320" height="20" fill={p.accent}/>
          <rect x="220" y="200" width="280" height="90" fill="#fff"/>
          <path d="M 520 200 L 620 200 L 640 230 L 640 310 L 520 310 Z" fill="#1a1a1a"/>
          <path d="M 530 210 L 615 210 L 630 235 L 530 235 Z" fill={p.accent} opacity="0.6"/>
          <circle cx="270" cy="320" r="28" fill="#0a0a0a"/><circle cx="270" cy="320" r="14" fill="#2a2a2a"/>
          <circle cx="450" cy="320" r="28" fill="#0a0a0a"/><circle cx="450" cy="320" r="14" fill="#2a2a2a"/>
          <circle cx="600" cy="320" r="28" fill="#0a0a0a"/><circle cx="600" cy="320" r="14" fill="#2a2a2a"/>
          <rect x="260" y="220" width="160" height="6" fill={p.accent}/>
          <rect x="260" y="240" width="120" height="4" fill="#757575"/>
        </>
      );
    case 'festival':
      return (
        <>
          <rect width="800" height="400" fill={p.bg0}/>
          <rect width="800" height="400" fill={`url(#sky-${tone})`} opacity="0.7"/>
          <rect x="100" y="200" width="600" height="140" fill="#050d18"/>
          <path d="M 80 200 L 720 200 L 700 160 L 100 160 Z" fill="#0a1929"/>
          {[...Array(12)].map((_,i)=><circle key={i} cx={120+i*50} cy={170} r="6" fill={p.accent} opacity="0.9"/>)}
          {[...Array(5)].map((_,i)=><path key={i} d={`M ${200+i*100} 170 L ${150+i*110} 400 L ${260+i*90} 400 Z`} fill={p.ice} opacity="0.1"/>)}
          {[...Array(80)].map((_,i)=>{
            const x = (i*11) % 800;
            const y = 290 + (i%4)*15;
            return <circle key={i} cx={x} cy={y} r="5" fill="#050d18"/>;
          })}
          <rect y="340" width="800" height="60" fill="#020509"/>
        </>
      );
    case 'supermarket':
      return (
        <>
          <rect width="800" height="400" fill="#f4f4f4"/>
          <rect width="800" height="60" fill="#262626"/>
          {[...Array(6)].map((_,i)=><rect key={i} x={60+i*130} y="10" width="60" height="6" fill="#fff" opacity="0.9"/>)}
          <rect x="80" y="120" width="640" height="220" fill="#e8f4fd"/>
          <rect x="80" y="120" width="640" height="30" fill={p.accent}/>
          <rect x="100" y="160" width="600" height="160" fill="#fff"/>
          {[...Array(4)].map((_,r) => [...Array(8)].map((_,c)=>(
            <rect key={`${r}-${c}`} x={120 + c*72} y={175 + r*35} width="56" height="28" fill={(['#1c69d4','#757575','#0653b6','#bfe3ff'] as string[])[c%4]} opacity="0.7"/>
          )))}
          <rect y="340" width="800" height="60" fill="#262626"/>
        </>
      );
    case 'restaurant':
      return (
        <>
          <rect width="800" height="400" fill={p.bg1}/>
          <rect y="240" width="800" height="160" fill="#1a1a1a"/>
          <path d="M 280 140 L 320 140 L 330 300 L 270 300 Z" fill={p.ice} opacity="0.4"/>
          <path d="M 280 140 L 320 140 L 328 280 L 272 280 Z" fill={p.hi} opacity="0.3"/>
          {[...Array(6)].map((_,i)=><rect key={i} x={283+(i*5)%30} y={200+i*12} width="12" height="12" fill={p.ice} opacity="0.85"/>)}
          <rect x="420" y="120" width="50" height="180" fill="#1c3a5a"/>
          <rect x="430" y="100" width="30" height="30" fill="#1c3a5a"/>
          <rect x="425" y="180" width="40" height="60" fill={p.accent} opacity="0.8"/>
          <circle cx="560" cy="280" r="22" fill="#4a7c2a"/>
          <circle cx="560" cy="280" r="16" fill="#6aa03a"/>
        </>
      );
    case 'export':
      return (
        <>
          <rect width="800" height="400" fill={`url(#sky-${tone})`}/>
          <rect y="260" width="800" height="140" fill="#050d18"/>
          <rect x="60" y="200" width="680" height="80" fill="#1a1a1a"/>
          {[...Array(7)].map((_,r)=>[...Array(3)].map((_,c)=>(
            <rect key={`${r}-${c}`} x={80+r*95} y={130+c*22} width="90" height="20" fill={(['#1c69d4','#c85050','#d4a550','#50a050','#1c69d4','#757575','#e8f4fd'] as string[])[r]}/>
          )))}
          <rect x="680" y="140" width="60" height="80" fill="#e8f4fd"/>
          <rect x="690" y="150" width="40" height="10" fill={p.accent}/>
        </>
      );
    case 'machinery':
      return (
        <>
          <rect width="800" height="400" fill={p.bg0}/>
          <rect x="100" y="80" width="600" height="260" fill="#2a2a2a"/>
          <rect x="120" y="100" width="560" height="220" fill="#1a1a1a"/>
          <rect x="150" y="130" width="200" height="140" fill="#050d18"/>
          {[...Array(4)].map((_,r)=>[...Array(3)].map((_,c)=>(
            <rect key={`${r}-${c}`} x={170+c*56} y={150+r*30} width="40" height="18" fill={(['#1c69d4','#fff','#e8f4fd'] as string[])[c]} opacity={0.7+r*0.07}/>
          )))}
          <rect x="400" y="130" width="260" height="20" fill="#757575"/>
          <rect x="400" y="180" width="260" height="20" fill="#757575"/>
          <rect x="400" y="230" width="260" height="20" fill="#757575"/>
          <circle cx="640" cy="140" r="14" fill={p.accent}/>
          <circle cx="640" cy="190" r="14" fill="#fff"/>
          <circle cx="640" cy="240" r="14" fill={p.accent}/>
          <circle cx="480" cy="290" r="20" fill="#fff"/>
          <circle cx="540" cy="290" r="20" fill="#fff"/>
          <circle cx="600" cy="290" r="20" fill="#fff"/>
          <rect y="340" width="800" height="60" fill="#050d18"/>
        </>
      );
    case 'lab':
      return (
        <>
          <rect width="800" height="400" fill="#f4f4f4"/>
          <rect y="0" width="800" height="240" fill="#e8f4fd"/>
          <rect y="240" width="800" height="160" fill="#fff"/>
          <rect y="240" width="800" height="4" fill={p.accent}/>
          <path d="M 180 180 L 180 300 L 240 300 L 240 180 Z" fill="none" stroke="#262626" strokeWidth="2"/>
          <rect x="180" y="260" width="60" height="40" fill={p.ice} opacity="0.7"/>
          <path d="M 320 160 Q 320 140 360 140 Q 400 140 400 160 L 400 300 L 320 300 Z" fill="none" stroke="#262626" strokeWidth="2"/>
          <rect x="322" y="240" width="76" height="58" fill={p.accent} opacity="0.4"/>
          <rect x="500" y="160" width="50" height="14" fill="#262626"/>
          <rect x="515" y="174" width="20" height="80" fill="#262626"/>
          <rect x="480" y="254" width="90" height="16" fill="#262626"/>
          <circle cx="525" cy="230" r="10" fill="#1c69d4"/>
        </>
      );
    case 'river':
      return (
        <>
          <rect width="800" height="400" fill={`url(#sky-${tone})`}/>
          <rect y="240" width="800" height="160" fill="#132b43"/>
          <path d="M 80 220 L 120 160 L 140 170 L 150 120 L 160 170 L 180 160 L 220 220 Z" fill="#050d18"/>
          <rect x="70" y="220" width="160" height="40" fill="#050d18"/>
          <path d="M 360 270 Q 420 258 520 270 L 510 290 L 370 290 Z" fill="#050d18"/>
          <rect x="430" y="250" width="40" height="20" fill="#1c69d4"/>
          {[...Array(20)].map((_,i)=><rect key={i} x={i*40} y={280+i*2} width="30" height="2" fill={p.hi} opacity="0.2"/>)}
        </>
      );
    case 'dry':
      return (
        <>
          <rect width="800" height="400" fill={p.bg0}/>
          {[0,1].map(r=>[0,1,2].map(c=>(
            <g key={`${r}-${c}`}>
              <rect x={120+c*200} y={100+r*120} width="160" height="100" fill="#ccc"/>
              <rect x={120+c*200} y={100+r*120} width="160" height="100" fill={`url(#block-${tone})`}/>
              <rect x={120+c*200} y={100+r*120} width="160" height="8" fill="#fff" opacity="0.6"/>
            </g>
          )))}
          {[...Array(8)].map((_,i)=>(
            <ellipse key={i} cx={100+i*90} cy={80+Math.sin(i)*20} rx={40+i*3} ry="16" fill="#fff" opacity={Math.max(0.01, 0.2-i*0.015)}/>
          ))}
          {[...Array(8)].map((_,i)=>(
            <ellipse key={i} cx={150+i*80} cy={320+Math.cos(i)*15} rx="50" ry="10" fill="#fff" opacity="0.15"/>
          ))}
        </>
      );
    case 'hotel':
      return (
        <>
          <rect width="800" height="400" fill={p.bg0}/>
          <rect width="800" height="400" fill={`url(#sky-${tone})`} opacity="0.6"/>
          <rect x="80" y="100" width="140" height="300" fill="#1a1a1a"/>
          <rect x="240" y="60" width="110" height="340" fill="#050d18"/>
          <rect x="370" y="140" width="90" height="260" fill="#132b43"/>
          <rect x="480" y="40" width="160" height="360" fill="#1a1a1a"/>
          <rect x="660" y="180" width="120" height="220" fill="#050d18"/>
          {[...Array(10)].map((_,r)=>[...Array(6)].map((_,c)=>(
            <rect key={`${r}-${c}`} x={490+c*22} y={60+r*30} width="12" height="16" fill={(['#1c69d4','#fff','#e8f4fd','transparent','transparent'] as string[])[(r+c)%5]} opacity="0.7"/>
          )))}
          {[...Array(8)].map((_,r)=>[...Array(4)].map((_,c)=>(
            <rect key={`h-${r}-${c}`} x={255+c*22} y={80+r*30} width="12" height="16" fill={(['#fff','#1c69d4','transparent'] as string[])[(r+c)%3]} opacity="0.6"/>
          )))}
        </>
      );
    case 'logistics':
      return (
        <>
          <rect width="800" height="400" fill="#e8f4fd"/>
          <path d="M 0 320 Q 200 260 400 300 T 800 240" stroke={p.accent} strokeWidth="4" strokeDasharray="12 8" fill="none"/>
          <path d="M 0 340 Q 150 380 300 340 T 800 360" stroke="#757575" strokeWidth="2" strokeDasharray="6 6" fill="none"/>
          <circle cx="140" cy="300" r="14" fill={p.accent}/><circle cx="140" cy="300" r="6" fill="#fff"/>
          <circle cx="400" cy="290" r="14" fill={p.accent}/><circle cx="400" cy="290" r="6" fill="#fff"/>
          <circle cx="640" cy="270" r="14" fill={p.accent}/><circle cx="640" cy="270" r="6" fill="#fff"/>
          <rect x="340" y="100" width="100" height="60" fill="#fff" stroke="#262626" strokeWidth="2"/>
          <rect x="440" y="120" width="40" height="40" fill="#fff" stroke="#262626" strokeWidth="2"/>
          <circle cx="370" cy="170" r="10" fill="#1a1a1a"/>
          <circle cx="460" cy="170" r="10" fill="#1a1a1a"/>
        </>
      );
    default:
      return <rect width="800" height="400" fill={p.bg1}/>;
  }
};

export const IcePhoto = ({
  type = 'iceFactory',
  h = 320,
  label,
  tone = 'blue',
}: {
  type?: IcePhotoType;
  h?: number;
  label?: string;
  tone?: Tone;
}) => {
  const p = PALETTES[tone] || PALETTES.blue;
  return (
    <div style={{ width: '100%', height: h, position: 'relative', overflow: 'hidden', background: p.bg0 }}>
      <svg width="100%" height="100%" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
        <defs>
          <linearGradient id={`sky-${tone}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.bg2}/>
            <stop offset="50%" stopColor={p.bg1}/>
            <stop offset="100%" stopColor={p.bg0}/>
          </linearGradient>
          <linearGradient id={`fog-${tone}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={p.fog} stopOpacity="0.7"/>
            <stop offset="100%" stopColor={p.fog} stopOpacity="0"/>
          </linearGradient>
          <linearGradient id={`block-${tone}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.6"/>
            <stop offset="100%" stopColor={p.accent} stopOpacity="0.2"/>
          </linearGradient>
        </defs>
        <IceScene type={type} tone={tone}/>
      </svg>
      {label && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '16px 20px',
          background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)',
          color: '#fff',
          fontFamily: "'Kanit', sans-serif",
          fontSize: 11, fontWeight: 900, letterSpacing: '0.18em',
          textTransform: 'uppercase',
        }}>{label}</div>
      )}
    </div>
  );
};
