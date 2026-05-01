import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { serialize } from 'cookie';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;

    if (!sessionToken) {
      return NextResponse.json(
        { success: false, user: null, authenticated: false },
        { status: 401 }
      );
    }

    // Find session
    const session = await db.session.findUnique({
      where: { sessionToken },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            opd: true,
            position: true,
            avatar: true,
            phone: true,
            isActive: true,
            createdAt: true,
          },
        },
      },
    });

    // Check if session exists and is not expired
    if (!session || session.expires < new Date()) {
      // Session expired or invalid
      const clearedCookie = serialize('session', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
      });

      return NextResponse.json(
        { success: false, user: null, authenticated: false },
        {
          status: 401,
          headers: {
            'Set-Cookie': clearedCookie,
          },
        }
      );
    }

    return NextResponse.json({
      success: true,
      user: session.user,
      authenticated: true,
      session: {
        expiresAt: session.expires,
      },
    });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { success: false, user: null, authenticated: false },
      { status: 500 }
    );
  }
}
