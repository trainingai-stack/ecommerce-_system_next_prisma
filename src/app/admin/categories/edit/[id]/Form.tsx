'use client';
import type { Category } from '@/generated/prisma';

import { redirect } from 'next/navigation';
import { useActionState } from 'react';

import { editCategory } from '@/actions/categories';

type FormProps = {
  category: Category;
};

const Form: React.FC<FormProps> = ({ category }) => {
  const [state, action, isPending] = useActionState(editCategory, undefined);

  if (state?.success) {
    redirect('/admin/categories');
  }

  return (
    <form action={action} className="form mt-l-xl">
      <input type="hidden" name="id" value={category.id} />
      <div className="flow">
        <label htmlFor="title">Category Title</label>
        <input
          type="text"
          name="title"
          id="title"
          defaultValue={category.title}
          required
          disabled={isPending}
        />
        {state?.errors?.title && (
          <p className="text-danger">{state.errors.title}</p>
        )}
      </div>
      <div>
        <button
          type="submit"
          className="button"
          data-variant="primary"
          disabled={isPending}
        >
          {isPending ? 'Updating...' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default Form;
