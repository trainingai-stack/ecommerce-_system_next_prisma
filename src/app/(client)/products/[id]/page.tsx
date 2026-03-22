import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

import { getProductById } from '@/actions/products';
import { addToViewHistory } from '@/actions/viewHistory';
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
  const session = await verifySession();

  if (!product) {
    return notFound();
  }

  // 记录浏览历史
  if (session?.userId) {
    await addToViewHistory(id);
  }

  const { images, title, price, description, countInStock } = product;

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
        <h1>{title}</h1>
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
