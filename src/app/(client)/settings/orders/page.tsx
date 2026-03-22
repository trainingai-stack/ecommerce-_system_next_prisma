import Link from 'next/link';

import { getOrdersForOwner } from '@/actions/orders';
import Table from '@/components/dashboard/Table';
import { verifySession } from '@/lib/session';
import { formatDate } from '@/utils/formatters';

const OrdersPage = async () => {
  const session = await verifySession();
  const orders = await getOrdersForOwner(session?.userId);

  return (
    <>
      <h1>Order List</h1>
      {orders.length > 0 ? (
        <Table>
          <thead>
            <tr>
              <th>#</th>
              <th>Order No.</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(({ id, number, createdAt, status }, index) => (
              <tr key={id}>
                <td>{index + 1}</td>
                <td>{number}</td>
                <td>{formatDate(createdAt)}</td>
                <td>{status}</td>
                <td>
                  <Link
                    className="button"
                    data-variant="primary"
                    href={`/settings/orders/${id}`}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p className="text-center">No orders.</p>
      )}
    </>
  );
};

export default OrdersPage;
