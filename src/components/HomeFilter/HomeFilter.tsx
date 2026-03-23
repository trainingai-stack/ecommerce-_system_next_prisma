'use client';

import type { ReturnedCategory } from '@/utils/types';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState, useEffect } from 'react';

type HomeFilterProps = {
  categories: ReturnedCategory[];
  brands: string[];
};

const HomeFilter: React.FC<HomeFilterProps> = ({ categories, brands }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [isExpanded, setIsExpanded] = useState(false);

  const currentCategory = searchParams.get('category');
  const currentBrand = searchParams.get('brand');
  const currentSort = searchParams.get('sort');

  const updateFilters = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });

      const query = params.toString();
      router.push(query ? `/?${query}` : '/');
    },
    [router, searchParams]
  );

  const handleCategoryChange = (category: string | null) => {
    updateFilters({ category });
  };

  const handleBrandChange = (brand: string | null) => {
    updateFilters({ brand });
  };

  const handleSortChange = (sort: string | null) => {
    updateFilters({ sort });
  };

  const handlePriceApply = () => {
    updateFilters({
      minPrice: minPrice || null,
      maxPrice: maxPrice || null
    });
  };

  const handleReset = () => {
    setMinPrice('');
    setMaxPrice('');
    router.push('/');
  };

  const hasActiveFilters =
    currentCategory || currentBrand || minPrice || maxPrice;

  useEffect(() => {
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
  }, [searchParams]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.mainFilters}>
        <div className={styles.filterGroup}>
          <label className={styles.label}>Category</label>
          <select
            value={currentCategory || ''}
            onChange={(e) => handleCategoryChange(e.target.value || null)}
            className={styles.select}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.title.toLowerCase()}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Brand</label>
          <select
            value={currentBrand || ''}
            onChange={(e) => handleBrandChange(e.target.value || null)}
            className={styles.select}
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Sort By</label>
          <select
            value={currentSort || ''}
            onChange={(e) => handleSortChange(e.target.value || null)}
            className={styles.select}
          >
            <option value="">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>

        <button
          className={styles.expandBtn}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          {isExpanded ? 'Less Filters' : 'More Filters'}
        </button>
      </div>

      {isExpanded && (
        <div className={styles.expandedFilters}>
          <div className={styles.priceFilter}>
            <label className={styles.label}>Price Range</label>
            <div className={styles.priceInputs}>
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className={styles.priceInput}
                min="0"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className={styles.priceInput}
                min="0"
              />
              <button
                className={styles.applyBtn}
                onClick={handlePriceApply}
                type="button"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {hasActiveFilters && (
        <div className={styles.activeFilters}>
          <span className={styles.activeLabel}>Active filters:</span>
          {currentCategory && (
            <span className={styles.filterTag}>
              Category: {currentCategory}
              <button
                onClick={() => handleCategoryChange(null)}
                aria-label="Remove category filter"
              >
                ×
              </button>
            </span>
          )}
          {currentBrand && (
            <span className={styles.filterTag}>
              Brand: {currentBrand}
              <button
                onClick={() => handleBrandChange(null)}
                aria-label="Remove brand filter"
              >
                ×
              </button>
            </span>
          )}
          {(minPrice || maxPrice) && (
            <span className={styles.filterTag}>
              Price: {minPrice || '0'} - {maxPrice || '∞'}
              <button
                onClick={() => {
                  setMinPrice('');
                  setMaxPrice('');
                  updateFilters({ minPrice: null, maxPrice: null });
                }}
                aria-label="Remove price filter"
              >
                ×
              </button>
            </span>
          )}
          <button className={styles.resetBtn} onClick={handleReset}>
            Reset All
          </button>
        </div>
      )}
    </div>
  );
};

import styles from './HomeFilter.module.css';

export default HomeFilter;
