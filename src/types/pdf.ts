export interface PDFPage {
  id: string;
  pageNumber: number;
  thumbnail: string; // Data URL
  originalIndex: number;
}

export interface PDFDocument {
  id: string;
  name: string;
  file: File;
  pages: PDFPage[];
  totalPages: number;
}

export interface PDFState {
  documents: PDFDocument[];
  currentDocument: PDFDocument | null;
  selectedPageIndex: number;
  isLoading: boolean;
  error: string | null;
}
