'use client';

import type { User } from '@/generated/prisma';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect } from 'react';

import { updateUserInfo } from '@/actions/users';

type FormProps = {
  user: User | null;
};

const Form: React.FC<FormProps> = ({ user }) => {
  const [state, action, isPending] = useActionState(updateUserInfo, undefined);
  const router = useRouter();

  const previousData = state?.previousData || {
    name: user?.name,
    email: user?.email,
    address: user?.address,
    city: user?.city,
    country: user?.country,
    zipCode: user?.zipCode,
    phone: user?.phone
  };

  useEffect(() => {
    if (state?.success) {
      router.refresh();
    }
  }, [state?.success, router]);

  return (
    <form className="form" action={action}>
      <input type="hidden" name="id" defaultValue={user?.id} />
      <div className="flow">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          defaultValue={previousData.name}
          required
          disabled={isPending}
          data-error={state?.errors?.name ? 'true' : 'false'}
        />
        {state?.errors?.name && (
          <p className="text-danger">{state.errors.name[0]}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="email">E-mail</label>
        <input type="email" defaultValue={user?.email} readOnly disabled />
      </div>
      <div className="flow">
        <label htmlFor="address">Street Address</label>
        <input
          type="text"
          id="address"
          name="address"
          defaultValue={previousData.address || ''}
          placeholder="Please input your address"
          required
          disabled={isPending}
          data-error={state?.errors?.address ? 'true' : 'false'}
        />
        {state?.errors?.address && (
          <p className="text-danger">{state.errors.address[0]}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="city">City</label>
        <input
          type="text"
          id="city"
          name="city"
          defaultValue={previousData.city || ''}
          placeholder="Please input your city"
          required
          disabled={isPending}
          data-error={state?.errors?.city ? 'true' : 'false'}
        />
        {state?.errors?.city && (
          <p className="text-danger">{state.errors.city[0]}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="country">Country</label>
        <input
          type="text"
          id="country"
          name="country"
          defaultValue={previousData.country || ''}
          placeholder="Please input your country"
          required
          disabled={isPending}
          data-error={state?.errors?.country ? 'true' : 'false'}
        />
        {state?.errors?.country && (
          <p className="text-danger">{state.errors.country[0]}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="zipCode">Zip Code</label>
        <input
          type="text"
          id="zipCode"
          name="zipCode"
          defaultValue={previousData.zipCode || ''}
          placeholder="Please input your zip code"
          required
          disabled={isPending}
          data-error={state?.errors?.zipCode ? 'true' : 'false'}
        />
        {state?.errors?.zipCode && (
          <p className="text-danger">{state.errors.zipCode[0]}</p>
        )}
      </div>
      <div className="flow">
        <label htmlFor="phone">Phone Number</label>
        <input
          type="text"
          id="phone"
          name="phone"
          defaultValue={previousData.phone || ''}
          placeholder="Please input your phone number"
          required
          disabled={isPending}
          data-error={state?.errors?.phone ? 'true' : 'false'}
        />
        {state?.errors?.phone && (
          <p className="text-danger">{state.errors.phone[0]}</p>
        )}
      </div>
      <div>
        <button className="button" data-variant="primary" disabled={isPending}>
          {isPending ? 'Saving' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default Form;
