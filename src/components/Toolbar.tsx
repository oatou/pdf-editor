import { motion } from 'framer-motion';

interface ToolbarProps {
  onDownload: () => void;
  onUndo: () => void;
  canUndo: boolean;
  onNewPDF: () => void;
  disabled?: boolean;
}

export function Toolbar({ onDownload, onUndo, canUndo, onNewPDF, disabled = false }: ToolbarProps) {
  return (
    <motion.div
      className="bg-white rounded-3xl p-6 shadow-apple-lg mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={onDownload}
          disabled={disabled}
          className="
            px-6 py-3 bg-apple-blue-500 hover:bg-apple-blue-600
            text-white font-semibold rounded-full
            transition-all shadow-apple hover:shadow-apple-lg
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center gap-2
          "
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          ダウンロード
        </button>

        <button
          onClick={onUndo}
          disabled={!canUndo || disabled}
          className="
            px-6 py-3 bg-apple-gray-200 hover:bg-apple-gray-300
            text-apple-gray-900 font-semibold rounded-full
            transition-all shadow-apple hover:shadow-apple-lg
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center gap-2
          "
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          元に戻す
        </button>

        <button
          onClick={onNewPDF}
          disabled={disabled}
          className="
            px-6 py-3 bg-apple-gray-200 hover:bg-apple-gray-300
            text-apple-gray-900 font-semibold rounded-full
            transition-all shadow-apple hover:shadow-apple-lg
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center gap-2
          "
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          新しいPDF
        </button>
      </div>
    </motion.div>
  );
}
