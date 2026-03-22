import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import FilterSidebar from '@/components/FilterSidebar/FilterSidebar';

// Mock Next.js router
const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}));

describe('FilterSidebar Component', () => {
  const mockCategories = [
    { id: 'cat-1', title: 'Electronics', productsCount: 10 },
    { id: 'cat-2', title: 'Clothing', productsCount: 15 }
  ];

  const mockBrands = ['Brand A', 'Brand B', 'Brand C'];

  const mockPriceRange = {
    minPrice: 10,
    maxPrice: 500
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockPush.mockClear();
  });

  it('should render correctly', () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    expect(screen.getByText('筛选条件')).toBeInTheDocument();
    expect(screen.getByText('排序方式')).toBeInTheDocument();
    expect(screen.getByText('商品分类')).toBeInTheDocument();
    expect(screen.getByText('品牌')).toBeInTheDocument();
    expect(screen.getByText('价格范围')).toBeInTheDocument();
  });

  it('should display all categories', () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    expect(screen.getByLabelText('Electronics')).toBeInTheDocument();
    expect(screen.getByLabelText('Clothing')).toBeInTheDocument();
  });

  it('should display all brands', () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    expect(screen.getByLabelText('Brand A')).toBeInTheDocument();
    expect(screen.getByLabelText('Brand B')).toBeInTheDocument();
    expect(screen.getByLabelText('Brand C')).toBeInTheDocument();
  });

  it('should toggle category selection', () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    const checkbox = screen.getByLabelText('Electronics') as HTMLInputElement;
    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
  });

  it('should update price inputs', () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    const minPriceInput = screen.getByPlaceholderText('最低') as HTMLInputElement;
    const maxPriceInput = screen.getByPlaceholderText('最高') as HTMLInputElement;

    fireEvent.change(minPriceInput, { target: { value: '50' } });
    fireEvent.change(maxPriceInput, { target: { value: '200' } });

    expect(minPriceInput.value).toBe('50');
    expect(maxPriceInput.value).toBe('200');
  });

  it('should apply filters when apply button is clicked', async () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    // Select category
    fireEvent.click(screen.getByLabelText('Electronics'));

    // Select brand
    fireEvent.click(screen.getByLabelText('Brand A'));

    // Set price range
    fireEvent.change(screen.getByPlaceholderText('最低'), { target: { value: '50' } });
    fireEvent.change(screen.getByPlaceholderText('最高'), { target: { value: '200' } });

    // Apply filters
    fireEvent.click(screen.getByRole('button', { name: /应用筛选/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalled();
    });
  });

  it('should reset filters when reset button is clicked', async () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    // Make some selections
    fireEvent.click(screen.getByLabelText('Electronics'));
    fireEvent.click(screen.getByLabelText('Brand A'));

    // Wait for reset button to appear (has active filters)
    await waitFor(() => {
      expect(screen.getByText('重置')).toBeInTheDocument();
    });

    // Click reset
    fireEvent.click(screen.getByText('重置'));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalled();
    });
  });

  it('should change sort option', () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    const select = screen.getByRole('combobox') as HTMLSelectElement;
    fireEvent.change(select, { target: { value: 'price_asc' } });

    expect(select.value).toBe('price_asc');
  });

  it('should toggle filter section expansion', async () => {
    render(
      <FilterSidebar
        categories={mockCategories}
        brands={mockBrands}
        priceRange={mockPriceRange}
      />
    );

    const header = screen.getByText('筛选条件');
    fireEvent.click(header);

    // Content should be hidden after click
    await waitFor(() => {
      expect(screen.queryByText('排序方式')).not.toBeInTheDocument();
    });
  });
});
