import Link from 'next/link';

import styles from './Breadcrumbs.module.css';

export type CrumbItem = {
  text: string;
  link: string;
};

type BreadcrumbsProps = {
  items: CrumbItem[];
  current: string;
};

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ current, items }) => {
  return (
    <nav className={styles.wrapper} aria-label="Breadcrumb">
      <ol role="list">
        {items.map(({ text, link }) => (
          <li key={text}>
            <Link href={link}>{text}</Link>
          </li>
        ))}
        <li>{current}</li>
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
