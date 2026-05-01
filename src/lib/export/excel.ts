import * as XLSX from 'xlsx';

interface ExcelData {
  sheetName: string;
  headers: string[];
  data: (string | number)[][];
}

interface ExcelOptions {
  title?: string;
  filename: string;
}

/**
 * Generate Excel from data
 */
export function generateExcel(
  data: ExcelData[],
  options: ExcelOptions
): void {
  // Create workbook
  const workbook = XLSX.utils.book_new();

  // Add data for each sheet
  data.forEach((sheetData) => {
    // Combine headers and data
    const worksheetData = [sheetData.headers, ...sheetData.data];

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetData.sheetName);
  });

  // Write file
  XLSX.writeFile(workbook, options.filename);
}

/**
 * Export innovations to Excel
 */
export function exportInnovationsToExcel(
  innovations: any[],
  filename: string = 'inovasi.xlsx'
): void {
  const headers = [
    'No',
    'Judul',
    'Deskripsi',
    'Kategori',
    'OPD',
    'Status',
    'Skor Total',
    'Skor Sentimen',
    'Jumlah Feedback',
    'Pembuat',
    'Tanggal Dibuat',
    'Tanggal Update',
  ];

  const data = innovations.map((innovation, index) => [
    index + 1,
    innovation.title,
    innovation.description,
    innovation.category,
    innovation.opd,
    innovation.status,
    innovation.totalScore || '-',
    innovation.sentimentScore || '-',
    innovation.feedbackCount || 0,
    innovation.author?.name || '-',
    new Date(innovation.createdAt).toLocaleString('id-ID'),
    new Date(innovation.updatedAt).toLocaleString('id-ID'),
  ]);

  generateExcel(
    [
      {
        sheetName: 'Inovasi',
        headers,
        data,
      },
    ],
    { filename }
  );
}

/**
 * Export evaluations to Excel
 */
export function exportEvaluationsToExcel(
  evaluations: any[],
  filename: string = 'penilaian.xlsx'
): void {
  const headers = [
    'No',
    'Inovasi',
    'Penilai',
    'Email Penilai',
    'Manfaat (Benefit)',
    'Inovasi',
    'Kreativitas',
    'Implementasi',
    'Total Skor',
    'Saran AI',
    'Catatan',
    'Status',
    'Tanggal Dibuat',
    'Tanggal Update',
  ];

  const data = evaluations.map((evaluation, index) => [
    index + 1,
    evaluation.innovationObj?.title || '-',
    evaluation.evaluator?.name || '-',
    evaluation.evaluator?.email || '-',
    evaluation.benefit,
    evaluation.innovation,
    evaluation.creativity,
    evaluation.implementation,
    evaluation.totalScore,
    evaluation.aiSuggestions || '-',
    evaluation.notes || '-',
    evaluation.status,
    new Date(evaluation.createdAt).toLocaleString('id-ID'),
    new Date(evaluation.updatedAt).toLocaleString('id-ID'),
  ]);

  generateExcel(
    [
      {
        sheetName: 'Penilaian',
        headers,
        data,
      },
    ],
    { filename }
  );
}

/**
 * Export users to Excel
 */
export function exportUsersToExcel(users: any[], filename: string = 'pengguna.xlsx'): void {
  const headers = [
    'No',
    'Nama',
    'Email',
    'Role',
    'OPD',
    'Jabatan',
    'Telepon',
    'Avatar',
    'Status Aktif',
    'Jumlah Inovasi',
    'Jumlah Penilaian',
    'Tanggal Dibuat',
    'Tanggal Update',
  ];

  const data = users.map((user, index) => [
    index + 1,
    user.name || '-',
    user.email,
    user.role,
    user.opd || '-',
    user.position || '-',
    user.phone || '-',
    user.avatar || '-',
    user.isActive ? 'Ya' : 'Tidak',
    user._count?.innovations || 0,
    user._count?.evaluations || 0,
    new Date(user.createdAt).toLocaleString('id-ID'),
    new Date(user.updatedAt).toLocaleString('id-ID'),
  ]);

  generateExcel(
    [
      {
        sheetName: 'Pengguna',
        headers,
        data,
      },
    ],
    { filename }
  );
}

/**
 * Export documents to Excel
 */
export function exportDocumentsToExcel(
  documents: any[],
  filename: string = 'dokumen.xlsx'
): void {
  const headers = [
    'No',
    'Nama File',
    'Tipe File',
    'Ukuran (KB)',
    'Tipe Dokumen',
    'Inovasi',
    'Pengunggah',
    'Tanggal Diunggah',
  ];

  const data = documents.map((doc, index) => [
    index + 1,
    doc.originalName,
    doc.mimeType,
    (doc.size / 1024).toFixed(2),
    doc.docType,
    doc.innovation?.title || '-',
    doc.user?.name || '-',
    new Date(doc.uploadedAt).toLocaleString('id-ID'),
  ]);

  generateExcel(
    [
      {
        sheetName: 'Dokumen',
        headers,
        data,
      },
    ],
    { filename }
  );
}
