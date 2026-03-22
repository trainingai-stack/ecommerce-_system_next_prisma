import type { ProductInOrder } from '@/utils/types';

import Link from 'next/link';
import { redirect } from 'next/navigation';

import { getOrderByIdAndOwner } from '@/actions/orders';
import Table from '@/components/dashboard/Table';
import DeleteOrderButton from '@/components/DeleteOrderButton';
import ProductItem from '@/components/ProductItem';
import { getProductsForOrder } from '@/lib/products';
import { verifySession } from '@/lib/session';
import { SHIPPING_FEE } from '@/utils/constants';
import { formatCurrency, formatDate } from '@/utils/formatters';

type pageProps = {
  params: Promise<{
    id: string;
  }>;
};

const OrderDetails: React.FC<pageProps> = async ({ params }) => {
  const { id } = await params;
  const session = await verifySession();
  const userId = session?.userId;
  const order = await getOrderByIdAndOwner(id, userId);

  if (!order) {
    redirect('/settings/orders');
  }

  const { number, createdAt, totalAmount, status, products } = order;

  const productsInOrder = await getProductsForOrder(
    products as ProductInOrder[]
  );

  return (
    <div className="flow">
      <h1>Order Details</h1>
      <p className="cluster" data-position="end">
        <Link href="/settings/orders">Back to all orders</Link>
      </p>
      <dl className="details">
        <dt>Order No.</dt>
        <dd>{number}</dd>
        <dt>Order Data</dt>
        <dd>{formatDate(createdAt)}</dd>
        <dt>Total Price</dt>
        <dd>
          $<em>{formatCurrency(totalAmount)}</em> (Including $
          {formatCurrency(SHIPPING_FEE)} shipping fee)
        </dd>
        <dt>Order Status</dt>
        <dd>{status}</dd>
      </dl>
      <Table>
        <tbody>
          {productsInOrder.map((p) => (
            <ProductItem key={p.id} {...p} />
          ))}
        </tbody>
      </Table>
      <div className="cluster" data-position="end">
        <DeleteOrderButton
          orderId={id}
          userId={userId}
          products={products as ProductInOrder[]}
        />
      </div>
    </div>
  );
};

export default OrderDetails;
