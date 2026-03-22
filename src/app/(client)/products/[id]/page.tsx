import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

import { getProductById } from '@/actions/products';
import { addBrowseHistory } from '@/actions/shoppingGuide';
import Gallery from '@/components/Gallery';
import ProductAction from '@/components/ProductAction';
import FavoriteButton from '@/components/FavoriteButton/FavoriteButton';
import { TwoColsLayout } from '@/components/TwoColsLayout';
import { formatCurrency } from '@/utils/formatters';

import styles from './page.module.css';

type SingleProductProps = {
  params: Promise<{
    id: string;
  }>;
};

export const generateMetadata = async ({ params }: SingleProductProps) => {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return {};
  }

  return {
    title: product.title
  };
};

const SingleProduct: React.FC<SingleProductProps> = async ({ params }) => {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return notFound();
  }

  await addBrowseHistory(id);

  const { images, title, price, description, countInStock, brand } = product;

  return (
    <TwoColsLayout>
      <div className={styles.images}>
        {Array.isArray(images) &&
          images.length > 0 &&
          typeof images[0] === 'string' && (
            <Gallery images={images as string[]} />
          )}
      </div>

      <div className={`flow ${styles.content}`}>
        <div className={styles.header}>
          <div>
            {brand && <p className={styles.brand}>{brand}</p>}
            <h1>{title}</h1>
          </div>
          <div className={styles.favoriteWrapper}>
            <FavoriteButton productId={id} showText />
          </div>
        </div>
        <p className={styles.price}>
          $<em>{formatCurrency(price)}</em>
        </p>

        <div className="flow mt-l-xl">
          <h2>Description</h2>
          <ReactMarkdown>{description}</ReactMarkdown>
        </div>

        <ProductAction
          countInStock={countInStock}
          product={{
            id,
            countInStock,
            price,
            title,
            image:
              Array.isArray(images) &&
              images.length > 0 &&
              typeof images[0] === 'string'
                ? images[0]
                : undefined
          }}
        />
      </div>
    </TwoColsLayout>
  );
};

export default SingleProduct;
