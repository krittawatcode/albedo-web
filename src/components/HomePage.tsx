'use client';

import { useState } from 'react';
import { I18N, Lang } from '@/lib/i18n';
import { Btn, Eyebrow, IcePhoto, SectionHeading } from './Shared';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';

const HomeHero = ({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) => {
  const t = I18N[lang];
  return (
    <section style={{
      position: 'relative', minHeight: 680, overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a1929 0%, #123352 45%, #1e4a7a 100%)',
    }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <svg width="100%" height="100%" viewBox="0 0 1600 680" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="homeSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a1929"/>
              <stop offset="50%" stopColor="#1a3557"/>
              <stop offset="100%" stopColor="#2a5580"/>
            </linearGradient>
            <linearGradient id="homeGlow" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#4478a8" stopOpacity="0.5"/>
              <stop offset="100%" stopColor="#4478a8" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <rect width="1600" height="680" fill="url(#homeSky)"/>
          {[...Array(14)].map((_,i) => {
            const h = 120 + Math.sin(i*1.3) * 80 + (i%3)*40;
            return <rect key={i} x={i*120 - 30} y={680 - h} width="150" height={h} fill="#0a1929" opacity={0.8 - (i%2)*0.15}/>;
          })}
          {[...Array(16)].map((_,i) => {
            const h = 180 + Math.cos(i*1.1) * 100 + (i%4)*30;
            return <rect key={`m-${i}`} x={i*100 - 20} y={680 - h} width="130" height={h} fill="#132b43" opacity="0.85"/>;
          })}
          {[...Array(80)].map((_,i) => (
            <circle key={i} cx={(i*73)%1600} cy={(i*41)%400 + 40} r={1} fill="#fff" opacity={0.2 + (i%3)*0.1}/>
          ))}
          <rect width="1600" height="680" fill="url(#homeGlow)"/>
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 120, left: 0, right: 0, textAlign: 'center',
        fontFamily: "'Kanit', sans-serif", fontSize: 180, fontWeight: 200,
        letterSpacing: '0.3em', color: '#fff', opacity: 0.05, textTransform: 'uppercase',
        pointerEvents: 'none',
      }}>THANAWARAN</div>

      <div style={{ position: 'relative', zIndex: 2, padding: '100px 48px 120px', textAlign: 'center', maxWidth: 960, margin: '0 auto' }}>
        <div style={{ marginBottom: 24 }}>
          <svg width="80" height="80" viewBox="0 0 36 36" fill="none" style={{ margin: '0 auto', display: 'block' }}>
            <line x1="18" y1="2" x2="18" y2="34" stroke="#fff" strokeWidth="1.5"/>
            <line x1="2" y1="18" x2="34" y2="18" stroke="#fff" strokeWidth="1.5"/>
            <line x1="7" y1="7" x2="29" y2="29" stroke="#fff" strokeWidth="1.5"/>
            <line x1="29" y1="7" x2="7" y2="29" stroke="#fff" strokeWidth="1.5"/>
            <circle cx="18" cy="18" r="4" fill="#fff"/>
            <circle cx="18" cy="2" r="2" fill="#fff"/>
            <circle cx="18" cy="34" r="2" fill="#fff"/>
            <circle cx="2" cy="18" r="2" fill="#fff"/>
            <circle cx="34" cy="18" r="2" fill="#fff"/>
          </svg>
        </div>
        <Eyebrow color="rgba(255,255,255,0.7)">{t.hero.eyebrow}</Eyebrow>
        <h1 style={{
          fontFamily: "'Kanit', sans-serif", fontSize: 'clamp(48px, 6vw, 84px)',
          fontWeight: 200, color: '#fff', lineHeight: 1.05, letterSpacing: '0.04em',
          textTransform: 'uppercase', whiteSpace: 'pre-line', marginBottom: 20,
        }}>{t.hero.headline}</h1>
        <div style={{
          fontFamily: "'Kanit', sans-serif", fontSize: 'clamp(18px, 1.8vw, 22px)',
          fontWeight: 300, color: '#bfe3ff', marginBottom: 36,
        }}>{t.hero.headlineSub}</div>
        <p style={{
          fontFamily: "'Kanit', sans-serif", fontSize: 15, fontWeight: 400,
          color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, maxWidth: 640,
          margin: '0 auto 40px',
        }}>{t.hero.body}</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Btn primary onClick={() => onNavigate('contact')}>{t.cta.quote}</Btn>
          <Btn onDark onClick={() => onNavigate('services')}>{t.cta.allProducts}</Btn>
        </div>
      </div>

      <div style={{
        position: 'relative', zIndex: 3, marginTop: -40, padding: '0 48px 60px',
        display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap',
      }}>
        {[
          { label: lang === 'th' ? 'เทศกาลสงกรานต์' : lang === 'zh' ? '泼水节' : 'Songkran Festival', type: 'festival' as const },
          { label: lang === 'th' ? 'โรงแรม 5 ดาว' : lang === 'zh' ? '五星级酒店' : 'Luxury Hotels', type: 'hotel' as const },
          { label: lang === 'th' ? 'ซูเปอร์มาร์เก็ต' : lang === 'zh' ? '连锁超市' : 'Supermarkets', type: 'supermarket' as const },
        ].map((p, i) => (
          <div key={i} style={{ width: 260, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.25)' }}>
            <IcePhoto type={p.type} h={160} tone="blue"/>
            <div style={{ padding: '14px 18px' }}>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                {p.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ClientLogoStrip = ({ lang }: { lang: Lang }) => {
  const t = I18N[lang];
  const clients = [
    { n: 'CENTARA', s: 'HOTELS' },
    { n: 'Tops', s: 'DAILY' },
    { n: 'MK', s: 'RESTAURANTS' },
    { n: 'LIDO', s: 'CONNECT' },
    { n: 'ICONSIAM', s: 'RETAIL' },
    { n: 'SIAM', s: 'PARAGON' },
  ];
  return (
    <section style={{ background: '#fff', padding: '56px 48px', borderTop: '1px solid #eee', borderBottom: '1px solid #eee' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#757575' }}>
          {t.hero.trustStripLabel}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 0, alignItems: 'center' }}>
        {clients.map((c, i) => (
          <div key={i} style={{
            padding: '20px 24px', textAlign: 'center',
            borderLeft: i > 0 ? '1px solid #eee' : 'none',
          }}>
            <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 18, fontWeight: 900, color: '#262626', letterSpacing: '0.04em' }}>{c.n}</div>
            <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 9, fontWeight: 400, color: '#bbbbbb', letterSpacing: '0.2em', marginTop: 4 }}>{c.s}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ScaleBand = ({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) => {
  const t = I18N[lang];
  return (
    <section style={{
      background: 'linear-gradient(90deg, #0a1929 0%, #123352 100%)', padding: '100px 48px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', right: -80, top: 40, opacity: 0.25, width: '50%' }}>
        <IcePhoto type="iceBlocks" h={420} tone="night"/>
      </div>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center', position: 'relative', zIndex: 2 }}>
        <div>
          <Eyebrow color="#7ec3ff">{lang === 'th' ? 'ทุกขนาด · ทุกโอกาส' : lang === 'zh' ? '各种规模 · 各种场合' : 'Every scale · Every occasion'}</Eyebrow>
          <SectionHeading light size={56}>{t.home.scaleHeading}</SectionHeading>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 16, fontWeight: 400, color: '#bfe3ff', lineHeight: 1.7, marginTop: 24, maxWidth: 460 }}>
            {t.home.scaleBody}
          </p>
          <div style={{ marginTop: 32 }}>
            <Btn onDark onClick={() => onNavigate('services')}>{t.cta.allProducts}</Btn>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: '#2a4057' }}>
          {[
            { num: '10', unit: 'KG', label: lang === 'th' ? 'ครัวเรือน' : lang === 'zh' ? '家庭' : 'Household' },
            { num: '500', unit: 'KG', label: lang === 'th' ? 'ร้านอาหาร' : lang === 'zh' ? '餐厅' : 'Restaurant' },
            { num: '50', unit: 'TON', label: lang === 'th' ? 'ซูเปอร์ / โรงแรม' : lang === 'zh' ? '超市 / 酒店' : 'Retail / Hotel' },
            { num: '1,000', unit: 'TON', label: lang === 'th' ? 'เทศกาลใหญ่' : lang === 'zh' ? '大型节庆' : 'Festival Scale' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#0a1929', padding: '32px 28px' }}>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 48, fontWeight: 200, color: '#fff', lineHeight: 1 }}>
                {s.num}<span style={{ fontSize: 18, fontWeight: 700, color: '#1c69d4', marginLeft: 6 }}>{s.unit}</span>
              </div>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 700, color: '#7a96b5', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 8 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({
  item,
  lang,
  onClick,
}: {
  item: { type: 'tubeIce' | 'iceBlocks' | 'flakeIce' | 'dry'; nameTh: string; nameEn: string; nameZh: string; desc: Record<string, string> };
  lang: Lang;
  onClick: () => void;
}) => {
  const [hover, setHover] = useState(false);
  const name = lang === 'th' ? item.nameTh : lang === 'zh' ? item.nameZh : item.nameEn;
  const sub = lang === 'th' ? item.nameEn : lang === 'zh' ? item.nameEn : item.nameTh;
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ background: '#f4f4f4', cursor: 'pointer', transition: 'transform 150ms ease', position: 'relative' }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <IcePhoto type={item.type} h={240} tone="blue"/>
        <div style={{
          position: 'absolute', inset: 0,
          background: hover ? 'linear-gradient(0deg, rgba(28,105,212,0.3), transparent)' : 'transparent',
          transition: 'background 150ms ease',
        }}/>
      </div>
      <div style={{ padding: '24px 20px' }}>
        <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 20, fontWeight: 400, color: '#262626', lineHeight: 1.2 }}>
          {name}
        </div>
        <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 4 }}>
          {sub}
        </div>
        <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 400, color: '#757575', marginTop: 10, lineHeight: 1.5 }}>
          {item.desc[lang] || item.desc.en}
        </div>
        <div style={{
          marginTop: 18, display: 'flex', alignItems: 'center', gap: 8,
          fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#1c69d4',
          letterSpacing: '0.14em', textTransform: 'uppercase',
        }}>
          {lang === 'th' ? 'รายละเอียด' : lang === 'zh' ? '详情' : 'Details'}
          <span style={{ transform: hover ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 150ms ease' }}>→</span>
        </div>
      </div>
    </div>
  );
};

const ServicesPreview = ({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) => {
  const t = I18N[lang];
  const items = [
    { type: 'tubeIce' as const, nameTh: 'น้ำแข็งหลอด', nameEn: 'Tube Ice', nameZh: '管冰', desc: { th: 'ใส บริสุทธิ์ สำหรับเครื่องดื่ม', en: 'Clear, pure — for beverages', zh: '纯净透明,适合饮料' } },
    { type: 'iceBlocks' as const, nameTh: 'น้ำแข็งซอง', nameEn: 'Block Ice', nameZh: '块冰', desc: { th: 'ก้อนใหญ่ 25 กก. สำหรับอุตสาหกรรม', en: '25 kg blocks — industrial use', zh: '25公斤块冰,工业用' } },
    { type: 'flakeIce' as const, nameTh: 'น้ำแข็งบด', nameEn: 'Flake Ice', nameZh: '碎冰', desc: { th: 'ละเอียด สำหรับอาหารทะเล', en: 'Fine flakes — for seafood', zh: '细碎冰,适合海鲜' } },
    { type: 'dry' as const, nameTh: 'Dry Ice', nameEn: 'Dry Ice', nameZh: '干冰', desc: { th: 'อุณหภูมิ -78°C สำหรับขนส่ง', en: '-78°C — cold-chain transport', zh: '-78°C 冷链运输' } },
  ];
  return (
    <section style={{ background: '#fff', padding: '100px 48px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <Eyebrow>{t.home.servicesEyebrow}</Eyebrow>
            <SectionHeading size={48}>{t.home.servicesHeading}</SectionHeading>
          </div>
          <Btn onClick={() => onNavigate('services')}>{t.cta.allProducts}</Btn>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
          {items.map((it, i) => (
            <ServiceCard key={i} item={it} lang={lang} onClick={() => onNavigate('services')}/>
          ))}
        </div>
      </div>
    </section>
  );
};

const CasesPreview = ({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) => {
  const t = I18N[lang];
  const cases = [
    { type: 'festival' as const, cat: lang==='th'?'เทศกาล':lang==='zh'?'节庆':'FESTIVAL', title: lang==='th'?'สงกรานต์สีลม 2568':lang==='zh'?'2025泼水节·是隆':'Songkran Silom 2025', meta: '320 TON · 7 DAYS' },
    { type: 'supermarket' as const, cat: lang==='th'?'ค้าปลีก':lang==='zh'?'零售':'RETAIL', title: 'Tops Daily · 48 สาขา', meta: '12 TON / DAY' },
    { type: 'restaurant' as const, cat: lang==='th'?'ร้านอาหาร':lang==='zh'?'餐饮':'RESTAURANT', title: 'MK Restaurants · Central', meta: '6 TON / WEEK' },
    { type: 'export' as const, cat: 'EXPORT', title: lang==='th'?'ส่งออก สปป.ลาว':lang==='zh'?'老挝出口':'Laos Export', meta: '24 TON / MONTH' },
  ];
  return (
    <section style={{ background: '#fff', padding: '100px 48px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <Eyebrow>{t.home.casesEyebrow}</Eyebrow>
            <SectionHeading size={48}>{t.home.casesHeading}</SectionHeading>
          </div>
          <Btn onClick={() => onNavigate('cases')}>{t.cta.allCases}</Btn>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
          {cases.map((c, i) => (
            <div key={i} onClick={() => onNavigate('cases')} style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
              <IcePhoto type={c.type} h={300} tone="blue"/>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(0deg, rgba(10,25,41,0.92) 0%, rgba(10,25,41,0.2) 55%, transparent 100%)',
              }}/>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 18px', color: '#fff' }}>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, letterSpacing: '0.2em', color: '#7ec3ff' }}>{c.cat}</div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 18, fontWeight: 400, marginTop: 6, lineHeight: 1.2 }}>{c.title}</div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 700, color: '#bfe3ff', letterSpacing: '0.14em', marginTop: 8 }}>{c.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProofBand = ({ lang }: { lang: Lang }) => {
  const t = I18N[lang];
  const certs = ['ISO 22000:2018', 'ISO 9001:2015', 'HACCP', 'GMP', 'อย. / FDA'];
  return (
    <section style={{ background: '#e8f4fd', padding: '80px 48px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'center' }}>
        <div>
          <Eyebrow>{t.home.proofEyebrow}</Eyebrow>
          <SectionHeading size={36}>{t.home.proofHeading}</SectionHeading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4 }}>
          {certs.map((c, i) => (
            <div key={i} style={{ background: '#fff', padding: '24px 16px', textAlign: 'center', borderTop: '3px solid #1c69d4' }}>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 900, color: '#262626', letterSpacing: '0.04em', lineHeight: 1.3 }}>
                {c}
              </div>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 400, color: '#757575', marginTop: 6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {lang === 'th' ? 'ได้รับการรับรอง' : lang === 'zh' ? '已认证' : 'Certified'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HomeCtaBand = ({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) => {
  const t = I18N[lang];
  return (
    <section style={{ background: '#0a1929', padding: '100px 48px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', opacity: 0.6 }}>
        <IcePhoto type="truck" h={500} tone="night"/>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0a1929 45%, transparent 80%)' }}/>
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <Eyebrow color="#7ec3ff">{t.home.ctaEyebrow}</Eyebrow>
        <SectionHeading light size={60} style={{ maxWidth: 700 }}>{t.home.ctaHeading}</SectionHeading>
        <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap' }}>
          <Btn primary onClick={() => onNavigate('contact')}>{t.cta.quote}</Btn>
          <Btn onDark onClick={() => onNavigate('cases')}>{t.cta.view}</Btn>
        </div>
      </div>
    </section>
  );
};

export default function HomePage({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) {
  return (
    <>
      <HomeHero lang={lang} onNavigate={onNavigate}/>
      <ClientLogoStrip lang={lang}/>
      <ScaleBand lang={lang} onNavigate={onNavigate}/>
      <ServicesPreview lang={lang} onNavigate={onNavigate}/>
      <CasesPreview lang={lang} onNavigate={onNavigate}/>
      <ProofBand lang={lang}/>
      <HomeCtaBand lang={lang} onNavigate={onNavigate}/>
    </>
  );
}
