'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Category, Product } from '@/generated/prisma';
import ProductCard from '@/components/ProductCard/ProductCard';
import FilterSidebar from '@/components/FilterSidebar/FilterSidebar';
import SearchBox from '@/components/SearchBox/SearchBox';
import { getProductsWithFilters } from '@/actions/shoppingGuide';
import styles from './page.module.css';

type HomePageProps = {
  initialProducts: Product[];
  categories: Array<{
    id: string;
    title: string;
    productsCount: number;
  }>;
  brands: string[];
  priceRange: {
    minPrice: number;
    maxPrice: number;
  };
};

const HomePage: React.FC<HomePageProps> = ({
  initialProducts,
  categories,
  brands,
  priceRange
}) => {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      
      const category = searchParams.get('category') || undefined;
      const brand = searchParams.get('brand') || undefined;
      const minPrice = searchParams.get('minPrice');
      const maxPrice = searchParams.get('maxPrice');
      const search = searchParams.get('search') || undefined;
      const sortBy = searchParams.get('sortBy') || undefined;

      const filteredProducts = await getProductsWithFilters({
        category,
        brand,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        search,
        sortBy: sortBy as any
      });

      setProducts(filteredProducts);
      setIsLoading(false);
    };

    fetchProducts();
  }, [searchParams]);

  const getActiveFiltersCount = () => {
    let count = 0;
    if (searchParams.get('category')) count++;
    if (searchParams.get('brand')) count++;
    if (searchParams.get('minPrice')) count++;
    if (searchParams.get('maxPrice')) count++;
    if (searchParams.get('sortBy') && searchParams.get('sortBy') !== 'newest') count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <div className="container region">
      <div className={styles.header}>
        <div className={styles.searchSection}>
          <h1 className={styles.title}>探索商品</h1>
          <p className={styles.subtitle}>发现适合你的优质商品</p>
          <div className={styles.searchBoxWrapper}>
            <SearchBox />
          </div>
        </div>
      </div>

      <div className={styles.toolbar}>
        <button 
          className={styles.filterToggle}
          onClick={() => setShowFilters(!showFilters)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
          </svg>
          筛选
          {activeFiltersCount > 0 && (
            <span className={styles.filterBadge}>{activeFiltersCount}</span>
          )}
        </button>
        <div className={styles.resultsInfo}>
          共找到 <strong>{products.length}</strong> 件商品
        </div>
      </div>

      <div className={styles.mainContent}>
        <aside className={`${styles.sidebar} ${showFilters ? styles.show : ''}`}>
          <FilterSidebar
            categories={categories}
            brands={brands}
            priceRange={priceRange}
          />
        </aside>

        <main className={styles.productsSection}>
          {isLoading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>加载中...</p>
            </div>
          ) : products.length > 0 ? (
            <div className={styles.masonryGrid}>
              {products.map((product) => (
                <div key={product.id} className={styles.masonryItem}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <h3>没有找到商品</h3>
              <p>尝试调整筛选条件或搜索其他关键词</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HomePage;
