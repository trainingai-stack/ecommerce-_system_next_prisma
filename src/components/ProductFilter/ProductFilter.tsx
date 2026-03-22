'use client';

import type { ReturnedCategory } from '@/utils/types';

import { Filter, X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

import styles from './ProductFilter.module.css';

interface ProductFilterProps {
  categories: ReturnedCategory[];
  brands: string[];
}

export default function ProductFilter({ categories, brands }: ProductFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 从 URL 获取初始值
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'all');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  // 当 URL 参数变化时更新状态
  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setBrand(searchParams.get('brand') || 'all');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setSort(searchParams.get('sort') || 'newest');
  }, [searchParams]);

  // 构建查询参数
  const buildQueryString = (params: Record<string, string>) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value && value !== 'all') {
        query.set(key, value);
      }
    });
    return query.toString();
  };

  // 更新 URL
  const updateFilters = (newParams: Record<string, string>) => {
    const currentParams: Record<string, string> = {
      category,
      brand,
      minPrice,
      maxPrice,
      sort,
      ...newParams
    };
    
    const queryString = buildQueryString(currentParams);
    router.push(queryString ? `/?${queryString}` : '/');
  };

  // 处理筛选变化
  const handleCategoryChange = (value: string) => {
    setCategory(value);
    updateFilters({ category: value });
  };

  const handleBrandChange = (value: string) => {
    setBrand(value);
    updateFilters({ brand: value });
  };

  const handleMinPriceChange = (value: string) => {
    setMinPrice(value);
    updateFilters({ minPrice: value });
  };

  const handleMaxPriceChange = (value: string) => {
    setMaxPrice(value);
    updateFilters({ maxPrice: value });
  };

  const handleSortChange = (value: string) => {
    setSort(value);
    updateFilters({ sort: value });
  };

  // 清除所有筛选
  const handleClear = () => {
    setCategory('all');
    setBrand('all');
    setMinPrice('');
    setMaxPrice('');
    setSort('newest');
    router.push('/');
  };

  // 重置为默认值
  const handleReset = () => {
    setCategory('all');
    setBrand('all');
    setMinPrice('');
    setMaxPrice('');
    setSort('newest');
    router.push('/');
  };

  // 移除单个筛选条件
  const removeFilter = (key: string) => {
    switch (key) {
      case 'category':
        handleCategoryChange('all');
        break;
      case 'brand':
        handleBrandChange('all');
        break;
      case 'minPrice':
        handleMinPriceChange('');
        break;
      case 'maxPrice':
        handleMaxPriceChange('');
        break;
      case 'sort':
        handleSortChange('newest');
        break;
    }
  };

  // 检查是否有活动的筛选
  const hasActiveFilters = category !== 'all' || brand !== 'all' || minPrice || maxPrice || sort !== 'newest';

  // 获取筛选标签显示文本
  const getFilterLabel = (key: string, value: string) => {
    switch (key) {
      case 'category':
        return `分类: ${categories.find(c => c.id === value || c.title.toLowerCase() === value)?.title || value}`;
      case 'brand':
        return `品牌: ${value}`;
      case 'minPrice':
        return `最低价: $${value}`;
      case 'maxPrice':
        return `最高价: $${value}`;
      case 'sort':
        const sortLabels: Record<string, string> = {
          newest: '最新上架',
          price_asc: '价格从低到高',
          price_desc: '价格从高到低',
          name_asc: '名称 A-Z',
          name_desc: '名称 Z-A'
        };
        return `排序: ${sortLabels[value] || value}`;
      default:
        return `${key}: ${value}`;
    }
  };

  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterHeader}>
        <h3 className={styles.filterTitle}>
          <Filter size={20} />
          筛选商品
        </h3>
        {hasActiveFilters && (
          <div className={styles.filterActions}>
            <button className={styles.clearButton} onClick={handleClear}>
              清除
            </button>
            <button className={styles.resetButton} onClick={handleReset}>
              重置
            </button>
          </div>
        )}
      </div>

      <div className={styles.filterGrid}>
        {/* 分类筛选 */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>分类</label>
          <select
            className={styles.filterSelect}
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="all">全部分类</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.title.toLowerCase()}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>

        {/* 品牌筛选 */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>品牌</label>
          <select
            className={styles.filterSelect}
            value={brand}
            onChange={(e) => handleBrandChange(e.target.value)}
          >
            <option value="all">全部品牌</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* 价格区间 */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>价格区间</label>
          <div className={styles.priceRange}>
            <input
              type="number"
              className={styles.priceInput}
              placeholder="最低价"
              value={minPrice}
              onChange={(e) => handleMinPriceChange(e.target.value)}
              min="0"
            />
            <span className={styles.priceSeparator}>-</span>
            <input
              type="number"
              className={styles.priceInput}
              placeholder="最高价"
              value={maxPrice}
              onChange={(e) => handleMaxPriceChange(e.target.value)}
              min="0"
            />
          </div>
        </div>

        {/* 排序 */}
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>排序方式</label>
          <select
            className={styles.filterSelect}
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="newest">最新上架</option>
            <option value="price_asc">价格从低到高</option>
            <option value="price_desc">价格从高到低</option>
            <option value="name_asc">名称 A-Z</option>
            <option value="name_desc">名称 Z-A</option>
          </select>
        </div>
      </div>

      {/* 活动筛选标签 */}
      {hasActiveFilters && (
        <div className={styles.activeFilters}>
          {category !== 'all' && (
            <span className={styles.filterTag}>
              {getFilterLabel('category', category)}
              <span className={styles.removeTag} onClick={() => removeFilter('category')}>
                <X size={14} />
              </span>
            </span>
          )}
          {brand !== 'all' && (
            <span className={styles.filterTag}>
              {getFilterLabel('brand', brand)}
              <span className={styles.removeTag} onClick={() => removeFilter('brand')}>
                <X size={14} />
              </span>
            </span>
          )}
          {minPrice && (
            <span className={styles.filterTag}>
              {getFilterLabel('minPrice', minPrice)}
              <span className={styles.removeTag} onClick={() => removeFilter('minPrice')}>
                <X size={14} />
              </span>
            </span>
          )}
          {maxPrice && (
            <span className={styles.filterTag}>
              {getFilterLabel('maxPrice', maxPrice)}
              <span className={styles.removeTag} onClick={() => removeFilter('maxPrice')}>
                <X size={14} />
              </span>
            </span>
          )}
          {sort !== 'newest' && (
            <span className={styles.filterTag}>
              {getFilterLabel('sort', sort)}
              <span className={styles.removeTag} onClick={() => removeFilter('sort')}>
                <X size={14} />
              </span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
