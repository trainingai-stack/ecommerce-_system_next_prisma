import {
  toggleFavorite,
  getFavorites,
  checkFavoriteStatus,
  addBrowseHistory,
  getBrowseHistory,
  addSearchHistory,
  getSearchHistory,
  getProductsWithFilters,
  getPriceRange
} from '@/actions/shoppingGuide';
import prisma from '@/lib/prisma';
import { verifySession } from '@/lib/session';

// Mock dependencies
jest.mock('@/lib/prisma', () => ({
  favorite: {
    findUnique: jest.fn(),
    delete: jest.fn(),
    create: jest.fn(),
    findMany: jest.fn()
  },
  browseHistory: {
    deleteMany: jest.fn(),
    create: jest.fn(),
    count: jest.fn(),
    findMany: jest.fn()
  },
  searchHistory: {
    deleteMany: jest.fn(),
    create: jest.fn(),
    count: jest.fn(),
    findMany: jest.fn()
  },
  product: {
    findMany: jest.fn()
  },
  category: {
    findMany: jest.fn()
  }
}));

jest.mock('@/lib/session', () => ({
  verifySession: jest.fn()
}));

describe('Shopping Guide API Actions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Favorite Functions', () => {
    const mockUserId = 'test-user-id';
    const mockProductId = 'test-product-id';

    beforeEach(() => {
      (verifySession as jest.Mock).mockResolvedValue({ userId: mockUserId });
    });

    describe('toggleFavorite', () => {
      it('should add favorite when not existing', async () => {
        (prisma.favorite.findUnique as jest.Mock).mockResolvedValue(null);
        (prisma.favorite.create as jest.Mock).mockResolvedValue({
          id: 'test-favorite-id',
          userId: mockUserId,
          productId: mockProductId
        });

        const result = await toggleFavorite(mockProductId);

        expect(prisma.favorite.create).toHaveBeenCalledWith({
          data: { userId: mockUserId, productId: mockProductId }
        });
        expect(result).toEqual({ success: true, isFavorited: true });
      });

      it('should remove favorite when existing', async () => {
        (prisma.favorite.findUnique as jest.Mock).mockResolvedValue({
          id: 'test-favorite-id',
          userId: mockUserId,
          productId: mockProductId
        });
        (prisma.favorite.delete as jest.Mock).mockResolvedValue({});

        const result = await toggleFavorite(mockProductId);

        expect(prisma.favorite.delete).toHaveBeenCalledWith({
          where: {
            userId_productId: {
              userId: mockUserId,
              productId: mockProductId
            }
          }
        });
        expect(result).toEqual({ success: true, isFavorited: false });
      });

      it('should return error when user not logged in', async () => {
        (verifySession as jest.Mock).mockResolvedValue(null);

        const result = await toggleFavorite(mockProductId);

        expect(result).toEqual({ success: false, error: '请先登录' });
      });
    });

    describe('getFavorites', () => {
      it('should return favorites for logged in user', async () => {
        const mockFavorites = [
          {
            id: 'fav-1',
            product: { id: 'prod-1', title: 'Product 1', price: 100 }
          }
        ];
        (prisma.favorite.findMany as jest.Mock).mockResolvedValue(mockFavorites);

        const result = await getFavorites();

        expect(prisma.favorite.findMany).toHaveBeenCalledWith({
          where: { userId: mockUserId },
          include: { product: true },
          orderBy: { createdAt: 'desc' }
        });
        expect(result).toEqual([mockFavorites[0].product]);
      });

      it('should return empty array when user not logged in', async () => {
        (verifySession as jest.Mock).mockResolvedValue(null);

        const result = await getFavorites();

        expect(result).toEqual([]);
      });
    });

    describe('checkFavoriteStatus', () => {
      it('should return true when favorite exists', async () => {
        (prisma.favorite.findUnique as jest.Mock).mockResolvedValue({
          id: 'test-favorite-id'
        });

        const result = await checkFavoriteStatus(mockProductId);

        expect(result).toBe(true);
      });

      it('should return false when favorite does not exist', async () => {
        (prisma.favorite.findUnique as jest.Mock).mockResolvedValue(null);

        const result = await checkFavoriteStatus(mockProductId);

        expect(result).toBe(false);
      });

      it('should return false when user not logged in', async () => {
        (verifySession as jest.Mock).mockResolvedValue(null);

        const result = await checkFavoriteStatus(mockProductId);

        expect(result).toBe(false);
      });
    });
  });

  describe('Browse History Functions', () => {
    const mockUserId = 'test-user-id';
    const mockProductId = 'test-product-id';

    beforeEach(() => {
      (verifySession as jest.Mock).mockResolvedValue({ userId: mockUserId });
    });

    describe('addBrowseHistory', () => {
      it('should add browse history and remove duplicates', async () => {
        (prisma.browseHistory.deleteMany as jest.Mock).mockResolvedValue({});
        (prisma.browseHistory.create as jest.Mock).mockResolvedValue({});
        (prisma.browseHistory.count as jest.Mock).mockResolvedValue(10);

        await addBrowseHistory(mockProductId);

        expect(prisma.browseHistory.deleteMany).toHaveBeenCalledWith({
          where: { userId: mockUserId, productId: mockProductId }
        });
        expect(prisma.browseHistory.create).toHaveBeenCalledWith({
          data: { userId: mockUserId, productId: mockProductId }
        });
      });

      it('should not add browse history when user not logged in', async () => {
        (verifySession as jest.Mock).mockResolvedValue(null);

        await addBrowseHistory(mockProductId);

        expect(prisma.browseHistory.deleteMany).not.toHaveBeenCalled();
        expect(prisma.browseHistory.create).not.toHaveBeenCalled();
      });
    });

    describe('getBrowseHistory', () => {
      it('should return browse history for logged in user', async () => {
        const mockHistory = [
          {
            id: 'history-1',
            product: { id: 'prod-1', title: 'Product 1', price: 100 }
          }
        ];
        (prisma.browseHistory.findMany as jest.Mock).mockResolvedValue(mockHistory);

        const result = await getBrowseHistory();

        expect(prisma.browseHistory.findMany).toHaveBeenCalledWith({
          where: { userId: mockUserId },
          include: { product: true },
          orderBy: { createdAt: 'desc' }
        });
        expect(result).toEqual([mockHistory[0].product]);
      });

      it('should return empty array when user not logged in', async () => {
        (verifySession as jest.Mock).mockResolvedValue(null);

        const result = await getBrowseHistory();

        expect(result).toEqual([]);
      });
    });
  });

  describe('Search History Functions', () => {
    const mockUserId = 'test-user-id';
    const mockQuery = 'test search';

    beforeEach(() => {
      (verifySession as jest.Mock).mockResolvedValue({ userId: mockUserId });
    });

    describe('addSearchHistory', () => {
      it('should add search history', async () => {
        (prisma.searchHistory.deleteMany as jest.Mock).mockResolvedValue({});
        (prisma.searchHistory.create as jest.Mock).mockResolvedValue({});
        (prisma.searchHistory.count as jest.Mock).mockResolvedValue(5);

        await addSearchHistory(mockQuery);

        expect(prisma.searchHistory.create).toHaveBeenCalledWith({
          data: { userId: mockUserId, query: mockQuery.trim() }
        });
      });

      it('should not add empty search query', async () => {
        await addSearchHistory('   ');

        expect(prisma.searchHistory.create).not.toHaveBeenCalled();
      });
    });

    describe('getSearchHistory', () => {
      it('should return search history for logged in user', async () => {
        const mockHistory = [
          { id: 'search-1', query: 'test query 1' },
          { id: 'search-2', query: 'test query 2' }
        ];
        (prisma.searchHistory.findMany as jest.Mock).mockResolvedValue(mockHistory);

        const result = await getSearchHistory();

        expect(result).toEqual(['test query 1', 'test query 2']);
      });

      it('should return empty array when user not logged in', async () => {
        (verifySession as jest.Mock).mockResolvedValue(null);

        const result = await getSearchHistory();

        expect(result).toEqual([]);
      });
    });
  });

  describe('Product Filter Functions', () => {
    describe('getProductsWithFilters', () => {
      it('should return products without filters', async () => {
        const mockProducts = [
          { id: 'prod-1', title: 'Product 1', price: 100 }
        ];
        (prisma.product.findMany as jest.Mock).mockResolvedValue(mockProducts);

        const result = await getProductsWithFilters();

        expect(prisma.product.findMany).toHaveBeenCalled();
        expect(result).toEqual(mockProducts);
      });

      it('should filter by category', async () => {
        const mockCategories = [
          { id: 'cat-1', title: 'Electronics' }
        ];
        (prisma.category.findMany as jest.Mock).mockResolvedValue(mockCategories);
        (prisma.product.findMany as jest.Mock).mockResolvedValue([]);

        await getProductsWithFilters({ category: 'Electronics' });

        expect(prisma.product.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: expect.objectContaining({
              categoryId: { in: ['cat-1'] }
            })
          })
        );
      });

      it('should filter by price range', async () => {
        (prisma.product.findMany as jest.Mock).mockResolvedValue([]);

        await getProductsWithFilters({ minPrice: 50, maxPrice: 200 });

        expect(prisma.product.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: expect.objectContaining({
              price: { gte: 50, lte: 200 }
            })
          })
        );
      });

      it('should search by keyword', async () => {
        (prisma.product.findMany as jest.Mock).mockResolvedValue([]);

        await getProductsWithFilters({ search: 'headphone' });

        expect(prisma.product.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: expect.objectContaining({
              OR: expect.any(Array)
            })
          })
        );
      });
    });

    describe('getPriceRange', () => {
      it('should return correct price range', async () => {
        const mockProducts = [
          { price: 50 },
          { price: 100 },
          { price: 150 }
        ];
        (prisma.product.findMany as jest.Mock).mockResolvedValue(mockProducts);

        const result = await getPriceRange();

        expect(result).toEqual({ minPrice: 50, maxPrice: 150 });
      });

      it('should return default range when no products', async () => {
        (prisma.product.findMany as jest.Mock).mockResolvedValue([]);

        const result = await getPriceRange();

        expect(result).toEqual({ minPrice: 0, maxPrice: 1000 });
      });
    });
  });
});
