// This script applies localStorage polyfill before Next.js starts
// and then loads the Next.js server

const createLocalStoragePolyfill = () => {
  const store = {};

  return {
    getItem: (key) => {
      return store[key] || null;
    },
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      Object.keys(store).forEach((key) => delete store[key]);
    },
    key: (index) => {
      const keys = Object.keys(store);
      return keys[index] || null;
    },
    get length() {
      return Object.keys(store).length;
    }
  };
};

// Apply polyfill only if localStorage exists but doesn't have the proper methods
const hasLocalStorage = 'localStorage' in globalThis;
const hasBrokenLocalStorage = hasLocalStorage && typeof globalThis.localStorage?.getItem !== 'function';

if (hasBrokenLocalStorage) {
  console.log('Applying localStorage polyfill to fix missing methods...');
  globalThis.localStorage = createLocalStoragePolyfill();
}

// Now start Next.js
require('next/dist/bin/next');
