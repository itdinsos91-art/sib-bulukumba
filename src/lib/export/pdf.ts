import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface TableData {
  headers: string[];
  data: (string | number)[][];
}

interface PDFOptions {
  title: string;
  subtitle?: string;
  orientation?: 'portrait' | 'landscape';
  fontSize?: number;
}

/**
 * Generate PDF from table data
 */
export function generatePDF(data: TableData, options: PDFOptions): jsPDF {
  const doc = new jsPDF({
    orientation: options.orientation || 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const fontSize = options.fontSize || 12;

  // Add title
  doc.setFontSize(fontSize + 4);
  doc.setTextColor(26, 54, 93); // Navy blue color #1A365D
  doc.text(options.title, 14, 20);

  // Add subtitle if provided
  if (options.subtitle) {
    doc.setFontSize(fontSize);
    doc.setTextColor(100, 100, 100);
    doc.text(options.subtitle, 14, 30);
  }

  // Add date
  doc.setFontSize(fontSize - 2);
  doc.setTextColor(150, 150, 150);
  doc.text(`Generated: ${new Date().toLocaleString('id-ID')}`, 14, 38);

  // Add table
  autoTable(doc, {
    head: [data.headers],
    body: data.data,
    startY: options.subtitle ? 45 : 38,
    theme: 'grid',
    headStyles: {
      fillColor: [26, 54, 93], // Navy blue
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245],
    },
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
    margin: { top: 10, right: 10, bottom: 10, left: 10 },
  });

  return doc;
}

/**
 * Download PDF
 */
export function downloadPDF(doc: jsPDF, filename: string): void {
  doc.save(filename);
}

/**
 * Export innovations to PDF
 */
export function exportInnovationsToPDF(
  innovations: any[],
  filename: string = 'inovasi.pdf'
): void {
  const headers = ['No', 'Judul', 'Kategori', 'OPD', 'Status', 'Skor', 'Tanggal'];
  const data = innovations.map((innovation, index) => [
    index + 1,
    innovation.title,
    innovation.category,
    innovation.opd,
    innovation.status,
    innovation.totalScore || '-',
    new Date(innovation.createdAt).toLocaleDateString('id-ID'),
  ]);

  const doc = generatePDF(
    { headers, data },
    {
      title: 'Laporan Inovasi',
      subtitle: `Total: ${innovations.length} inovasi`,
    }
  );

  downloadPDF(doc, filename);
}

/**
 * Export evaluations to PDF
 */
export function exportEvaluationsToPDF(
  evaluations: any[],
  filename: string = 'penilaian.pdf'
): void {
  const headers = [
    'No',
    'Inovasi',
    'Penilai',
    'Manfaat',
    'Inovasi',
    'Kreativitas',
    'Implementasi',
    'Total Skor',
    'Status',
  ];
  const data = evaluations.map((evaluation, index) => [
    index + 1,
    evaluation.innovationObj?.title || '-',
    evaluation.evaluator?.name || '-',
    evaluation.benefit,
    evaluation.innovation,
    evaluation.creativity,
    evaluation.implementation,
    evaluation.totalScore,
    evaluation.status,
  ]);

  const doc = generatePDF(
    { headers, data },
    {
      title: 'Laporan Penilaian',
      subtitle: `Total: ${evaluations.length} penilaian`,
      orientation: 'landscape',
    }
  );

  downloadPDF(doc, filename);
}

/**
 * Export users to PDF
 */
export function exportUsersToPDF(
  users: any[],
  filename: string = 'pengguna.pdf'
): void {
  const headers = [
    'No',
    'Nama',
    'Email',
    'Role',
    'OPD',
    'Jabatan',
    'Status',
    'Tanggal Dibuat',
  ];
  const data = users.map((user, index) => [
    index + 1,
    user.name || '-',
    user.email,
    user.role,
    user.opd || '-',
    user.position || '-',
    user.isActive ? 'Aktif' : 'Non-Aktif',
    new Date(user.createdAt).toLocaleDateString('id-ID'),
  ]);

  const doc = generatePDF(
    { headers, data },
    {
      title: 'Laporan Pengguna',
      subtitle: `Total: ${users.length} pengguna`,
      orientation: 'landscape',
    }
  );

  downloadPDF(doc, filename);
}
