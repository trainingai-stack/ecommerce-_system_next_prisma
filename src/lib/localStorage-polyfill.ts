// Polyfill for server-side localStorage to fix missing methods
// This addresses the issue where Node.js experimental localStorage flag creates an empty object

const createLocalStoragePolyfill = () => {
  const store: Record<string, string> = {};

  return {
    getItem: (key: string): string | null => {
      return store[key] || null;
    },
    setItem: (key: string, value: string): void => {
      store[key] = value.toString();
    },
    removeItem: (key: string): void => {
      delete store[key];
    },
    clear: (): void => {
      Object.keys(store).forEach((key) => delete store[key]);
    },
    key: (index: number): string | null => {
      const keys = Object.keys(store);
      return keys[index] || null;
    },
    get length(): number {
      return Object.keys(store).length;
    }
  };
};

// Apply polyfill if localStorage doesn't exist or doesn't have the proper methods
if (typeof globalThis !== 'undefined') {
  const hasLocalStorage = 'localStorage' in globalThis;
  const hasWorkingLocalStorage = hasLocalStorage && typeof (globalThis as unknown as { localStorage: { getItem?: unknown } }).localStorage?.getItem === 'function';

  if (!hasWorkingLocalStorage) {
    console.log('Applying localStorage polyfill to fix missing methods...');
    (globalThis as unknown as { localStorage: ReturnType<typeof createLocalStoragePolyfill> }).localStorage = createLocalStoragePolyfill();
  }
}

export {};
