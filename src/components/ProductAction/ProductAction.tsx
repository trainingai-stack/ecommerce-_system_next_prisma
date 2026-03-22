'use client';

import type { ProductInCart } from '@/context/ProductsInCart';

import { X } from 'lucide-react';
import Link from 'next/link';
import { Dialog } from 'radix-ui';
import { useState } from 'react';

import { useProductsInCartContext } from '@/context/ProductsInCart';

import styles from './ProductAction.module.css';
import QtyGroup from '../QtyGroup';

type ProductActionProps = {
  countInStock: number;
  product: Omit<ProductInCart, 'qty'>;
};

const ProductAction: React.FC<ProductActionProps> = ({
  countInStock,
  product
}) => {
  const [qty, setQty] = useState(1);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const { addToCart, products } = useProductsInCartContext();

  const handleAddToCart = () => {
    addToCart(product, qty);
    setShowConfirmDialog(true);
  };

  return (
    <Dialog.Root open={showConfirmDialog}>
      <div className={styles.wrapper}>
        <p>{countInStock} in stock.</p>

        <div className="cluster">
          <QtyGroup countInStock={countInStock} qty={qty} setQty={setQty} />

          <button
            className="button"
            data-variant="secondary"
            onClick={handleAddToCart}
          >
            Add to cart
          </button>
        </div>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className={styles.dialogOverlay} />
        <Dialog.Content className={styles.dialogContent}>
          <Dialog.Title>Added to your cart!</Dialog.Title>
          <div className={`mt-l-xl ${styles.dialogActions}`}>
            <button
              className="button"
              onClick={() => setShowConfirmDialog(false)}
            >
              Continue Shopping
            </button>
            <Link
              className="button"
              data-variant="primary"
              href="/checkout/cart"
            >
              View My Cart ({products.length})
            </Link>
          </div>
          <Dialog.Close className={styles.dialogClose} asChild>
            <button
              className="button"
              data-variant="ghost"
              data-size="small"
              onClick={() => setShowConfirmDialog(false)}
            >
              <span className="visually-hidden">Close</span>
              <X />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ProductAction;
