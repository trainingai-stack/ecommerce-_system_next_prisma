'use client';

import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { Button, Dialog, DialogTrigger, Popover } from 'react-aria-components';

import { useProductsInCartContext } from '@/context/ProductsInCart';
import { formatCurrency } from '@/utils/formatters';

import styles from './CartIcon.module.css';
import CartTable from '../CartTable';

const CartIcon = () => {
  const { products, updateQuantity, removeFromCart, calculateTotal } =
    useProductsInCartContext();

  return (
    <DialogTrigger>
      <Button className={styles.cart}>
        <span className={styles.count}>{products.length}</span>
        <ShoppingCart />
      </Button>

      <Popover>
        <Dialog className={`flow ${styles.widget}`}>
          <h3>Recently added items ({products.length})</h3>
          <CartTable
            products={products}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />

          <div className="repel">
            <p>
              Total: $<strong>{formatCurrency(calculateTotal())}</strong>
            </p>
            <Link
              className="button"
              data-variant="primary"
              href="/checkout/cart"
            >
              Checkout
            </Link>
          </div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
};

export default CartIcon;
