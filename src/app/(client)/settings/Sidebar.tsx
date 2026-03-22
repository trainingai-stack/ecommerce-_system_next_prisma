'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const pathname = usePathname();
  const currentPath = pathname.split('/')[2];

  return (
    <ul role="list">
      <li aria-current={currentPath === 'orders' ? 'page' : 'false'}>
        <Link href="/settings/orders">我的订单</Link>
      </li>
      <li aria-current={currentPath === 'profile' ? 'page' : 'false'}>
        <Link href="/settings/profile">个人资料</Link>
      </li>
      <li aria-current={currentPath === 'browse-history' ? 'page' : 'false'}>
        <Link href="/settings/browse-history">浏览历史</Link>
      </li>
      <li aria-current={currentPath === 'favorites' ? 'page' : 'false'}>
        <Link href="/settings/favorites">我的收藏</Link>
      </li>
    </ul>
  );
};

export default Sidebar;
