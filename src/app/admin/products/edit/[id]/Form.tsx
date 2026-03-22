'use client';
import type { Product } from '@/generated/prisma';
import type { ReturnedCategory } from '@/utils/types';

import { redirect } from 'next/navigation';
import { useActionState } from 'react';

import { editProduct } from '@/actions/products';
import UploadImages from '@/components/dashboard/UploadImages';

type FormProps = {
  product: Product;
  categories: ReturnedCategory[];
};

const Form: React.FC<FormProps> = ({ categories, product }) => {
  const [state, action, isPending] = useActionState(editProduct, undefined);

  if (state?.success) {
    redirect('/admin/products');
  }

  const {
    id,
    title,
    price,
    brand,
    description,
    images,
    categoryId,
    countInStock
  } = product;

  return (
    <form className="form mt-l-xl" action={action}>
      <input type="hidden" name="id" value={id} />
      <div className="flow">
        <label htmlFor="title">Product Title</label>
        <input
          type="text"
          name="title"
          id="title"
          defaultValue={title}
          disabled={isPending}
        />
      </div>
      <div className="flow">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          name="price"
          id="price"
          defaultValue={price}
          disabled={isPending}
        />
      </div>
      <div className="flow">
        <label htmlFor="brand">Brand</label>
        <input
          type="text"
          name="brand"
          id="brand"
          defaultValue={brand}
          disabled={isPending}
        />
      </div>
      <div className="flow">
        <label htmlFor="description">Description</label>
        <p>Please use Markdown syntax.</p>
        <textarea
          name="description"
          id="description"
          defaultValue={description}
          disabled={isPending}
        ></textarea>
      </div>
      <div className="flow">
        <label htmlFor="category">Category</label>
        <select
          name="category"
          id="category"
          defaultValue={categoryId!}
          disabled={isPending}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
      </div>
      <div className="flow">
        <label htmlFor="countInStock">Count In Stock</label>
        <input
          type="number"
          name="countInStock"
          id="countInStock"
          defaultValue={countInStock}
          disabled={isPending}
        />
      </div>
      <div className="flow">
        <label htmlFor="pictures">Pictures</label>
        <p>Up to 5 pictures can be uploaded</p>
        <UploadImages disabled={isPending} existedImages={images as string[]} />
      </div>
      <div>
        <button
          type="submit"
          className="button"
          data-variant="primary"
          disabled={isPending}
        >
          {isPending ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default Form;
