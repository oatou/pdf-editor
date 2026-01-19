import { useState, useEffect } from 'react';
import { usePDF } from './hooks/usePDF';
import { usePDFEditor } from './hooks/usePDFEditor';
import { DropZone } from './components/DropZone';
import { PDFViewer } from './components/PDFViewer';
import { ThumbnailGrid } from './components/ThumbnailGrid';
import { Toolbar } from './components/Toolbar';
import { MergePanel } from './components/MergePanel';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [mode, setMode] = useState<'edit' | 'merge'>('edit');
  const { currentDocument, isLoading, loadDocument, clearDocuments } = usePDF();
  const {
    pages,
    selectedPageIndex,
    setSelectedPageIndex,
    reorderPages,
    deletePage,
    duplicatePage,
    moveToStart,
    moveToEnd,
    undo,
    canUndo,
    downloadEditedPDF,
    reset,
  } = usePDFEditor(currentDocument);

  useEffect(() => {
    if (currentDocument) {
      reset(currentDocument);
    }
  }, [currentDocument, reset]);

  const handleFilesSelected = async (files: File[]) => {
    if (files.length > 0) {
      await loadDocument(files[0]);
    }
  };

  const handleDownload = () => {
    if (currentDocument) {
      downloadEditedPDF(currentDocument);
    }
  };

  const handleNewPDF = () => {
    clearDocuments();
    reset(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-apple-gray-50 to-apple-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-semibold text-apple-gray-900 mb-2">
            PDF Editor
          </h1>
          <p className="text-apple-gray-500 text-lg">
            シンプルで美しいPDF編集ツール
          </p>
        </header>

        <div className="mb-8 flex justify-center gap-4">
          <button
            onClick={() => setMode('edit')}
            className={`
              px-8 py-3 font-semibold rounded-full transition-all
              ${mode === 'edit'
                ? 'bg-apple-blue-500 text-white shadow-apple-lg'
                : 'bg-white text-apple-gray-700 hover:bg-apple-gray-100 shadow-apple'
              }
            `}
          >
            PDF編集
          </button>
          <button
            onClick={() => setMode('merge')}
            className={`
              px-8 py-3 font-semibold rounded-full transition-all
              ${mode === 'merge'
                ? 'bg-apple-blue-500 text-white shadow-apple-lg'
                : 'bg-white text-apple-gray-700 hover:bg-apple-gray-100 shadow-apple'
              }
            `}
          >
            PDF結合
          </button>
        </div>

        <main>
          <AnimatePresence mode="wait">
            {mode === 'merge' ? (
              <motion.div
                key="merge"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <MergePanel />
              </motion.div>
            ) : (
              <motion.div
                key="edit"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                {!currentDocument ? (
                  <DropZone
                    onFilesSelected={handleFilesSelected}
                    disabled={isLoading}
                  />
                ) : (
                  <div className="space-y-6">
                    <Toolbar
                      onDownload={handleDownload}
                      onUndo={undo}
                      canUndo={canUndo}
                      onNewPDF={handleNewPDF}
                    />

                    <PDFViewer
                      document={currentDocument}
                      pageNumber={pages[selectedPageIndex]?.pageNumber || 1}
                    />

                    <ThumbnailGrid
                      pages={pages}
                      selectedIndex={selectedPageIndex}
                      onPageSelect={setSelectedPageIndex}
                      onPageDelete={deletePage}
                      onPageDuplicate={duplicatePage}
                      onPageMoveToStart={moveToStart}
                      onPageMoveToEnd={moveToEnd}
                      onReorder={reorderPages}
                    />
                  </div>
                )}

                {isLoading && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-3xl p-8 shadow-apple-lg">
                      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-apple-blue-500 mx-auto"></div>
                      <p className="text-apple-gray-900 text-lg font-semibold mt-4">
                        読み込み中...
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
