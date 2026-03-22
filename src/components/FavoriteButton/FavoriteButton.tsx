'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toggleFavorite, checkFavoriteStatus } from '@/actions/shoppingGuide';
import styles from './FavoriteButton.module.css';

type FavoriteButtonProps = {
  productId: string;
  initialIsFavorited?: boolean;
  showText?: boolean;
};

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ 
  productId, 
  initialIsFavorited = false,
  showText = false
}) => {
  const [isFavorited, setIsFavorited] = useState(initialIsFavorited);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkStatus = async () => {
      const status = await checkFavoriteStatus(productId);
      setIsFavorited(status);
    };
    checkStatus();
  }, [productId]);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsLoading(true);
    const result = await toggleFavorite(productId);
    
    if (result.success) {
      setIsFavorited(result.isFavorited || false);
      router.refresh();
    } else if (result.error) {
      alert(result.error);
    }
    
    setIsLoading(false);
  };

  return (
    <button
      className={`${styles.button} ${isFavorited ? styles.favorited : ''} ${isLoading ? styles.loading : ''}`}
      onClick={handleClick}
      disabled={isLoading}
      aria-label={isFavorited ? '取消收藏' : '收藏商品'}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        fill={isFavorited ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      {showText && (
        <span className={styles.text}>
          {isFavorited ? '已收藏' : '收藏'}
        </span>
      )}
    </button>
  );
};

export default FavoriteButton;
