import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

import { getProductById } from '@/actions/products';
import BrowseHistoryTracker from '@/components/BrowseHistoryTracker/BrowseHistoryTracker';
import FavoriteButton from '@/components/FavoriteButton/FavoriteButton';
import Gallery from '@/components/Gallery';
import ProductAction from '@/components/ProductAction';
import { TwoColsLayout } from '@/components/TwoColsLayout';
import { verifySession } from '@/lib/session';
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

  const session = await verifySession();
  const userId = session?.userId;

  const { images, title, price, description, countInStock, brand } = product;

  return (
    <>
      <BrowseHistoryTracker productId={id} userId={userId} />
      <TwoColsLayout>
        <div className={styles.images}>
          {Array.isArray(images) &&
            images.length > 0 &&
            typeof images[0] === 'string' && (
              <Gallery images={images as string[]} />
            )}
        </div>

        <div className={`flow ${styles.content}`}>
          <div className={styles.titleRow}>
            <h1>{title}</h1>
            <FavoriteButton productId={id} userId={userId} size="large" />
          </div>
          {brand && <p className={styles.brand}>{brand}</p>}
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
    </>
  );
};

export default SingleProduct;
