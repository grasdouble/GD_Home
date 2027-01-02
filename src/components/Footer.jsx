import styles from './Footer.module.css';

export default function Footer({ privacyLabel }) {
  return (
    <footer className={styles.footer}>
      {/* The measurement script opens its privacy window from this attribute. */}
      <a href="#" data-patoune-privacy>{privacyLabel}</a>
    </footer>
  );
}
