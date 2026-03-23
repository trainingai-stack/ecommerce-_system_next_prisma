'use client';

import { useState, useEffect, useTransition } from 'react';

import { addFavorite, removeFavorite, isFavorite } from '@/actions/userInteractions';

import styles from './FavoriteButton.module.css';

type FavoriteButtonProps = {
  productId: string;
  userId?: string;
  size?: 'small' | 'medium' | 'large';
};

const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  productId,
  userId,
  size = 'medium'
}) => {
  const [isFav, setIsFav] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (userId) {
      isFavorite(userId, productId).then(setIsFav);
    }
  }, [userId, productId]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userId) {
      return;
    }

    startTransition(async () => {
      if (isFav) {
        const result = await removeFavorite(userId, productId);
        if (result.success) {
          setIsFav(false);
        }
      } else {
        const result = await addFavorite(userId, productId);
        if (result.success) {
          setIsFav(true);
        }
      }
    });
  };

  const sizeClass = styles[size];

  return (
    <button
      className={`${styles.button} ${sizeClass} ${isFav ? styles.active : ''}`}
      onClick={handleClick}
      disabled={isPending || !userId}
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
      title={!userId ? 'Please login to add favorites' : undefined}
    >
      <svg
        viewBox="0 0 24 24"
        fill={isFav ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
};

export default FavoriteButton;
