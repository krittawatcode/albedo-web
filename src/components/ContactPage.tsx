'use client';

import { useState, CSSProperties } from 'react';
import { I18N, Lang } from '@/lib/i18n';
import { Eyebrow, IcePhoto, SectionHeading } from './Shared';

const PRODUCT_OPTIONS = [
  { id: 'tube',  th: 'น้ำแข็งหลอด', en: 'Tube Ice', zh: '管冰' },
  { id: 'block', th: 'น้ำแข็งซอง / ก้อน', en: 'Block Ice', zh: '块冰' },
  { id: 'cube',  th: 'น้ำแข็งก้อน (Cube)', en: 'Cube Ice', zh: '方冰' },
  { id: 'flake', th: 'น้ำแข็งบด', en: 'Flake Ice', zh: '碎冰' },
  { id: 'dry',   th: 'Dry Ice', en: 'Dry Ice', zh: '干冰' },
  { id: 'mix',   th: 'หลายประเภท', en: 'Multiple types', zh: '多种类型' },
];

const EVENT_OPTIONS = [
  { id: 'restaurant', th: 'ร้านอาหาร / คาเฟ่', en: 'Restaurant / Café', zh: '餐厅 / 咖啡店' },
  { id: 'hotel',      th: 'โรงแรม', en: 'Hotel', zh: '酒店' },
  { id: 'retail',     th: 'ซูเปอร์มาร์เก็ต / ค้าปลีก', en: 'Supermarket / Retail', zh: '超市 / 零售' },
  { id: 'festival',   th: 'เทศกาล / อีเวนต์', en: 'Festival / Event', zh: '节庆 / 活动' },
  { id: 'industrial', th: 'อุตสาหกรรม', en: 'Industrial', zh: '工业' },
  { id: 'export',     th: 'ส่งออก', en: 'Export', zh: '出口' },
  { id: 'household',  th: 'ครัวเรือน', en: 'Household', zh: '家庭' },
  { id: 'other',      th: 'อื่นๆ', en: 'Other', zh: '其他' },
];

const inputStyle: CSSProperties = {
  fontFamily: "'Kanit', sans-serif", fontSize: 14, fontWeight: 400,
  width: '100%', padding: '14px 16px',
  border: '1px solid #ddd', borderRadius: 0,
  background: '#fff', color: '#262626',
  outline: 'none', boxSizing: 'border-box',
};

const labelStyle: CSSProperties = {
  fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900,
  color: '#262626', letterSpacing: '0.16em', textTransform: 'uppercase',
  display: 'block', marginBottom: 8,
};

const errorStyle: CSSProperties = {
  fontFamily: "'Kanit', sans-serif", fontSize: 11, color: '#d32f2f',
  marginTop: 6,
};

