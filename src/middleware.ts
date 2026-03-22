import type { NextRequest } from 'next/server';

import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { decrypt } from './lib/session';
import { COOKIE_NAME } from './utils/constants';

export default async function middleware(req: NextRequest) {
  const protectedRoutes = ['/admin', '/settings', '/checkout'];
  const authRoutes = ['/login', '/register'];
  const currentPath = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some((route) =>
    currentPath.startsWith(route)
  );
  const isAuthRoute = authRoutes.includes(currentPath);

  // Get session for both protected routes and auth routes
  const cookie = (await cookies()).get(COOKIE_NAME)?.value;
  const session = await decrypt(cookie);
  const isLoggedIn = !!session?.user?.id;

  // Redirect logged-in users away from auth routes
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  // Redirect unauthenticated users away from protected routes
  if (isProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL('/login', req.nextUrl));
  }

  return NextResponse.next();
}

// Routes middleware should *not* run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image).*)']
};
