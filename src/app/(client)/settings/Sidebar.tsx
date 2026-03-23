'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const pathname = usePathname();
  const currentPath = pathname.split('/')[2];

  return (
    <ul role="list">
      <li aria-current={currentPath === 'orders' ? 'page' : 'false'}>
        <Link href="/settings/orders">Orders</Link>
      </li>
      <li aria-current={currentPath === 'history' ? 'page' : 'false'}>
        <Link href="/settings/history">Browsing History</Link>
      </li>
      <li aria-current={currentPath === 'profile' ? 'page' : 'false'}>
        <Link href="/settings/profile">Profile</Link>
      </li>
    </ul>
  );
};

export default Sidebar;