type FormData = {
  name: string;
  phone: string;
  company: string;
  product: string;
  volume: string;
  eventType: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = I18N[lang];
  const [form, setForm] = useState<FormData>({ name: '', phone: '', company: '', product: '', volume: '', eventType: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = t.contact.form.errors.name;
    if (!/^\d{9,10}$/.test(form.phone.replace(/[-\s]/g, ''))) e.phone = t.contact.form.errors.phone;
    if (!form.product) e.product = t.contact.form.errors.product;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  return (
    <>
      <section style={{
        background: 'linear-gradient(180deg, #0a1929 0%, #1e4a7a 100%)',
        padding: '80px 48px 120px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%', opacity: 0.45 }}>
          <IcePhoto type="logistics" h={500} tone="night"/>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0a1929 40%, transparent 90%)' }}/>
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <Eyebrow color="#7ec3ff">{t.contact.eyebrow}</Eyebrow>
          <SectionHeading light size={72}>{t.contact.heading}</SectionHeading>
          <p style={{ fontFamily: "'Kanit', sans-serif", fontSize: 16, color: 'rgba(255,255,255,0.8)', maxWidth: 540, lineHeight: 1.7, marginTop: 24 }}>
            {t.contact.body}
          </p>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '80px 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>

          {/* Contact info */}
          <div>
            <div style={{ marginBottom: 48 }}>
              <Eyebrow>{lang === 'th' ? 'ข้อมูลติดต่อ' : lang === 'zh' ? '联系信息' : 'Contact Information'}</Eyebrow>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28, marginTop: 24 }}>
                {[
                  {
                    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1c69d4" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>,
                    label: lang === 'th' ? 'โทรศัพท์' : lang === 'zh' ? '电话' : 'Phone',
                    value: '02-882-1228 / 081-714-0688',
                  },
                  {
                    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1c69d4" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                    label: 'Email',
                    value: 'info@THANAWARAN.co.th',
                  },
                  {
                    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1c69d4" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                    label: lang === 'th' ? 'ที่อยู่' : lang === 'zh' ? '地址' : 'Address',
                    value: lang === 'th'
                      ? '34 หมู่ 10 ถ.สวนผัก แขวงตลิ่งชัน เขตตลิ่งชัน กรุงเทพฯ 10170'
                      : lang === 'zh'
                        ? '曼谷他林参区 素安帕路34号 邮编10170'
                        : '34 Moo 10, Suan Phak Rd., Taling Chan, Bangkok 10170',
                  },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ marginTop: 2, flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#1c69d4', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 6 }}>
                        {item.label}
                      </div>
                      <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 14, fontWeight: 400, color: '#262626', lineHeight: 1.5 }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#0a1929', padding: '32px' }}>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 11, fontWeight: 900, color: '#7ec3ff', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>
                {lang === 'th' ? 'เวลาทำการ' : lang === 'zh' ? '营业时间' : 'Operating Hours'}
              </div>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 32, fontWeight: 200, color: '#fff', lineHeight: 1 }}>24/7</div>
              <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 14, fontWeight: 400, color: '#7a96b5', marginTop: 12, lineHeight: 1.6 }}>
                {lang === 'th'
                  ? 'โรงงานเปิดตลอด 24 ชั่วโมง\nจัดส่งตั้งแต่ 04:00 – 18:00 น.'
                  : lang === 'zh'
                    ? '工厂24小时运营\n配送时间: 04:00 – 18:00'
                    : 'Factory open 24 hours\nDelivery: 04:00 – 18:00'}
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div style={{ background: '#e8f4fd', padding: '48px 40px', textAlign: 'center', borderTop: '4px solid #1c69d4' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1c69d4" strokeWidth="1.5" style={{ margin: '0 auto 24px', display: 'block' }}>
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                <div style={{ fontFamily: "'Kanit', sans-serif", fontSize: 20, fontWeight: 400, color: '#262626', lineHeight: 1.5 }}>
                  {t.contact.form.submitted}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={labelStyle}>{t.contact.form.name}</label>
                    <input
                      style={{ ...inputStyle, borderColor: errors.name ? '#d32f2f' : '#ddd' }}
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                    {errors.name && <div style={errorStyle}>{errors.name}</div>}
                  </div>
                  <div>
                    <label style={labelStyle}>{t.contact.form.phone}</label>
                    <input
                      style={{ ...inputStyle, borderColor: errors.phone ? '#d32f2f' : '#ddd' }}
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      inputMode="tel"
                    />
                    {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={labelStyle}>{t.contact.form.company}</label>
                  <input
                    style={inputStyle}
                    value={form.company}
                    onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={labelStyle}>{t.contact.form.product}</label>
                    <select
                      style={{ ...inputStyle, borderColor: errors.product ? '#d32f2f' : '#ddd' }}
                      value={form.product}
                      onChange={e => setForm(f => ({ ...f, product: e.target.value }))}
                    >
                      <option value="">—</option>
                      {PRODUCT_OPTIONS.map(o => (
                        <option key={o.id} value={o.id}>{o[lang] || o.en}</option>
                      ))}
                    </select>
                    {errors.product && <div style={errorStyle}>{errors.product}</div>}
                  </div>
                  <div>
                    <label style={labelStyle}>{t.contact.form.volume}</label>
                    <input
                      style={inputStyle}
                      value={form.volume}
                      onChange={e => setForm(f => ({ ...f, volume: e.target.value }))}
                      placeholder="e.g. 500"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={labelStyle}>{t.contact.form.eventType}</label>
                  <select
                    style={inputStyle}
                    value={form.eventType}
                    onChange={e => setForm(f => ({ ...f, eventType: e.target.value }))}
                  >
                    <option value="">—</option>
                    {EVENT_OPTIONS.map(o => (
                      <option key={o.id} value={o.id}>{o[lang] || o.en}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: 32 }}>
                  <label style={labelStyle}>{t.contact.form.message}</label>
                  <textarea
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    fontFamily: "'Kanit', sans-serif", fontSize: 13, fontWeight: 700,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    padding: '16px 40px', border: 'none',
                    background: '#1c69d4', color: '#fff', cursor: 'pointer',
                    width: '100%', transition: 'background 150ms ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#0653b6')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#1c69d4')}
                >
                  {t.contact.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map-like visual */}
      <div style={{ height: 300, overflow: 'hidden' }}>
        <IcePhoto type="logistics" h={300} tone="blue"/>
      </div>
    </>
  );
}
