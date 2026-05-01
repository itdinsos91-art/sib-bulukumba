'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Download, Shield, Clock, User, Filter, FileText, Trash2, Edit, Plus, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface AuditLog {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  description: string;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    email: string;
    role: string;
  };
}

export default function AuditLogsPage() {
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState<string>('all');
  const [entityFilter, setEntityFilter] = useState<string>('all');
  const [total, setTotal] = useState(0);
  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    fetchAuditLogs();
  }, [searchTerm, actionFilter, entityFilter, offset]);

  const fetchAuditLogs = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append('limit', limit.toString());
      params.append('offset', offset.toString());
      if (actionFilter !== 'all') params.append('action', actionFilter);
      if (entityFilter !== 'all') params.append('entity', entityFilter);

      const response = await fetch(`/api/audit-logs?${params}`);
      const data = await response.json();

      if (data.success) {
        let filteredLogs = data.auditLogs;

        // Apply client-side search
        if (searchTerm) {
          filteredLogs = filteredLogs.filter((log: AuditLog) =>
            log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.user.name?.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }

        setAuditLogs(filteredLogs);
        setTotal(data.total);
      }
    } catch (error) {
      console.error('Error fetching audit logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActionIcon = (action: string) => {
    if (action.includes('CREATE') || action.includes('UPLOAD')) return Plus;
    if (action.includes('UPDATE') || action.includes('EDIT')) return Edit;
    if (action.includes('DELETE')) return Trash2;
    if (action.includes('LOGIN')) return LogOut;
    if (action.includes('DOWNLOAD')) return Download;
    return FileText;
  };

  const getActionBadgeVariant = (action: string) => {
    if (action.includes('CREATE') || action.includes('UPLOAD') || action.includes('LOGIN')) return 'default';
    if (action.includes('UPDATE') || action.includes('EDIT')) return 'secondary';
    if (action.includes('DELETE')) return 'destructive';
    return 'outline';
  };

  const getActionColor = (action: string) => {
    if (action.includes('CREATE') || action.includes('UPLOAD') || action.includes('LOGIN')) return 'bg-blue-50 text-blue-700';
    if (action.includes('UPDATE') || action.includes('EDIT')) return 'bg-amber-50 text-amber-700';
    if (action.includes('DELETE')) return 'bg-red-50 text-red-700';
    if (action.includes('DOWNLOAD')) return 'bg-green-50 text-green-700';
    return 'bg-gray-50 text-gray-700';
  };

  const formatAction = (action: string) => {
    return action.replace(/_/g, ' ');
  };

  const handleExport = () => {
    const csvContent = [
      ['Tanggal', 'User', 'Email', 'Role', 'Action', 'Entity', 'Entity ID', 'Description', 'IP Address'].join(','),
      ...auditLogs.map(log => [
        new Date(log.createdAt).toLocaleString('id-ID'),
        log.user.name || '-',
        log.user.email,
        log.user.role,
        formatAction(log.action),
        log.entity,
        log.entityId || '-',
        `"${log.description}"`,
        log.ipAddress || '-'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1A365D] text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center text-gray-300 hover:text-white transition-colors"
            >
              ← Kembali ke Dashboard
            </Link>
            <Button variant="outline" className="bg-white text-[#1A365D] hover:bg-gray-100" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
          <h1 className="text-3xl font-bold mb-2">Audit Logs</h1>
          <p className="text-gray-300">
            Riwayat aktivitas dan perubahan data di sistem
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex gap-4 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Cari audit log..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="Filter Action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Action</SelectItem>
                    <SelectItem value="CREATE">Create</SelectItem>
                    <SelectItem value="UPDATE">Update</SelectItem>
                    <SelectItem value="DELETE">Delete</SelectItem>
                    <SelectItem value="LOGIN">Login</SelectItem>
                    <SelectItem value="LOGOUT">Logout</SelectItem>
                    <SelectItem value="UPLOAD">Upload</SelectItem>
                    <SelectItem value="DOWNLOAD">Download</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={entityFilter} onValueChange={setEntityFilter}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="Filter Entity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Entity</SelectItem>
                    <SelectItem value="User">User</SelectItem>
                    <SelectItem value="Innovation">Innovation</SelectItem>
                    <SelectItem value="Evaluation">Evaluation</SelectItem>
                    <SelectItem value="Document">Document</SelectItem>
                    <SelectItem value="Notification">Notification</SelectItem>
                    <SelectItem value="Message">Message</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#1A365D]">
                {auditLogs.length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Create Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {auditLogs.filter(l => l.action.includes('CREATE')).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Update Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">
                {auditLogs.filter(l => l.action.includes('UPDATE')).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Delete Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {auditLogs.filter(l => l.action.includes('DELETE')).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>Riwayat Audit Log</CardTitle>
            <CardDescription>
              Menampilkan {auditLogs.length} dari {total} total log
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8 text-gray-500">
                Memuat data...
              </div>
            ) : auditLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                <Shield className="h-12 w-12 mb-4 opacity-50" />
                <p>Tidak ada audit log</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Waktu</TableHead>
                      <TableHead className="w-[250px]">User</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Entity</TableHead>
                      <TableHead>Deskripsi</TableHead>
                      <TableHead className="w-[150px]">IP Address</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log) => {
                      const ActionIcon = getActionIcon(log.action);
                      return (
                        <TableRow key={log.id}>
                          <TableCell className="text-sm">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span>
                                {new Date(log.createdAt).toLocaleString('id-ID', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-gray-400" />
                              <div>
                                <p className="font-medium text-sm">{log.user.name || '-'}</p>
                                <p className="text-xs text-gray-500">{log.user.email}</p>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {log.user.role}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getActionColor(log.action)} variant={getActionBadgeVariant(log.action)}>
                              <ActionIcon className="h-3 w-3 mr-1" />
                              {formatAction(log.action)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{log.entity}</Badge>
                          </TableCell>
                          <TableCell className="max-w-md truncate text-sm">
                            {log.description}
                          </TableCell>
                          <TableCell className="text-xs text-gray-500 font-mono">
                            {log.ipAddress || '-'}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {total > limit && (
          <div className="flex items-center justify-center gap-4 mt-6">
            <Button
              variant="outline"
              onClick={() => setOffset(Math.max(0, offset - limit))}
              disabled={offset === 0}
            >
              Sebelumnya
            </Button>
            <span className="text-sm text-gray-600">
              Halaman {Math.floor(offset / limit) + 1} dari {Math.ceil(total / limit)}
            </span>
            <Button
              variant="outline"
              onClick={() => setOffset(offset + limit)}
              disabled={offset + limit >= total}
            >
              Selanjutnya
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
