import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { PDFPage } from '../types/pdf';
import { PageThumbnail } from './PageThumbnail';

interface SortablePageProps {
  page: PDFPage;
  index: number;
  isSelected: boolean;
  onClick: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onMoveToStart: () => void;
  onMoveToEnd: () => void;
}

function SortablePage({
  page,
  index,
  isSelected,
  onClick,
  onDelete,
  onDuplicate,
  onMoveToStart,
  onMoveToEnd
}: SortablePageProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: page.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <PageThumbnail
        page={page}
        index={index}
        isSelected={isSelected}
        onClick={onClick}
        onDelete={onDelete}
        onDuplicate={onDuplicate}
        onMoveToStart={onMoveToStart}
        onMoveToEnd={onMoveToEnd}
      />
    </div>
  );
}

interface ThumbnailGridProps {
  pages: PDFPage[];
  selectedIndex: number;
  onPageSelect: (index: number) => void;
  onPageDelete: (index: number) => void;
  onPageDuplicate: (index: number) => void;
  onPageMoveToStart: (index: number) => void;
  onPageMoveToEnd: (index: number) => void;
  onReorder: (startIndex: number, endIndex: number) => void;
}

export function ThumbnailGrid({
  pages,
  selectedIndex,
  onPageSelect,
  onPageDelete,
  onPageDuplicate,
  onPageMoveToStart,
  onPageMoveToEnd,
  onReorder,
}: ThumbnailGridProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = pages.findIndex((page) => page.id === active.id);
      const newIndex = pages.findIndex((page) => page.id === over.id);
      onReorder(oldIndex, newIndex);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-apple-lg">
      <h2 className="text-2xl font-semibold text-apple-gray-900 mb-6">
        全ページ一覧
      </h2>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={pages.map((page) => page.id)}
          strategy={rectSortingStrategy}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {pages.map((page, index) => (
              <SortablePage
                key={page.id}
                page={page}
                index={index}
                isSelected={index === selectedIndex}
                onClick={() => onPageSelect(index)}
                onDelete={() => onPageDelete(index)}
                onDuplicate={() => onPageDuplicate(index)}
                onMoveToStart={() => onPageMoveToStart(index)}
                onMoveToEnd={() => onPageMoveToEnd(index)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
