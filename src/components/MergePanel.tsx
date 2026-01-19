import { useState } from 'react';
import { motion } from 'framer-motion';
import { mergePDFs, downloadPDF } from '../utils/pdfEditor';
import { DropZone } from './DropZone';

export function MergePanel() {
  const [files, setFiles] = useState<File[]>([]);
  const [isMerging, setIsMerging] = useState(false);

  const handleFilesSelected = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      alert('少なくとも2つのPDFを選択してください');
      return;
    }

    setIsMerging(true);

    try {
      const mergedBlob = await mergePDFs(files);
      downloadPDF(mergedBlob, 'merged.pdf');
    } catch (err) {
      console.error('Failed to merge PDFs:', err);
      alert('PDFの結合に失敗しました');
    } finally {
      setIsMerging(false);
    }
  };

  const handleClear = () => {
    setFiles([]);
  };

  return (
    <motion.div
      className="bg-white rounded-3xl p-8 shadow-apple-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-semibold text-apple-gray-900 mb-6">
        PDF結合
      </h2>

      <div className="mb-6">
        <DropZone
          onFilesSelected={handleFilesSelected}
          multiple={true}
          disabled={isMerging}
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-4 mb-6">
          <h3 className="text-xl font-semibold text-apple-gray-900">
            選択されたファイル ({files.length})
          </h3>

          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="
                  flex items-center justify-between
                  bg-apple-gray-50 rounded-xl p-4
                "
              >
                <div className="flex items-center gap-3">
                  <span className="
                    bg-apple-blue-500 text-white
                    rounded-full w-8 h-8
                    flex items-center justify-center
                    font-semibold text-sm
                  ">
                    {index + 1}
                  </span>
                  <span className="text-apple-gray-900 font-medium">
                    {file.name}
                  </span>
                </div>

                <button
                  onClick={() => handleRemoveFile(index)}
                  disabled={isMerging}
                  className="
                    text-red-500 hover:text-red-700
                    disabled:opacity-50 disabled:cursor-not-allowed
                  "
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <button
          onClick={handleMerge}
          disabled={files.length < 2 || isMerging}
          className="
            flex-1 px-8 py-4 bg-apple-blue-500 hover:bg-apple-blue-600
            text-white font-semibold rounded-full text-lg
            transition-all shadow-apple hover:shadow-apple-lg
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {isMerging ? '結合中...' : 'PDFを結合してダウンロード'}
        </button>

        {files.length > 0 && (
          <button
            onClick={handleClear}
            disabled={isMerging}
            className="
              px-8 py-4 bg-apple-gray-200 hover:bg-apple-gray-300
              text-apple-gray-900 font-semibold rounded-full text-lg
              transition-all shadow-apple hover:shadow-apple-lg
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            クリア
          </button>
        )}
      </div>
    </motion.div>
  );
}
