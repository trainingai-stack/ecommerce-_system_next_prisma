'use client';

import { redirect } from 'next/navigation';
import { useState } from 'react';

import { deleteOrderByOwner } from '@/actions/orders';

type DeleteButtonProps = {
  orderId: string;
  userId: string | undefined;
  products: { id: string; qty: number }[];
};

const DeleteButton: React.FC<DeleteButtonProps> = ({
  orderId,
  userId,
  products
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteOrder = async () => {
    // 'use server';
    setIsDeleting(true);

    const result = await deleteOrderByOwner({ orderId, userId, products });

    setIsDeleting(false);

    if (result.success) {
      redirect('/settings/orders');
    } else {
      // Handle error case
      console.error('Failed to delete order:', result.error);
      // You could add a toast notification here or handle the error differently
      alert('Failed to cancel order. Please try again.');
    }
  };

  return (
    <button
      className="button"
      data-variant="danger"
      type="submit"
      disabled={isDeleting}
      onClick={handleDeleteOrder}
    >
      {isDeleting ? 'Canceling...' : 'Cancel Order'}
    </button>
  );
};

export default DeleteButton;
