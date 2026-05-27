'use client';

import { useState } from 'react';
import { I18N, Lang } from '@/lib/i18n';
import { Btn, Eyebrow, IcePhoto, SectionHeading } from './Shared';
import { HomeCtaBand } from './HomePage';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';

type ServiceType = {
  id: string;
  type: 'tubeIce' | 'iceBlocks' | 'flakeIce' | 'dry' | 'festival' | 'logistics' | 'supermarket';
  unit: Record<string, string>;
  name: Record<string, string>;
  desc: Record<string, string>;
  use: string[];
};

const SERVICES: ServiceType[] = [
  { id: 'tube', type: 'tubeIce', unit: { th: '10 กก. / ถุง', en: '10 kg / bag', zh: '10公斤/袋' }, name: { th: 'น้ำแข็งหลอด', en: 'Tube Ice', zh: '管冰' }, desc: { th: 'หลอดใส บริสุทธิ์ เหมาะสำหรับเครื่องดื่มทุกประเภท ร้านกาแฟ ร้านอาหาร บาร์', en: 'Clear, pure tubes for all beverages — cafes, restaurants, bars', zh: '透明纯净,适合各种饮料 — 咖啡店、餐厅、酒吧' }, use: ['CAFÉ','BAR','HOTEL'] },
  { id: 'block', type: 'iceBlocks', unit: { th: '25 กก. / ก้อน', en: '25 kg / block', zh: '25公斤/块' }, name: { th: 'น้ำแข็งซอง / ก้อน', en: 'Block Ice', zh: '块冰' }, desc: { th: 'ก้อนใหญ่สำหรับอุตสาหกรรม ตลาดสด เรือประมง และการขนส่ง', en: 'Large blocks for industrial, wet markets, fishing fleets, logistics', zh: '大块冰,用于工业、市场、渔船和运输' }, use: ['MARKET','FISHERY','INDUSTRIAL'] },
  { id: 'cube', type: 'iceBlocks', unit: { th: '10 กก. / ถุง', en: '10 kg / bag', zh: '10公斤/袋' }, name: { th: 'น้ำแข็งก้อน (Cube)', en: 'Cube Ice', zh: '方冰' }, desc: { th: 'ก้อนสี่เหลี่ยม สะอาด เหมาะสำหรับบาร์ โรงแรม งานเลี้ยง', en: 'Clean cubes — bars, luxury hotels, catering', zh: '方正洁净 — 酒吧、酒店、宴会' }, use: ['BAR','HOTEL','EVENT'] },
  { id: 'flake', type: 'flakeIce', unit: { th: '15 กก. / ถุง', en: '15 kg / bag', zh: '15公斤/袋' }, name: { th: 'น้ำแข็งบด / เกล็ด', en: 'Flake Ice', zh: '碎冰' }, desc: { th: 'เกล็ดละเอียด สำหรับอาหารทะเล ซูเปอร์มาร์เก็ต การแพทย์', en: 'Fine flakes for seafood, supermarkets, medical', zh: '细碎,用于海鲜、超市、医疗' }, use: ['SEAFOOD','RETAIL','MEDICAL'] },
  { id: 'dry', type: 'dry', unit: { th: '-78°C', en: '-78°C', zh: '-78°C' }, name: { th: 'Dry Ice (น้ำแข็งแห้ง)', en: 'Dry Ice', zh: '干冰' }, desc: { th: 'คาร์บอนไดออกไซด์แข็ง สำหรับขนส่งอาหาร ยา และเอฟเฟกต์เวที', en: 'Solid CO₂ for food/pharma transport and stage effects', zh: '固态CO₂ — 食品药品运输、舞台特效' }, use: ['PHARMA','STAGE','EXPORT'] },
  { id: 'festival', type: 'festival', unit: { th: '100+ ตัน', en: '100+ tonnes', zh: '100+吨' }, name: { th: 'บริการเทศกาลและอีเวนต์', en: 'Festival & Event Supply', zh: '节庆与活动供应' }, desc: { th: 'รองรับเทศกาล คอนเสิร์ต และงานอีเวนต์ขนาดใหญ่ พร้อมทีมประจำงาน', en: 'Large-scale festivals, concerts and events with on-site crew', zh: '大型节庆、演唱会与活动,配专属团队' }, use: ['FESTIVAL','CONCERT','SPORTS'] },
  { id: 'coldchain', type: 'logistics', unit: { th: '24/7', en: '24/7', zh: '24/7' }, name: { th: 'Cold Chain Logistics', en: 'Cold Chain Logistics', zh: '冷链物流' }, desc: { th: 'รถห้องเย็นควบคุมอุณหภูมิทั่วประเทศ ติดตามแบบเรียลไทม์', en: 'Temperature-controlled fleet, real-time tracking, nationwide', zh: '全国冷藏车队,实时追踪' }, use: ['EXPORT','PHARMA','RETAIL'] },
  { id: 'private', type: 'supermarket', unit: { th: 'OEM', en: 'OEM', zh: 'OEM代工' }, name: { th: 'Private Label Packaging', en: 'Private Label Packaging', zh: '自有品牌包装' }, desc: { th: 'บรรจุน้ำแข็งในแบรนด์ของคุณ ออกแบบถุง พิมพ์ฉลาก', en: 'Your brand, your packaging — bag design, custom labels', zh: '您的品牌、您的包装 — 设计与定制标签' }, use: ['RETAIL','HOTEL','CHAIN'] },
];

