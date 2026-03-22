import type { Product } from '@/generated/prisma';

import Image from 'next/image';
import Link from 'next/link';

import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { id, title, images, price } = product;

  return (
    <Link className={styles.wrapper} href={`/products/${id}`}>
      {Array.isArray(images) && images.length > 0 && (
        <div className={styles.cover}>
          <Image
            src={`/products/${images[0]}`}
            alt=""
            height={200}
            width={300}
            style={{ height: '200px', width: 'auto', objectFit: 'contain' }}
          />
        </div>
      )}
      <div className={styles.content}>
        <h2>{title}</h2>
        <p>
          $<em>{price}</em>
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
