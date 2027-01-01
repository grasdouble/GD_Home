import styles from './ProjectVisual.module.css';

export default function ProjectVisual({ project, index, locale }) {
  function handleImageError(event) {
    const image = event.currentTarget;
    if (project.placeholderImage && image.dataset.placeholder !== 'true') {
      image.dataset.placeholder = 'true';
      image.src = `${import.meta.env.BASE_URL}images/project-placeholders/${project.placeholderImage}`;
      return;
    }
    image.classList.add(styles.imageMissing);
  }
  return (
    <div className={`${styles.visual} ${styles[`visual${index % 4}`]}`}>
      <span className={styles.visualIndex}>{String(index + 1).padStart(2, '0')}</span>
      <span className={styles.monogram}>{project.name.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase()}</span>
      <img
        className={styles.image}
        src={`${import.meta.env.BASE_URL}images/projects/${project.id}.webp`}
        alt={`${locale === 'fr' ? 'Aperçu de' : 'Preview of'} ${project.name}`}
        loading="lazy"
        decoding="async"
        onError={handleImageError}
      />
      <span className={styles.visualCaption}>{project.tags[0]}</span>
      <span className={`${styles.shape} ${styles.shapeOne}`} />
      <span className={`${styles.shape} ${styles.shapeTwo}`} />
    </div>
  );
}
