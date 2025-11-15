   using MongoDB.Bson;
   using MongoDB.Bson.Serialization.Attributes;
using NotesApi.Models;

public class Note
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public bool Archived { get; set; } = false;
    public List<Category> Categories { get; set; } = new();
    public string? UserId { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}