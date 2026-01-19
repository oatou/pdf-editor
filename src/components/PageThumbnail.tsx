import { useState } from 'react';
import { motion } from 'framer-motion';
import type { PDFPage } from '../types/pdf';
import { ContextMenu } from './ContextMenu';

interface PageThumbnailProps {
  page: PDFPage;
  index: number;
  isSelected: boolean;
  onClick: () => void;
  onDelete: () => void;
  onDuplicate?: () => void;
  onMoveToStart?: () => void;
  onMoveToEnd?: () => void;
}

export function PageThumbnail({
  page,
  index,
  isSelected,
  onClick,
  onDelete,
  onDuplicate,
  onMoveToStart,
  onMoveToEnd,
}: PageThumbnailProps) {
  const [contextMenu, setContextMenu] = useState<{
    show: boolean;
    x: number;
    y: number;
  }>({ show: false, x: 0, y: 0 });

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      show: true,
      x: e.clientX,
      y: e.clientY,
    });
  };

  const menuItems = [
    {
      label: 'ページを選択',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      onClick: onClick,
    },
    ...(onDuplicate ? [{
      label: 'ページを複製',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      onClick: onDuplicate,
    }] : []),
    ...(onMoveToStart ? [{
      label: '先頭に移動',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      ),
      onClick: onMoveToStart,
    }] : []),
    ...(onMoveToEnd ? [{
      label: '最後に移動',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
        </svg>
      ),
      onClick: onMoveToEnd,
    }] : []),
    {
      label: 'ページを削除',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      onClick: onDelete,
      danger: true,
    },
  ];

  return (
    <>
      <motion.div
        className={`
          relative rounded-xl overflow-hidden cursor-pointer
          transition-all shadow-apple hover:shadow-apple-lg
          ${isSelected ? 'ring-4 ring-apple-blue-500' : 'ring-1 ring-apple-gray-200'}
        `}
        onClick={onClick}
        onContextMenu={handleContextMenu}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        layout
      >
      <div className="aspect-[1/1.414] bg-white">
        <img
          src={page.thumbnail}
          alt={`Page ${page.pageNumber}`}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
        <p className="text-white text-sm font-medium text-center">
          ページ {index + 1}
        </p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="
          absolute top-2 right-2 bg-red-500 hover:bg-red-600
          text-white rounded-full p-2 opacity-0 hover:opacity-100
          transition-opacity shadow-lg
        "
        aria-label="ページを削除"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </motion.div>

    <ContextMenu
      x={contextMenu.x}
      y={contextMenu.y}
      show={contextMenu.show}
      items={menuItems}
      onClose={() => setContextMenu({ ...contextMenu, show: false })}
    />
  </>
  );
}
