import { getAllCategories } from '@/actions/categories';
import { getAllBrands, getAllProducts } from '@/actions/products';
import ProductCard from '@/components/ProductCard/ProductCard';
import { MainContainer, TwoColsLayout } from '@/components/TwoColsLayout';

import styles from './page.module.css';
import Sidebar from './Sidebar';

type ProductsListPageProps = {
  searchParams?: Promise<{
    category: string | undefined;
    brand: string | undefined;
  }>;
};

const ProductsListPage: React.FC<ProductsListPageProps> = async ({
  searchParams
}) => {
  const params = await searchParams;
  const category = params?.category;
  const brand = params?.brand;
  const categories = await getAllCategories();
  const brands = await getAllBrands();
  const products = await getAllProducts({ category, brand });

  // Helper function to get display names for filters
  const getFilterDisplayName = (
    value: string | undefined,
    type: 'category' | 'brand'
  ) => {
    if (!value) return '';

    if (type === 'category') {
      // Capitalize first letter
      return value.charAt(0).toUpperCase() + value.slice(1);
    }

    return value;
  };

  // Generate condition state message
  const getConditionStateMessage = () => {
    if (products.length === 0) {
      const categoryName = getFilterDisplayName(category, 'category');
      const brandName = getFilterDisplayName(brand, 'brand');

      if (category && brand) {
        return {
          title: `No products found`,
          message: `There are no ${categoryName.toLowerCase()} products in the brand ${brandName}.`,
          suggestion: `Try adjusting your filters or browse all products.`
        };
      } else if (category) {
        return {
          title: `No ${categoryName} products found`,
          message: `We couldn't find any products in the ${categoryName.toLowerCase()} category.`,
          suggestion: `Try selecting a different category or browse all products.`
        };
      } else if (brand) {
        return {
          title: `No ${brandName} products found`,
          message: `We couldn't find any products from the brand ${brandName}.`,
          suggestion: `Try selecting a different brand or browse all products.`
        };
      } else {
        return {
          title: `No products available`,
          message: `We couldn't find any products at the moment.`,
          suggestion: `Please check back later or contact support if this persists.`
        };
      }
    }
    return null;
  };

  const conditionState = getConditionStateMessage();

  return (
    <TwoColsLayout>
      <Sidebar categories={categories} brands={brands} />
      <MainContainer>
        {conditionState ? (
          <div className="flow text-center mt-l-xl">
            <h2>{conditionState.title}</h2>
            <p>{conditionState.message}</p>
            <p className={styles.conditionStateSuggestion}>
              {conditionState.suggestion}
            </p>
          </div>
        ) : (
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </MainContainer>
    </TwoColsLayout>
  );
};

export default ProductsListPage;
