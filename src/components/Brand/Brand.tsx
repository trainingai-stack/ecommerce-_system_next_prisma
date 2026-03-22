import Link from 'next/link';

import styles from './Brand.module.css';

const Brand = () => {
  return (
    <div className={styles.wrapper}>
      <Link href="/">
        digi<em>kit</em>
      </Link>
    </div>
  );
};

export default Brand;
