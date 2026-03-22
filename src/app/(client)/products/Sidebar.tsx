'use client';
import type { ReturnedCategory } from '@/utils/types';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import SidebarCard from '@/components/SidebarCard';

type SidebarProps = {
  categories: ReturnedCategory[];
  brands: string[];
};

const Sidebar: React.FC<SidebarProps> = ({ categories, brands }) => {
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category')?.toLowerCase();
  const currentBrand = searchParams.get('brand');

  const isActiveCategory = (slug: string) => {
    return currentCategory === slug.toLowerCase();
  };

  const isActiveBrand = (slug: string) => {
    return currentBrand === slug;
  };

  // Helper to build query string
  const buildQuery = (category?: string, brand?: string) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (brand) params.set('brand', brand);
    const query = params.toString();
    return query ? `/products?${query}` : '/products';
  };

  return (
    <aside>
      <SidebarCard title="Category">
        <ul role="list">
          <li
            aria-current={
              !currentCategory || currentCategory === 'all' ? 'page' : 'false'
            }
          >
            <Link href={buildQuery(undefined, currentBrand || undefined)}>
              All
            </Link>
          </li>
          {categories.map(({ id, title }) => (
            <li
              key={id}
              aria-current={isActiveCategory(title) ? 'page' : 'false'}
            >
              <Link
                href={buildQuery(
                  title.toLowerCase(),
                  currentBrand || undefined
                )}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </SidebarCard>
      <SidebarCard title="Brand">
        <ul role="list">
          <li
            aria-current={
              !currentBrand || currentBrand === 'all' ? 'page' : 'false'
            }
          >
            <Link href={buildQuery(currentCategory || undefined, undefined)}>
              All
            </Link>
          </li>
          {brands.map((brand) => (
            <li
              key={brand}
              aria-current={isActiveBrand(brand) ? 'page' : 'false'}
            >
              <Link href={buildQuery(currentCategory || undefined, brand)}>
                {brand}
              </Link>
            </li>
          ))}
        </ul>
      </SidebarCard>
    </aside>
  );
};

export default Sidebar;
