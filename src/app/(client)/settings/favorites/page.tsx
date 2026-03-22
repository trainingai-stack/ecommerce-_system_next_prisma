import Link from 'next/link';
import { getFavorites } from '@/actions/shoppingGuide';
import ProductCard from '@/components/ProductCard/ProductCard';
import { verifySession } from '@/lib/session';
import styles from './page.module.css';

const FavoritesPage = async () => {
  const session = await verifySession();
  
  if (!session?.userId) {
    return (
      <div className={styles.emptyState}>
        <h1>我的收藏</h1>
        <p className={styles.loginPrompt}>
          请先 <Link href="/login" className={styles.loginLink}>登录</Link> 查看收藏夹
        </p>
      </div>
    );
  }

  const products = await getFavorites();

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1>我的收藏</h1>
        <p className={styles.subtitle}>
          已收藏 <strong>{products.length}</strong> 件商品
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
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <h3>收藏夹是空的</h3>
          <p>浏览商品时，点击心形图标即可收藏</p>
          <Link href="/" className={styles.browseButton}>
            去逛逛
          </Link>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
