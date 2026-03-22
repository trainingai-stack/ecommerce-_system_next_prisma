'use client';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Trash2 } from 'react-feather';

import { deleteCategory } from '@/actions/categories';

type DeleteButtonProps = {
  id: string;
};

const DeleteButton: React.FC<DeleteButtonProps> = ({ id }) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this category?')) {
      startTransition(async () => {
        try {
          const result = await deleteCategory(id);

          if (result?.hasProducts) {
            alert('There are products in this category, it cannot be deleted.');
          } else if (result?.success) {
            router.refresh();
          } else {
            alert('Failed to delete category');
          }
        } catch (error) {
          console.error('Error deleting category:', error);
          alert('Failed to delete category');
        }
      });
    }
  };

  return (
    <button
      className="button"
      data-variant="danger"
      type="button"
      onClick={handleDelete}
      disabled={isPending}
    >
      <Trash2 />
    </button>
  );
};

export default DeleteButton;
