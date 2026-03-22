import type { Product } from '@/generated/prisma';

import Image from 'next/image';
import Link from 'next/link';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { id, title, images, price, brand } = product;

  return (
    <div className={styles.wrapper}>
      <Link href={`/products/${id}`}>
        {Array.isArray(images) && images.length > 0 && (
          <div className={styles.cover}>
            <Image
              src={`/products/${images[0]}`}
              alt={title}
              height={200}
              width={300}
              style={{ height: '200px', width: 'auto', objectFit: 'contain' }}
            />
          </div>
        )}
        <div className={styles.content}>
          {brand && <p className={styles.brand}>{brand}</p>}
          <h2>{title}</h2>
          <p className={styles.price}>
            $<em>{price}</em>
          </p>
        </div>
      </Link>
      <div className={styles.actions}>
        <FavoriteButton productId={id} />
      </div>
    </div>
  );
};

export default ProductCard;
