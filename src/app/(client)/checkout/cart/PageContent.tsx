'use client';

import CartTable from '@/components/CartTable';
import { useProductsInCartContext } from '@/context/ProductsInCart';

const PageContent = () => {
  const { products, removeFromCart, updateQuantity } =
    useProductsInCartContext();

  return (
    <>
      <CartTable
        products={products}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
      />
    </>
  );
};

export default PageContent;
