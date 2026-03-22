'use server';

import prisma from '@/lib/prisma';
import { verifySession } from '@/lib/session';

// 收藏相关操作
export const toggleFavorite = async (productId: string) => {
  const session = await verifySession();
  if (!session?.userId) {
    return { success: false, error: '请先登录' };
  }

  try {
    const existingFavorite = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: session.userId,
          productId
        }
      }
    });

    if (existingFavorite) {
      await prisma.favorite.delete({
        where: {
          userId_productId: {
            userId: session.userId,
            productId
          }
        }
      });
      return { success: true, isFavorited: false };
    } else {
      await prisma.favorite.create({
        data: {
          userId: session.userId,
          productId
        }
      });
      return { success: true, isFavorited: true };
    }
  } catch (error) {
    console.error('收藏操作失败:', error);
    return { success: false, error: '操作失败，请重试' };
  }
};

export const getFavorites = async () => {
  const session = await verifySession();
  if (!session?.userId) {
    return [];
  }

  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: session.userId },
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    });
    return favorites.map(f => f.product);
  } catch (error) {
    console.error('获取收藏列表失败:', error);
    return [];
  }
};

export const checkFavoriteStatus = async (productId: string) => {
  const session = await verifySession();
  if (!session?.userId) {
    return false;
  }

  try {
    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: session.userId,
          productId
        }
      }
    });
    return !!favorite;
  } catch (error) {
    console.error('检查收藏状态失败:', error);
    return false;
  }
};

// 浏览历史相关操作
export const addBrowseHistory = async (productId: string) => {
  const session = await verifySession();
  if (!session?.userId) {
    return;
  }

  try {
    // 先删除同一用户的同一商品记录（避免重复）
    await prisma.browseHistory.deleteMany({
      where: {
        userId: session.userId,
        productId
      }
    });

    // 添加新的浏览记录
    await prisma.browseHistory.create({
      data: {
        userId: session.userId,
        productId
      }
    });

    // 只保留最近的50条记录
    const historyCount = await prisma.browseHistory.count({
      where: { userId: session.userId }
    });

    if (historyCount > 50) {
      const excessRecords = await prisma.browseHistory.findMany({
        where: { userId: session.userId },
        orderBy: { createdAt: 'asc' },
        take: historyCount - 50
      });

      if (excessRecords.length > 0) {
        await prisma.browseHistory.deleteMany({
          where: {
            id: { in: excessRecords.map(r => r.id) }
          }
        });
      }
    }
  } catch (error) {
    console.error('添加浏览历史失败:', error);
  }
};

export const getBrowseHistory = async () => {
  const session = await verifySession();
  if (!session?.userId) {
    return [];
  }

  try {
    const history = await prisma.browseHistory.findMany({
      where: { userId: session.userId },
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    });
    return history.map(h => h.product);
  } catch (error) {
    console.error('获取浏览历史失败:', error);
    return [];
  }
};

// 搜索历史相关操作
export const addSearchHistory = async (query: string) => {
  const session = await verifySession();
  if (!session?.userId || !query.trim()) {
    return;
  }

  try {
    // 先删除同一用户的相同搜索词
    await prisma.searchHistory.deleteMany({
      where: {
        userId: session.userId,
        query: query.trim()
      }
    });

    // 添加新的搜索记录
    await prisma.searchHistory.create({
      data: {
        userId: session.userId,
        query: query.trim()
      }
    });

    // 只保留最近的20条记录
    const historyCount = await prisma.searchHistory.count({
      where: { userId: session.userId }
    });

    if (historyCount > 20) {
      const excessRecords = await prisma.searchHistory.findMany({
        where: { userId: session.userId },
        orderBy: { createdAt: 'asc' },
        take: historyCount - 20
      });

      if (excessRecords.length > 0) {
        await prisma.searchHistory.deleteMany({
          where: {
            id: { in: excessRecords.map(r => r.id) }
          }
        });
      }
    }
  } catch (error) {
    console.error('添加搜索历史失败:', error);
  }
};

export const getSearchHistory = async () => {
  const session = await verifySession();
  if (!session?.userId) {
    return [];
  }

  try {
    const history = await prisma.searchHistory.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: 'desc' },
      take: 10
    });
    return history.map(h => h.query);
  } catch (error) {
    console.error('获取搜索历史失败:', error);
    return [];
  }
};

// 高级商品筛选
export const getProductsWithFilters = async (data?: {
  category?: string | string[] | undefined;
  brand?: string | string[] | undefined;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular';
}) => {
  try {
    const where: any = {};

    if (data?.category) {
      const categories = Array.isArray(data.category) ? data.category : [data.category];
      const categoryRecords = await prisma.category.findMany({
        where: { title: { in: categories } }
      });
      const categoryIds = categoryRecords.map(c => c.id);
      if (categoryIds.length > 0) {
        where.categoryId = { in: categoryIds };
      }
    }

    if (data?.brand) {
      const brands = Array.isArray(data.brand) ? data.brand : [data.brand];
      where.brand = { in: brands };
    }

    if (data?.minPrice !== undefined) {
      where.price = { ...where.price, gte: data.minPrice };
    }

    if (data?.maxPrice !== undefined) {
      where.price = { ...where.price, lte: data.maxPrice };
    }

    if (data?.search) {
      where.OR = [
        { title: { contains: data.search, mode: 'insensitive' } },
        { description: { contains: data.search, mode: 'insensitive' } },
        { brand: { contains: data.search, mode: 'insensitive' } }
      ];
    }

    let orderBy: any = { createdAt: 'desc' };
    if (data?.sortBy === 'price_asc') {
      orderBy = { price: 'asc' };
    } else if (data?.sortBy === 'price_desc') {
      orderBy = { price: 'desc' };
    } else if (data?.sortBy === 'newest') {
      orderBy = { createdAt: 'desc' };
    }

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: { category: true }
    });

    return products;
  } catch (error) {
    console.error('筛选商品失败:', error);
    return [];
  }
};

// 获取价格范围
export const getPriceRange = async () => {
  try {
    const products = await prisma.product.findMany({
      select: { price: true }
    });
    
    if (products.length === 0) {
      return { minPrice: 0, maxPrice: 1000 };
    }

    const prices = products.map(p => p.price);
    return {
      minPrice: Math.floor(Math.min(...prices)),
      maxPrice: Math.ceil(Math.max(...prices))
    };
  } catch (error) {
    console.error('获取价格范围失败:', error);
    return { minPrice: 0, maxPrice: 1000 };
  }
};
