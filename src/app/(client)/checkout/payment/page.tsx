import type { CrumbItem } from '@/components/Breadcrumbs/Breadcrumbs';

import Breadcrumbs from '@/components/Breadcrumbs';
import CheckoutLayout from '@/components/CheckoutLayout';
import styles from '@/components/CheckoutLayout/CheckoutLayout.module.css';
import { verifySession } from '@/lib/session';

const crumbItems: CrumbItem[] = [
  {
    text: 'Home',
    link: '/'
  },
  {
    text: 'Checkout',
    link: '/checkout/cart'
  },
  {
    text: 'Shipping Info',
    link: '/checkout/shipping'
  }
];

const PaymentPage = async () => {
  const session = await verifySession();
  const userId = session?.userId;
  const pageTitle = 'Payment';

  return (
    <CheckoutLayout userId={userId}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={crumbItems} current={pageTitle} />

      {/* Page Header */}
      <h1>{pageTitle}</h1>

      {/* Content */}
      <div className={`flow ${styles.content}`}>
        <p>I haven’t implemented the payment method.</p>
        <p>This page only for demonstration.</p>
      </div>
    </CheckoutLayout>
  );
};

export default PaymentPage;
