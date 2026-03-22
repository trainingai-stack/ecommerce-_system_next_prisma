import Link from 'next/link';

import { getAllCategories } from '@/actions/categories';

import Form from './Form';

const AddProductPage = async () => {
  const categories = await getAllCategories();

  return (
    <>
      <div className="repel">
        <h1>Add product</h1>

        <Link className="button" href="/admin/products">
          Back to product list
        </Link>
      </div>

      <Form categories={categories} />
    </>
  );
};

export default AddProductPage;
