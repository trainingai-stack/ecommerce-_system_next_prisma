'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { createOrder } from '@/actions/orders';
import { useProductsInCartContext } from '@/context/ProductsInCart';
import { SHIPPING_FEE } from '@/utils/constants';
import { formatCurrency } from '@/utils/formatters';

import styles from './CheckoutLayout.module.css';

type SidebarProps = {
  hasShippingInfo?: boolean;
  userId?: string;
};

const Sidebar: React.FC<SidebarProps> = ({ hasShippingInfo, userId }) => {
  const { products, calculateTotal, setProducts } = useProductsInCartContext();
  const router = useRouter();
  const pathname = usePathname();
  const step = pathname.split('/')[2];
  const subtotal = calculateTotal();
  const totalAmount = calculateTotal() + SHIPPING_FEE;

  const handleConfirmOrder = async () => {
    if (userId) {
      const result = await createOrder({
        products: products.map((p) => ({ id: p.id, qty: p.qty })),
        totalAmount,
        userId
      });

      if (result.success) {
        setProducts([]);
        router.push('/settings/orders');
      } else {
        toast.error('Something went wrong...');
      }
    }
  };

  let action = null;

  if (step === 'cart') {
    action = (
      <Link
        className="button"
        data-variant="secondary"
        href="/checkout/shipping"
      >
        Proceed to Checkout
      </Link>
    );
  } else if (step === 'shipping' && hasShippingInfo) {
    action = (
      <Link
        className="button"
        data-variant="secondary"
        href="/checkout/payment"
      >
        Proceed to Billing
      </Link>
    );
  } else if (step === 'payment') {
    action = (
      <button
        className="button"
        data-variant="secondary"
        onClick={handleConfirmOrder}
      >
        Confirm the Order
      </button>
    );
  }

  return (
    <aside className={styles.sidebar}>
      <div className="flow">
        <h2>Order Summary</h2>
        <p>
          You are ordering <strong>{products.length} item(s)</strong>
        </p>
      </div>

      <div className={styles.orderInfo}>
        <p>
          <span>Subtotal:</span>
          <span>${formatCurrency(subtotal)}</span>
        </p>
        <p>
          <span>Shipping (Standard):</span>
          <span>${formatCurrency(SHIPPING_FEE)}</span>
        </p>
        <p>
          <span>Total:</span>
          <em>${formatCurrency(totalAmount)}</em>
        </p>
        {products.length > 0 && (
          <div className={styles.actionButton}>{action}</div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
