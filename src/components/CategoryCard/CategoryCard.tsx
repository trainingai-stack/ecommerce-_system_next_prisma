import type { ReturnedCategory } from '@/utils/types';

import Link from 'next/link';

import styles from './CategoryCard.module.css';

type CategoryCardProps = {
  category: ReturnedCategory;
};

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { title } = category;
  const categorySlug = title.toLowerCase().trim();

  return (
    <Link
      href={`/products?category=${categorySlug}`}
      className={styles.wrapper}
      style={{
        backgroundImage: `url(/assets/${categorySlug}.jpg)`,
        gridArea: categorySlug
      }}
    >
      <h2>{title}</h2>
    </Link>
  );
};

export default CategoryCard;
