import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const featured = searchParams.get('featured');
    const limit = parseInt(searchParams.get('limit') || '10');
    const badge = searchParams.get('badge');

    const where: any = {};

    // If featured=true, prioritize innovations with badges or high scores
    if (featured === 'true') {
      where.OR = [
        { badge: { not: null, not: '' } },
        { status: 'Selesai' },
        { status: 'Implementasi' },
      ];
    }

    // Filter by badge if specified
    if (badge) {
      where.badge = badge;
    }

    const innovations = await db.innovation.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            name: true,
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
      orderBy: [
        { badge: { sort: 'desc', nulls: 'last' } },
        { totalScore: 'desc' },
        { createdAt: 'desc' },
      ],
      take: limit,
    });

    // Transform to public format (exclude sensitive data)
    const publicInnovations = innovations.map(innovation => ({
      id: innovation.id,
      title: innovation.title,
      slug: innovation.slug,
      description: innovation.description,
      category: innovation.category,
      opd: innovation.opd,
      status: innovation.status,
      imageUrl: innovation.imageUrl,
      badge: innovation.badge,
      totalScore: innovation.totalScore,
      feedbackCount: innovation.feedbackCount,
      author: {
        name: innovation.author.name,
        role: innovation.author.role,
        opd: innovation.author.opd,
      },
      createdAt: innovation.createdAt,
      updatedAt: innovation.updatedAt,
      _count: innovation._count,
    }));

    return NextResponse.json({ success: true, innovations: publicInnovations });
  } catch (error) {
    console.error('Error fetching public innovations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch innovations' },
      { status: 500 }
    );
  }
}
