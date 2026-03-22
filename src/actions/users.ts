'use server';

import type { User } from '@/generated/prisma';
import type { UserInfoFormState } from '@/utils/types';

import prisma from '@/lib/prisma';
import { UserInfoFormSchema } from '@/utils/types';

const getAllUsers = async () => {
  try {
    const users = await prisma.user.findMany();

    return users;
  } catch (error) {
    console.error('Error while fetching all users:', error);

    return [];
  }
};

const getUserInfo = async (id: string | undefined): Promise<User | null> => {
  if (!id) {
    return null;
  }

  try {
    const user = await prisma.user.findUnique({ where: { id } });

    return user;
  } catch (error) {
    console.error('Error while fetching user info:', error);

    return null;
  }
};

const updateUserInfo = async (
  _: UserInfoFormState,
  formData: FormData
): Promise<UserInfoFormState> => {
  const validationResult = UserInfoFormSchema.safeParse({
    id: formData.get('id'),
    name: formData.get('name'),
    address: formData.get('address'),
    city: formData.get('city'),
    country: formData.get('country'),
    zipCode: formData.get('zipCode'),
    phone: formData.get('phone')
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors,
      previousData: {
        id: formData.get('id') as string,
        name: formData.get('name') as string,
        address: formData.get('address') as string,
        city: formData.get('city') as string,
        country: formData.get('country') as string,
        zipCode: formData.get('zipCode') as string,
        phone: formData.get('phone') as string
      }
    };
  }

  const { id, address, city, country, name, phone, zipCode } =
    validationResult.data;

  try {
    // Check if user exists first
    const existingUser = await prisma.user.findUnique({
      where: { id }
    });

    if (!existingUser) {
      return {
        errors: {
          general: 'User not found. Please try again.'
        }
      };
    }

    await prisma.user.update({
      where: { id },
      data: {
        name,
        address,
        phone,
        zipCode,
        city,
        country
      }
    });

    return {
      success: true
    };
  } catch (error) {
    console.error('Error while updating user info:', error);
    return {
      errors: {
        general: 'Failed to update user info. Please try again.'
      }
    };
  }
};

export { getAllUsers, getUserInfo, updateUserInfo };
