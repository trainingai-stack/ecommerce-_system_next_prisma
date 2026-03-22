'use client';

import { redirect } from 'next/navigation';
import { useActionState } from 'react';

import { login } from '@/actions/auth';

const Form = () => {
  const [state, action, isPending] = useActionState(login, null);

  if (state?.success) {
    redirect('/');
  }

  return (
    <form action={action} className="form">
      <div className="flow">
        <label htmlFor="email">E-mail</label>
        <input
          type="text"
          name="email"
          id="email"
          required
          disabled={isPending}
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
      <div>
        <button
          type="submit"
          className="button"
          data-variant="primary"
          disabled={isPending}
        >
          {isPending ? 'Submitting' : 'Login'}
        </button>
      </div>
      {state?.errors?.general && (
        <div className="text-danger">{state.errors.general}</div>
      )}
    </form>
  );
};

export default Form;
