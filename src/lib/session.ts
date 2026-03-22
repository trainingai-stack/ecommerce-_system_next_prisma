import 'server-only'; // From React, make sure this file would not be imported into a client component
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { COOKIE_NAME } from '@/utils/constants';
import { env } from '@/utils/env';

const key = new TextEncoder().encode(env.JWT_SECRET);

const cookie = {
  name: COOKIE_NAME,
  options: {
    httpOnly: true,
    secure: true,
    sameSite: 'lax' as const,
    path: '/'
  },
  duration: 24 * 60 * 60 * 1000
};

type SessionPayload = {
  user: {
    id: string;
    email: string;
    role: string;
    name: string;
  };
  expires: number;
};

export const encrypt = async (payload: SessionPayload) => {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1day')
    .sign(key);
};

export const decrypt = async (
  session: string | undefined = ''
): Promise<SessionPayload | null> => {
  try {
    // Return null early if session is empty or undefined
    if (!session || session.trim() === '') {
      return null;
    }

    const { payload } = await jwtVerify(session, key, {
      algorithms: ['HS256']
    });

    return payload as SessionPayload;
  } catch (error) {
    console.error('Failed to verify session', error);
    return null;
  }
};

export const createSession = async (data: {
  id: string;
  email: string;
  role: string;
  name: string;
}) => {
  const expires = new Date(Date.now() + cookie.duration);
  const session = await encrypt({
    user: { ...data },
    expires: expires.getTime()
  });

  (await cookies()).set(cookie.name, session, {
    ...cookie.options,
    expires
  });
};

export const verifySession = cache(async () => {
  const cookieValue = (await cookies()).get(cookie.name)?.value;
  const session = await decrypt(cookieValue);

  if (!session?.user?.id) {
    return null;
  }

  return {
    userId: session.user.id,
    email: session.user.email,
    role: session.user.role,
    name: session.user.name
  };
});

export const deleteSession = async () => {
  (await cookies()).delete(cookie.name);
  redirect('/');
};
