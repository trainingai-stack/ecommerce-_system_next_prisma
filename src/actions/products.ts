'use server';

import type { Product } from '@/generated/prisma';
import type { ProductFormState } from '@/utils/types';

import prisma from '@/lib/prisma';
import { ProductEditFormSchema, ProductFormSchema } from '@/utils/types';

export type ProductFilterParams = {
  category?: string | string[] | undefined;
  brand?: string | string[] | undefined;
  minPrice?: string | string[] | undefined;
  maxPrice?: string | string[] | undefined;
  sort?: string | string[] | undefined;
  search?: string | string[] | undefined;
};

export const getAllProducts = async (data?: ProductFilterParams) => {
  if (!data) {
    return await prisma.product.findMany({
      include: { category: true }
    });
  }

  const { category, brand, minPrice, maxPrice, sort, search } = data;

  // If any param is an array, return empty (or handle as needed)
  if (
    Array.isArray(category) ||
    Array.isArray(brand) ||
    Array.isArray(minPrice) ||
    Array.isArray(maxPrice) ||
    Array.isArray(sort) ||
    Array.isArray(search)
  ) {
    return [];
  }

  try {
    // Build the where clause dynamically
    const where: Record<string, unknown> = {};

    if (category && category !== 'all') {
      const allCategories = await prisma.category.findMany();
      const foundCategory = allCategories.find(
        (cat) => cat.title.toLowerCase() === category.toLowerCase()
      );

      if (!foundCategory) {
        return [];
      }

      where.categoryId = foundCategory.id;
    }

    if (brand && brand !== 'all') {
      where.brand = brand;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) {
        (where.price as Record<string, number>).gte = parseFloat(minPrice);
      }
      if (maxPrice) {
        (where.price as Record<string, number>).lte = parseFloat(maxPrice);
      }
    }

    if (search && search.trim()) {
      where.OR = [
        {
          title: {
            contains: search
          }
        },
        {
          description: {
            contains: search
          }
        },
        {
          brand: {
            contains: search
          }
        }
      ];
    }

    // Build orderBy
    let orderBy: Record<string, string> = {};
    switch (sort) {
      case 'price_asc':
        orderBy = { price: 'asc' };
        break;
      case 'price_desc':
        orderBy = { price: 'desc' };
        break;
      case 'newest':
        orderBy = { createdAt: 'desc' };
        break;
      case 'name_asc':
        orderBy = { title: 'asc' };
        break;
      case 'name_desc':
        orderBy = { title: 'desc' };
        break;
      default:
        orderBy = { createdAt: 'desc' };
    }

    return await prisma.product.findMany({
      where,
      orderBy,
      include: { category: true }
    });
  } catch (error) {
    console.error('Error while fetching products:', error);
    return [];
  }
};

export const editProduct = async (_: ProductFormState, formData: FormData) => {
  const validationResult = ProductEditFormSchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title'),
    price: Number(formData.get('price')),
    description: formData.get('description'),
    brand: formData.get('brand'),
    category: formData.get('category'),
    countInStock: Number(formData.get('countInStock')),
    pictures: formData.getAll('pictures') as string[]
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors
    };
  }

  const {
    id,
    title,
    price,
    description,
    brand,
    category,
    countInStock,
    pictures
  } = validationResult.data;

  try {
    // Get the current product to check if category changed
    const currentProduct = await prisma.product.findUnique({
      where: { id },
      select: { categoryId: true }
    });

    if (!currentProduct) {
      return {
        errors: {
          general: 'Product not found.'
        }
      };
    }

    // Update the product
    await prisma.product.update({
      where: { id },
      data: {
        title,
        price,
        description,
        brand,
        categoryId: category,
        countInStock,
        images: pictures || []
      }
    });

    // Handle category updates if the category changed
    if (currentProduct.categoryId !== category) {
      // Remove product from old category
      if (currentProduct.categoryId) {
        const oldCategory = await prisma.category.findUnique({
          where: { id: currentProduct.categoryId },
          select: { products: true }
        });

        if (oldCategory) {
          const oldProducts = (oldCategory.products as string[]) || [];
          const updatedOldProducts = oldProducts.filter(
            (productId) => productId !== id
          );

          await prisma.category.update({
            where: { id: currentProduct.categoryId },
            data: { products: updatedOldProducts }
          });
        }
      }

      // Add product to new category
      const newCategory = await prisma.category.findUnique({
        where: { id: category },
        select: { products: true }
      });

      if (newCategory) {
        const newProducts = (newCategory.products as string[]) || [];
        const updatedNewProducts = [...newProducts, id];

        await prisma.category.update({
          where: { id: category },
          data: { products: updatedNewProducts }
        });
      }
    }

    return {
      success: true
    };
  } catch (error) {
    console.error('Error while editing product:', error);
    return {
      errors: {
        general: 'Failed to edit product. Please try again.'
      }
    };
  }
};

