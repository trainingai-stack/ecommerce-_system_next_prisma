import type { ProductItemProps } from '@/components/ProductItem';
import type { ProductInOrder } from '@/utils/types';

import { getProductById } from '@/actions/products';

const getProductsForOrder = async (products: ProductInOrder[]) => {
  const productsPromise = products.map(async (p) => {
    const product = await getProductById(p.id);

    return {
      id: product?.id,
      title: product?.title,
      image: Array.isArray(product?.images) ? product.images[0] : undefined,
      qty: p.qty,
      price: product?.price
    } as ProductItemProps & { id: string | undefined };
  });

  return await Promise.all(productsPromise);
};

export { getProductsForOrder };
