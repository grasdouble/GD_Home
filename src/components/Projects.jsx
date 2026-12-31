import { useEffect, useMemo, useRef } from 'react';
import { Search } from 'lucide-react';
import { filterProjects } from '../project-filter.js';
import ProjectCard from './ProjectCard.jsx';
import styles from './Projects.module.css';

export default function Projects({ repos, locale, text, query, onQueryChange, activeFilter, onFilterChange }) {
  const searchRef = useRef(null);
  const isApple = /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    function handleSearchShortcut(event) {
      const modifier = isApple ? event.metaKey : event.ctrlKey;
      if (!modifier || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      searchRef.current.focus();
    }

    window.addEventListener('keydown', handleSearchShortcut);
    return () => window.removeEventListener('keydown', handleSearchShortcut);
  }, [isApple]);

  const categories = useMemo(
    () => [locale === 'fr' ? 'Tous' : 'All', ...new Set(repos.flatMap((repo) => repo.tags).filter(Boolean))],
    [repos, locale],
  );
  const filteredRepos = useMemo(
    () => filterProjects(repos, { tag: activeFilter === 'All' ? 'Tous' : activeFilter, query }),
    [repos, activeFilter, query],
  );

  return (
    <section className={styles.projects} id="projets">
      <div className={styles.heading}>
        <h2>{text.discover}<span>.</span></h2>
        <div className={styles.count}><span>{String(filteredRepos.length).padStart(2, '0')}</span> {text.visible}</div>
      </div>
      <div className={styles.toolbar}>
        <div className={styles.filters} aria-label={text.filter}>
          {categories.map((category) => {
            const selected = activeFilter === category
              || (category === 'All' && activeFilter === 'Tous')
              || (category === 'Tous' && activeFilter === 'All');
            return (
              <button key={category} type="button" aria-pressed={selected} className={`${styles.filterChip} ${selected ? styles.selected : ''}`} onClick={() => onFilterChange(category === 'All' ? 'Tous' : category)}>
                {category}
              </button>
            );
          })}
        </div>
        <label className={styles.searchBox}>
          <Search size={16} />
          <input ref={searchRef} value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={text.search} aria-label={text.search} aria-keyshortcuts={isApple ? 'Meta+K' : 'Control+K'} />
          <kbd>{isApple ? '⌘ K' : 'Ctrl K'}</kbd>
        </label>
      </div>
      {filteredRepos.length === 0
        ? <div className={styles.emptyState}>{text.empty}</div>
        : <div className={styles.grid}>{filteredRepos.map((repo, index) => (
          <ProjectCard key={repo.id} project={repo} index={index} locale={locale} text={text} />
        ))}</div>}
    </section>
  );
}
