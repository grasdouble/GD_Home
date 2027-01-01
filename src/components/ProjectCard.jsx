import { ArrowUpRight, Github } from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index, locale, text }) {
  return (
    <article className={styles.card}>
      <ProjectVisual project={project} index={index} locale={locale} />
      <div className={styles.meta}>
        <div className={styles.metaTags}>
          {project.tags.map((tag) => <span key={tag} className={styles.metaTag}>{tag}</span>)}
        </div>
        <span><span className={styles.statusDot} /> {project.siteUrl ? text.online : text.github}</span>
      </div>
      <h3 className={styles.title}>{project.name}</h3>
      <p className={styles.description}>{project.description[locale]}</p>
      <div className={styles.footer}>
        <a href={project.siteUrl || project.repositoryUrl} target="_blank" rel="noreferrer" data-analytics-link={`${project.id}_${project.siteUrl ? 'website' : 'repository'}`}>
          {project.siteUrl ? text.visit : text.view} <ArrowUpRight size={15} />
        </a>
        {project.repositoryUrl && (
          <span className={styles.repoActions}>
            <a href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`GitHub ${project.name}`} data-analytics-link={`${project.id}_repository`}><Github size={16} /></a>
          </span>
        )}
      </div>
    </article>
  );
}
