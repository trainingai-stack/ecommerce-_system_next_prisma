import { getAllCategories } from '@/actions/categories';
import { getAllBrands, getAllProducts } from '@/actions/products';
import { getPriceRange } from '@/actions/shoppingGuide';
import HomePage from './HomePage';

export default async function Home() {
  const categories = await getAllCategories();
  const brands = await getAllBrands();
  const products = await getAllProducts();
  const priceRange = await getPriceRange();

  return (
    <HomePage
      initialProducts={products}
      categories={categories}
      brands={brands}
      priceRange={priceRange}
    />
  );
}
