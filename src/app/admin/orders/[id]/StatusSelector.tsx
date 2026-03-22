'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';

import { changeOrderStatus } from '@/actions/orders';
import { ORDER_STATUS } from '@/utils/constants';

type StatusSelectorProps = {
  id: string;
  defaultStatus: string;
};

const StatusSelector: React.FC<StatusSelectorProps> = ({
  defaultStatus,
  id
}) => {
  const [pending, setPending] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(defaultStatus);
  const router = useRouter();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSelectedStatus(e.target.value);
    },
    []
  );

  const handleClick = useCallback(async () => {
    if (pending) return;
    setPending(true);

    try {
      const result = await changeOrderStatus(id, selectedStatus);
      if (result?.success) {
        toast.success('Order status is updated!');
        // Delay refresh slightly so toast has time to render
        setTimeout(() => router.refresh(), 150);
      } else {
        toast.error('Failed to update status.');
      }
    } catch (err) {
      console.error('Error while updating order status:', err);
      toast.error('Something went wrong.');
    } finally {
      setPending(false);
    }
  }, [id, selectedStatus, pending, router]);

  return (
    <div className="cluster">
      <label htmlFor="status">Change Order Status:</label>
      <select
        id="status"
        name="status"
        value={selectedStatus}
        onChange={handleChange}
      >
        {ORDER_STATUS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="button"
        data-variant="secondary"
        disabled={pending}
        onClick={handleClick}
      >
        {pending ? 'Changing...' : 'Change'}
      </button>
    </div>
  );
};

export default StatusSelector;
