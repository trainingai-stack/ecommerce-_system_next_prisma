#!/usr/bin/env tsx

import { seedDatabase } from '../src/lib/mockData';

async function main() {
  try {
    await seedDatabase();
    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Failed to seed database:', error);
    process.exit(1);
  }
}

main();
