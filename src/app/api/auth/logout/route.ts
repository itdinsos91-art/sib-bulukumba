import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { serialize } from 'cookie';

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;

    if (sessionToken) {
      // Find session
      const session = await db.session.findUnique({
        where: { sessionToken },
      });

      if (session) {
        // Get user info for logging
        const user = await db.user.findUnique({
          where: { id: session.userId },
        });

        // Log logout
        await db.auditLog.create({
          data: {
            userId: session.userId,
            action: 'LOGOUT',
            entity: 'User',
            description: `User ${user?.email} logged out`,
            ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
            userAgent: request.headers.get('user-agent') || 'unknown',
          },
        });

        // Delete session from database
        await db.session.delete({
          where: { id: session.id },
        });
      }
    }

    // Clear session cookie
    const clearedCookie = serialize('session', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    });

    return NextResponse.json(
      { success: true, message: 'Logout berhasil' },
      {
        headers: {
          'Set-Cookie': clearedCookie,
        },
      }
    );
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, error: 'Terjadi kesalahan saat logout' },
      { status: 500 }
    );
  }
}
