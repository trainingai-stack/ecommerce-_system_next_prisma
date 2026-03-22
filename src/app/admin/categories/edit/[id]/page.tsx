import Link from 'next/link';

import { getCategoryById } from '@/actions/categories';

import Form from './Form';

type EditCategoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const EditCategoryPage: React.FC<EditCategoryPageProps> = async ({
  params
}) => {
  const { id } = await params;

  const category = await getCategoryById(id);

  return (
    <>
      <div className="repel">
        <h1>Edit category</h1>

        <Link className="button" href="/admin/categories">
          Back to category list
        </Link>
      </div>

      {category ? <Form category={category} /> : <p>Category not found.</p>}
    </>
  );
};

export default EditCategoryPage;
