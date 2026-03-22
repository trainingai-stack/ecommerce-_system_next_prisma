'use client';
import { redirect } from 'next/navigation';
import { useActionState, useEffect, useRef } from 'react';

import { addCategory } from '@/actions/categories';

const Form = () => {
  const [state, action, isPending] = useActionState(addCategory, undefined);
  const inputRef = useRef<HTMLInputElement>(null);

  if (state?.success) {
    redirect('/admin/categories');
  }

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <form action={action} className="form mt-l-xl">
      <div className="flow">
        <label htmlFor="title">Category Title</label>
        <input
          ref={inputRef}
          type="text"
          name="title"
          id="title"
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
          {isPending ? 'Adding...' : 'Add'}
        </button>
      </div>
    </form>
  );
};

export default Form;
