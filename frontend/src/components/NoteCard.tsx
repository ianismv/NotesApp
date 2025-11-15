import { Note } from '@/types/note';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Archive, ArchiveRestore, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onToggleArchive: (id: string) => void;
}

const NOTE_COLORS = [
  'hsl(var(--note-color-1))',
  'hsl(var(--note-color-2))',
  'hsl(var(--note-color-3))',
  'hsl(var(--note-color-4))',
  'hsl(var(--note-color-5))',
  'hsl(var(--note-color-6))',
  'hsl(var(--note-color-7))',
  'hsl(var(--note-color-8))',
];

export const NoteCard = ({ note, onEdit, onDelete, onToggleArchive }: NoteCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: note.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const colorIndex = parseInt(note.id.slice(-1), 16) % NOTE_COLORS.length;
  const backgroundColor = note.color || NOTE_COLORS[colorIndex];

  return (
    <Card
      ref={setNodeRef}
      style={{ ...style, backgroundColor }}
      className="group relative overflow-hidden border-2 transition-all hover:shadow-lg cursor-grab active:cursor-grabbing"
      {...attributes}
      {...listeners}
    >
      <CardContent className="p-4">
        <div className="space-y-3">
          <h3 className="font-semibold text-lg text-foreground line-clamp-2">
            {note.title}
          </h3>
          <p className="text-sm text-foreground/80 line-clamp-4 whitespace-pre-wrap">
            {note.content}
          </p>

          {note.categories.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {note.categories.map((category) => (
                <Badge
                  key={category.id}
                  variant="secondary"
                  className="text-xs"
                >
                  {category.name}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(note);
              }}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                onToggleArchive(note.id);
              }}
            >
              {note.archived ? (
                <ArchiveRestore className="h-4 w-4" />
              ) : (
                <Archive className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-destructive"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
