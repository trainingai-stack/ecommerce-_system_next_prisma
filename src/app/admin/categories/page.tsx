import Link from 'next/link';
import { Edit } from 'react-feather';

import { getAllCategories } from '@/actions/categories';
import Table from '@/components/dashboard/Table';

import DeleteButton from './DeleteButton';

const CategoryPage = async () => {
  const categories = await getAllCategories();

  return (
    <>
      <div className="repel">
        <h1>Categorys</h1>
        <Link
          href="/admin/categories/add"
          className="button"
          data-variant="primary"
        >
          Add New Category
        </Link>
      </div>

      <Table>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Products Count</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories &&
            categories.map(({ id, title, productsCount }, index) => (
              <tr key={id}>
                <td>{index + 1}</td>
                <td>{title}</td>
                <td>{productsCount}</td>
                <td>
                  <Link
                    className="button"
                    data-variant="secondary"
                    href={`/admin/categories/edit/${id}`}
                  >
                    <Edit />
                  </Link>
                  <DeleteButton id={id} />
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
    </>
  );
};

export default CategoryPage;
