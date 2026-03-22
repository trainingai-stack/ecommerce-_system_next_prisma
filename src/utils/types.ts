import z from 'zod';

export const SignupFormSchema = z
  .object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must be less than 100 characters'),
    email: z.string().email('Invalid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(100, 'Password must be less than 100 characters')
      .regex(/[a-zA-Z]/, 'Password must contain at least one letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(
        /[^a-zA-Z0-9]/,
        'Password must contain at least one special character'
      ),
    passconf: z.string()
  })
  .refine((data) => data.password === data.passconf, {
    message: "Passwords don't match",
    path: ['passconf']
  });

export const LoginFormSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must be less than 100 characters')
    .regex(/[a-zA-Z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(
      /[^a-zA-Z0-9]/,
      'Password must contain at least one special character'
    )
});

export type SignupFormData = z.infer<typeof SignupFormSchema>;
export type LoginFormData = z.infer<typeof LoginFormSchema>;

export type AuthFormState =
  | {
      errors?: {
        name?: string[];
        email?: string[];
        password?: string[];
        passconf?: string[];
        title?: string[];
        id?: string[];
        general?: string;
      };
      message?: string;
      success?: boolean;
      previousData?: {
        name?: string;
        email?: string;
        password?: string;
        passconf?: string;
        title?: string;
        id?: string;
      };
    }
  | undefined;

export const CategoryFormSchema = z.object({
  title: z
    .string()
    .min(1, 'Title must not be empty')
    .max(50, 'Title must be less than 50 characters'),
  id: z.string().optional()
});

export type CategoryFormData = z.infer<typeof CategoryFormSchema>;

export type ContentType = 'order' | 'product' | 'category' | 'user';

export const ProductFormSchema = z.object({
  title: z
    .string()
    .min(1, 'Title must not be empty')
    .max(50, 'Title must be less than 50 characters'),
  price: z.number().min(0, 'Price must be a positive number'),
  description: z
    .string()
    .min(1, 'Description must not be empty')
    .max(1000, 'Description must be less than 1000 characters'),
  brand: z
    .string()
    .min(1, 'Brand must not be empty')
    .max(50, 'Brand must be less than 50 characters'),
  category: z.string().min(1, 'Category must be selected'),
  countInStock: z
    .number()
    .min(0, 'Count in stock must be a non-negative number'),
  pictures: z.array(z.string()).optional()
});

export const ProductEditFormSchema = ProductFormSchema.extend({
  id: z.string().min(1, 'Product ID is required')
});

export type ProductFormData = z.infer<typeof ProductFormSchema>;
export type ProductEditFormData = z.infer<typeof ProductEditFormSchema>;

export type ProductFormState =
  | {
      errors?: {
        title?: string[];
        price?: string[];
        description?: string[];
        brand?: string[];
        category?: string[];
        countInStock?: string[];
        pictures?: string[];
        general?: string;
      };
      message?: string;
      success?: boolean;
      previousData?: {
        title?: string;
        price?: string;
        description?: string;
        brand?: string;
        category?: string;
        countInStock?: string;
        pictures?: string[];
      };
    }
  | undefined;

export type ReturnedCategory = {
  id: string;
  title: string;
  productsCount: number;
};

export const UserInfoFormSchema = z.object({
  id: z.string().min(1, 'Please login'),
  name: z.string().min(1, 'Name must not be empty'),
  address: z.string().min(1, 'Address must not be empty'),
  city: z.string().min(1, 'City must not be empty'),
  country: z.string().min(1, 'Country must not be empty'),
  zipCode: z.string().min(1, 'Zip Code must not be empty'),
  phone: z.string().min(1, 'Phone must not be empty')
});

export type UserInfoFormState =
  | {
      errors?: {
        name?: string[];
        address?: string[];
        city?: string[];
        country?: string[];
        zipCode?: string[];
        phone?: string[];
        general?: string;
      };
      message?: string;
      success?: boolean;
      previousData?: {
        id?: string;
        name?: string;
        address?: string;
        city?: string;
        country?: string;
        zipCode?: string;
        phone?: string;
      };
    }
  | undefined;

export type ProductInOrder = {
  id: string;
  qty: number;
};

export type OrderStatusFormState =
  | {
      success?: boolean;
      error?: string;
    }
  | undefined;
