import { useState, useCallback } from 'react';
import type { PDFDocument } from '../types/pdf';
import { loadPDF } from '../utils/pdfLoader';

export function usePDF() {
  const [documents, setDocuments] = useState<PDFDocument[]>([]);
  const [currentDocument, setCurrentDocument] = useState<PDFDocument | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDocument = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const document = await loadPDF(file);
      setDocuments((prev) => [...prev, document]);
      setCurrentDocument(document);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load PDF');
      console.error('PDF loading error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMultipleDocuments = useCallback(async (files: File[]) => {
    setIsLoading(true);
    setError(null);

    try {
      const loadedDocuments = await Promise.all(files.map((file) => loadPDF(file)));
      setDocuments((prev) => [...prev, ...loadedDocuments]);
      if (loadedDocuments.length > 0) {
        setCurrentDocument(loadedDocuments[0]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load PDFs');
      console.error('PDF loading error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearDocuments = useCallback(() => {
    setDocuments([]);
    setCurrentDocument(null);
  }, []);

  return {
    documents,
    currentDocument,
    setCurrentDocument,
    isLoading,
    error,
    loadDocument,
    loadMultipleDocuments,
    clearDocuments,
  };
}
