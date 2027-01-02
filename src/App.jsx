import { useEffect, useState } from 'react';
import projects from './projects.json';
import highlights from './highlights.json';
import styles from './App.module.css';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import Projects from './components/Projects.jsx';
import Footer from './components/Footer.jsx';
import translations from './translations.jsx';

const visibleProjects = projects
  .filter((project) => project.hidden !== true)
  .sort((a, b) => b.index - a.index);
const highlightedProjects = highlights
  .map((id) => visibleProjects.find((project) => project.id === id))
  .filter(Boolean);

function getInitialLocale() {
  try {
    const savedLocale = localStorage.getItem('grasdouble-locale');
    if (savedLocale === 'en' || savedLocale === 'fr') return savedLocale;
  } catch {}

  const browserLocales = navigator.languages?.length ? navigator.languages : [navigator.language];
  const preferredLocale = browserLocales.find((language) => /^(en|fr)(-|$)/i.test(language ?? ''));
  return preferredLocale?.toLowerCase().startsWith('en') ? 'en' : 'fr';
}

export default function App() {
  const [locale, setLocale] = useState(getInitialLocale);
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tous');
  const text = translations[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = text.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.metaDescription);
    try { localStorage.setItem('grasdouble-locale', locale); } catch {}
  }, [locale, text]);

  return (
    <div className={styles.pageShell}>
      <main>
        <Header
          locale={locale}
          onLocaleChange={setLocale}
          organizationLabel={text.organization}
          languageLabel={text.langLabel}
        />
        <Hero
          headline={text.headline}
          intro={text.intro}
          explore={text.explore}
          illustrationLabel={locale === 'fr' ? 'Panda GrasDouble devant un ordinateur' : 'GrasDouble panda at a computer'}
        />
        <Highlights projects={highlightedProjects} locale={locale} text={text} />
        <Projects
          repos={visibleProjects}
          locale={locale}
          text={text}
          query={query}
          onQueryChange={setQuery}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </main>
      <Footer privacyLabel={text.audienceMeasurement} />
    </div>
  );
}
