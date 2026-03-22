import styles from './CategoryCard.module.css';

type CategoryCardContainerProps = {
  children: React.ReactNode;
};

const CategoryCardContainer: React.FC<CategoryCardContainerProps> = ({
  children
}) => {
  return <div className={styles.grid}>{children}</div>;
};

export default CategoryCardContainer;
