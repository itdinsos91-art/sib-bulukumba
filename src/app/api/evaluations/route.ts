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
      include: {
        user: { select: { id: true, role: true } },
      },
    });

    if (!session || session.expires < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Session expired' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const innovationId = searchParams.get('innovationId');
    const evaluatorId = searchParams.get('evaluatorId');
    const status = searchParams.get('status');

    const where: any = {};

    // Filter by innovation
    if (innovationId) {
      where.innovationId = innovationId;
    }

    // Filter by evaluator
    if (evaluatorId) {
      where.evaluatorId = evaluatorId;
    }

    // Non-admins can only see their own evaluations
    if (session.user.role !== 'admin') {
      where.evaluatorId = session.userId;
    }

    // Filter by status
    if (status) {
      where.status = status;
    }

    const evaluations = await db.evaluation.findMany({
      where,
      include: {
        innovationObj: {
          select: {
            id: true,
            title: true,
            opd: true,
            category: true,
          },
        },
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
    });

    return NextResponse.json({ success: true, evaluations });
  } catch (error) {
    console.error('Error fetching evaluations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch evaluations' },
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

    // Check if user is an evaluator or admin
    if (session.user.role !== 'penilai' && session.user.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Hanya evaluator atau admin yang dapat melakukan penilaian' },
        { status: 403 }
      );
    }

    if (!session.user.isActive) {
      return NextResponse.json(
        { success: false, error: 'Akun tidak aktif' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      innovationId,
      benefit,
      innovation: innovationScore,
      creativity,
      implementation,
      notes,
      aiSuggestions,
      aiConfidence,
    } = body;

    // Validate required fields
    if (!innovationId || benefit === undefined || innovationScore === undefined || 
        creativity === undefined || implementation === undefined) {
      return NextResponse.json(
        { success: false, error: 'Semua kriteria penilaian diperlukan' },
        { status: 400 }
      );
    }

    // Validate scores (0-100)
    const scores = [benefit, innovationScore, creativity, implementation];
    if (scores.some(s => s < 0 || s > 100)) {
      return NextResponse.json(
        { success: false, error: 'Skor harus antara 0-100' },
        { status: 400 }
      );
    }

    // Calculate total score
    const totalScore = (benefit + innovationScore + creativity + implementation) / 4;

    // Create evaluation
    const evaluation = await db.evaluation.create({
      data: {
        innovationId,
        benefit,
        innovation: innovationScore,
        creativity,
        implementation,
        totalScore,
        notes,
        aiSuggestions,
        aiConfidence,
        evaluatorId: session.userId,
        status: 'Submitted',
      },
    });

    // Log evaluation creation
    await db.auditLog.create({
      data: {
        userId: session.userId,
        action: 'CREATE_EVALUATION',
        entity: 'Evaluation',
        entityId: evaluation.id,
        description: `Evaluation created for innovation ${innovationId} with score ${totalScore}`,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    return NextResponse.json(
      {
        success: true,
        evaluation,
        message: 'Penilaian berhasil disimpan',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating evaluation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create evaluation' },
      { status: 500 }
    );
  }
}
