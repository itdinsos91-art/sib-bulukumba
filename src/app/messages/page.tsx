'use client'

import React, { useState } from 'react'
import { Search, Send, Paperclip, Phone, Video, MoreVertical, Check, CheckCheck, Clock, Reply, Smile } from 'lucide-react'
import Link from 'next/link'

// Mock data for conversations
const conversations = [
  {
    id: 1,
    name: 'Dr. Andi Wijaya',
    role: 'Evaluator Ahli',
    avatar: 'AW',
    avatarColor: 'bg-blue-100 text-blue-700',
    lastMessage: 'Baik, saya akan meninjau dokumen tersebut segera.',
    time: '2 menit lalu',
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: 'them', text: 'Selamat siang, apakah bisa membantu meninjau inovasi E-Puskesmas?', time: '10:30' },
      { id: 2, sender: 'me', text: 'Tentu, saya akan segera meninjaunya. Apakah ada dokumen pendukung yang perlu saya perhatikan?', time: '10:32' },
      { id: 3, sender: 'them', text: 'Ada lampiran SOP dan data statistik di folder terpisah.', time: '10:33' },
      { id: 4, sender: 'me', text: 'Baik, saya akan meninjau dokumen tersebut segera.', time: '10:35' }
    ]
  },
  {
    id: 2,
    name: 'Dinas Kesehatan',
    role: 'OPD Pengaju',
    avatar: 'DK',
    avatarColor: 'bg-green-100 text-green-700',
    lastMessage: 'Terima kasih atas feedback evaluasi yang diberikan.',
    time: '15 menit lalu',
    unread: 2,
    online: false,
    messages: [
      { id: 1, sender: 'them', text: 'Selamat pagi, kami ingin bertanya tentang status evaluasi inovasi E-Health.', time: '09:00' },
      { id: 2, sender: 'them', text: 'Apakah sudah melewati tahap verifikasi?', time: '09:01' },
      { id: 3, sender: 'me', text: 'Sedang dalam proses verifikasi oleh tim evaluator. Mohon tunggu informasi selanjutnya.', time: '09:15' },
      { id: 4, sender: 'them', text: 'Terima kasih atas feedback evaluasi yang diberikan.', time: '09:20' },
      { id: 5, sender: 'them', text: 'Kami akan segera memperbaiki dokumen sesuai saran.', time: '09:21' }
    ]
  },
  {
    id: 3,
    name: 'Tim Penilai Pusat',
    role: 'Koordinator',
    avatar: 'TP',
    avatarColor: 'bg-amber-100 text-amber-700',
    lastMessage: 'Rapat koordinasi akan diadakan besok pukul 14.00',
    time: '1 jam lalu',
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: 'them', text: 'Mohon konfirmasi kehadiran untuk rapat koordinasi evaluasi inovasi.', time: '08:00' },
      { id: 2, sender: 'me', text: 'Baik, saya akan hadir. Apakah ada materi yang perlu disiapkan?', time: '08:30' },
      { id: 3, sender: 'them', text: 'Rapat koordinasi akan diadakan besok pukul 14.00', time: '08:45' },
      { id: 4, sender: 'them', text: 'Silakan persiapkan laporan progres evaluasi inovasi bulan ini.', time: '08:46' }
    ]
  },
  {
    id: 4,
    name: 'Dinas Pendidikan',
    role: 'OPD Pengaju',
    avatar: 'DP',
    avatarColor: 'bg-purple-100 text-purple-700',
    lastMessage: 'Mohon panduan untuk upload dokumen revisi.',
    time: '3 jam lalu',
    unread: 1,
    online: false,
    messages: [
      { id: 1, sender: 'them', text: 'Halo, kami ingin bertanya tentang cara upload dokumen revisi.', time: '06:00' },
      { id: 2, sender: 'them', text: 'Mohon panduan untuk upload dokumen revisi.', time: '06:01' }
    ]
  },
  {
    id: 5,
    name: 'Bapenda Bulukumba',
    role: 'OPD Pengaju',
    avatar: 'BP',
    avatarColor: 'bg-red-100 text-red-700',
    lastMessage: 'Apakah sistem pajak online sudah bisa diakses?',
    time: '5 jam lalu',
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: 'them', text: 'Selamat pagi, kami ingin konfirmasi status sistem pajak online.', time: '04:00' },
      { id: 2, sender: 'me', text: 'Sistem sudah aktif dan bisa diakses oleh masyarakat.', time: '04:30' },
      { id: 3, sender: 'them', text: 'Terima kasih, apakah sistem pajak online sudah bisa diakses?', time: '04:35' }
    ]
  }
]