export const addProduct = async (_: ProductFormState, formData: FormData) => {
  const validationResult = ProductFormSchema.safeParse({
    title: formData.get('title'),
    price: Number(formData.get('price')),
    description: formData.get('description'),
    brand: formData.get('brand'),
    category: formData.get('category'),
    countInStock: Number(formData.get('countInStock')),
    pictures: formData.getAll('pictures') as string[]
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors,
      previousData: {
        title: formData.get('title') as string,
        price: formData.get('price') as string,
        description: formData.get('description') as string,
        brand: formData.get('brand') as string,
        category: formData.get('category') as string,
        countInStock: formData.get('countInStock') as string,
        pictures: formData.getAll('pictures') as string[]
      }
    };
  }

  const { title, price, description, brand, category, countInStock, pictures } =
    validationResult.data;

  try {
    // Create the product first
    const newProduct = await prisma.product.create({
      data: {
        title,
        price,
        description,
        brand,
        categoryId: category,
        countInStock,
        images: pictures || []
      }
    });

    // Update the category's products array to include the new product ID
    const existingCategory = await prisma.category.findUnique({
      where: { id: category },
      select: { products: true }
    });

    if (existingCategory) {
      const currentProducts = (existingCategory.products as string[]) || [];
      const updatedProducts = [...currentProducts, newProduct.id];

      await prisma.category.update({
        where: { id: category },
        data: { products: updatedProducts }
      });
    }

    return {
      success: true
    };
  } catch (error) {
    console.error('Error while adding product:', error);
    return {
      errors: {
        general: 'Failed to add product. Please try again.'
      }
    };
  }
};

export const deleteProduct = async (
  id: string
): Promise<{ success: boolean }> => {
  try {
    // Get the product first to find its category
    const product = await prisma.product.findUnique({
      where: { id },
      select: { categoryId: true }
    });

    if (!product) {
      return { success: false };
    }

    // Delete the product
    await prisma.product.delete({ where: { id } });

    // If the product had a category, remove it from the category's products array
    if (product.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: product.categoryId },
        select: { products: true }
      });

      if (category) {
        const currentProducts = (category.products as string[]) || [];
        const updatedProducts = currentProducts.filter(
          (productId) => productId !== id
        );

        await prisma.category.update({
          where: { id: product.categoryId },
          data: { products: updatedProducts }
        });
      }
    }

    return { success: true };
  } catch (error) {
    console.error('Error while deleting product:', error);

    return { success: false };
  }
};

export const getProductById = async (id: string): Promise<Product | null> => {
  try {
    const product = await prisma.product.findFirst({ where: { id } });

    return product;
  } catch (error) {
    console.error('Error while fetching one product:', error);
    return null;
  }
};

export const getAllBrands = async () => {
  try {
    const products = await prisma.product.findMany();
    const brands = products.map((p) => p.brand);
    return Array.from(new Set(brands));
  } catch (error) {
    console.error('Error while fetching brands:', error);
    return [];
  }
};

export const getProductsByBrand = async (
  brandSlug: string | string[] | undefined
) => {
  if (!brandSlug) {
    return await prisma.product.findMany();
  }

  if (Array.isArray(brandSlug)) {
    return [];
  }

  try {
    const products = await prisma.product.findMany({
      where: { brand: brandSlug }
    });

    return products;
  } catch (error) {
    console.error('Error while fetching products by brand:', error);
    return [];
  }
};
