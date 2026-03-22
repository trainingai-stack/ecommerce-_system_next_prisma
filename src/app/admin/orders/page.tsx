import Link from 'next/link';

import { getAllOrders } from '@/actions/orders';
import Table from '@/components/dashboard/Table';
import { formatCurrency, formatDate } from '@/utils/formatters';

const OrderPage = async () => {
  const orders = await getAllOrders();

  return (
    <>
      <h1>Orders</h1>

      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Number</th>
            <th>Place On</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map(
              ({ id, number, createdAt, totalAmount, status }, index) => (
                <tr key={id}>
                  <td>{index + 1}</td>
                  <td>{number}</td>
                  <td>{formatDate(createdAt)}</td>
                  <td>${formatCurrency(totalAmount)}</td>
                  <td>{status}</td>
                  <td>
                    <Link
                      className="button"
                      data-variant="info"
                      href={`/admin/orders/${id}`}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              )
            )
          ) : (
            <tr>
              <td className="text-center" colSpan={6}>
                No order.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  );
};

export default OrderPage;
