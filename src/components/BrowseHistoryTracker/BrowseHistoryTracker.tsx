'use client';

import { useEffect } from 'react';

import { addBrowseHistory } from '@/actions/userInteractions';

type BrowseHistoryTrackerProps = {
  productId: string;
  userId?: string;
};

const BrowseHistoryTracker: React.FC<BrowseHistoryTrackerProps> = ({
  productId,
  userId
}) => {
  useEffect(() => {
    if (userId) {
      addBrowseHistory(userId, productId);
    }
  }, [userId, productId]);

  return null;
};

export default BrowseHistoryTracker;
