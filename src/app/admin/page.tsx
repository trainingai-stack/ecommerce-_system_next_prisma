import { Boxes } from 'lucide-react';
import Link from 'next/link';

import { getAllCategories } from '@/actions/categories';
import { getAllOrders } from '@/actions/orders';
import { getAllProducts } from '@/actions/products';
import { getAllUsers } from '@/actions/users';
import { verifySession } from '@/lib/session';

import styles from './page.module.css';

const DashboardPage = async () => {
  const session = await verifySession();
  const products = await getAllProducts();
  const orders = await getAllOrders();
  const categories = await getAllCategories();
  const users = await getAllUsers();

  return (
    <>
      <h1>Dashboard</h1>

      <header className={styles.header}>
        <p className={styles.greeting}>
          Welcome back, {session?.name || 'friend'}!
        </p>
        <Link className="button" href="/">
          Back to E-shop
        </Link>
      </header>

      <section className={styles.section}>
        <h2>
          <Boxes />
          <Link href="/admin/products">Products</Link>
        </h2>
        <em>{products.length || 0}</em>
      </section>

      <section className={styles.section}>
        <h2>
          <Boxes />
          <Link href="/admin/orders">Orders</Link>
        </h2>
        <em>{orders.length || 0}</em>
      </section>

      <section className={styles.section}>
        <h2>
          <Boxes />
          <Link href="/admin/categories">Categories</Link>
        </h2>
        <em>{categories.length || 0}</em>
      </section>

      <section className={styles.section}>
        <h2>
          <Boxes />
          <Link href="/admin/users">Users</Link>
        </h2>
        <em>{users.length || 0}</em>
      </section>
    </>
  );
};

export default DashboardPage;
