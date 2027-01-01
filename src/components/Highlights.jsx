import { useState } from 'react';
import { ArrowUpRight, Github, Pause, Play } from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';
import styles from './Highlights.module.css';

export default function Highlights({ projects, locale, text }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  if (projects.length === 0) return null;

  return (
    <section className={styles.highlights} id="highlights">
      <h2>{text.highlights}<span>.</span></h2>
      {/* Slides share one grid cell, so the section keeps the height of the tallest one. */}
      <div className={styles.stage}>
        {projects.map((project, index) => (
          <article key={project.id} className={styles.slide} aria-hidden={index !== activeIndex}>
            <div className={styles.media}>
              <ProjectVisual project={project} index={index} locale={locale} />
            </div>
            <div className={styles.details}>
              <span className={styles.status}><span className={styles.statusDot} /> {project.siteUrl ? text.online : text.github}</span>
              <h3>{project.name}</h3>
              <p>{project.description[locale]}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className={styles.actions}>
                <a className={styles.primary} href={project.siteUrl || project.repositoryUrl} target="_blank" rel="noreferrer" data-analytics-link={`${project.id}_highlight_${project.siteUrl ? 'website' : 'repository'}`}>
                  {project.siteUrl ? text.visit : text.view} <ArrowUpRight size={16} />
                </a>
                {project.siteUrl && project.repositoryUrl && (
                  <a className={styles.secondary} href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`GitHub ${project.name}`} data-analytics-link={`${project.id}_highlight_repository`}>
                    <Github size={16} /> GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      {projects.length > 1 && (
        <div className={styles.controls} data-paused={paused}>
          <div className={styles.picker} role="group" aria-label={text.chooseHighlight}>
            {projects.map((project, index) => (
              <button key={project.id} type="button" aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
                {project.name}
                {/* The progress bar is the autoplay timer: CSS pauses it, and disables it for reduced motion. */}
                {index === activeIndex && <span className={styles.progress} onAnimationEnd={() => setActiveIndex((index + 1) % projects.length)} />}
              </button>
            ))}
          </div>
          <button type="button" className={styles.toggle} aria-label={paused ? text.playHighlights : text.pauseHighlights} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      )}
    </section>
  );
}
