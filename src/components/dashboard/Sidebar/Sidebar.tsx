'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import LogoutButton from '@/components/Navbar/LogoutButton';

import styles from './Sidebar.module.css';

const pathBase = '/admin';

const navLinks = [
  {
    name: 'Dashboard',
    path: pathBase
  },
  {
    name: 'Orders',
    path: pathBase + '/orders'
  },
  {
    name: 'Products',
    path: pathBase + '/products'
  },
  {
    name: 'Categories',
    path: pathBase + '/categories'
  },
  {
    name: 'Users',
    path: pathBase + '/users'
  }
];

const Sidebar = () => {
  const currentPath = usePathname();

  const isActive = (path: string) => {
    const currentPathSegment = currentPath.split('/')[2];
    const navPathSegment = path.split('/')[2];
    return navPathSegment === currentPathSegment;
  };

  return (
    <nav className={`flow ${styles.wrapper}`}>
      <ul role="list" className="flow">
        {navLinks.map(({ name, path }) => (
          <li key={path}>
            <Link href={path} aria-current={isActive(path) ? 'page' : 'false'}>
              {name}
            </Link>
          </li>
        ))}
      </ul>

      <LogoutButton variant="primary" />
    </nav>
  );
};

export default Sidebar;
