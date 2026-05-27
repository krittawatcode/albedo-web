'use client';

import { useState, ReactNode } from 'react';
import { I18N, Lang } from '@/lib/i18n';
import { IceMark } from './Shared';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';

const colTitle = {
  fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900,
  color: '#fff', letterSpacing: '0.18em', textTransform: 'uppercase' as const, marginBottom: 20,
};
const colLinks = { display: 'flex', flexDirection: 'column' as const, gap: 12 };

function FooterLink({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  const [h, setH] = useState(false);
  return (
    <a
      href="#"
      onClick={e => { e.preventDefault(); onClick?.(); }}
      style={{
        fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 400,
        color: h ? '#fff' : '#7a96b5', textDecoration: 'none', lineHeight: 1.4,
        cursor: 'pointer', transition: 'color 150ms ease',
      }}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
    >{children}</a>
  );
}

export default function SiteFooter({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) {
  const t = I18N[lang];

  return (
    <footer style={{ background: '#0a1929', borderTop: '1px solid #1a2f47', padding: '72px 48px 32px' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1.4fr',
        gap: 48, marginBottom: 56, paddingBottom: 48,
        borderBottom: '1px solid #1a2f47',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <IceMark color="#1c69d4" size={40}/>
            <div>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 15, fontWeight: 300, color: '#fff', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                {t.brandEn}
              </div>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 300, color: '#7a96b5', marginTop: 2 }}>
                {t.brandTh}
              </div>
            </div>
          </div>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 400, color: '#7a96b5', lineHeight: 1.6, maxWidth: 320, marginBottom: 20 }}>
            {t.footer.desc}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['ISO 22000', 'ISO 9001', 'HACCP', 'GMP', 'อย.'].map(b => (
              <div key={b} style={{
                fontFamily: "'Kanit', sans-serif", fontSize: 9, fontWeight: 900,
                color: '#fff', letterSpacing: '0.08em', padding: '4px 8px',
                border: '1px solid #2a4057',
              }}>{b}</div>
            ))}
          </div>
        </div>

        <div>
          <div style={colTitle}>{t.footer.servicesCol}</div>
          <div style={colLinks}>
            <FooterLink onClick={() => onNavigate('services')}>{lang === 'th' ? 'น้ำแข็งหลอด' : lang === 'zh' ? '管冰' : 'Tube Ice'}</FooterLink>
            <FooterLink onClick={() => onNavigate('services')}>{lang === 'th' ? 'น้ำแข็งซอง' : lang === 'zh' ? '块冰' : 'Block Ice'}</FooterLink>
            <FooterLink onClick={() => onNavigate('services')}>{lang === 'th' ? 'น้ำแข็งบด' : lang === 'zh' ? '碎冰' : 'Flake Ice'}</FooterLink>
            <FooterLink onClick={() => onNavigate('services')}>Dry Ice</FooterLink>
            <FooterLink onClick={() => onNavigate('services')}>{lang === 'th' ? 'บริการเทศกาล' : lang === 'zh' ? '节庆服务' : 'Festival Supply'}</FooterLink>
          </div>
        </div>

        <div>
          <div style={colTitle}>{t.footer.companyCol}</div>
          <div style={colLinks}>
            <FooterLink onClick={() => onNavigate('about')}>{t.nav.about}</FooterLink>
            <FooterLink onClick={() => onNavigate('cases')}>{t.nav.cases}</FooterLink>
            <FooterLink onClick={() => onNavigate('about')}>{lang === 'th' ? 'มาตรฐานคุณภาพ' : lang === 'zh' ? '质量标准' : 'Certifications'}</FooterLink>
            <FooterLink onClick={() => onNavigate('contact')}>{t.nav.contact}</FooterLink>
          </div>
        </div>

        <div>
          <div style={colTitle}>{t.footer.contactCol}</div>
          <div style={colLinks}>
            <FooterLink>02-882-1228 / 081-714-0688</FooterLink>
            <FooterLink>Line: @thanawaran</FooterLink>
            <FooterLink>info@THANAWARAN.co.th</FooterLink>
            <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, color: '#7a96b5', lineHeight: 1.5, marginTop: 8 }}>
              {lang === 'th'
                ? '34 หมู่ 10 ถ.สวนผัก แขวงตลิ่งชัน เขตตลิ่งชัน กรุงเทพฯ'
                : lang === 'zh'
                  ? '曼谷他林参区 素安帕路34号'
                  : '34 Moo 10, Suan Phak Rd.\nTaling Chan, Bangkok'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, color: '#7a96b5', letterSpacing: '0.04em' }}>
          {t.footer.copy}
        </span>
        <div style={{ display: 'flex', gap: 24 }}>
          <FooterLink>{t.footer.privacy}</FooterLink>
          <FooterLink>{t.footer.terms}</FooterLink>
        </div>
      </div>
    </footer>
  );
}
