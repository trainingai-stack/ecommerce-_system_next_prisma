'use server';
import type { AuthFormState } from '@/utils/types';

import bcrypt from 'bcrypt';

import prisma from '@/lib/prisma';
import { createSession, deleteSession } from '@/lib/session';
import { env } from '@/utils/env';
import { LoginFormSchema, SignupFormSchema } from '@/utils/types';

const signup = async (
  _: AuthFormState | null,
  formData: FormData
): Promise<AuthFormState> => {
  const validationResult = SignupFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    passconf: formData.get('passconf')
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors,
      previousData: {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        password: formData.get('password') as string,
        passconf: formData.get('passconf') as string
      }
    };
  }

  const { name, email, password } = validationResult.data;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    });

    await createSession({ id: user.id, email, role: user.role, name });

    return { success: true };
  } catch (error) {
    console.error(error);

    if (
      typeof error === 'object' &&
      error !== null &&
      typeof (error as { [key: string]: unknown }).code === 'string' &&
      (error as { code: string }).code === 'P2002'
    ) {
      return {
        errors: {
          email: ['This e-mail is already signed up.']
        },
        previousData: {
          name,
          email,
          password,
          passconf: formData.get('passconf') as string
        }
      };
    }

    return {
      errors: {
        general: 'Something went wrong while saving user...'
      }
    };
  }
};

const login = async (
  _: AuthFormState | null,
  formData: FormData
): Promise<AuthFormState> => {
  const validationResult = LoginFormSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password')
  });

  if (!validationResult.success) {
    return {
      errors: validationResult.error.flatten().fieldErrors
    };
  }

  const { email, password } = validationResult.data;

  let user;
  try {
    user = await prisma.user.findUnique({ where: { email } });
  } catch (error) {
    console.error('Database error:', error);

    return {
      errors: {
        general: 'Database connection error. Please try again.'
      }
    };
  }

  if (!user) {
    return {
      errors: {
        email: ['Cannot find user']
      }
    };
  }

  const isCorrectPassword = await bcrypt.compare(password, user.password);

  if (!isCorrectPassword) {
    return {
      errors: {
        password: ['Incorrect password']
      }
    };
  }

  await createSession({ id: user.id, email, role: user.role, name: user.name });

  return { success: true };
};

const signout = async () => {
  await deleteSession();
};

const checkAuthorization = async (role: string | undefined) => {
  return role === env.AUTHORIZED_USER;
};

export { signup, login, signout, checkAuthorization };
