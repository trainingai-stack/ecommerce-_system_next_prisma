import Link from 'next/link';

import { getAllCategories } from '@/actions/categories';
import { getProductById } from '@/actions/products';

import Form from './Form';

type EditCategoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const EditCategoryPage: React.FC<EditCategoryPageProps> = async ({
  params
}) => {
  const { id } = await params;

  const product = await getProductById(id);
  const categories = await getAllCategories();

  return (
    <>
      <div className="repel">
        <h1>Edit Product</h1>

        <Link className="button" href="/admin/products">
          Back to product list
        </Link>
      </div>

      {product ? (
        <Form categories={categories} product={product} />
      ) : (
        <p className="text-center">Product not found.</p>
      )}
    </>
  );
};

export default EditCategoryPage;
