import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;

    if (!sessionToken) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const session = await db.session.findUnique({
      where: { sessionToken },
    });

    if (!session || session.expires < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Session expired' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const opd = searchParams.get('opd');
    const category = searchParams.get('category');
    const status = searchParams.get('status');

    const where: any = {};

    // Filter by user (if not admin, can only see own or all)
    const user = await db.user.findUnique({
      where: { id: session.userId },
    });

    if (user?.role !== 'admin') {
      where.authorId = session.userId;
    }

    if (userId) where.authorId = userId;
    if (opd) where.opd = opd;
    if (category) where.category = category;
    if (status) where.status = status;

    const innovations = await db.innovation.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            opd: true,
          },
        },
        _count: {
          select: {
            evaluations: true,
            documents: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ success: true, innovations });
  } catch (error) {
    console.error('Error fetching innovations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch innovations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;

    if (!sessionToken) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const session = await db.session.findUnique({
      where: { sessionToken },
      include: {
        user: { select: { id: true, role: true, isActive: true } },
      },
    });

    if (!session || session.expires < new Date() || !session.user.isActive) {
      return NextResponse.json(
        { success: false, error: 'Session expired or invalid' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      title,
      description,
      category,
      opd,
      status = 'Uji Coba',
      imageUrl,
      badge,
    } = body;

    // Validate required fields
    if (!title || !description || !category || !opd) {
      return NextResponse.json(
        { success: false, error: 'Title, description, category, dan OPD diperlukan' },
        { status: 400 }
      );
    }

    // Validate status
    const validStatuses = ['Uji Coba', 'Implementasi', 'Selesai'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Status tidak valid' },
        { status: 400 }
      );
    }

    // Create slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    // Create innovation
    const innovation = await db.innovation.create({
      data: {
        title,
        slug,
        description,
        category,
        opd,
        status,
        imageUrl: imageUrl || null,
        badge: badge || null,
        authorId: session.userId,
      },
    });

    // Log innovation creation
    await db.auditLog.create({
      data: {
        userId: session.userId,
        action: 'CREATE_INNOVATION',
        entity: 'Innovation',
        entityId: innovation.id,
        description: `Innovation "${title}" created by ${session.user.role}`,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json(
      {
        success: true,
        innovation,
        message: 'Inovasi berhasil disimpan',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating innovation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create innovation' },
      { status: 500 }
    );
  }
}
