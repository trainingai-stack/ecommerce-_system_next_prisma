import Link from 'next/link';

import { checkAuthorization } from '@/actions/auth';
import { verifySession } from '@/lib/session';

import Brand from '../Brand';
import LogoutButton from './LogoutButton';
import styles from './Navbar.module.css';
import CartIcon from '../CartIcon';
import SearchBox from '../SearchBox/SearchBox';

const Navbar = async () => {
  const session = await verifySession();
  const userId = session?.userId;
  const isAuthorized = await checkAuthorization(session?.role);

  return (
    <header className={styles.wrapper}>
      <div className="container region repel">
        <Brand />

        <div className={styles.searchWrapper}>
          <SearchBox placeholder="搜索商品、品牌..." />
        </div>

        <ul role="list" className={styles.navLinks}>
          {userId ? (
            <>
              <li>
                <Link href="/settings/profile">{session.email as string}</Link>
              </li>
              <li>
                <Link href="/settings/orders">Orders</Link>
              </li>
              <li>
                <Link href="/settings/browse-history">浏览历史</Link>
              </li>
              <li>
                <Link href="/settings/favorites">我的收藏</Link>
              </li>
              {isAuthorized && (
                <li>
                  <Link href="/admin">Dashboard</Link>
                </li>
              )}
              <li>
                <LogoutButton />
              </li>
              <li>
                <CartIcon />
              </li>
            </>
          ) : (
            <>
              <li>
                <Link className="button" href="/login">
                  Login
                </Link>
              </li>
              <li>
                <Link
                  className="button"
                  data-variant="primary"
                  href="/register"
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
