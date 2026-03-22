'use client';

import type { ReturnedCategory } from '@/utils/types';

import { redirect } from 'next/navigation';
import { useActionState } from 'react';

import { addProduct } from '@/actions/products';
import UploadImages from '@/components/dashboard/UploadImages';

type FormProps = {
  categories: ReturnedCategory[];
};

const Form: React.FC<FormProps> = ({ categories }) => {
  const [state, action, isPending] = useActionState(addProduct, undefined);

  if (state?.success) {
    redirect('/admin/products');
  }

  // Get previous form data from state
  const previousData = state?.previousData || {
    title: '',
    price: '',
    description: '',
    brand: '',
    category: '',
    countInStock: '',
    pictures: []
  };

  return (
    <form action={action} className="form mt-l-xl">
      {/* Display validation errors */}
      {state?.errors && (
        <div className="text-danger">
          <h4>Please fix the following errors:</h4>
          <ul>
            {Object.entries(state.errors).map(([field, errors]) => (
              <li key={field}>
                <strong>{field}:</strong> {errors?.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flow">
        <label htmlFor="title">Product Title</label>
        <input
          type="text"
          name="title"
          id="title"
          disabled={isPending}
          required
          defaultValue={previousData.title || ''}
        />
      </div>
      <div className="flow">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          name="price"
          id="price"
          disabled={isPending}
          required
          min="0"
          step="0.01"
          defaultValue={previousData.price || ''}
        />
      </div>
      <div className="flow">
        <label htmlFor="brand">Brand</label>
        <input
          type="text"
          name="brand"
          id="brand"
          disabled={isPending}
          required
          defaultValue={previousData.brand || ''}
        />
      </div>
      <div className="flow">
        <label htmlFor="description">Description</label>
        <p>Please use Markdown syntax.</p>
        <textarea
          name="description"
          id="description"
          disabled={isPending}
          required
          defaultValue={previousData.description || ''}
        ></textarea>
      </div>
      <div className="flow">
        <label htmlFor="category">Category</label>
        <select
          name="category"
          id="category"
          disabled={isPending}
          required
          defaultValue={previousData.category || ''}
        >
          <option value="">Select a category</option>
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
          disabled={isPending}
          required
          min="0"
          defaultValue={previousData.countInStock || ''}
        />
      </div>
      <div className="flow">
        <label htmlFor="pictures">Pictures</label>
        <p>Up to 5 pictures can be uploaded</p>
        <UploadImages
          disabled={isPending}
          existedImages={previousData.pictures || []}
        />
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
