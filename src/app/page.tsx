'use client';

import { useState } from 'react';
import { Lang } from '@/lib/i18n';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import HomePage from '@/components/HomePage';
import ServicesPage from '@/components/ServicesPage';
import CasesPage from '@/components/CasesPage';
import AboutPage from '@/components/AboutPage';
import ContactPage from '@/components/ContactPage';

type Page = 'home' | 'services' | 'cases' | 'about' | 'contact';

const PAGES: Record<Page, React.ComponentType<{ lang: Lang; onNavigate: (p: Page) => void }>> = {
  home: HomePage,
  services: ServicesPage,
  cases: CasesPage,
  about: AboutPage,
  contact: ContactPage,
};

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [lang, setLang] = useState<Lang>('zh');

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const PageComponent = PAGES[page];

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <SiteHeader active={page} onNavigate={navigate} lang={lang} onLang={setLang}/>
      <main style={{ background: '#fff' }}>
        <PageComponent lang={lang} onNavigate={navigate}/>
      </main>
      <SiteFooter lang={lang} onNavigate={navigate}/>
    </div>
  );
}
