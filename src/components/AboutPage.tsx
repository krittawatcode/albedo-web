'use client';

import { I18N, Lang } from '@/lib/i18n';
import { Btn, Eyebrow, IcePhoto, SectionHeading } from './Shared';
import { HomeCtaBand } from './HomePage';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';

const TIMELINE = [
  { year: '2469', en: '1926', t: { th: 'ก่อตั้งโรงน้ำแข็งไม้ริมแม่น้ำเจ้าพระยา', en: 'Founded — wooden icehouse on the Chao Phraya', zh: '湄南河畔木制冰屋创立' }, who: { th: '"แม่ของธนวรัญ"', en: '"Mae of the Friends"', zh: '"朋友们的妈妈"' } },
  { year: '2497', en: '1954', t: { th: 'เปลี่ยนมาใช้เครื่องทำน้ำแข็งระบบแอมโมเนีย', en: 'Switched to ammonia refrigeration', zh: '改用氨制冷系统' } },
  { year: '2518', en: '1975', t: { th: 'เริ่มผลิตน้ำแข็งหลอด เพื่อร้านอาหารฝั่งธน', en: 'Began tube-ice production for Thonburi restaurants', zh: '开始为吞武里餐厅生产管冰' } },
  { year: '2543', en: '2000', t: { th: 'ย้ายโรงงานสู่สถานที่ปัจจุบัน ขยาย 50 ตัน/วัน', en: 'Relocated factory · 50 ton/day capacity', zh: '迁至现址,产能达50吨/日' } },
  { year: '2558', en: '2015', t: { th: 'ได้รับรอง ISO 22000:2005 และ HACCP', en: 'ISO 22000 & HACCP certified', zh: '获ISO 22000与HACCP认证' } },
  { year: '2565', en: '2022', t: { th: 'ติดตั้งสายการผลิตอัตโนมัติ Vogt รุ่นใหม่ล่าสุด', en: 'Installed latest Vogt automated line', zh: '安装最新Vogt全自动生产线' } },
  { year: '2569', en: '2026', t: { th: 'ครบ 100 ปี · กำลังผลิต 200 ตัน/วัน', en: '100 years · 200 ton/day capacity', zh: '百年·日产200吨' } },
];

const CERTS = [
  { code: 'ISO 22000:2018', name: { th: 'ระบบจัดการความปลอดภัยของอาหาร', en: 'Food Safety Management', zh: '食品安全管理体系' }, issued: '2565', by: 'BSI Thailand' },
  { code: 'ISO 9001:2015', name: { th: 'ระบบจัดการคุณภาพ', en: 'Quality Management', zh: '质量管理体系' }, issued: '2564', by: 'BSI Thailand' },
  { code: 'HACCP', name: { th: 'การวิเคราะห์อันตรายและจุดวิกฤต', en: 'Hazard Analysis Critical Control', zh: '危害分析关键控制点' }, issued: '2558', by: 'BSI Thailand' },
  { code: 'GMP', name: { th: 'หลักเกณฑ์วิธีการที่ดีในการผลิต', en: 'Good Manufacturing Practice', zh: '良好生产规范' }, issued: '2556', by: 'กรมอนามัย' },
  { code: 'อย. / FDA', name: { th: 'สำนักงานคณะกรรมการอาหารและยา', en: 'Thai FDA Registration', zh: '泰国FDA注册' }, issued: '2540', by: 'สำนักงาน อย.' },
];

const MACHINERY = [
  { name: { th: 'เครื่องผลิตน้ำแข็งหลอด Vogt', en: 'Vogt Tube Ice Machine', zh: 'Vogt管冰机' }, cap: { th: '80 ตัน/วัน', en: '80 ton/day', zh: '80吨/日' }, since: '2022' },
  { name: { th: 'ระบบกรองน้ำ RO', en: 'RO Water Filtration', zh: 'RO净水系统' }, cap: { th: '120 ม³/วัน', en: '120 m³/day', zh: '120m³/日' }, since: '2019' },
  { name: { th: 'ห้องเย็นระบบ NH₃', en: 'Ammonia Cold Room', zh: '氨制冷冷库' }, cap: { th: '500 ตัน', en: '500 ton storage', zh: '500吨储存' }, since: '2015' },
  { name: { th: 'รถบรรทุกห้องเย็น', en: 'Refrigerated Trucks', zh: '冷藏运输车' }, cap: { th: '24 คัน', en: '24 vehicles', zh: '24辆' }, since: '2020' },
];

