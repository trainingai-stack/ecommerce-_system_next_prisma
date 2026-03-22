'use server';

import type { ReturnedCategory } from '@/utils/types';

type FormState =
  | {
      errors?: {
        title?: string[];
        general?: string;
      };
      success?: boolean;
      previousData?: {
        title?: string;
      };
    }
  | undefined;

import prisma from '@/lib/prisma';
import { CategoryFormSchema } from '@/utils/types';

export const getAllCategories = async (): Promise<ReturnedCategory[]> => {
  try {
    const categories = await prisma.category.findMany();

    return categories.map((category) => ({
      ...category,
      productsCount: Array.isArray(category.products)
        ? category.products.length
        : 0
    }));
  } catch (error) {
    console.error('Error while fetching all categories:', error);

    return [];
  }
};

export const addCategory = async (
  _: FormState,
  formData: FormData
): Promise<FormState> => {
  const validationResult = CategoryFormSchema.safeParse({
    title: formData.get('title')
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors
    };
  }

  const { title } = validationResult.data;

  try {
    // Check if category with same title already exists (case-insensitive)
    const existingCategories = await prisma.category.findMany();
    const duplicateCategory = existingCategories.find(
      (cat) => cat.title.toLowerCase() === title.toLowerCase()
    );

    if (duplicateCategory) {
      return {
        errors: {
          title: ['A category with this title already exists.']
        }
      };
    }

    await prisma.category.create({ data: { title, products: [] } });

    return {
      success: true
    };
  } catch (error) {
    console.error('Error while adding category:', error);
    return {
      errors: {
        general: 'Failed to add category. Please try again.'
      }
    };
  }
};

export const getCategoryById = async (id: string) => {
  try {
    const category = await prisma.category.findFirst({ where: { id } });

    return category;
  } catch (error) {
    console.error('Error while fetching one category:', error);
    return null;
  }
};

export const editCategory = async (
  _: FormState,
  formData: FormData
): Promise<FormState> => {
  const validationResult = CategoryFormSchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title')
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors
    };
  }

  const { id, title } = validationResult.data;

  try {
    // Check if another category with same title already exists (case-insensitive)
    const existingCategories = await prisma.category.findMany();
    const duplicateCategory = existingCategories.find(
      (cat) => cat.id !== id && cat.title.toLowerCase() === title.toLowerCase()
    );

    if (duplicateCategory) {
      return {
        errors: {
          title: ['A category with this title already exists.']
        }
      };
    }

    await prisma.category.update({ where: { id }, data: { title } });

    return {
      success: true
    };
  } catch (error) {
    console.error('Error while editing category:', error);
    return {
      errors: {
        general: 'Failed to edit category. Please try again.'
      }
    };
  }
};

export const deleteCategory = async (
  id: string
): Promise<{ success?: boolean; hasProducts?: boolean }> => {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) {
    return {
      success: false
    };
  }

  if (Array.isArray(category.products) && category.products.length > 0) {
    return {
      hasProducts: true
    };
  }

  try {
    await prisma.category.delete({ where: { id } });

    return {
      success: true
    };
  } catch (error) {
    console.error('Error while deleting category:', error);

    return { success: false };
  }
};
