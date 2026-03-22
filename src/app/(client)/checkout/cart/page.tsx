import Breadcrumbs from '@/components/Breadcrumbs';
import CheckoutLayout from '@/components/CheckoutLayout';
import styles from '@/components/CheckoutLayout/CheckoutLayout.module.css';

import PageContent from './PageContent';

const CartPage = () => {
  const pageTitle = 'Shopping Cart';

  return (
    <CheckoutLayout>
      {/* Breadcrumbs */}
      <Breadcrumbs current={pageTitle} items={[{ text: 'Home', link: '/' }]} />

      {/* Page Header */}
      <h1>{pageTitle}</h1>

      {/* Content */}
      <div className={styles.content}>
        <PageContent />
      </div>
    </CheckoutLayout>
  );
};

export default CartPage;
