import { useState, useEffect } from 'react';
import { Note, Category } from '@/types/note';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface NoteModalProps {
  note: Note | null;
  open: boolean;
  onClose: () => void;
  onSave: (data: { title: string; content: string; categoryIds: string[] }) => void;
  categories: Category[];
}

export const NoteModal = ({ note, open, onClose, onSave, categories }: NoteModalProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setSelectedCategories(note.categories.map(c => c.id));
    } else {
      setTitle('');
      setContent('');
      setSelectedCategories([]);
    }
  }, [note, open]);

  const handleSave = () => {
    if (title.trim() && content.trim()) {
      onSave({ title, content, categoryIds: selectedCategories });
      onClose();
    }
  };

  const addCategory = (categoryId: string) => {
    if (!selectedCategories.includes(categoryId)) {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  const removeCategory = (categoryId: string) => {
    setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
  };

  const availableCategories = categories.filter(
    c => !selectedCategories.includes(c.id)
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{note ? 'Editar Nota' : 'Nueva Nota'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <Input
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg font-semibold"
          />
          <Textarea
            placeholder="Escribe tu nota aquí..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[200px] resize-none"
          />

          <div className="space-y-2">
            <label className="text-sm font-medium">Categorías</label>
            {selectedCategories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedCategories.map((catId) => {
                  const category = categories.find(c => c.id === catId);
                  return category ? (
                    <Badge key={catId} variant="secondary" className="gap-1">
                      {category.name}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => removeCategory(catId)}
                      />
                    </Badge>
                  ) : null;
                })}
              </div>
            )}
            {availableCategories.length > 0 && (
              <Select onValueChange={addCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Añadir categoría" />
                </SelectTrigger>
                <SelectContent>
                  {availableCategories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>
            {note ? 'Guardar Cambios' : 'Crear Nota'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
