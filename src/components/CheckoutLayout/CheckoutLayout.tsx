import styles from './CheckoutLayout.module.css';
import Sidebar from './Sidebar';

type layoutProps = {
  children: React.ReactNode;
  hasShippingInfo?: boolean;
  userId?: string;
};

const Layout: React.FC<layoutProps> = ({
  children,
  hasShippingInfo,
  userId
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={`flow ${styles.container}`}>{children}</div>

      {/* Sidebar */}
      <Sidebar hasShippingInfo={hasShippingInfo} userId={userId} />
    </div>
  );
};

export default Layout;
