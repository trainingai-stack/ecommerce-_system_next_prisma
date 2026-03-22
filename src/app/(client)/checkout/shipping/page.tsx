import type { CrumbItem } from '@/components/Breadcrumbs/Breadcrumbs';

import { getUserInfo } from '@/actions/users';
import Breadcrumbs from '@/components/Breadcrumbs';
import CheckoutLayout from '@/components/CheckoutLayout';
import styles from '@/components/CheckoutLayout/CheckoutLayout.module.css';
import UserInfoForm from '@/components/UserInfoForm';
import { verifySession } from '@/lib/session';

const crumbItems: CrumbItem[] = [
  {
    text: 'Home',
    link: '/'
  },
  {
    text: 'Checkout',
    link: '/checkout/cart'
  }
];

const ShippingPage = async () => {
  const pageTitle = 'Shipping Info';
  const session = await verifySession();
  const userId = session?.userId;
  const user = await getUserInfo(userId);
  const hasShippingInfo: boolean = Boolean(
    user?.country && user?.city && user?.address && user?.phone
  );

  return (
    <CheckoutLayout hasShippingInfo={hasShippingInfo}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={crumbItems} current={pageTitle} />

      {/* Page Header */}
      <h1>{pageTitle}</h1>

      {/* Content */}
      <div className={styles.content}>
        <UserInfoForm user={user} />
      </div>
    </CheckoutLayout>
  );
};

export default ShippingPage;
