import styles from './Table.module.css';

type TableProps = {
  children: React.ReactNode;
};

const Table: React.FC<TableProps> = ({ children }) => {
  return <table className={styles.wrapper}>{children}</table>;
};

export default Table;
