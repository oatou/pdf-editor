import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { PDFDocument } from '../types/pdf';
import { renderPageToCanvas } from '../utils/pdfLoader';

interface PDFViewerProps {
  document: PDFDocument;
  pageNumber: number;
}

export function PDFViewer({ document, pageNumber }: PDFViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      renderPageToCanvas(document.file, pageNumber, canvasRef.current, 1.5).catch(
        (err) => console.error('Failed to render page:', err)
      );
    }
  }, [document.file, pageNumber]);

  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-apple-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-apple-gray-900">
          ページ {pageNumber} / {document.totalPages}
        </h2>
      </div>

      <div className="flex justify-center bg-apple-gray-50 rounded-2xl p-8">
        <canvas
          ref={canvasRef}
          className="max-w-full h-auto shadow-apple-lg"
        />
      </div>
    </motion.div>
  );
}
