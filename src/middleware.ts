import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';

// Public routes that don't require authentication
const publicRoutes = [
  '/',
  '/login',
  '/register',
  '/api/auth/login',
  '/api/auth/register',
];

// Role-based route access
const roleRoutes: Record<string, string[]> = {
  '/dashboard': ['admin'],
  '/dashboard/user-management': ['admin'],
  '/dashboard/audit-logs': ['admin'],
  '/dashboard/settings': ['admin'],
  '/dashboard/analytics': ['admin'],
  '/opd': ['opd', 'admin'],
  '/opd/settings': ['opd', 'admin'],
  '/evaluator-dashboard': ['penilai', 'admin'],
  '/evaluator-dashboard/settings': ['penilai', 'admin'],
  '/profile': ['admin', 'opd', 'penilai', 'user'],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for public routes
  if (publicRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Get session token
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('session')?.value;

  if (!sessionToken) {
    // Redirect to login for protected routes
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/opd') || pathname.startsWith('/evaluator-dashboard') || pathname.startsWith('/profile')) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Validate session
  const session = await db.session.findUnique({
    where: { sessionToken },
    include: {
      user: {
        select: { id: true, role: true, isActive: true },
      },
    },
  });

  // Session invalid or expired
  if (!session || session.expires < new Date() || !session.user.isActive) {
    const loginUrl = new URL('/login', request.url);
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/opd') || pathname.startsWith('/evaluator-dashboard') || pathname.startsWith('/profile')) {
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Check role-based access
  const userRole = session.user.role;
  const userId = session.user.id;

  for (const [route, allowedRoles] of Object.entries(roleRoutes)) {
    if (pathname.startsWith(route)) {
      if (!allowedRoles.includes(userRole)) {
        // User doesn't have permission
        const dashboardUrl = new URL('/dashboard', request.url);
        if (userRole === 'admin') {
          return NextResponse.redirect(dashboardUrl);
        } else if (userRole === 'opd') {
          const opdUrl = new URL('/opd', request.url);
          return NextResponse.redirect(opdUrl);
        } else if (userRole === 'penilai') {
          const evaluatorUrl = new URL('/evaluator-dashboard', request.url);
          return NextResponse.redirect(evaluatorUrl);
        } else {
          const homeUrl = new URL('/', request.url);
          return NextResponse.redirect(homeUrl);
        }
      }
    }
  }

  // Update session expiry (extend session)
  await db.session.update({
    where: { id: session.id },
    data: {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
