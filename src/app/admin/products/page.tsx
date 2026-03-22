import Image from 'next/image';
import Link from 'next/link';
import { Edit, Eye } from 'react-feather';

import { getAllProducts } from '@/actions/products';
import Table from '@/components/dashboard/Table';
import tableStyles from '@/components/dashboard/Table/Table.module.css';
import { formatCurrency } from '@/utils/formatters';

import DeleteButton from './DeleteButton';

const ProductPage = async () => {
  const products = await getAllProducts();

  return (
    <>
      <div className="repel">
        <h1>Products</h1>
        <Link
          href="/admin/products/add"
          className="button"
          data-variant="primary"
        >
          Add New Product
        </Link>
      </div>

      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Pictures</th>
            <th>Title</th>
            <th>Price</th>
            <th>Count in Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map(
              ({ id, title, images, price, countInStock }, index) => (
                <tr key={id}>
                  <td>{index + 1}</td>
                  <td>
                    <Image
                      className={tableStyles.thumbnail}
                      src={
                        Array.isArray(images) &&
                        images.length > 0 &&
                        typeof images[0] === 'string'
                          ? `/products/${images[0]}`
                          : '/placeholder.png'
                      }
                      alt={title}
                      width={100}
                      height={100}
                      style={{
                        height: 'auto'
                      }}
                    />
                  </td>
                  <td>{title}</td>
                  <td>${formatCurrency(price)}</td>
                  <td>{countInStock}</td>
                  <td>
                    <Link
                      className="button"
                      data-variant="info"
                      href={`/admin/products/${id}`}
                    >
                      <Eye />
                    </Link>
                    <Link
                      className="button"
                      data-variant="secondary"
                      href={`/admin/products/edit/${id}`}
                    >
                      <Edit />
                    </Link>
                    <DeleteButton id={id} />
                  </td>
                </tr>
              )
            )
          ) : (
            <tr>
              <td className="text-center" colSpan={6}>
                No product.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  );
};

export default ProductPage;
