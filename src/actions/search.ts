'use server';

import prisma from '@/lib/prisma';
import { verifySession } from '@/lib/session';

export const getUserSearchHistory = async (userId: string) => {
  try {
    const searchHistory = await prisma.searchHistory.findMany({
      where: { userId },
      orderBy: {
        searchedAt: 'desc'
      },
      take: 10
    });
    return searchHistory.map(item => item.keyword);
  } catch (error) {
    console.error('Error fetching search history:', error);
    return [];
  }
};

export const addSearchHistory = async (keyword: string) => {
  const session = await verifySession();
  if (!session?.userId) {
    return { success: false };
  }

  const userId = session.userId;

  try {
    // 先删除相同的搜索记录
    await prisma.searchHistory.deleteMany({
      where: {
        userId,
        keyword
      }
    });

    // 创建新的搜索记录
    await prisma.searchHistory.create({
      data: {
        userId,
        keyword
      }
    });

    // 只保留最近10条记录
    const allHistory = await prisma.searchHistory.findMany({
      where: { userId },
      orderBy: {
        searchedAt: 'desc'
      }
    });

    if (allHistory.length > 10) {
      const idsToDelete = allHistory.slice(10).map(item => item.id);
      await prisma.searchHistory.deleteMany({
        where: {
          id: {
            in: idsToDelete
          }
        }
      });
    }

    return { success: true };
  } catch (error) {
    console.error('Error adding search history:', error);
    return { success: false };
  }
};

export const clearSearchHistory = async () => {
  const session = await verifySession();
  if (!session?.userId) {
    return { success: false, error: '请先登录' };
  }

  try {
    await prisma.searchHistory.deleteMany({
      where: { userId: session.userId }
    });
    return { success: true };
  } catch (error) {
    console.error('Error clearing search history:', error);
    return { success: false, error: '清除失败' };
  }
};

export const searchProducts = async (keyword: string) => {
  if (!keyword.trim()) {
    return [];
  }

  try {
    const products = await prisma.product.findMany({
      where: {
        OR: [
          {
            title: {
              contains: keyword,
              mode: 'insensitive'
            }
          },
          {
            description: {
              contains: keyword,
              mode: 'insensitive'
            }
          },
          {
            brand: {
              contains: keyword,
              mode: 'insensitive'
            }
          }
        ]
      },
      include: {
        category: true
      }
    });

    // 记录搜索历史（如果用户已登录）
    const session = await verifySession();
    if (session?.userId) {
      await addSearchHistory(keyword);
    }

    return products;
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};

export const getSearchSuggestions = async (keyword: string) => {
  if (!keyword.trim() || keyword.length < 2) {
    return [];
  }

  try {
    // 搜索商品标题
    const products = await prisma.product.findMany({
      where: {
        title: {
          contains: keyword,
          mode: 'insensitive'
        }
      },
      select: {
        title: true
      },
      take: 5
    });

    // 搜索品牌
    const brands = await prisma.product.findMany({
      where: {
        brand: {
          contains: keyword,
          mode: 'insensitive'
        }
      },
      select: {
        brand: true
      },
      distinct: ['brand'],
      take: 3
    });

    const suggestions = [
      ...products.map(p => p.title),
      ...brands.map(b => b.brand)
    ];

    return Array.from(new Set(suggestions));
  } catch (error) {
    console.error('Error getting search suggestions:', error);
    return [];
  }
};
