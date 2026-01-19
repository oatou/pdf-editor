import { PDFDocument as PDFLibDocument } from 'pdf-lib';
import type { PDFDocument, PDFPage } from '../types/pdf';

export async function createEditedPDF(
  document: PDFDocument,
  pages: PDFPage[]
): Promise<Blob> {
  const existingPdfBytes = await document.file.arrayBuffer();
  const pdfDoc = await PDFLibDocument.load(existingPdfBytes);

  const newPdfDoc = await PDFLibDocument.create();

  for (const page of pages) {
    const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [page.originalIndex]);
    newPdfDoc.addPage(copiedPage);
  }

  const pdfBytes = await newPdfDoc.save();
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
}

export async function mergePDFs(files: File[]): Promise<Blob> {
  const mergedPdf = await PDFLibDocument.create();

  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFLibDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  const pdfBytes = await mergedPdf.save();
  return new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
}

export function downloadPDF(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
