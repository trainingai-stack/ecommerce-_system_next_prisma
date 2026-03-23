import type { ProductFilterParams } from '@/actions/products';

import { getAllCategories } from '@/actions/categories';
import { getAllBrands, getAllProducts } from '@/actions/products';
import HomeFilter from '@/components/HomeFilter/HomeFilter';
import ProductWaterfall from '@/components/ProductWaterfall/ProductWaterfall';
import { verifySession } from '@/lib/session';

import styles from './page.module.css';

type HomePageProps = {
  searchParams?: Promise<{
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    search?: string;
    sort?: string;
  }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const session = await verifySession();
  const userId = session?.userId;

  const categories = await getAllCategories();
  const brands = await getAllBrands();

  const filterParams: ProductFilterParams = {
    category: params?.category,
    brand: params?.brand,
    minPrice: params?.minPrice,
    maxPrice: params?.maxPrice,
    search: params?.search,
    sort: params?.sort
  };

  const products = await getAllProducts(filterParams);

  return (
    <div className={`container region ${styles.wrapper}`}>
      <HomeFilter categories={categories} brands={brands} />
      <ProductWaterfall products={products} userId={userId} />
    </div>
  );
}
