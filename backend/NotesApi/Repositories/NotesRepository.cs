using MongoDB.Driver;
using NotesApi.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace NotesApi.Repositories
{
    public class NotesRepository : INotesRepository
    {
        private readonly IMongoCollection<NoteDocument> _collection;

        public NotesRepository(IMongoDatabase database)
        {
            _collection = database.GetCollection<NoteDocument>("Notes");
        }

        private static Note MapToNote(NoteDocument doc) =>
            new Note
            {
                Id = doc.Id,
                Title = doc.Title,
                Content = doc.Content,
                Archived = doc.Archived,
                CreatedAt = doc.CreatedAt,
                UpdatedAt = doc.UpdatedAt,
                Categories = doc.Categories?.Select(c => new Category
                {
                    Id = c.Id,
                    Name = c.Name,
                    Description = c.Description,
                    IsActive = c.IsActive
                }).ToList() ?? new List<Category>()
            };

        private static NoteDocument MapToDocument(Note note) =>
            new NoteDocument
            {
                Id = note.Id,
                Title = note.Title,
                Content = note.Content,
                Archived = note.Archived,
                CreatedAt = note.CreatedAt,
                UpdatedAt = note.UpdatedAt,
                Categories = note.Categories?.Select(c => new CategoryDocument
                {
                    Id = c.Id,
                    Name = c.Name,
                    Description = c.Description,
                    IsActive = c.IsActive
                }).ToList() ?? new List<CategoryDocument>()
            };

        public async Task<List<Note>> GetAllAsync(bool? archived, string? categoryId)
        {
            var filter = Builders<NoteDocument>.Filter.Empty;

            if (archived.HasValue)
                filter &= Builders<NoteDocument>.Filter.Eq(n => n.Archived, archived.Value);

            if (!string.IsNullOrWhiteSpace(categoryId))
                filter &= Builders<NoteDocument>.Filter.ElemMatch(n => n.Categories, c => c.Id == categoryId);

            var documents = await _collection.Find(filter).ToListAsync();
            return documents.Select(MapToNote).ToList();
        }

        public async Task<Note?> GetByIdAsync(string id)
        {
            var document = await _collection.Find(n => n.Id == id).FirstOrDefaultAsync();
            return document is null ? null : MapToNote(document);
        }

        public async Task<Note> CreateAsync(Note note)
        {
            var doc = MapToDocument(note);
            await _collection.InsertOneAsync(doc);
            return MapToNote(doc);
        }

        public async Task<bool> UpdateAsync(string id, Note note)
        {
            var doc = MapToDocument(note);
            var result = await _collection.ReplaceOneAsync(n => n.Id == id, doc);
            return result.ModifiedCount > 0;
        }

        public async Task<bool> DeleteAsync(string id)
        {
            var result = await _collection.DeleteOneAsync(n => n.Id == id);
            return result.DeletedCount > 0;
        }

        public async Task<bool> ToggleArchiveAsync(string id)
        {
            var note = await _collection.Find(n => n.Id == id).FirstOrDefaultAsync();
            if (note == null) return false;

            note.Archived = !note.Archived;
            note.UpdatedAt = System.DateTime.UtcNow;

            var result = await _collection.ReplaceOneAsync(n => n.Id == id, note);
            return result.ModifiedCount > 0;
        }
    }
}