const ServiceDetail = ({ service, lang, onNavigate }: { service: ServiceType; lang: Lang; onNavigate: (p: Page) => void }) => {
  const [hover, setHover] = useState(false);
  const s = service;
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ background: hover ? '#e8f4fd' : '#f4f4f4', display: 'grid', gridTemplateColumns: '1fr 1fr', transition: 'background 150ms ease' }}
    >
      <IcePhoto type={s.type} h={260} tone="blue"/>
      <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 22, fontWeight: 400, color: '#262626', lineHeight: 1.2, marginBottom: 12 }}>
            {s.name[lang] || s.name.en}
          </div>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14 }}>
            {s.unit[lang] || s.unit.en}
          </div>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 400, color: '#757575', lineHeight: 1.5 }}>
            {s.desc[lang] || s.desc.en}
          </p>
        </div>
        <div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 20, marginBottom: 16 }}>
            {s.use.map(u => (
              <span key={u} style={{
                fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900,
                color: '#262626', letterSpacing: '0.16em', padding: '4px 10px',
                border: '1px solid #262626',
              }}>{u}</span>
            ))}
          </div>
          <div
            onClick={() => onNavigate('contact')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#1c69d4',
              letterSpacing: '0.14em', textTransform: 'uppercase', cursor: 'pointer',
            }}
          >
            {lang === 'th' ? 'ขอใบเสนอราคา' : lang === 'zh' ? '获取报价' : 'Request Quote'}
            <span style={{ transform: hover ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 150ms ease' }}>→</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ServicesPage({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) {
  const t = I18N[lang];
  return (
    <>
      <section style={{
        background: 'linear-gradient(180deg, #0a1929 0%, #1e4a7a 100%)',
        padding: '80px 48px 120px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', opacity: 0.45 }}>
          <IcePhoto type="machinery" h={500} tone="night"/>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0a1929 40%, transparent 90%)' }}/>
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <Eyebrow color="#7ec3ff">{t.services.eyebrow}</Eyebrow>
          <SectionHeading light size={72}>{t.services.heading}</SectionHeading>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 16, color: 'rgba(255,255,255,0.8)', maxWidth: 540, lineHeight: 1.7, marginTop: 24 }}>
            {t.services.body}
          </p>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 4 }}>
          {SERVICES.map(s => (
            <ServiceDetail key={s.id} service={s} lang={lang} onNavigate={onNavigate}/>
          ))}
        </div>
      </section>

      <section style={{ background: '#0a1929', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Eyebrow color="#7ec3ff">{t.services.capacitiesHeading}</Eyebrow>
          <SectionHeading light size={40} style={{ marginBottom: 48, maxWidth: 640 }}>
            {lang === 'th' ? 'จากครัวเรือนถึงเทศกาลระดับประเทศ' : lang === 'zh' ? '从家庭到全国性节庆' : 'From household to nationwide festival'}
          </SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: '#1a2f47' }}>
            {[
              { scale: 'S', range: '10 – 500 KG', name: {th:'ครัวเรือน & ร้านเล็ก', en:'Home & Small Shop', zh:'家庭和小店'}, time: {th:'ส่งภายในวัน', en:'Same-day', zh:'当天送达'} },
              { scale: 'M', range: '500 KG – 5 TON', name: {th:'ร้านอาหาร & คาเฟ่', en:'Restaurant & Café', zh:'餐厅和咖啡店'}, time: {th:'ส่งประจำทุกวัน', en:'Daily delivery', zh:'每日配送'} },
              { scale: 'L', range: '5 – 50 TON', name: {th:'โรงแรม & ซูเปอร์มาร์เก็ต', en:'Hotel & Supermarket', zh:'酒店和超市'}, time: {th:'สัญญาระยะยาว', en:'Long-term contract', zh:'长期合约'} },
              { scale: 'XL', range: '50 – 1,000+ TON', name: {th:'เทศกาล & คอนเสิร์ต', en:'Festival & Concert', zh:'节庆和演唱会'}, time: {th:'ทีมประจำงาน', en:'On-site team', zh:'现场团队'} },
            ].map((c, i) => (
              <div key={i} style={{ background: '#0a1929', padding: '40px 28px' }}>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 80, fontWeight: 200, color: '#1c69d4', lineHeight: 1 }}>{c.scale}</div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#fff', letterSpacing: '0.2em', marginTop: 16 }}>
                  {c.range}
                </div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 18, fontWeight: 400, color: '#fff', marginTop: 14, lineHeight: 1.3 }}>
                  {c.name[lang] || c.name.en}
                </div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 400, color: '#7a96b5', marginTop: 8, letterSpacing: '0.06em' }}>
                  {c.time[lang] || c.time.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeCtaBand lang={lang} onNavigate={onNavigate}/>
    </>
  );
}
