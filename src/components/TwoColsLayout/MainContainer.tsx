import styles from './TwoColsLayout.module.css';

type MainContainerProps = {
  children: React.ReactNode;
};

const MainContainer: React.FC<MainContainerProps> = ({ children }) => {
  return <main className={styles.main}>{children}</main>;
};

export default MainContainer;
