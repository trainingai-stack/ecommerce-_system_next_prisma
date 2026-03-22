'use client';

import { redirect } from 'next/navigation';
import { useActionState } from 'react';

import { signup } from '@/actions/auth';

const Form = () => {
  const [state, action, isPending] = useActionState(signup, null);

  if (state?.success) {
    redirect('/');
  }

  return (
    <form action={action} className="form">
      <div className="flow">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          required
          disabled={isPending}
          defaultValue={state?.previousData?.name || ''}
        />
        {state?.errors?.name && (
          <p className="text-danger">{state.errors.name}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="email">E-mail</label>
        <input
          type="text"
          name="email"
          id="email"
          required
          disabled={isPending}
          defaultValue={state?.previousData?.email || ''}
        />
        {state?.errors?.email && (
          <p className="text-danger">{state.errors.email}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          id="password"
          required
          disabled={isPending}
          defaultValue={state?.previousData?.password || ''}
        />
        {state?.errors?.password && (
          <div className="text-danger">
            <p>Password must:</p>
            <ul>
              {Array.isArray(state.errors.password) ? (
                state.errors.password.map((error, index) => (
                  <li key={index}>{error}</li>
                ))
              ) : (
                <li>{state.errors.password}</li>
              )}
            </ul>
          </div>
        )}
      </div>
      <div className="flow">
        <label htmlFor="passconf">Confirm Password</label>
        <input
          type="password"
          name="passconf"
          id="passconf"
          required
          disabled={isPending}
          defaultValue={state?.previousData?.passconf || ''}
        />
        {state?.errors?.passconf && (
          <p className="text-danger">{state.errors.passconf}</p>
        )}
      </div>
      <div>
        <button
          type="submit"
          className="button"
          data-variant="primary"
          disabled={isPending}
        >
          {isPending ? 'Submitting' : 'Sign Up'}
        </button>
      </div>
    </form>
  );
};

export default Form;
