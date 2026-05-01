import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const period = searchParams.get('period') || 'all';

    const now = new Date();
    let startDate: Date | undefined;

    if (period === '7d') {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (period === '30d') {
      startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    } else if (period === '90d') {
      startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    } else if (period === '1y') {
      startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
    }

    const dateFilter = startDate ? { createdAt: { gte: startDate } } : {};

    const totalInnovations = await db.innovation.count({ where: dateFilter });

    const statusCounts = await db.innovation.groupBy({
      by: ['status'],
      where: dateFilter,
      _count: { status: true },
    });

    const statusData = {
      'Uji Coba': 0,
      'Implementasi': 0,
      'Selesai': 0,
    };

    statusCounts.forEach(item => {
      if (item.status in statusData) {
        statusData[item.status as keyof typeof statusData] = item._count.status;
      }
    });

    const opdCounts = await db.innovation.groupBy({
      by: ['opd'],
      where: dateFilter,
      _count: { opd: true },
    });

    const topOPDs = opdCounts
      .sort((a, b) => b._count.opd - a._count.opd)
      .slice(0, 10);

    const categoryCounts = await db.innovation.groupBy({
      by: ['category'],
      where: dateFilter,
      _count: { category: true },
    });

    const categoryData = categoryCounts.map(item => ({
      category: item.category,
      count: item._count.category,
    }));

    // Count innovations with badges (for penghargaan nasional)
    const badgeCount = await db.innovation.count({
      where: {
        ...dateFilter,
        badge: {
          not: null,
          not: '',
        },
      },
    });

    return NextResponse.json({
      success: true,
      statistics: {
        innovations: {
          total: totalInnovations,
          byStatus: statusData,
          byCategory: categoryData,
        },
        opds: {
          total: opdCounts.length,
          top: topOPDs.map(opd => ({
            opd: opd.opd || 'Unknown',
            count: opd._count.opd,
          })),
        },
        badges: {
          total: badgeCount,
        },
      },
    });
  } catch (error) {
    console.error('Error fetching public statistics:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
