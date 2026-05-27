'use client';

import { useState, useEffect } from 'react';
import { I18N, Lang } from '@/lib/i18n';
import { Btn, Eyebrow, IcePhoto, SectionHeading } from './Shared';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';
type CaseType = 'festival' | 'supermarket' | 'restaurant' | 'export' | 'hotel' | 'river';
type CatType = 'festival' | 'retail' | 'restaurant' | 'export';

type Case = {
  id: string;
  cat: CatType;
  type: CaseType;
  tons: string;
  days: string;
  year: string;
  title: Record<string, string>;
  client: Record<string, string>;
  summary: Record<string, string>;
};

const CASES: Case[] = [
  { id: 'songkran', cat: 'festival', type: 'festival', tons: '320 TON', days: '7 DAYS', year: '2568',
    title: { th: 'Songkran Silom 2025', en: 'Songkran Silom 2025', zh: '2025泼水节·是隆' },
    client: { th: 'กรุงเทพมหานคร', en: 'Bangkok Metropolitan Admin.', zh: '曼谷市政府' },
    summary: { th: 'จัดส่งน้ำแข็ง 320 ตัน ในช่วง 7 วัน รองรับผู้ร่วมงานกว่า 2 ล้านคน', en: '320 tonnes over 7 days, serving 2M+ attendees', zh: '7天内供应320吨,服务逾200万观众' } },
  { id: 'tops', cat: 'retail', type: 'supermarket', tons: '12 TON/DAY', days: 'ONGOING', year: '2567–',
    title: { th: 'Tops Daily · 48 สาขา', en: 'Tops Daily · 48 branches', zh: 'Tops Daily · 48家分店' },
    client: { th: 'Central Retail', en: 'Central Retail', zh: '尚泰零售' },
    summary: { th: 'จัดส่งน้ำแข็งหลอดทุกวัน 48 สาขาทั่วกรุงเทพฯ', en: 'Daily tube ice delivery to 48 branches across Bangkok', zh: '每日管冰配送至曼谷48家分店' } },
  { id: 'mk', cat: 'restaurant', type: 'restaurant', tons: '6 TON/WEEK', days: 'ONGOING', year: '2566–',
    title: { th: 'MK Restaurants · Central', en: 'MK Restaurants · Central', zh: 'MK餐厅 · 尚泰' },
    client: { th: 'MK Restaurants', en: 'MK Restaurants', zh: 'MK餐厅' },
    summary: { th: 'น้ำแข็งหลอดและน้ำแข็งบด สำหรับ 24 สาขา ในเขตฝั่งธน', en: 'Tube & flake ice for 24 branches across western Bangkok', zh: '为曼谷西区24家分店供应管冰与碎冰' } },
  { id: 'laos', cat: 'export', type: 'export', tons: '24 TON/MO', days: 'ONGOING', year: '2565–',
    title: { th: 'ส่งออก สปป.ลาว', en: 'Laos PDR Export', zh: '老挝出口' },
    client: { th: 'Beerlao Partners', en: 'Beerlao Partners', zh: '老啤合作伙伴' },
    summary: { th: 'Dry ice สำหรับขนส่งเครื่องดื่มข้ามพรมแดน', en: 'Dry ice for cross-border beverage cold-chain', zh: '干冰用于跨境饮料冷链' } },
  { id: 'iconsiam', cat: 'retail', type: 'hotel', tons: '40 TON', days: '3 DAYS', year: '2568',
    title: { th: 'ICONSIAM Grand Opening', en: 'ICONSIAM Grand Opening', zh: 'ICONSIAM开幕' },
    client: { th: 'Siam Piwat', en: 'Siam Piwat', zh: '暹罗未来' },
    summary: { th: 'Dry ice effects สำหรับพิธีเปิด และ ice sculpture 12 ชิ้น', en: 'Dry ice stage effects and 12 ice sculptures', zh: '舞台干冰特效与12件冰雕' } },
  { id: 'marathon', cat: 'festival', type: 'festival', tons: '80 TON', days: '2 DAYS', year: '2567',
    title: { th: 'Bangkok Marathon 2567', en: 'Bangkok Marathon 2024', zh: '2024曼谷马拉松' },
    client: { th: 'Sports Authority of Thailand', en: 'Sports Authority of Thailand', zh: '泰国体育局' },
    summary: { th: 'Cooling station 18 จุดตลอดเส้นทาง นักวิ่ง 35,000 คน', en: '18 cooling stations along route, 35,000 runners', zh: '沿途18个降温站,35,000名跑者' } },
  { id: 'centara', cat: 'restaurant', type: 'hotel', tons: '8 TON/WEEK', days: 'ONGOING', year: '2564–',
    title: { th: 'Centara Grand · ฝั่งธน', en: 'Centara Grand · Thonburi', zh: 'Centara Grand·吞武里' },
    client: { th: 'Centara Hotels', en: 'Centara Hotels', zh: '森塔拉酒店集团' },
    summary: { th: 'Cube ice สำหรับบาร์ และ flake ice สำหรับห้องอาหาร seafood', en: 'Cube ice for bars, flake ice for seafood restaurant', zh: '酒吧方冰与海鲜餐厅碎冰' } },
  { id: 'fishmarket', cat: 'export', type: 'river', tons: '15 TON/DAY', days: 'ONGOING', year: '2560–',
    title: { th: 'ตลาดปลาสะพานปลา', en: 'Bangkok Fish Market', zh: '曼谷鱼市场' },
    client: { th: 'Fish Marketing Organization', en: 'Fish Marketing Organization', zh: '水产销售局' },
    summary: { th: 'น้ำแข็งซองส่งตรงสะพานปลาทุกเช้า 04:00 น.', en: 'Block ice delivered every morning at 4am', zh: '每日凌晨4点送达块冰' } },
];

