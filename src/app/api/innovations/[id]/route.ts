import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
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
      include: { user: { select: { id: true, role: true } } },
    });

    if (!session || session.expires < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Session expired' },
        { status: 401 }
      );
    }

    const innovation = await db.innovation.findUnique({
      where: { id },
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
        evaluations: {
          include: {
            evaluator: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        documents: {
          orderBy: {
            uploadedAt: 'desc',
          },
        },
      },
    });

    if (!innovation) {
      return NextResponse.json(
        { success: false, error: 'Innovation not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, innovation });
  } catch (error) {
    console.error('Error fetching innovation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch innovation' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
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
      include: { user: { select: { id: true, role: true } } },
    });

    if (!session || session.expires < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Session expired' },
        { status: 401 }
      );
    }

    const innovation = await db.innovation.findUnique({
      where: { id },
    });

    if (!innovation) {
      return NextResponse.json(
        { success: false, error: 'Innovation not found' },
        { status: 404 }
      );
    }

    if (session.user.role !== 'admin' && innovation.authorId !== session.userId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { title, description, category, opd, status, imageUrl, badge } = body;

    let slug = innovation.slug;
    if (title && title !== innovation.title) {
      slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    const updatedInnovation = await db.innovation.update({
      where: { id },
      data: {
        ...(title && { title, slug }),
        ...(description && { description }),
        ...(category && { category }),
        ...(opd && { opd }),
        ...(status && { status }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(badge !== undefined && { badge }),
      },
    });

    await db.auditLog.create({
      data: {
        userId: session.userId,
        action: 'UPDATE_INNOVATION',
        entity: 'Innovation',
        entityId: innovation.id,
        description: `Innovation "${innovation.title}" updated`,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json({
      success: true,
      innovation: updatedInnovation,
      message: 'Inovasi berhasil diperbarui',
    });
  } catch (error) {
    console.error('Error updating innovation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update innovation' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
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
      include: { user: { select: { id: true, role: true } } },
    });

    if (!session || session.expires < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Session expired' },
        { status: 401 }
      );
    }

    const innovation = await db.innovation.findUnique({
      where: { id },
    });

    if (!innovation) {
      return NextResponse.json(
        { success: false, error: 'Innovation not found' },
        { status: 404 }
      );
    }

    if (session.user.role !== 'admin' && innovation.authorId !== session.userId) {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    await db.innovation.delete({ where: { id } });

    await db.auditLog.create({
      data: {
        userId: session.userId,
        action: 'DELETE_INNOVATION',
        entity: 'Innovation',
        entityId: innovation.id,
        description: `Innovation "${innovation.title}" deleted`,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Inovasi berhasil dihapus',
    });
  } catch (error) {
    console.error('Error deleting innovation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete innovation' },
      { status: 500 }
    );
  }
}
