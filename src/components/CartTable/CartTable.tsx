'use client';

import type { ProductInCart } from '@/context/ProductsInCart';

import { X } from 'lucide-react';
import Image from 'next/image';

import { formatCurrency } from '@/utils/formatters';

import styles from './CartTable.module.css';
import QtyGroup from '../QtyGroup';

type CartTableProps = {
  products: ProductInCart[];
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, newQty: number) => void;
};

const CartTable: React.FC<CartTableProps> = ({
  products,
  removeFromCart,
  updateQuantity
}) => {
  return (
    <table className={styles.table}>
      <tbody>
        {products.length > 0 ? (
          <>
            {products.map(({ id, image, title, price, countInStock, qty }) => (
              <tr key={id}>
                <td>
                  <Image
                    src={`/products/${image}` || '/placeholder.png'}
                    alt=""
                    height={100}
                    width={150}
                    style={{
                      width: '100px',
                      height: 'auto',
                      objectFit: 'contain'
                    }}
                  />
                </td>
                <td>{title}</td>
                <td>
                  <p>
                    $<strong>{formatCurrency(price)}</strong>
                  </p>
                  <QtyGroup
                    countInStock={countInStock}
                    qty={qty}
                    setQty={(newQty) =>
                      updateQuantity(
                        id,
                        typeof newQty === 'function' ? newQty(qty) : newQty
                      )
                    }
                    position="widget"
                  />
                </td>
                <td>
                  <button
                    className="button"
                    data-size="small"
                    data-variant="danger"
                    onClick={() => removeFromCart(id)}
                  >
                    <X />
                    <span className="visually-hidden">Remove from cart</span>
                  </button>
                </td>
              </tr>
            ))}
          </>
        ) : (
          <tr>
            <td colSpan={4}>Your cart is empty.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default CartTable;
