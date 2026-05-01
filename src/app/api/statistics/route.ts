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
      include: { user: { select: { id: true, role: true } } },
    });

    if (!session || session.expires < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Session expired' },
        { status: 401 }
      );
    }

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

    const totalEvaluations = await db.evaluation.count({ where: dateFilter });

    const evaluationScores = await db.evaluation.findMany({
      where: dateFilter,
      select: { totalScore: true },
    });

    const avgScore = evaluationScores.length > 0
      ? evaluationScores.reduce((sum, e) => sum + e.totalScore, 0) / evaluationScores.length
      : 0;

    const evaluationStatusCounts = await db.evaluation.groupBy({
      by: ['status'],
      where: dateFilter,
      _count: { status: true },
    });

    const evaluationStatusData = {
      'Draft': 0,
      'Submitted': 0,
      'Approved': 0,
      'Rejected': 0,
    };

    evaluationStatusCounts.forEach(item => {
      if (item.status in evaluationStatusData) {
        evaluationStatusData[item.status as keyof typeof evaluationStatusData] = item._count.status;
      }
    });

    const totalUsers = await db.user.count({ where: { isActive: true } });

    const userRoleCounts = await db.user.groupBy({
      by: ['role'],
      where: { isActive: true },
      _count: { role: true },
    });

    const userData = userRoleCounts.map(item => ({
      role: item.role,
      count: item._count.role,
    }));

    const totalDocuments = await db.document.count({ where: dateFilter });

    const recentActivities = await db.auditLog.findMany({
      where: dateFilter,
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    const activities = recentActivities.map(log => ({
      id: log.id,
      action: log.action,
      entity: log.entity,
      description: log.description,
      user: {
        id: log.user.id,
        name: log.user.name,
        email: log.user.email,
      },
      createdAt: log.createdAt,
    }));

    return NextResponse.json({
      success: true,
      statistics: {
        innovations: {
          total: totalInnovations,
          byStatus: statusData,
          byCategory: categoryData,
        },
        evaluations: {
          total: totalEvaluations,
          averageScore: Math.round(avgScore * 100) / 100,
          byStatus: evaluationStatusData,
        },
        users: {
          total: totalUsers,
          byRole: userData,
        },
        documents: {
          total: totalDocuments,
        },
        opds: {
          total: opdCounts.length,
          top: topOPDs.map(opd => ({
            opd: opd.opd || 'Unknown',
            count: opd._count.opd,
          })),
        },
        activities,
      },
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
