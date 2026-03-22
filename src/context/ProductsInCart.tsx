'use client';

import { createContext, useContext, useState } from 'react';

export type ProductInCart = {
  id: string;
  title: string;
  image?: string;
  countInStock: number;
  price: number;
  qty: number;
};

export type ProductInCartValue = {
  products: ProductInCart[];
  setProducts: React.Dispatch<React.SetStateAction<ProductInCart[]>>;
  addToCart: (product: Omit<ProductInCart, 'qty'>, qty: number) => void;
  updateQuantity: (productId: string, newQty: number) => void;
  removeFromCart: (productId: string) => void;
  calculateTotal: () => number;
};

export const ProductsInCartContext = createContext<ProductInCartValue>({
  products: [],
  setProducts: () => {},
  addToCart: () => {},
  updateQuantity: () => {},
  removeFromCart: () => {},
  calculateTotal: () => 0
});

export const ProductsInCartProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const [products, setProducts] = useState<ProductInCart[]>([]);

  const addToCart = (product: Omit<ProductInCart, 'qty'>, qty: number) => {
    setProducts((prev) => {
      const existingProduct = prev.find((p) => p.id === product.id);

      if (existingProduct) {
        // If product already exists, update quantity
        return prev.map((p) =>
          p.id === product.id
            ? { ...p, qty: Math.min(p.qty + qty, p.countInStock) }
            : p
        );
      } else {
        // Add new product
        return [...prev, { ...product, qty }];
      }
    });
  };

  const updateQuantity = (productId: string, newQty: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? { ...product, qty: Math.min(newQty, product.countInStock) }
          : product
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
  };

  const calculateTotal = () => {
    return products.reduce(
      (total, product) => total + product.price * product.qty,
      0
    );
  };

  return (
    <ProductsInCartContext.Provider
      value={{
        products,
        setProducts,
        addToCart,
        updateQuantity,
        removeFromCart,
        calculateTotal
      }}
    >
      {children}
    </ProductsInCartContext.Provider>
  );
};

// Custom hook for safer context usage
export function useProductsInCartContext() {
  const context = useContext(ProductsInCartContext);

  if (!context) {
    throw new Error(
      'useProductsInCartContext must be used within a ProductsInCartProvider'
    );
  }

  return context;
}
