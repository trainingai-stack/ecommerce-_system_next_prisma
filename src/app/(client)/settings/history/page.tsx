import { getUserBrowseHistory, getUserFavorites } from '@/actions/userInteractions';
import ProductCard from '@/components/ProductCard/ProductCard';
import { verifySession } from '@/lib/session';

import styles from './page.module.css';

const HistoryPage = async () => {
  const session = await verifySession();

  if (!session?.userId) {
    return (
      <div className={styles.empty}>
        <p>Please login to view your browsing history.</p>
      </div>
    );
  }

  const browseHistory = await getUserBrowseHistory(session.userId);
  const favorites = await getUserFavorites(session.userId);
  const favoriteProductIds = new Set(favorites.map((f) => f.productId));

  if (browseHistory.length === 0) {
    return (
      <>
        <h1>Browsing History</h1>
        <div className={styles.empty}>
          <p>No browsing history yet. Start exploring products!</p>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>Browsing History</h1>
      <div className={styles.grid}>
        {browseHistory.map((item) => (
          <div key={item.id} className={styles.cardWrapper}>
            <ProductCard product={item.product} />
            {favoriteProductIds.has(item.productId) && (
              <span className={styles.favoriteBadge}>♥ Favorited</span>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default HistoryPage;
