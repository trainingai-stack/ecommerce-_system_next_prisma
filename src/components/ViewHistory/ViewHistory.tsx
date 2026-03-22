'use client';

import type { Product } from '@/generated/prisma';

import { History, Package } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { clearViewHistory } from '@/actions/viewHistory';

import styles from './ViewHistory.module.css';

import { useSuccessToast, useErrorToast } from '@/hooks';

interface ViewHistoryItem {
  id: string;
  productId: string;
  viewedAt: Date;
  product: Product;
}

interface ViewHistoryProps {
  history: ViewHistoryItem[];
  userId: string;
}

export default function ViewHistory({ history }: ViewHistoryProps) {
  const showSuccess = useSuccessToast();
  const showError = useErrorToast();

  const handleClear = async () => {
    const result = await clearViewHistory();
    if (result.success) {
      showSuccess('浏览历史已清除');
      window.location.reload();
    } else {
      showError(result.error || '清除失败');
    }
  };

  const formatViewTime = (date: Date) => {
    const now = new Date();
    const viewDate = new Date(date);
    const diffMs = now.getTime() - viewDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;
    return viewDate.toLocaleDateString('zh-CN');
  };

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h3 className={styles.sectionTitle}>
          <History size={20} />
          浏览历史
        </h3>
        {history.length > 0 && (
          <button className={styles.clearButton} onClick={handleClear}>
            清除历史
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <Package size={48} />
          </div>
          <p className={styles.emptyText}>暂无浏览记录</p>
        </div>
      ) : (
        <div className={styles.historyGrid}>
          {history.map((item) => {
            const images = Array.isArray(item.product.images) ? item.product.images : [];

            return (
              <Link
                key={item.id}
                href={`/products/${item.productId}`}
                className={styles.historyCard}
              >
                <div className={styles.imageWrapper}>
                  {images.length > 0 ? (
                    <Image
                      src={`/products/${images[0]}`}
                      alt={item.product.title}
                      fill
                      className={styles.productImage}
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-light)' }}>
                      <Package size={48} />
                    </div>
                  )}
                  <span className={styles.viewTime}>
                    {formatViewTime(item.viewedAt)}
                  </span>
                </div>
                <div className={styles.productInfo}>
                  <h4 className={styles.productTitle}>{item.product.title}</h4>
                  <p className={styles.productPrice}>${item.product.price.toFixed(2)}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
