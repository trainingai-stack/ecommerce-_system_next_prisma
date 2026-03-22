import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { checkAuthorization } from '@/actions/auth';
import Sidebar from '@/components/dashboard/Sidebar';
import { verifySession } from '@/lib/session';

import styles from './layout.module.css';

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const DashboardLayout: React.FC<DashboardLayoutProps> = async ({
  children
}) => {
  const session = await verifySession();
  const isAuthorized = await checkAuthorization(session?.role);

  if (!isAuthorized) {
    redirect('/');
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <aside className={styles.menu}>
          <div className={styles.menuContainer}>
            <Link href="/admin" aria-label="Home">
              <Image src="/logo192.png" alt="" width={48} height={48} />
              <span hidden>Home</span>
            </Link>

            <Sidebar />
          </div>
        </aside>

        <main className={`flow ${styles.main}`}>{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
