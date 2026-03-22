import Link from 'next/link';
import { getBrowseHistory } from '@/actions/shoppingGuide';
import ProductCard from '@/components/ProductCard/ProductCard';
import { verifySession } from '@/lib/session';
import styles from './page.module.css';

const BrowseHistoryPage = async () => {
  const session = await verifySession();
  
  if (!session?.userId) {
    return (
      <div className={styles.emptyState}>
        <h1>浏览历史</h1>
        <p className={styles.loginPrompt}>
          请先 <Link href="/login" className={styles.loginLink}>登录</Link> 查看浏览历史
        </p>
      </div>
    );
  }

  const products = await getBrowseHistory();

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1>浏览历史</h1>
        <p className={styles.subtitle}>
          共浏览过 <strong>{products.length}</strong> 件商品
        </p>
      </div>

      {products.length > 0 ? (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <h3>暂无浏览记录</h3>
          <p>开始浏览商品，这里会记录你看过的商品</p>
          <Link href="/" className={styles.browseButton}>
            去逛逛
          </Link>
        </div>
      )}
    </div>
  );
};

export default BrowseHistoryPage;
