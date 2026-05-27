'use client';

import { useState } from 'react';
import { I18N, Lang } from '@/lib/i18n';
import { IceMark } from './Shared';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';
const NAV_PAGES: Page[] = ['home', 'services', 'cases', 'about', 'contact'];

export default function SiteHeader({
  active,
  onNavigate,
  lang,
  onLang,
}: {
  active: Page;
  onNavigate: (p: Page) => void;
  lang: Lang;
  onLang: (l: Lang) => void;
}) {
  const t = I18N[lang];
  const [hoverCta, setHoverCta] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const accent = '#1c69d4';

  const langLabels: Record<Lang, string> = { th: 'ไทย', en: 'EN', zh: '中文' };

  return (
    <nav style={{
      background: '#0a1929',
      display: 'flex',
      alignItems: 'center',
      padding: '0 48px',
      height: 76,
      gap: 24,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid #1a2f47',
    }}>
      <a
        href="#"
        onClick={e => { e.preventDefault(); onNavigate('home'); }}
        style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}
      >
        <IceMark color={accent} size={40}/>
        <div>
          <div style={{
            fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 300,
            color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.2, whiteSpace: 'nowrap',
          }}>{t.brandEn}</div>
          <div style={{
            fontFamily: "'Kanit', sans-serif", fontSize: 9, fontWeight: 300,
            color: '#7a96b5', letterSpacing: '0.04em', marginTop: 2,
          }}>{t.brandTh}</div>
        </div>
      </a>

      <div style={{ display: 'flex', gap: 16, flex: 1, marginLeft: 12 }}>
        {NAV_PAGES.map(p => (
          <a
            key={p}
            href="#"
            onClick={e => { e.preventDefault(); onNavigate(p); }}
            style={{
              fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900,
              color: active === p ? '#fff' : 'rgba(255,255,255,0.55)',
              textDecoration: 'none', letterSpacing: '0.06em',
              textTransform: 'uppercase', lineHeight: '76px', whiteSpace: 'nowrap',
              borderBottom: active === p ? `2px solid ${accent}` : '2px solid transparent',
              transition: 'color 150ms ease',
            }}
          >
            {t.nav[p]}
          </a>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', fontFamily: "'Kanit', sans-serif", whiteSpace: 'nowrap', flexShrink: 0 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
        </svg>
        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em' }}>02-882-1228</span>
      </div>

      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setLangOpen(!langOpen)}
          style={{
            fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 700,
            color: '#fff', background: 'transparent', border: '1px solid #2a4057',
            padding: '8px 14px', letterSpacing: '0.1em', textTransform: 'uppercase',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
          </svg>
          {langLabels[lang]}
        </button>
        {langOpen && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 4px)', right: 0,
            background: '#0a1929', border: '1px solid #2a4057',
            display: 'flex', flexDirection: 'column', minWidth: 120, zIndex: 110,
          }}>
            {(Object.entries(langLabels) as [Lang, string][]).map(([k, v]) => (
              <button
                key={k}
                onClick={() => { onLang(k); setLangOpen(false); }}
                style={{
                  fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 700,
                  color: lang === k ? accent : '#fff', background: 'transparent',
                  border: 'none', borderBottom: '1px solid #1a2f47',
                  padding: '12px 16px', textAlign: 'left', cursor: 'pointer',
                  letterSpacing: '0.06em',
                }}
              >{v}</button>
            ))}
          </div>
        )}
      </div>

      <button
        onMouseEnter={() => setHoverCta(true)}
        onMouseLeave={() => setHoverCta(false)}
        onClick={() => onNavigate('contact')}
        style={{
          fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          padding: '10px 22px', border: `1px solid ${accent}`,
          background: hoverCta ? accent : 'transparent',
          color: '#fff', cursor: 'pointer', transition: 'all 150ms ease',
        }}
      >
        {t.cta.quote}
      </button>
    </nav>
  );
}
