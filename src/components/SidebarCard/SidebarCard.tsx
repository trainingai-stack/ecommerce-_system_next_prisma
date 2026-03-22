import styles from './SidebarCard.module.css';

type SidebarCardProps = {
  title: string;
  children: React.ReactNode;
};

const SidebarCard: React.FC<SidebarCardProps> = ({ title, children }) => {
  return (
    <div className={styles.wrapper}>
      <h3>{title}</h3>
      {children}
    </div>
  );
};

export default SidebarCard;