export default function AboutPage({ lang, onNavigate }: { lang: Lang; onNavigate: (p: Page) => void }) {
  const t = I18N[lang];

  return (
    <>
      <section style={{
        background: 'linear-gradient(180deg, #0a1929 0%, #1e4a7a 100%)',
        padding: '80px 48px 120px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%', opacity: 0.5 }}>
          <IcePhoto type="river" h={500} tone="night"/>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0a1929 40%, transparent 90%)' }}/>
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <Eyebrow color="#7ec3ff">{t.about.eyebrow}</Eyebrow>
          <SectionHeading light size={72}>{t.about.heading}</SectionHeading>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 16, color: 'rgba(255,255,255,0.8)', maxWidth: 540, lineHeight: 1.7, marginTop: 24 }}>
            {t.about.body}
          </p>
          <div style={{ display: 'flex', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
            {[
              { n: '1926', l: lang==='th'?'ปีที่ก่อตั้ง':lang==='zh'?'创立年份':'Founded' },
              { n: '200', l: lang==='th'?'ตัน/วัน':lang==='zh'?'吨/日':'ton / day' },
              { n: '4', l: lang==='th'?'รุ่นครอบครัว':lang==='zh'?'代传承':'family generations' },
              { n: '100+', l: lang==='th'?'ปีแห่งความไว้วางใจ':lang==='zh'?'年信赖':'years of trust' },
            ].map((s,i)=>(
              <div key={i} style={{ borderLeft: '3px solid #1c69d4', paddingLeft: 16 }}>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 40, fontWeight: 200, color: '#fff', lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 700, color: '#7a96b5', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: '#fff', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Eyebrow>{t.about.timelineHeading}</Eyebrow>
          <div style={{ position: 'relative', marginTop: 48 }}>
            <div style={{ position: 'absolute', left: 80, top: 0, bottom: 0, width: 1, background: '#eee' }}/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {TIMELINE.map((item, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 40, paddingBottom: 48, position: 'relative' }}>
                  <div style={{ textAlign: 'right', paddingRight: 40, paddingTop: 4 }}>
                    <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 28, fontWeight: 200, color: '#1c69d4', lineHeight: 1 }}>
                      {lang === 'en' ? item.en : item.year}
                    </div>
                    <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 700, color: '#bbbbbb', letterSpacing: '0.14em', marginTop: 4 }}>
                      {lang !== 'en' && item.en}
                    </div>
                  </div>
                  <div style={{ paddingLeft: 24, borderLeft: '3px solid #1c69d4', paddingTop: 4 }}>
                    <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 18, fontWeight: 400, color: '#262626', lineHeight: 1.3 }}>
                      {item.t[lang] || item.t.en}
                    </div>
                    {item.who && (
                      <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 12, fontWeight: 700, color: '#1c69d4', marginTop: 8, letterSpacing: '0.06em' }}>
                        {item.who[lang] || item.who.en}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* River photo band */}
      <div style={{ height: 360, position: 'relative', overflow: 'hidden' }}>
        <IcePhoto type="river" h={360} tone="blue"/>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(10,25,41,0.5)',
        }}>
          <div style={{ textAlign: 'center', color: '#fff' }}>
            <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#7ec3ff', marginBottom: 16 }}>
              {lang === 'th' ? 'แม่น้ำเจ้าพระยา · ฝั่งธนบุรี' : lang === 'zh' ? '湄南河 · 吞武里' : 'Chao Phraya River · Thonburi'}
            </div>
            <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 48, fontWeight: 200, letterSpacing: '0.08em' }}>
              {lang === 'th' ? 'ตั้งแต่ พ.ศ. 2469' : lang === 'zh' ? '自1926年' : 'Since 1926'}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <section style={{ background: '#f4f4f4', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Eyebrow>{t.about.certsEyebrow}</Eyebrow>
          <SectionHeading size={40} style={{ marginBottom: 48 }}>{t.about.certsHeading}</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4 }}>
            {CERTS.map((cert, i) => (
              <div key={i} style={{ background: '#fff', padding: '32px 24px', borderTop: '3px solid #1c69d4' }}>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 20, fontWeight: 900, color: '#1c69d4', marginBottom: 12 }}>
                  {cert.code}
                </div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 400, color: '#262626', lineHeight: 1.4, marginBottom: 16 }}>
                  {cert.name[lang] || cert.name.en}
                </div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 700, color: '#757575', letterSpacing: '0.08em' }}>
                  {cert.by}
                </div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 10, fontWeight: 400, color: '#bbbbbb', marginTop: 4 }}>
                  {lang === 'th' ? `ได้รับ: ${cert.issued}` : lang === 'zh' ? `认证年份: ${cert.issued}` : `Issued: ${cert.issued}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery */}
      <section style={{ background: '#0a1929', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <Eyebrow color="#7ec3ff">{t.about.machineryEyebrow}</Eyebrow>
            <SectionHeading light size={40}>{t.about.machineryHeading}</SectionHeading>
            <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 15, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginTop: 24 }}>
              {lang === 'th'
                ? 'โรงงานของเราติดตั้งเครื่องจักรจากผู้ผลิตชั้นนำระดับโลก ด้วยระบบอัตโนมัติที่ทันสมัย รับรองคุณภาพและความสม่ำเสมอทุกชุดการผลิต'
                : lang === 'zh'
                  ? '我们的工厂配备全球顶级制造商的设备,采用先进自动化系统,确保每批产品的品质稳定一致。'
                  : 'Our factory is equipped with machinery from world-leading manufacturers, with advanced automation ensuring quality and consistency across every production run.'}
            </p>
            <div style={{ marginTop: 32 }}>
              <Btn onDark onClick={() => onNavigate('contact')}>
                {lang === 'th' ? 'ขอเยี่ยมชมโรงงาน' : lang === 'zh' ? '申请参观工厂' : 'Request Factory Visit'}
              </Btn>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: '#1a2f47' }}>
            {MACHINERY.map((m, i) => (
              <div key={i} style={{ background: '#0a1929', padding: '28px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 16, fontWeight: 400, color: '#fff', marginBottom: 6 }}>
                    {m.name[lang] || m.name.en}
                  </div>
                  <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 400, color: '#7a96b5' }}>
                    {lang === 'th' ? `ติดตั้ง: ${m.since}` : lang === 'zh' ? `安装: ${m.since}` : `Since: ${m.since}`}
                  </div>
                </div>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 20, fontWeight: 200, color: '#1c69d4', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {m.cap[lang] || m.cap.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery photo */}
      <div style={{ height: 400, overflow: 'hidden' }}>
        <IcePhoto type="machinery" h={400} tone="blue"/>
      </div>

      <HomeCtaBand lang={lang} onNavigate={onNavigate}/>
    </>
  );
}
