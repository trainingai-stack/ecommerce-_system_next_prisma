'use server';

import type { Favorite, BrowseHistory, SearchHistory, Product } from '@/generated/prisma';

import prisma from '@/lib/prisma';

export const addFavorite = async (
  userId: string,
  productId: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    await prisma.favorite.create({
      data: {
        userId,
        productId
      }
    });
    return { success: true };
  } catch (error) {
    console.error('Error adding favorite:', error);
    return { success: false, error: 'Failed to add favorite' };
  }
};

export const removeFavorite = async (
  userId: string,
  productId: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    await prisma.favorite.delete({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    });
    return { success: true };
  } catch (error) {
    console.error('Error removing favorite:', error);
    return { success: false, error: 'Failed to remove favorite' };
  }
};

export const isFavorite = async (
  userId: string | undefined,
  productId: string
): Promise<boolean> => {
  if (!userId) return false;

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
    console.error('Error checking favorite:', error);
    return false;
  }
};

export const getUserFavorites = async (
  userId: string
): Promise<(Favorite & { product: Product })[]> => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    });
    return favorites;
  } catch (error) {
    console.error('Error fetching user favorites:', error);
    return [];
  }
};

export const addBrowseHistory = async (
  userId: string,
  productId: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    await prisma.browseHistory.upsert({
      where: {
        userId_productId: {
          userId,
          productId
        }
      },
      update: {
        createdAt: new Date()
      },
      create: {
        userId,
        productId
      }
    });
    return { success: true };
  } catch (error) {
    console.error('Error adding browse history:', error);
    return { success: false, error: 'Failed to add browse history' };
  }
};

export const getUserBrowseHistory = async (
  userId: string,
  limit: number = 20
): Promise<(BrowseHistory & { product: Product })[]> => {
  try {
    const history = await prisma.browseHistory.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { createdAt: 'desc' },
      take: limit
    });
    return history;
  } catch (error) {
    console.error('Error fetching browse history:', error);
    return [];
  }
};

export const clearBrowseHistory = async (
  userId: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    await prisma.browseHistory.deleteMany({
      where: { userId }
    });
    return { success: true };
  } catch (error) {
    console.error('Error clearing browse history:', error);
    return { success: false, error: 'Failed to clear browse history' };
  }
};

export const addSearchHistory = async (
  userId: string,
  keyword: string
): Promise<{ success: boolean; error?: string }> => {
  if (!keyword.trim()) return { success: false, error: 'Keyword is required' };

  try {
    await prisma.searchHistory.create({
      data: {
        userId,
        keyword: keyword.trim()
      }
    });
    return { success: true };
  } catch (error) {
    console.error('Error adding search history:', error);
    return { success: false, error: 'Failed to add search history' };
  }
};

export const getUserSearchHistory = async (
  userId: string,
  limit: number = 10
): Promise<SearchHistory[]> => {
  try {
    const history = await prisma.searchHistory.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: limit
    });
    return history;
  } catch (error) {
    console.error('Error fetching search history:', error);
    return [];
  }
};

export const clearSearchHistory = async (
  userId: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    await prisma.searchHistory.deleteMany({
      where: { userId }
    });
    return { success: true };
  } catch (error) {
    console.error('Error clearing search history:', error);
    return { success: false, error: 'Failed to clear search history' };
  }
};

export const deleteSearchHistoryItem = async (
  id: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    await prisma.searchHistory.delete({
      where: { id }
    });
    return { success: true };
  } catch (error) {
    console.error('Error deleting search history item:', error);
    return { success: false, error: 'Failed to delete search history item' };
  }
};
