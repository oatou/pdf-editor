import { useState, useCallback } from 'react';
import type { PDFDocument, PDFPage } from '../types/pdf';
import { createEditedPDF, downloadPDF } from '../utils/pdfEditor';

export function usePDFEditor(initialDocument: PDFDocument | null) {
  const [pages, setPages] = useState<PDFPage[]>(initialDocument?.pages || []);
  const [selectedPageIndex, setSelectedPageIndex] = useState(0);
  const [history, setHistory] = useState<PDFPage[][]>([]);

  const updatePages = useCallback((newPages: PDFPage[]) => {
    setHistory((prev) => [...prev, pages]);
    setPages(newPages);
  }, [pages]);

  const reorderPages = useCallback((startIndex: number, endIndex: number) => {
    const newPages = Array.from(pages);
    const [removed] = newPages.splice(startIndex, 1);
    newPages.splice(endIndex, 0, removed);
    updatePages(newPages);
  }, [pages, updatePages]);

  const deletePage = useCallback((index: number) => {
    if (pages.length <= 1) {
      alert('PDFには少なくとも1ページが必要です');
      return;
    }
    const newPages = pages.filter((_, i) => i !== index);
    updatePages(newPages);

    if (selectedPageIndex >= newPages.length) {
      setSelectedPageIndex(newPages.length - 1);
    }
  }, [pages, selectedPageIndex, updatePages]);

  const undo = useCallback(() => {
    if (history.length > 0) {
      const previousPages = history[history.length - 1];
      setPages(previousPages);
      setHistory((prev) => prev.slice(0, -1));
    }
  }, [history]);

  const downloadEditedPDF = useCallback(async (document: PDFDocument) => {
    try {
      const blob = await createEditedPDF(document, pages);
      const filename = document.name.replace('.pdf', '_edited.pdf');
      downloadPDF(blob, filename);
    } catch (err) {
      console.error('Failed to download PDF:', err);
      alert('PDFのダウンロードに失敗しました');
    }
  }, [pages]);

  const duplicatePage = useCallback((index: number) => {
    const newPages = [...pages];
    const duplicatedPage = {
      ...pages[index],
      id: `${pages[index].id}-duplicate-${Date.now()}`,
    };
    newPages.splice(index + 1, 0, duplicatedPage);
    updatePages(newPages);
  }, [pages, updatePages]);

  const moveToStart = useCallback((index: number) => {
    if (index === 0) return;
    const newPages = [...pages];
    const [removed] = newPages.splice(index, 1);
    newPages.unshift(removed);
    updatePages(newPages);
    setSelectedPageIndex(0);
  }, [pages, updatePages]);

  const moveToEnd = useCallback((index: number) => {
    if (index === pages.length - 1) return;
    const newPages = [...pages];
    const [removed] = newPages.splice(index, 1);
    newPages.push(removed);
    updatePages(newPages);
    setSelectedPageIndex(newPages.length - 1);
  }, [pages, updatePages]);

  const reset = useCallback((document: PDFDocument | null) => {
    setPages(document?.pages || []);
    setSelectedPageIndex(0);
    setHistory([]);
  }, []);

  return {
    pages,
    setPages,
    selectedPageIndex,
    setSelectedPageIndex,
    reorderPages,
    deletePage,
    duplicatePage,
    moveToStart,
    moveToEnd,
    undo,
    canUndo: history.length > 0,
    downloadEditedPDF,
    reset,
  };
}
