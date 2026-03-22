import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import FavoriteButton from '@/components/FavoriteButton/FavoriteButton';
import { toggleFavorite, checkFavoriteStatus } from '@/actions/shoppingGuide';

// Mock the actions
jest.mock('@/actions/shoppingGuide', () => ({
  toggleFavorite: jest.fn(),
  checkFavoriteStatus: jest.fn()
}));

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: jest.fn()
  })
}));

describe('FavoriteButton Component', () => {
  const mockProductId = 'test-product-id';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    (checkFavoriteStatus as jest.Mock).mockResolvedValue(false);

    render(<FavoriteButton productId={mockProductId} />);

    expect(screen.getByRole('button', { name: /收藏商品/i })).toBeInTheDocument();
  });

  it('should show favorited state when initialIsFavorited is true', () => {
    (checkFavoriteStatus as jest.Mock).mockResolvedValue(true);

    render(<FavoriteButton productId={mockProductId} initialIsFavorited={true} />);

    expect(screen.getByRole('button', { name: /取消收藏/i })).toBeInTheDocument();
  });

  it('should call toggleFavorite when clicked', async () => {
    (checkFavoriteStatus as jest.Mock).mockResolvedValue(false);
    (toggleFavorite as jest.Mock).mockResolvedValue({ success: true, isFavorited: true });

    render(<FavoriteButton productId={mockProductId} />);

    const button = screen.getByRole('button', { name: /收藏商品/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(toggleFavorite).toHaveBeenCalledWith(mockProductId);
    });
  });

  it('should show loading state when processing', async () => {
    (checkFavoriteStatus as jest.Mock).mockResolvedValue(false);
    (toggleFavorite as jest.Mock).mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ success: true, isFavorited: true }), 100))
    );

    render(<FavoriteButton productId={mockProductId} />);

    const button = screen.getByRole('button', { name: /收藏商品/i });
    fireEvent.click(button);

    expect(button).toBeDisabled();
  });

  it('should display text when showText is true', () => {
    (checkFavoriteStatus as jest.Mock).mockResolvedValue(false);

    render(<FavoriteButton productId={mockProductId} showText={true} />);

    expect(screen.getByText('收藏')).toBeInTheDocument();
  });

  it('should show alert when toggle returns error', async () => {
    (checkFavoriteStatus as jest.Mock).mockResolvedValue(false);
    (toggleFavorite as jest.Mock).mockResolvedValue({ success: false, error: '请先登录' });

    // Mock alert
    window.alert = jest.fn();

    render(<FavoriteButton productId={mockProductId} />);

    const button = screen.getByRole('button', { name: /收藏商品/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith('请先登录');
    });
  });
});
