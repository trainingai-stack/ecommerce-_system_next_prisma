'use client';

import type { Product, Category } from '@/generated/prisma';

import { Heart, Package } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { toggleFavorite } from '@/actions/favorites';

import styles from './ProductWaterfall.module.css';

import { useSuccessToast, useErrorToast } from '@/hooks';

interface ProductWithCategory extends Product {
  category?: Category | null;
}

interface ProductWaterfallProps {
  products: ProductWithCategory[];
  userFavorites?: string[];
  userId?: string;
}

export default function ProductWaterfall({ products, userFavorites = [], userId }: ProductWaterfallProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set(userFavorites));
  const showSuccess = useSuccessToast();
  const showError = useErrorToast();

  const handleToggleFavorite = async (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userId) {
      showError('请先登录后再收藏商品');
      return;
    }

    const result = await toggleFavorite(productId);
    if (result.success) {
      const newFavorites = new Set(favorites);
      if (result.isFavorited) {
        newFavorites.add(productId);
        showSuccess('已添加到收藏');
      } else {
        newFavorites.delete(productId);
        showSuccess('已取消收藏');
      }
      setFavorites(newFavorites);
    } else {
      showError(result.error || '操作失败');
    }
  };

  const getStockStatus = (count: number) => {
    if (count === 0) return { class: styles.outOfStock, text: '缺货' };
    if (count < 10) return { class: styles.lowStock, text: `仅剩 ${count} 件` };
    return { class: styles.inStock, text: '有货' };
  };

  if (products.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <Package size={64} />
        </div>
        <h3 className={styles.emptyTitle}>暂无商品</h3>
        <p className={styles.emptyText}>没有找到符合条件的商品，请尝试调整筛选条件</p>
      </div>
    );
  }

  return (
    <div className={styles.waterfallContainer}>
      <p className={styles.resultsCount}>共 {products.length} 件商品</p>
      <div className={styles.waterfallGrid}>
        {products.map((product) => {
          const images = Array.isArray(product.images) ? product.images : [];
          const stockStatus = getStockStatus(product.countInStock);
          const isFavorited = favorites.has(product.id);

          return (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className={styles.productCard}
            >
              <div className={styles.imageWrapper}>
                {images.length > 0 ? (
                  <Image
                    src={`/products/${images[0]}`}
                    alt={product.title}
                    fill
                    className={styles.productImage}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-light)' }}>
                    <Package size={48} />
                  </div>
                )}
                <button
                  className={`${styles.favoriteButton} ${isFavorited ? styles.favorited : ''}`}
                  onClick={(e) => handleToggleFavorite(e, product.id)}
                  title={isFavorited ? '取消收藏' : '添加收藏'}
                >
                  <Heart size={18} fill={isFavorited ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className={styles.productInfo}>
                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productBrand}>{product.brand}</p>
                <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
                <div className={styles.productMeta}>
                  {product.category && (
                    <span className={styles.productCategory}>{product.category.title}</span>
                  )}
                  <span className={`${styles.stockStatus} ${stockStatus.class}`}>
                    {stockStatus.text}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