const CATEGORIES = [
  { id: 'all', label: { th: 'ทั้งหมด', en: 'All', zh: '全部' } },
  { id: 'festival', label: { th: 'เทศกาล & อีเวนต์', en: 'Festival & Event', zh: '节庆与活动' } },
  { id: 'restaurant', label: { th: 'ร้านอาหาร & โรงแรม', en: 'Restaurant & Hotel', zh: '餐厅与酒店' } },
  { id: 'retail', label: { th: 'ค้าปลีก', en: 'Retail', zh: '零售' } },
  { id: 'export', label: { th: 'ส่งออก & อื่นๆ', en: 'Export & Other', zh: '出口与其他' } },
];

const CaseCard = ({ c, lang, onClick }: { c: Case; lang: Lang; onClick: () => void }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ cursor: 'pointer', background: '#f4f4f4', transition: 'transform 150ms ease' }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <IcePhoto type={c.type} h={240} tone="blue"/>
        <div style={{
          position: 'absolute', top: 14, left: 14, background: '#fff', padding: '6px 10px',
          fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, letterSpacing: '0.14em', color: '#1c69d4', textTransform: 'uppercase',
        }}>
          {c.cat}
        </div>
        <div style={{ position: 'absolute', inset: 0, background: hover ? 'rgba(28,105,212,0.15)' : 'transparent', transition: 'background 150ms ease' }}/>
      </div>
      <div style={{ padding: '24px 22px' }}>
        <div style={{ display: 'flex', gap: 14, marginBottom: 10 }}>
          <span style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.14em' }}>{c.tons}</span>
          <span style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, color: '#757575', letterSpacing: '0.14em' }}>{c.days}</span>
          <span style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, color: '#757575', letterSpacing: '0.14em' }}>{c.year}</span>
        </div>
        <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 20, fontWeight: 400, color: '#262626', lineHeight: 1.2, marginBottom: 8 }}>
          {c.title[lang] || c.title.en}
        </div>
        <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 400, color: '#757575', lineHeight: 1.5 }}>
          {c.summary[lang] || c.summary.en}
        </div>
      </div>
    </div>
  );
};

const CaseModal = ({ c, lang, onClose, onNavigate }: { c: Case; lang: Lang; onClose: () => void; onNavigate: (p: Page) => void }) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(10,25,41,0.92)',
        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 40, animation: 'fadeIn 150ms ease',
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', maxWidth: 960, width: '100%', maxHeight: '90vh', overflow: 'auto',
      }}>
        <div style={{ position: 'relative' }}>
          <IcePhoto type={c.type} h={360} tone="blue"/>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16, width: 40, height: 40,
              background: '#fff', border: 'none', fontSize: 24, cursor: 'pointer',
              fontFamily: "'Kanit', sans-serif", fontWeight: 300, color: '#262626',
            }}
          >×</button>
          <div style={{
            position: 'absolute', top: 16, left: 16, background: '#1c69d4', padding: '6px 12px',
            fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, letterSpacing: '0.16em', color: '#fff', textTransform: 'uppercase',
          }}>
            {c.cat} · {c.year}
          </div>
        </div>
        <div style={{ padding: '40px 48px 48px' }}>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 10 }}>
            {c.client[lang] || c.client.en}
          </div>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 36, fontWeight: 400, color: '#262626', lineHeight: 1.2, marginBottom: 20 }}>
            {c.title[lang] || c.title.en}
          </div>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 15, fontWeight: 400, color: '#757575', lineHeight: 1.7, marginBottom: 28 }}>
            {c.summary[lang] || c.summary.en}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, background: '#eee', marginBottom: 32 }}>
            {[
              { l: lang==='th'?'ปริมาณ':lang==='zh'?'量':'Volume', v: c.tons },
              { l: lang==='th'?'ระยะเวลา':lang==='zh'?'期间':'Duration', v: c.days },
              { l: lang==='th'?'ปี':lang==='zh'?'年份':'Year', v: c.year },
            ].map((x,i)=>(
              <div key={i} style={{ background: '#f4f4f4', padding: '20px' }}>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 900, color: '#757575', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 8 }}>{x.l}</div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 24, fontWeight: 300, color: '#262626' }}>{x.v}</div>
              </div>
            ))}
          </div>
          <Btn primary onClick={() => { onClose(); onNavigate('contact'); }}>
            {lang === 'th' ? 'ขอใบเสนอราคา' : lang === 'zh' ? '获取报价' : 'Request Quote'}
          </Btn>
        </div>
      </div>
    </div>
  );
};

