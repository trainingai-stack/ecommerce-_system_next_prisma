'use server';

import prisma from '@/lib/prisma';
import { verifySession } from '@/lib/session';

export const getUserViewHistory = async (userId: string) => {
  try {
    const viewHistory = await prisma.viewHistory.findMany({
      where: { userId },
      include: {
        product: true
      },
      orderBy: {
        viewedAt: 'desc'
      },
      take: 20
    });
    return viewHistory;
  } catch (error) {
    console.error('Error fetching view history:', error);
    return [];
  }
};

export const addToViewHistory = async (productId: string) => {
  const session = await verifySession();
  if (!session?.userId) {
    return { success: false };
  }

  const userId = session.userId;

  try {
    await prisma.viewHistory.upsert({
      where: {
        userId_productId: {
          userId,
          productId
        }
      },
      update: {
        viewedAt: new Date()
      },
      create: {
        userId,
        productId
      }
    });
    return { success: true };
  } catch (error) {
    console.error('Error adding to view history:', error);
    return { success: false };
  }
};

export const clearViewHistory = async () => {
  const session = await verifySession();
  if (!session?.userId) {
    return { success: false, error: '请先登录' };
  }

  try {
    await prisma.viewHistory.deleteMany({
      where: { userId: session.userId }
    });
    return { success: true };
  } catch (error) {
    console.error('Error clearing view history:', error);
    return { success: false, error: '清除失败' };
  }
};
