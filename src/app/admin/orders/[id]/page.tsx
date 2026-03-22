export const dynamic = 'force-dynamic';

import type { ProductInOrder } from '@/utils/types';

import Link from 'next/link';
import { redirect } from 'next/navigation';

import { checkAuthorization } from '@/actions/auth';
import { getOrderByIdAndOwner } from '@/actions/orders';
import Table from '@/components/dashboard/Table';
import DeleteOrderButton from '@/components/DeleteOrderButton';
import ProductItem from '@/components/ProductItem';
import { getProductsForOrder } from '@/lib/products';
import { verifySession } from '@/lib/session';
import { SHIPPING_FEE } from '@/utils/constants';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { getStatusLabel } from '@/utils/helpers';

import StatusSelector from './StatusSelector';

type OrderDetailsPage = {
  params: Promise<{
    id: string;
  }>;
};

const OrderDetails: React.FC<OrderDetailsPage> = async ({ params }) => {
  const { id } = await params;
  const session = await verifySession();
  const userId = session?.userId;
  const isAdmin = await checkAuthorization(session?.role);
  let order = null;

  if (isAdmin) {
    order = await getOrderByIdAndOwner(id, userId);
  }

  if (!order) {
    redirect('/admin/orders');
  }

  const { number, createdAt, totalAmount, status, products, customer } = order;

  const productsInOrder = await getProductsForOrder(
    products as ProductInOrder[]
  );

  return (
    <>
      <div className="repel">
        <h1>Order Details</h1>

        <Link className="button" href="/admin/orders">
          Back to all orders
        </Link>
      </div>

      <dl className="details">
        <dt>Order No.</dt>
        <dd>{number}</dd>
        <dt>Order Date</dt>
        <dd>{formatDate(createdAt)}</dd>
        <dt>Total Price</dt>
        <dd>
          $<em>{formatCurrency(totalAmount)}</em> (Including $
          {formatCurrency(SHIPPING_FEE)} shipping fee)
        </dd>
        <dt>Order Status</dt>
        <dd data-status={status}>{getStatusLabel(status)}</dd>
      </dl>
      <Table>
        <tbody>
          {productsInOrder.map((p) => (
            <ProductItem key={p.id} {...p} />
          ))}
        </tbody>
      </Table>
      <h3>User Info</h3>
      <dl className="details">
        <dt>Name</dt>
        <dd>{customer?.name}</dd>
        <dt>Country</dt>
        <dd>{customer?.country}</dd>
        <dt>City</dt>
        <dd>{customer?.city}</dd>
        <dt>Address & Zip Code</dt>
        <dd>
          {customer?.address}, {customer?.zipCode}
        </dd>
        <dt>Phone</dt>
        <dd>{customer?.phone}</dd>
      </dl>

      {isAdmin && (
        <div className="repel">
          <StatusSelector id={id} defaultStatus={status} />
          <DeleteOrderButton
            orderId={id}
            userId={userId}
            products={products as ProductInOrder[]}
          />
        </div>
      )}
    </>
  );
};

export default OrderDetails;