export default function CasesPage({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) {
  const t = I18N[lang];
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<Case | null>(null);
  const filtered = filter === 'all' ? CASES : CASES.filter(c => c.cat === filter);

  return (
    <>
      <section style={{ background: '#0a1929', padding: '80px 48px 100px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -40, top: 0, bottom: 0, width: '45%', opacity: 0.5 }}>
          <IcePhoto type="festival" h={480} tone="night"/>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0a1929 50%, transparent 95%)' }}/>
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <Eyebrow color="#7ec3ff">{t.cases.eyebrow}</Eyebrow>
          <SectionHeading light size={72}>{t.cases.heading}</SectionHeading>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 16, color: 'rgba(255,255,255,0.8)', maxWidth: 540, lineHeight: 1.7, marginTop: 24 }}>
            {t.cases.body}
          </p>
          <div style={{ display: 'flex', gap: 32, marginTop: 40, flexWrap: 'wrap' }}>
            {[
              { n: '1,200+', l: lang==='th'?'ลูกค้าไว้วางใจ':lang==='zh'?'客户信赖':'Trusted clients' },
              { n: '100', l: lang==='th'?'ปีแห่งประสบการณ์':lang==='zh'?'年经验':'years of experience' },
              { n: '15', l: lang==='th'?'เขตฝั่งธน':lang==='zh'?'吞武里15区':'Thonburi districts' },
              { n: '99.8%', l: lang==='th'?'ส่งตรงเวลา':lang==='zh'?'准时送达':'On-time delivery' },
            ].map((s,i)=>(
              <div key={i} style={{ borderLeft: '3px solid #1c69d4', paddingLeft: 16 }}>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 36, fontWeight: 200, color: '#fff', lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 700, color: '#7a96b5', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '32px 48px', borderBottom: '1px solid #eee' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              style={{
                fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 900,
                padding: '10px 20px', border: '1px solid',
                borderColor: filter === c.id ? '#1c69d4' : '#ddd',
                background: filter === c.id ? '#1c69d4' : '#fff',
                color: filter === c.id ? '#fff' : '#262626',
                letterSpacing: '0.1em', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'all 150ms ease',
              }}
            >{c.label[lang] || c.label.en}</button>
          ))}
        </div>
      </section>

      <section style={{ background: '#fff', padding: '48px 48px 80px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
          {filtered.map(c => <CaseCard key={c.id} c={c} lang={lang} onClick={() => setSelected(c)}/>)}
        </div>
      </section>

      {selected && <CaseModal c={selected} lang={lang} onClose={() => setSelected(null)} onNavigate={onNavigate}/>}

      <section style={{ background: '#e8f4fd', padding: '80px 48px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 64, color: '#1c69d4', fontFamily: 'Georgia, serif', lineHeight: 1, marginBottom: 16 }}>&ldquo;</div>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 24, fontWeight: 300, color: '#262626', lineHeight: 1.5, marginBottom: 32 }}>
            {lang === 'th'
              ? 'ส่งตรงเวลา คุณภาพสม่ำเสมอ ทีมงานช่วยวางแผนลุ้นเทศกาลทุกครั้ง ทำงานกันมาสิบปี ไม่เคยผิดหวัง'
              : lang === 'zh'
                ? '准时送达,品质稳定,团队协助规划每次节庆。合作十年,从未失望。'
                : 'On time, consistent quality, and their team plans every festival with us. A hundred years — never a disappointment.'}
          </div>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            คุณสมชาย วัฒนา · Operations Director
          </div>
          <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 400, color: '#757575', marginTop: 6 }}>
            Central Retail Corporation
          </div>
        </div>
      </section>
    </>
  );
}
