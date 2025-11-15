import { useState, useEffect } from 'react';
import { Note, Category } from '@/types/note';
import { notesApi, categoriesApi } from '@/services/api';
import { NoteCard } from '@/components/NoteCard';
import { NoteModal } from '@/components/NoteModal';
import { CategoryManager } from '@/components/CategoryManager';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Archive, Home } from 'lucide-react';
import { toast } from 'sonner';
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
} from '@dnd-kit/sortable';

const Index = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);
  const [viewArchived, setViewArchived] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadNotes();
    loadCategories();
  }, []);

  const loadNotes = async () => {
    try {
      const response = await notesApi.getAll();
      setNotes(response.data);
    } catch (error) {
      toast.error('Error al cargar las notas');
      console.error(error);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await categoriesApi.getAll();
      setCategories(response.data);
    } catch (error) {
      toast.error('Error al cargar las categorías');
      console.error(error);
    }
  };

  const handleCreateNote = () => {
    setSelectedNote(null);
    setIsModalOpen(true);
  };

  const handleEditNote = (note: Note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = async (data: { title: string; content: string; categoryIds: string[] }) => {
    try {
      if (selectedNote) {
        // Update existing note
        await notesApi.update(selectedNote.id, {
          title: data.title,
          content: data.content,
        });

        // Update categories
        const currentCategoryIds = selectedNote.categories.map(c => c.id);
        const toAdd = data.categoryIds.filter(id => !currentCategoryIds.includes(id));
        const toRemove = currentCategoryIds.filter(id => !data.categoryIds.includes(id));

        for (const categoryId of toAdd) {
          await notesApi.addCategory(selectedNote.id, categoryId);
        }
        for (const categoryId of toRemove) {
          await notesApi.removeCategory(selectedNote.id, categoryId);
        }

        toast.success('Nota actualizada');
      } else {
        // Create new note
        const response = await notesApi.create({
          title: data.title,
          content: data.content,
          archived: false,
        });

        // Add categories to new note
        for (const categoryId of data.categoryIds) {
          await notesApi.addCategory(response.data.id, categoryId);
        }

        toast.success('Nota creada');
      }
      loadNotes();
    } catch (error) {
      toast.error('Error al guardar la nota');
      console.error(error);
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await notesApi.delete(id);
      toast.success('Nota eliminada');
      loadNotes();
    } catch (error) {
      toast.error('Error al eliminar la nota');
      console.error(error);
    }
  };

  const handleToggleArchive = async (id: string) => {
    try {
      await notesApi.toggleArchive(id);
      toast.success('Nota actualizada');
      loadNotes();
    } catch (error) {
      toast.error('Error al actualizar la nota');
      console.error(error);
    }
  };

  const handleCreateCategory = async (name: string) => {
    try {
      await categoriesApi.create({ name });
      toast.success('Categoría creada');
      loadCategories();
    } catch (error) {
      toast.error('Error al crear la categoría');
      console.error(error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await categoriesApi.delete(id);
      toast.success('Categoría eliminada');
      loadCategories();
      if (selectedCategoryFilter === id) {
        setSelectedCategoryFilter(null);
      }
    } catch (error) {
      toast.error('Error al eliminar la categoría');
      console.error(error);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setNotes((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        const newItems = [...items];
        const [removed] = newItems.splice(oldIndex, 1);
        newItems.splice(newIndex, 0, removed);
        return newItems;
      });
    }
  };

  const filteredNotes = notes.filter((note) => {
    if (note.archived !== viewArchived) return false;
    
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      !selectedCategoryFilter ||
      note.categories.some((cat) => cat.id === selectedCategoryFilter);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-primary border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-2xl font-bold text-primary-foreground">📝 Mis Notas</h1>
            
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar notas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>
              
              <div className="flex gap-2">
                <CategoryManager
                  categories={categories}
                  onCreateCategory={handleCreateCategory}
                  onDeleteCategory={handleDeleteCategory}
                />
                <Button onClick={handleCreateNote} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Nueva Nota
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* View Toggle & Category Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex gap-2">
            <Button
              variant={!viewArchived ? 'default' : 'outline'}
              onClick={() => setViewArchived(false)}
              className="gap-2"
            >
              <Home className="h-4 w-4" />
              Activas ({notes.filter(n => !n.archived).length})
            </Button>
            <Button
              variant={viewArchived ? 'default' : 'outline'}
              onClick={() => setViewArchived(true)}
              className="gap-2"
            >
              <Archive className="h-4 w-4" />
              Archivadas ({notes.filter(n => n.archived).length})
            </Button>
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedCategoryFilter === null ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedCategoryFilter(null)}
              >
                Todas
              </Badge>
              {categories.map((category) => (
                <Badge
                  key={category.id}
                  variant={selectedCategoryFilter === category.id ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => setSelectedCategoryFilter(category.id)}
                >
                  {category.name}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Notes Grid */}
        {filteredNotes.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground mb-4">
              {viewArchived ? 'No hay notas archivadas' : 'No hay notas activas'}
            </p>
            {!viewArchived && (
              <Button onClick={handleCreateNote} className="gap-2">
                <Plus className="h-4 w-4" />
                Crear tu primera nota
              </Button>
            )}
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={filteredNotes} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-min">
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                    onToggleArchive={handleToggleArchive}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>

      <NoteModal
        note={selectedNote}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        categories={categories}
      />
    </div>
  );
};

export default Index;
