using NotesApi.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace NotesApi.Repositories
{
    public interface INotesRepository
    {
        Task<List<Note>> GetAllAsync(bool? archived, string? categoryId);
        Task<Note?> GetByIdAsync(string id);
        Task<Note> CreateAsync(Note note);
        Task<bool> UpdateAsync(string id, Note note);
        Task<bool> DeleteAsync(string id);
        Task<bool> ToggleArchiveAsync(string id);
    }
}
