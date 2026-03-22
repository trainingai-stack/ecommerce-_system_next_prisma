'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import styles from './FilterSidebar.module.css';

type FilterSidebarProps = {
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

const FilterSidebar: React.FC<FilterSidebarProps> = ({ 
  categories, 
  brands, 
  priceRange 
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [sortBy, setSortBy] = useState<string>('newest');
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const brandParam = searchParams.get('brand');
    const minPriceParam = searchParams.get('minPrice');
    const maxPriceParam = searchParams.get('maxPrice');
    const sortParam = searchParams.get('sortBy');

    if (categoryParam) {
      setSelectedCategories(categoryParam.split(','));
    }
    if (brandParam) {
      setSelectedBrands(brandParam.split(','));
    }
    if (minPriceParam) {
      setMinPrice(Number(minPriceParam));
    }
    if (maxPriceParam) {
      setMaxPrice(Number(maxPriceParam));
    }
    if (sortParam) {
      setSortBy(sortParam);
    }
  }, [searchParams]);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (selectedCategories.length > 0) {
      params.set('category', selectedCategories.join(','));
    } else {
      params.delete('category');
    }

    if (selectedBrands.length > 0) {
      params.set('brand', selectedBrands.join(','));
    } else {
      params.delete('brand');
    }

    if (minPrice !== undefined && minPrice > priceRange.minPrice) {
      params.set('minPrice', minPrice.toString());
    } else {
      params.delete('minPrice');
    }

    if (maxPrice !== undefined && maxPrice < priceRange.maxPrice) {
      params.set('maxPrice', maxPrice.toString());
    } else {
      params.delete('maxPrice');
    }

    if (sortBy && sortBy !== 'newest') {
      params.set('sortBy', sortBy);
    } else {
      params.delete('sortBy');
    }

    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setSortBy('newest');
    
    const params = new URLSearchParams(searchParams.toString());
    params.delete('category');
    params.delete('brand');
    params.delete('minPrice');
    params.delete('maxPrice');
    params.delete('sortBy');
    params.delete('page');
    
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      params.set('search', searchQuery);
    }
    
    router.push(`${pathname}?${params.toString()}`);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const hasActiveFilters = 
    selectedCategories.length > 0 || 
    selectedBrands.length > 0 || 
    (minPrice !== undefined && minPrice > priceRange.minPrice) ||
    (maxPrice !== undefined && maxPrice < priceRange.maxPrice) ||
    sortBy !== 'newest';

  return (
    <div className={styles.wrapper}>
      <div className={styles.header} onClick={() => setIsExpanded(!isExpanded)}>
        <h3 className={styles.title}>筛选条件</h3>
        {hasActiveFilters && (
          <button className={styles.resetButton} onClick={(e) => {
            e.stopPropagation();
            resetFilters();
          }}>
            重置
          </button>
        )}
        <svg 
          className={`${styles.expandIcon} ${isExpanded ? styles.expanded : ''}`}
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      {isExpanded && (
        <div className={styles.content}>
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>排序方式</h4>
            <select 
              className={styles.select}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">最新上架</option>
              <option value="price_asc">价格从低到高</option>
              <option value="price_desc">价格从高到低</option>
            </select>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>商品分类</h4>
            <div className={styles.options}>
              {categories.map((category) => (
                <label key={category.id} className={styles.option}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category.title)}
                    onChange={() => toggleCategory(category.title)}
                  />
                  <span>{category.title}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>品牌</h4>
            <div className={styles.options}>
              {brands.map((brand) => (
                <label key={brand} className={styles.option}>
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>价格范围</h4>
            <div className={styles.priceRange}>
              <div className={styles.priceInput}>
                <span className={styles.currency}>¥</span>
                <input
                  type="number"
                  placeholder="最低"
                  min={priceRange.minPrice}
                  max={priceRange.maxPrice}
                  value={minPrice ?? ''}
                  onChange={(e) => setMinPrice(
                    e.target.value ? Number(e.target.value) : undefined
                  )}
                />
              </div>
              <span className={styles.priceSeparator}>-</span>
              <div className={styles.priceInput}>
                <span className={styles.currency}>¥</span>
                <input
                  type="number"
                  placeholder="最高"
                  min={priceRange.minPrice}
                  max={priceRange.maxPrice}
                  value={maxPrice ?? ''}
                  onChange={(e) => setMaxPrice(
                    e.target.value ? Number(e.target.value) : undefined
                  )}
                />
              </div>
            </div>
            <div className={styles.priceHint}>
              价格范围: ¥{priceRange.minPrice} - ¥{priceRange.maxPrice}
            </div>
          </div>

          <button className={styles.applyButton} onClick={applyFilters}>
            应用筛选
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
