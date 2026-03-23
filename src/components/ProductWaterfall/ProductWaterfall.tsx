'use client';

import type { Product } from '@/generated/prisma';

import Image from 'next/image';
import Link from 'next/link';

import FavoriteButton from '../FavoriteButton/FavoriteButton';

import styles from './ProductWaterfall.module.css';

type ProductWaterfallProps = {
  products: Product[];
  userId?: string;
};

const ProductWaterfall: React.FC<ProductWaterfallProps> = ({
  products,
  userId
}) => {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No products found. Try adjusting your filters.</p>
      </div>
    );
  }

  const getColumns = () => {
    const columns: Product[][] = [[], [], [], []];
    products.forEach((product, index) => {
      columns[index % 4].push(product);
    });
    return columns;
  };

  const columns = getColumns();

  return (
    <div className={styles.waterfall}>
      {columns.map((column, colIndex) => (
        <div key={colIndex} className={styles.column}>
          {column.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              userId={userId}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

type ProductCardProps = {
  product: Product;
  userId?: string;
};

const ProductCard: React.FC<ProductCardProps> = ({ product, userId }) => {
  const { id, title, images, price, brand } = product;

  return (
    <div className={styles.card}>
      <Link href={`/products/${id}`} className={styles.cardLink}>
        {Array.isArray(images) && images.length > 0 && (
          <div className={styles.imageWrapper}>
            <Image
              src={`/products/${images[0]}`}
              alt={title}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
            />
          </div>
        )}
        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>
          {brand && <p className={styles.brand}>{brand}</p>}
          <p className={styles.price}>
            $<em>{price.toFixed(2)}</em>
          </p>
        </div>
      </Link>
      <div className={styles.favoriteBtn}>
        <FavoriteButton productId={id} userId={userId} />
      </div>
    </div>
  );
};

export default ProductWaterfall;
