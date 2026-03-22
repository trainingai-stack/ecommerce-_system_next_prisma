import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SearchBox from '@/components/SearchBox/SearchBox';
import { getLocalSearchHistory } from '@/lib/searchHistory';

// Mock search history
jest.mock('@/lib/searchHistory', () => ({
  getLocalSearchHistory: jest.fn(),
  addLocalSearchHistory: jest.fn(),
  clearLocalSearchHistory: jest.fn()
}));

// Mock Next.js router
const mockPush = jest.fn();
const mockSearchParams = new URLSearchParams();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush
  }),
  usePathname: () => '/',
  useSearchParams: () => mockSearchParams
}));

describe('SearchBox Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPush.mockClear();
    mockSearchParams.delete('search');
    (getLocalSearchHistory as jest.Mock).mockReturnValue([]);
  });

  it('should render correctly', () => {
    render(<SearchBox />);

    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getAllByRole('button').length).toBeGreaterThan(0);
  });

  it('should display custom placeholder', () => {
    render(<SearchBox placeholder="搜索商品、品牌..." />);

    expect(screen.getByPlaceholderText('搜索商品、品牌...')).toBeInTheDocument();
  });

  it('should update input value when typing', () => {
    render(<SearchBox />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'headphone' } });

    expect(input.value).toBe('headphone');
  });

  it('should call onSearch and navigate when searching', async () => {
    const mockOnSearch = jest.fn();
    render(<SearchBox onSearch={mockOnSearch} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'headphone' } });

    // Find search submit button (not clear button)
    const buttons = screen.getAllByRole('button');
    const searchButton = buttons.find(btn => btn.textContent?.includes('搜索')) || buttons[buttons.length - 1];
    fireEvent.click(searchButton);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('headphone');
      expect(mockPush).toHaveBeenCalled();
    });
  });

  it('should trigger search on Enter key', async () => {
    render(<SearchBox />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'keyboard' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalled();
    });
  });

  it('should show clear button when input has value', () => {
    render(<SearchBox />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });

    expect(screen.getByRole('button', { name: /清除搜索/i })).toBeInTheDocument();
  });

  it('should clear input when clear button is clicked', () => {
    render(<SearchBox />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'test' } });

    const clearButton = screen.getByRole('button', { name: /清除搜索/i });
    fireEvent.click(clearButton);

    expect(input.value).toBe('');
  });

  it('should show search suggestions when focused', async () => {
    (getLocalSearchHistory as jest.Mock).mockReturnValue(['headphone', 'keyboard', 'speaker']);

    render(<SearchBox />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText('搜索历史')).toBeInTheDocument();
      expect(screen.getByText('headphone')).toBeInTheDocument();
      expect(screen.getByText('keyboard')).toBeInTheDocument();
    });
  });

  it('should search with suggestion when clicked', async () => {
    (getLocalSearchHistory as jest.Mock).mockReturnValue(['headphone', 'keyboard']);

    render(<SearchBox />);

    const input = screen.getByRole('textbox');
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText('headphone')).toBeInTheDocument();
    });

    const suggestion = screen.getByText('headphone');
    fireEvent.click(suggestion);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalled();
    });
  });

  it('should not search with empty query', async () => {
    render(<SearchBox />);

    const searchButton = screen.getByRole('button', { name: /搜索/i });
    fireEvent.click(searchButton);

    await waitFor(() => {
      expect(mockPush).not.toHaveBeenCalled();
    });
  });
});