// Mock data for user role
const currentUser = {
  name: 'Bpk. Hardian',
  role: 'Penilai Utama',
  dashboardType: 'evaluator' // Can be 'admin', 'opd', or 'evaluator'
}

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [messageInput, setMessageInput] = useState('')

  // Filter conversations based on search
  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Handle sending message
  const handleSendMessage = () => {
    if (messageInput.trim()) {
      const newMessage = {
        id: Date.now(),
        sender: 'me',
        text: messageInput,
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      }
      setSelectedConversation({
        ...selectedConversation,
        messages: [...selectedConversation.messages, newMessage],
        lastMessage: messageInput,
        time: 'Baru saja'
      })
      setMessageInput('')
    }
  }

  // Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Determine dashboard type from URL or context
  const getBackLink = () => {
    if (currentUser.dashboardType === 'admin') return '/dashboard'
    if (currentUser.dashboardType === 'opd') return '/opd'
    return '/evaluator-dashboard'
  }

  const getDashboardLabel = () => {
    if (currentUser.dashboardType === 'admin') return 'Dashboard Admin'
    if (currentUser.dashboardType === 'opd') return 'Dashboard OPD'
    return 'Dashboard Penilai'
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={getBackLink()} className="text-slate-500 hover:text-[#1A365D] transition-colors">
              ← Kembali ke {getDashboardLabel()}
            </Link>
            <div className="h-6 w-px bg-slate-200"></div>
            <div>
              <h1 className="text-xl font-bold text-[#1A365D]">Pesan</h1>
              <p className="text-xs text-slate-500">Komunikasi dengan tim dan OPD</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Cari percakapan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#1A365D] focus:bg-white transition-all"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-6 flex gap-6">
        {/* Left Sidebar - Conversation List */}
        <div className="w-96 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[#1A365D]">Percakapan</h2>
              <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold">
                {filteredConversations.filter(c => c.unread > 0).length} Baru
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`p-4 border-b border-slate-50 cursor-pointer transition-colors hover:bg-slate-50 ${
                  selectedConversation.id === conversation.id ? 'bg-blue-50 border-l-4 border-l-[#1A365D]' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-full ${conversation.avatarColor} flex items-center justify-center font-bold text-sm`}>
                      {conversation.avatar}
                    </div>
                    {conversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-sm text-[#1A365D] truncate">{conversation.name}</h3>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">{conversation.time}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mb-1">{conversation.role}</p>
                    <p className="text-xs text-slate-600 truncate">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <div className="flex-shrink-0 w-5 h-5 bg-[#1A365D] rounded-full flex items-center justify-center">
                      <span className="text-[10px] font-bold text-white">{conversation.unread}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Chat Area */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className={`w-10 h-10 rounded-full ${selectedConversation.avatarColor} flex items-center justify-center font-bold text-sm`}>
                  {selectedConversation.avatar}
                </div>
                {selectedConversation.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div>
                <h2 className="font-semibold text-[#1A365D]">{selectedConversation.name}</h2>
                <p className="text-xs text-slate-500">
                  {selectedConversation.online ? 'Online' : 'Offline'} • {selectedConversation.role}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                <Phone className="w-4 h-4" />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                <Video className="w-4 h-4" />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {selectedConversation.messages.map((message, index) => {
              const isMe = message.sender === 'me'
              const showDate = index === 0 || selectedConversation.messages[index - 1].time !== message.time

              return (
                <div key={message.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[70%]`}>
                    {showDate && (
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className="text-[10px] text-slate-400">{message.time}</span>
                      </div>
                    )}
                    <div className={`${isMe ? 'bg-[#1A365D] text-white' : 'bg-slate-100 text-slate-800'} rounded-2xl px-4 py-3 shadow-sm`}>
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    {isMe && (
                      <div className="flex items-center gap-1 mt-1">
                        <CheckCheck className="w-3 h-3 text-blue-500" />
                        <span className="text-[10px] text-slate-400">Terkirim</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-end gap-3">
              <div className="flex gap-2">
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 relative">
                <textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tulis pesan..."
                  rows={1}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#1A365D] focus:border-transparent resize-none transition-all"
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="p-3 bg-[#1A365D] text-white rounded-xl hover:bg-[#002045] disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
