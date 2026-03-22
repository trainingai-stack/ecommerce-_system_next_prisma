import Image from 'next/image';

import { formatCurrency } from '@/utils/formatters';

export type ProductItemProps = {
  title: string | undefined;
  image: string | undefined;
  qty: number;
  price: number | undefined;
};

const ProductItem: React.FC<ProductItemProps> = ({
  title,
  image,
  price,
  qty
}) => {
  if (!title || !price) {
    return null;
  }

  return (
    <tr>
      <td>
        <Image
          src={`/products/${image}` || '/placeholder.png'}
          alt=""
          width={100}
          height={50}
          style={{ width: 'auto', height: 'auto', objectFit: 'contain' }}
          priority
        />
      </td>
      <td>
        <h4>{title}</h4>
        <p>${formatCurrency(price)}</p>
      </td>
      <td>{qty}</td>
      <td>${formatCurrency(price * qty)}</td>
    </tr>
  );
};

export default ProductItem;
