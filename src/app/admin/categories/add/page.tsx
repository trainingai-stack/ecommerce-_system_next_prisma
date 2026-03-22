import Link from 'next/link';

import Form from './Form';

const AddCategoryPage = () => {
  return (
    <>
      <div className="repel">
        <h1>Add category</h1>

        <Link className="button" href="/admin/categories">
          Back to category list
        </Link>
      </div>

      <Form />
    </>
  );
};

export default AddCategoryPage;
