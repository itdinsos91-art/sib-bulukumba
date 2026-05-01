import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'

// GET all messages (sent or received)
export async function GET(request: NextRequest) {
  try {
    // Get session and check authentication
    const sessionToken = request.cookies.get('session_token')?.value
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const session = await getSession(sessionToken)
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Session tidak valid' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'all' // sent, received, or all

    // Build where clause
    const where: any = {}
    
    if (type === 'sent') {
      where.senderId = session.user.id
    } else if (type === 'received') {
      where.receiverId = session.user.id
    } else {
      where.OR = [
        { senderId: session.user.id },
        { receiverId: session.user.id },
      ]
    }

    const messages = await db.message.findMany({
      where,
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            avatar: true,
            opd: true,
          },
        },
        receiver: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            avatar: true,
            opd: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Count unread messages
    const unreadCount = await db.message.count({
      where: {
        receiverId: session.user.id,
        isRead: false,
      },
    })

    return NextResponse.json(
      { 
        messages, 
        count: messages.length,
        unreadCount,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Get messages error:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data pesan' },
      { status: 500 }
    )
  }
}

// POST send new message
export async function POST(request: NextRequest) {
  try {
    // Get session and check authentication
    const sessionToken = request.cookies.get('session_token')?.value
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const session = await getSession(sessionToken)
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Session tidak valid' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { content, receiverId, groupId } = body

    // Validate required fields
    if (!content) {
      return NextResponse.json(
        { error: 'Konten pesan wajib diisi' },
        { status: 400 }
      )
    }

    if (!receiverId && !groupId) {
      return NextResponse.json(
        { error: 'Penerima atau grup wajib diisi' },
        { status: 400 }
      )
    }

    // Create message
    const message = await db.message.create({
      data: {
        content,
        senderId: session.user.id,
        receiverId: receiverId || null,
        groupId: groupId || null,
        isRead: false,
      },
    })

    // Include sender info in response
    const messageWithSender = await db.message.findUnique({
      where: { id: message.id },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            avatar: true,
            opd: true,
          },
        },
      },
    })

    return NextResponse.json(
      {
        message: 'Pesan berhasil dikirim',
        message: messageWithSender,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Send message error:', error)
    return NextResponse.json(
      { error: 'Gagal mengirim pesan' },
      { status: 500 }
    )
  }
}

// PUT mark message as read
export async function PUT(request: NextRequest) {
  try {
    // Get session and check authentication
    const sessionToken = request.cookies.get('session_token')?.value
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const session = await getSession(sessionToken)
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Session tidak valid' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { ids } = body

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { error: 'ID pesan wajib diisi sebagai array' },
        { status: 400 }
      )
    }

    // Mark messages as read
    await db.message.updateMany({
      where: {
        id: { in: ids },
        receiverId: session.user.id,
      },
      data: {
        isRead: true,
      },
    })

    return NextResponse.json(
      { message: 'Pesan ditandai sebagai sudah dibaca' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Mark as read error:', error)
    return NextResponse.json(
      { error: 'Gagal menandai pesan' },
      { status: 500 }
    )
  }
}

// DELETE message
export async function DELETE(request: NextRequest) {
  try {
    // Get session and check authentication
    const sessionToken = request.cookies.get('session_token')?.value
    if (!sessionToken) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const session = await getSession(sessionToken)
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Session tidak valid' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'ID pesan wajib diisi' },
        { status: 400 }
      )
    }

    // Get existing message
    const existingMessage = await db.message.findUnique({
      where: { id },
    })

    if (!existingMessage) {
      return NextResponse.json(
        { error: 'Pesan tidak ditemukan' },
        { status: 404 }
      )
    }

    // Check ownership or admin role
    if (
      existingMessage.senderId !== session.user.id &&
      session.user.role !== 'admin'
    ) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki izin untuk menghapus pesan ini' },
        { status: 403 }
      )
    }

    // Delete message
    await db.message.delete({
      where: { id },
    })

    return NextResponse.json(
      { message: 'Pesan berhasil dihapus' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete message error:', error)
    return NextResponse.json(
      { error: 'Gagal menghapus pesan' },
      { status: 500 }
    )
  }
}
