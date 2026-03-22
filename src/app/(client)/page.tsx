import type { ProductFilterParams } from '@/actions/products';

import { redirect } from 'next/navigation';

import { getAllCategories } from '@/actions/categories';
import { getUserFavorites } from '@/actions/favorites';
import { getAllProducts, getAllBrands } from '@/actions/products';
import { getUserSearchHistory } from '@/actions/search';
import ProductFilter from '@/components/ProductFilter';
import ProductWaterfall from '@/components/ProductWaterfall';
import SearchBox from '@/components/SearchBox';
import { verifySession } from '@/lib/session';

import styles from './page.module.css';

interface HomePageProps {
  searchParams?: Promise<{
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    search?: string;
  }>;
}

export default async function Home({ searchParams }: HomePageProps) {
  const session = await verifySession();
  const params = await searchParams;

  // 构建筛选参数
  const filterParams: ProductFilterParams = {
    category: params?.category,
    brand: params?.brand,
    minPrice: params?.minPrice,
    maxPrice: params?.maxPrice,
    sort: params?.sort,
    search: params?.search
  };

  // 并行获取数据
  const [categories, brands, products, searchHistory, favorites] = await Promise.all([
    getAllCategories(),
    getAllBrands(),
    getAllProducts(filterParams),
    session?.userId ? getUserSearchHistory(session.userId) : Promise.resolve([]),
    session?.userId ? getUserFavorites(session.userId) : Promise.resolve([])
  ]);

  const favoriteProductIds = favorites.map(f => f.productId);

  // 处理搜索
  const handleSearch = async (keyword: string) => {
    'use server';
    const query = new URLSearchParams();
    
    // 保留现有的筛选参数
    if (params?.category) query.set('category', params.category);
    if (params?.brand) query.set('brand', params.brand);
    if (params?.minPrice) query.set('minPrice', params.minPrice);
    if (params?.maxPrice) query.set('maxPrice', params.maxPrice);
    if (params?.sort) query.set('sort', params.sort);
    
    // 添加搜索关键词
    if (keyword) query.set('search', keyword);
    
    redirect(query.toString() ? `/?${query.toString()}` : '/');
  };

  return (
    <div className="container region">
      {/* 搜索区域 */}
      <div className={styles.searchSection}>
        <SearchBox 
          initialValue={params?.search || ''} 
          searchHistory={searchHistory}
          onSearch={handleSearch}
        />
      </div>

      {/* 筛选区域 */}
      <ProductFilter categories={categories} brands={brands} />

      {/* 商品瀑布流 */}
      <ProductWaterfall 
        products={products} 
        userFavorites={favoriteProductIds}
        userId={session?.userId}
      />
    </div>
  );
}
