'use server';

import prisma from '@/lib/prisma';
import { verifySession } from '@/lib/session';

export const getUserFavorites = async (userId: string) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: {
        product: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    return favorites;
  } catch (error) {
    console.error('Error fetching favorites:', error);
    return [];
  }
};

export const isProductFavorited = async (userId: string, productId: string) => {
  try {
    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    });
    return !!favorite;
  } catch (error) {
    console.error('Error checking favorite status:', error);
    return false;
  }
};

export const toggleFavorite = async (productId: string) => {
  const session = await verifySession();
  if (!session?.userId) {
    return { success: false, error: '请先登录' };
  }

  const userId = session.userId;

  try {
    const existingFavorite = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    });

    if (existingFavorite) {
      await prisma.favorite.delete({
        where: {
          userId_productId: {
            userId,
            productId
          }
        }
      });
      return { success: true, isFavorited: false };
    } else {
      await prisma.favorite.create({
        data: {
          userId,
          productId
        }
      });
      return { success: true, isFavorited: true };
    }
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return { success: false, error: '操作失败' };
  }
};
