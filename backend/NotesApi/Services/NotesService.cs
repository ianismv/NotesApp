using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using NotesApi.DTOs;
using NotesApi.Models;
using NotesApi.Repositories;

namespace NotesApi.Services
{
    public class NotesService : INotesService
    {
        private readonly INotesRepository _repository;

        public NotesService(INotesRepository repository)
        {
            _repository = repository ?? throw new ArgumentNullException(nameof(repository));
        }

        public async Task<List<Note>> GetNotesAsync(bool? archived, string? categoryId)
        {
            // Passthrough al repositorio (el repo puede filtrar por archived/categoryId)
            return await _repository.GetAllAsync(archived, categoryId);
        }

        public async Task<Note?> GetNoteByIdAsync(string id)
        {
            if (string.IsNullOrWhiteSpace(id)) return null;
            return await _repository.GetByIdAsync(id);
        }

        public async Task<Note> CreateNoteAsync(CreateNoteDto dto)
        {
            if (dto == null)
                throw new ArgumentNullException(nameof(dto));

            var note = new Note
            {
                Title = dto.Title ?? string.Empty,
                Content = dto.Content ?? string.Empty,
                Categories = dto.Categories != null
                    ? dto.Categories.Select(id => new Category { Id = id }).ToList()
                    : new List<Category>(),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                Archived = false
            };

            return await _repository.CreateAsync(note);
        }

        public async Task<bool> UpdateNoteAsync(string id, UpdateNoteDto dto)
        {
            if (string.IsNullOrWhiteSpace(id)) return false;
            if (dto == null) return false;

            var note = await _repository.GetByIdAsync(id);
            if (note == null) return false;

            var updated = false;

            if (!string.IsNullOrWhiteSpace(dto.Title) && dto.Title != note.Title)
            {
                note.Title = dto.Title;
                updated = true;
            }

            if (!string.IsNullOrWhiteSpace(dto.Content) && dto.Content != note.Content)
            {
                note.Content = dto.Content;
                updated = true;
            }

            if (dto.Categories != null)
            {
                // Reemplazamos la colección completa cuando viene en DTO
                note.Categories = dto.Categories;
                // Guardar Ids en caso de que falten
                foreach (var c in note.Categories)
                {
                    if (string.IsNullOrWhiteSpace(c.Id))
                        c.Id = Guid.NewGuid().ToString();
                }
                updated = true;
            }

            if (updated)
            {
                note.UpdatedAt = DateTime.UtcNow;
                return await _repository.UpdateAsync(id, note);
            }

            // no había cambios relevantes
            return true;
        }

        public async Task<bool> DeleteNoteAsync(string id)
        {
            if (string.IsNullOrWhiteSpace(id)) return false;
            return await _repository.DeleteAsync(id);
        }

        public async Task<bool> ToggleArchiveAsync(string id)
        {
            if (string.IsNullOrWhiteSpace(id)) return false;
            return await _repository.ToggleArchiveAsync(id);
        }

        public async Task<bool> AddCategoryAsync(string noteId, Category category)
        {
            if (string.IsNullOrWhiteSpace(noteId)) return false;
            if (category == null) throw new ArgumentNullException(nameof(category));

            var note = await _repository.GetByIdAsync(noteId);
            if (note == null) return false;

            note.Categories ??= new List<Category>();

            // Si no trae Id, generarla (GUID). Puedes adaptar a ObjectId si prefieres.
            if (string.IsNullOrWhiteSpace(category.Id))
                category.Id = Guid.NewGuid().ToString();

            // Evitar duplicados por Id o por nombre (insensible a mayúsculas)
            var existsById = note.Categories.Any(c => !string.IsNullOrWhiteSpace(c.Id) && c.Id == category.Id);
            var existsByName = note.Categories.Any(c => !string.IsNullOrWhiteSpace(c.Name) &&
                                                        string.Equals(c.Name, category.Name, StringComparison.OrdinalIgnoreCase));

            if (existsById || existsByName)
            {
                // Si ya existe, consideramos operación exitosa (idempotencia)
                return true;
            }

            note.Categories.Add(category);
            note.UpdatedAt = DateTime.UtcNow;
            return await _repository.UpdateAsync(noteId, note);
        }

        public async Task<bool> RemoveCategoryAsync(string noteId, string categoryId)
        {
            if (string.IsNullOrWhiteSpace(noteId) || string.IsNullOrWhiteSpace(categoryId)) return false;

            var note = await _repository.GetByIdAsync(noteId);
            if (note == null) return false;

            note.Categories ??= new List<Category>();
            var removedCount = note.Categories.RemoveAll(c => c.Id == categoryId);
            if (removedCount == 0) return true; // idempotente: si no existía, ok

            note.UpdatedAt = DateTime.UtcNow;
            return await _repository.UpdateAsync(noteId, note);
        }
    }
}
