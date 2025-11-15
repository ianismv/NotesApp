using System.Collections.Generic;
using System.Threading.Tasks;
using NotesApi.DTOs;
using NotesApi.Models;

namespace NotesApi.Services
{
    public interface INotesService
    {
        Task<List<Note>> GetNotesAsync(bool? archived, string? categoryId);
        Task<Note?> GetNoteByIdAsync(string id);
        Task<Note> CreateNoteAsync(CreateNoteDto dto);
        Task<bool> UpdateNoteAsync(string id, UpdateNoteDto dto);
        Task<bool> DeleteNoteAsync(string id);
        Task<bool> ToggleArchiveAsync(string id);
        Task<bool> AddCategoryAsync(string noteId, Category category);
        Task<bool> RemoveCategoryAsync(string noteId, string categoryId);
    }
}
