import styles from './TwoColsLayout.module.css';

type TwoColsLayoutProps = {
  children: React.ReactNode;
};

const TwoColsLayout: React.FC<TwoColsLayoutProps> = ({ children }) => {
  return <div className={styles.grid}>{children}</div>;
};

export default TwoColsLayout;
