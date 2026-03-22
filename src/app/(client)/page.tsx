import { getAllCategories } from '@/actions/categories';
import CategoryCard from '@/components/CategoryCard';
import CategoryCardContainer from '@/components/CategoryCard/CategoryCardContainer';

export default async function Home() {
  const categories = await getAllCategories();

  return (
    <div className="container region">
      <CategoryCardContainer>
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </CategoryCardContainer>
    </div>
  );
}
