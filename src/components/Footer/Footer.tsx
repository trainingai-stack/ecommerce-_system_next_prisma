import Link from 'next/link';

import styles from './Footer.module.css';
import Brand from '../Brand';

const Footer = () => {
  return (
    <footer className={styles.wrapper}>
      <div className="container region repel">
        <div>
          A mock website made with{' '}
          <span role="img" aria-label="coffee">
            ☕
          </span>{' '}
          by <Link href="https://cyishere.dev">CY</Link>.
        </div>
        <Brand />
      </div>
    </footer>
  );
};

export default Footer;
