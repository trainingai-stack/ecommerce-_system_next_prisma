import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { ProductsInCartProvider } from '@/context/ProductsInCart';

import styles from './layout.module.css';

type ClientLayoutProps = {
  children: React.ReactNode;
};

const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => {
  return (
    <ProductsInCartProvider>
      <div className={styles.wrapper}>
        <div>
          <Navbar />
          {children}
        </div>
        <Footer />
      </div>
    </ProductsInCartProvider>
  );
};

export default ClientLayout;
